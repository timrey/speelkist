(()=>{var pp=0,Md=1,mp=2;var Er=1,gp=2,ma=3,Ys=0,Wn=1,be=2,Tr=0,ga=1,yn=2,bd=3,Sd=4,lc=5;var Ar=100,xp=101,vp=102,_p=103,yp=104,Mp=200,cc=201,bp=202,Sp=203,wd=204,vo=205,wp=206,Ep=207,Tp=208,Ap=209,Rp=210,Cp=211,Pp=212,Ip=213,Lp=214,Al=0,Rl=1,Cl=2,sa=3,Pl=4,Il=5,Ll=6,Dl=7,Ed=0,Dp=1,Np=2,Ai=0,Td=1,Ad=2,Rd=3,Cd=4,Pd=5,Id=6,Ld=7;var Dd=300,Rs=301,$s=302,_o=303,yo=304,yr=1e3,ni=1001,Nl=1002,hn=1003,fc=1004;var Nd=1005;var Nn=1006,Up=1007;var Ri=1008;var di=1009,Ud=1010,Fd=1011,xa=1012,dc=1013,ki=1014,ai=1015,kn=1016,hc=1017,uc=1018,Rr=1020,Od=35902,zd=35899,Bd=1021,kd=1022,Hi=1023,Qi=1026,rs=1027,pc=1028,mc=1029,Zs=1030,gc=1031;var xc=1033,Mo=33776,bo=33777,So=33778,wo=33779,vc=35840,_c=35841,yc=35842,Mc=35843,bc=36196,Sc=37492,wc=37496,Ec=37488,Tc=37489,Eo=37490,Ac=37491,Rc=37808,Cc=37809,Pc=37810,Ic=37811,Lc=37812,Dc=37813,Nc=37814,Uc=37815,Fc=37816,Oc=37817,zc=37818,Bc=37819,kc=37820,Hc=37821,Gc=36492,Vc=36494,Wc=36495,qc=36283,Xc=36284,To=36285,Yc=36286;var Ha=2300,Ul=2301,El=2302,cd=2303,fd=2400,dd=2401,hd=2402;var Fp=3200;var $c=0,Op=1,Cs="",Gn="srgb",Ga="srgb-linear",Va="linear",Ve="srgb";var Tl=7680;var zp=519,Bp=512,kp=513,Hp=514,Hd=515,Gp=516,Vp=517,Gd=518,Vd=519,Wp=35044,Wd=35048;var qd="300 es",Ei=2e3,ra=2001;function hg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var ug={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ug.Float16Array=Float16Array);function pg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qp(){let n=Wa("canvas");return n.style.display="block",n}var Lu={},aa=null;function Xd(...n){let t="THREE."+n.shift();aa?aa("log",t,...n):console.log(t,...n)}function Xp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ce(...n){n=Xp(n);let t="THREE."+n.shift();if(aa)aa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function oe(...n){n=Xp(n);let t="THREE."+n.shift();if(aa)aa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ti(...n){let t=n.join(" ");t in Lu||(Lu[t]=!0,ce(...n))}function Yp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $p={[Al]:Al,[Cl]:Ll,[Pl]:Pl,[sa]:Il,[Rl]:Rl,[Ll]:Cl,[Dl]:Dl,[Il]:sa},ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ff=Math.PI/180,qa=180/Math.PI;function va(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[e&63|128]+Zn[e>>8&255]+"-"+Zn[e>>16&255]+Zn[e>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function Ee(n,t,e){return Math.max(t,Math.min(e,n))}function mg(n,t){return(n%t+t)%t}function Of(n,t,e){return(1-e)*n+e*t}function Zc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Yd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Yd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function xg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Yd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Qd=class Qd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qd.prototype.isVector2=!0;var vt=Qd,Te=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],f=i[s+1],h=i[s+2],p=i[s+3],x=r[a+0],c=r[a+1],d=r[a+2],m=r[a+3];if(p!==m||l!==x||f!==c||h!==d){let u=l*x+f*c+h*d+p*m;u<0&&(x=-x,c=-c,d=-d,m=-m,u=-u);let g=1-o;if(u<.9995){let y=Math.acos(u),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,l=l*g+x*o,f=f*g+c*o,h=h*g+d*o,p=p*g+m*o}else{l=l*g+x*o,f=f*g+c*o,h=h*g+d*o,p=p*g+m*o;let y=1/Math.sqrt(l*l+f*f+h*h+p*p);l*=y,f*=y,h*=y,p*=y}}t[e]=l,t[e+1]=f,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],f=i[s+2],h=i[s+3],p=r[a],x=r[a+1],c=r[a+2],d=r[a+3];return t[e]=o*d+h*p+l*c-f*x,t[e+1]=l*d+h*x+f*p-o*c,t[e+2]=f*d+h*c+o*x-l*p,t[e+3]=h*d-o*p-l*x-f*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,f=o(i/2),h=o(s/2),p=o(r/2),x=l(i/2),c=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=x*h*p+f*c*d,this._y=f*c*p-x*h*d,this._z=f*h*d+x*c*p,this._w=f*h*p-x*c*d;break;case"YXZ":this._x=x*h*p+f*c*d,this._y=f*c*p-x*h*d,this._z=f*h*d-x*c*p,this._w=f*h*p+x*c*d;break;case"ZXY":this._x=x*h*p-f*c*d,this._y=f*c*p+x*h*d,this._z=f*h*d+x*c*p,this._w=f*h*p-x*c*d;break;case"ZYX":this._x=x*h*p-f*c*d,this._y=f*c*p+x*h*d,this._z=f*h*d-x*c*p,this._w=f*h*p+x*c*d;break;case"YZX":this._x=x*h*p+f*c*d,this._y=f*c*p+x*h*d,this._z=f*h*d-x*c*p,this._w=f*h*p-x*c*d;break;case"XZY":this._x=x*h*p-f*c*d,this._y=f*c*p-x*h*d,this._z=f*h*d+x*c*p,this._w=f*h*p+x*c*d;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],f=e[2],h=e[6],p=e[10],x=i+o+p;if(x>0){let c=.5/Math.sqrt(x+1);this._w=.25/c,this._x=(h-l)*c,this._y=(r-f)*c,this._z=(a-s)*c}else if(i>o&&i>p){let c=2*Math.sqrt(1+i-o-p);this._w=(h-l)/c,this._x=.25*c,this._y=(s+a)/c,this._z=(r+f)/c}else if(o>p){let c=2*Math.sqrt(1+o-i-p);this._w=(r-f)/c,this._x=(s+a)/c,this._y=.25*c,this._z=(l+h)/c}else{let c=2*Math.sqrt(1+p-i-o);this._w=(a-s)/c,this._x=(r+f)/c,this._y=(l+h)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,f=e._z,h=e._w;return this._x=i*h+a*o+s*f-r*l,this._y=s*h+a*l+r*o-i*f,this._z=r*h+a*f+i*l-s*o,this._w=a*h-i*o-s*l-r*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let f=Math.acos(o),h=Math.sin(f);l=Math.sin(l*f)/h,e=Math.sin(e*f)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},th=class th{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,f=2*(a*s-o*i),h=2*(o*e-r*s),p=2*(r*i-a*e);return this.x=e+l*f+a*p-o*h,this.y=i+l*h+o*f-r*p,this.z=s+l*p+r*h-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zf.copy(this).projectOnVector(t),this.sub(zf)}reflect(t){return this.sub(zf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};th.prototype.isVector3=!0;var k=th,zf=new k,Du=new Te,eh=class eh{constructor(t,e,i,s,r,a,o,l,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,f)}set(t,e,i,s,r,a,o,l,f){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],f=i[1],h=i[4],p=i[7],x=i[2],c=i[5],d=i[8],m=s[0],u=s[3],g=s[6],y=s[1],S=s[4],b=s[7],E=s[2],M=s[5],v=s[8];return r[0]=a*m+o*y+l*E,r[3]=a*u+o*S+l*M,r[6]=a*g+o*b+l*v,r[1]=f*m+h*y+p*E,r[4]=f*u+h*S+p*M,r[7]=f*g+h*b+p*v,r[2]=x*m+c*y+d*E,r[5]=x*u+c*S+d*M,r[8]=x*g+c*b+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],f=t[7],h=t[8];return e*a*h-e*o*f-i*r*h+i*o*l+s*r*f-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],f=t[7],h=t[8],p=h*a-o*f,x=o*l-h*r,c=f*r-a*l,d=e*p+i*x+s*c;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=p*m,t[1]=(s*f-h*i)*m,t[2]=(o*i-s*a)*m,t[3]=x*m,t[4]=(h*e-s*l)*m,t[5]=(s*r-o*e)*m,t[6]=c*m,t[7]=(i*l-f*e)*m,t[8]=(a*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),f=Math.sin(r);return this.set(i*l,i*f,-i*(l*a+f*o)+a+t,-s*f,s*l,-s*(-f*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bf.makeScale(t,e)),this}rotate(t){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bf.makeRotation(-t)),this}translate(t,e){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};eh.prototype.isMatrix3=!0;var ue=eh,Bf=new ue,Nu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vg(){let n={enabled:!0,workingColorSpace:Ga,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ve&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ve&&(s.r=ia(s.r),s.g=ia(s.g),s.b=ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ga]:{primaries:t,whitePoint:i,transfer:Va,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:t,whitePoint:i,transfer:Ve,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),n}var Ne=vg();function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vr,Fl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vr===void 0&&(Vr=Wa("canvas")),Vr.width=t.width,Vr.height=t.height;let s=Vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Vr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ys(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ys(e[i]/255)*255):e[i]=ys(e[i]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_g=0,oa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=va(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kf(s[a].image)):r.push(kf(s[a]))}else r=kf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function kf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var yg=0,Hf=new k,ii=class n extends ts{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ni,s=ni,r=Nn,a=Ri,o=Hi,l=di,f=n.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=va(),this.name="",this.source=new oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hf).x}get height(){return this.source.getSize(Hf).y}get depth(){return this.source.getSize(Hf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yr:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yr:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Dd;ii.DEFAULT_ANISOTROPY=1;var nh=class nh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,f=l[0],h=l[4],p=l[8],x=l[1],c=l[5],d=l[9],m=l[2],u=l[6],g=l[10];if(Math.abs(h-x)<.01&&Math.abs(p-m)<.01&&Math.abs(d-u)<.01){if(Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(d+u)<.1&&Math.abs(f+c+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(f+1)/2,b=(c+1)/2,E=(g+1)/2,M=(h+x)/4,v=(p+m)/4,_=(d+u)/4;return S>b&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=v/i):b>E?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=_/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=v/r,s=_/r),this.set(i,s,r,e),this}let y=Math.sqrt((u-d)*(u-d)+(p-m)*(p-m)+(x-h)*(x-h));return Math.abs(y)<.001&&(y=1),this.x=(u-d)/y,this.y=(p-m)/y,this.z=(x-h)/y,this.w=Math.acos((f+c+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nh.prototype.isVector4=!0;var We=nh,Ol=class extends ts{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ii({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new oa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xa=class extends ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oc=class oc{constructor(t,e,i,s,r,a,o,l,f,h,p,x,c,d,m,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,f,h,p,x,c,d,m,u)}set(t,e,i,s,r,a,o,l,f,h,p,x,c,d,m,u){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=f,g[6]=h,g[10]=p,g[14]=x,g[3]=c,g[7]=d,g[11]=m,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Wr.setFromMatrixColumn(t,0).length(),r=1/Wr.setFromMatrixColumn(t,1).length(),a=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),f=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let x=a*h,c=a*p,d=o*h,m=o*p;e[0]=l*h,e[4]=-l*p,e[8]=f,e[1]=c+d*f,e[5]=x-m*f,e[9]=-o*l,e[2]=m-x*f,e[6]=d+c*f,e[10]=a*l}else if(t.order==="YXZ"){let x=l*h,c=l*p,d=f*h,m=f*p;e[0]=x+m*o,e[4]=d*o-c,e[8]=a*f,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=c*o-d,e[6]=m+x*o,e[10]=a*l}else if(t.order==="ZXY"){let x=l*h,c=l*p,d=f*h,m=f*p;e[0]=x-m*o,e[4]=-a*p,e[8]=d+c*o,e[1]=c+d*o,e[5]=a*h,e[9]=m-x*o,e[2]=-a*f,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let x=a*h,c=a*p,d=o*h,m=o*p;e[0]=l*h,e[4]=d*f-c,e[8]=x*f+m,e[1]=l*p,e[5]=m*f+x,e[9]=c*f-d,e[2]=-f,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let x=a*l,c=a*f,d=o*l,m=o*f;e[0]=l*h,e[4]=m-x*p,e[8]=d*p+c,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-f*h,e[6]=c*p+d,e[10]=x-m*p}else if(t.order==="XZY"){let x=a*l,c=a*f,d=o*l,m=o*f;e[0]=l*h,e[4]=-p,e[8]=f*h,e[1]=x*p+m,e[5]=a*h,e[9]=c*p-d,e[2]=d*p-c,e[6]=o*h,e[10]=m*p+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mg,t,bg)}lookAt(t,e,i){let s=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Os.crossVectors(i,mi),Os.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Os.crossVectors(i,mi)),Os.normalize(),Zo.crossVectors(mi,Os),s[0]=Os.x,s[4]=Zo.x,s[8]=mi.x,s[1]=Os.y,s[5]=Zo.y,s[9]=mi.y,s[2]=Os.z,s[6]=Zo.z,s[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],f=i[12],h=i[1],p=i[5],x=i[9],c=i[13],d=i[2],m=i[6],u=i[10],g=i[14],y=i[3],S=i[7],b=i[11],E=i[15],M=s[0],v=s[4],_=s[8],w=s[12],T=s[1],A=s[5],I=s[9],C=s[13],N=s[2],R=s[6],U=s[10],D=s[14],O=s[3],z=s[7],H=s[11],V=s[15];return r[0]=a*M+o*T+l*N+f*O,r[4]=a*v+o*A+l*R+f*z,r[8]=a*_+o*I+l*U+f*H,r[12]=a*w+o*C+l*D+f*V,r[1]=h*M+p*T+x*N+c*O,r[5]=h*v+p*A+x*R+c*z,r[9]=h*_+p*I+x*U+c*H,r[13]=h*w+p*C+x*D+c*V,r[2]=d*M+m*T+u*N+g*O,r[6]=d*v+m*A+u*R+g*z,r[10]=d*_+m*I+u*U+g*H,r[14]=d*w+m*C+u*D+g*V,r[3]=y*M+S*T+b*N+E*O,r[7]=y*v+S*A+b*R+E*z,r[11]=y*_+S*I+b*U+E*H,r[15]=y*w+S*C+b*D+E*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],f=t[13],h=t[2],p=t[6],x=t[10],c=t[14],d=t[3],m=t[7],u=t[11],g=t[15],y=l*c-f*x,S=o*c-f*p,b=o*x-l*p,E=a*c-f*h,M=a*x-l*h,v=a*p-o*h;return e*(m*y-u*S+g*b)-i*(d*y-u*E+g*M)+s*(d*S-m*E+g*v)-r*(d*b-m*M+u*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],f=t[6],h=t[10];return e*(a*h-o*f)-i*(r*h-o*l)+s*(r*f-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],f=t[7],h=t[8],p=t[9],x=t[10],c=t[11],d=t[12],m=t[13],u=t[14],g=t[15],y=e*o-i*a,S=e*l-s*a,b=e*f-r*a,E=i*l-s*o,M=i*f-r*o,v=s*f-r*l,_=h*m-p*d,w=h*u-x*d,T=h*g-c*d,A=p*u-x*m,I=p*g-c*m,C=x*g-c*u,N=y*C-S*I+b*A+E*T-M*w+v*_;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/N;return t[0]=(o*C-l*I+f*A)*R,t[1]=(s*I-i*C-r*A)*R,t[2]=(m*v-u*M+g*E)*R,t[3]=(x*M-p*v-c*E)*R,t[4]=(l*T-a*C-f*w)*R,t[5]=(e*C-s*T+r*w)*R,t[6]=(u*b-d*v-g*S)*R,t[7]=(h*v-x*b+c*S)*R,t[8]=(a*I-o*T+f*_)*R,t[9]=(i*T-e*I-r*_)*R,t[10]=(d*M-m*b+g*y)*R,t[11]=(p*b-h*M-c*y)*R,t[12]=(o*w-a*A-l*_)*R,t[13]=(e*A-i*w+s*_)*R,t[14]=(m*S-d*E-u*y)*R,t[15]=(h*E-p*S+x*y)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,f=r*a,h=r*o;return this.set(f*a+i,f*o-s*l,f*l+s*o,0,f*o+s*l,h*o+i,h*l-s*a,0,f*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,f=r+r,h=a+a,p=o+o,x=r*f,c=r*h,d=r*p,m=a*h,u=a*p,g=o*p,y=l*f,S=l*h,b=l*p,E=i.x,M=i.y,v=i.z;return s[0]=(1-(m+g))*E,s[1]=(c+b)*E,s[2]=(d-S)*E,s[3]=0,s[4]=(c-b)*M,s[5]=(1-(x+g))*M,s[6]=(u+y)*M,s[7]=0,s[8]=(d+S)*v,s[9]=(u-y)*v,s[10]=(1-(x+m))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Wr.set(s[0],s[1],s[2]).length(),o=Wr.set(s[4],s[5],s[6]).length(),l=Wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let f=1/a,h=1/o,p=1/l;return Ni.elements[0]*=f,Ni.elements[1]*=f,Ni.elements[2]*=f,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=p,Ni.elements[9]*=p,Ni.elements[10]*=p,e.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ei,l=!1){let f=this.elements,h=2*r/(e-t),p=2*r/(i-s),x=(e+t)/(e-t),c=(i+s)/(i-s),d,m;if(l)d=r/(a-r),m=a*r/(a-r);else if(o===Ei)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ra)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=h,f[4]=0,f[8]=x,f[12]=0,f[1]=0,f[5]=p,f[9]=c,f[13]=0,f[2]=0,f[6]=0,f[10]=d,f[14]=m,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ei,l=!1){let f=this.elements,h=2/(e-t),p=2/(i-s),x=-(e+t)/(e-t),c=-(i+s)/(i-s),d,m;if(l)d=1/(a-r),m=a/(a-r);else if(o===Ei)d=-2/(a-r),m=-(a+r)/(a-r);else if(o===ra)d=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=h,f[4]=0,f[8]=0,f[12]=x,f[1]=0,f[5]=p,f[9]=0,f[13]=c,f[2]=0,f[6]=0,f[10]=d,f[14]=m,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};oc.prototype.isMatrix4=!0;var se=oc,Wr=new k,Ni=new se,Mg=new k(0,0,0),bg=new k(1,1,1),Os=new k,Zo=new k,mi=new k,Fu=new se,Ou=new Te,un=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],f=s[5],h=s[9],p=s[2],x=s[6],c=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(x,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,c),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,c),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,c),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,c));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,f),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,c),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sg=0,zu=new k,qr=new Te,ms=new se,Jo=new k,La=new k,wg=new k,Eg=new Te,Bu=new k(1,0,0),ku=new k(0,1,0),Hu=new k(0,0,1),Gu={type:"added"},Tg={type:"removed"},Xr={type:"childadded",child:null},Gf={type:"childremoved",child:null},Vf=!0,Wf=!0,Vn=class n extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new un,i=new Te,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new ue}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Vf,this.matrixWorldAutoUpdate=Wf,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return zu.copy(t).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Jo.copy(t):Jo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(La,Jo,this.up):ms.lookAt(Jo,La,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(ms),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gu),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tg),Gf.child=t,this.dispatchEvent(Gf),Gf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gu),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,t,wg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,Eg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,h=l.length;f<h;f++){let p=l[f];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),f=a(t.textures),h=a(t.images),p=a(t.shapes),x=a(t.skeletons),c=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),f.length>0&&(i.textures=f),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),x.length>0&&(i.skeletons=x),c.length>0&&(i.animations=c),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let l=[];for(let f in o){let h=o[f];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wf=t}};Vn.DEFAULT_UP=new k(0,1,0);var en=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ag={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){a=!0;for(let m of t.hand.values()){let u=e.getJointPose(m,i),g=this._getHandJoint(f,m);u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=u.radius),g.visible=u!==null}let h=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],x=h.position.distanceTo(p.position),c=.02,d=.005;f.inputState.pinching&&x>c+d?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&x<=c-d&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ag)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new en;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},pr={h:0,s:0,l:0};function qf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ne.workingColorSpace){if(t=mg(t,1),e=Ee(e,0,1),i=Ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=qf(a,r,t+1/3),this.g=qf(a,r,t),this.b=qf(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Gn){function i(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gn){let i=Zp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=ia(t.r),this.g=ia(t.g),this.b=ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return Ne.workingToColorSpace(Jn.copy(this),t),Math.round(Ee(Jn.r*255,0,255))*65536+Math.round(Ee(Jn.g*255,0,255))*256+Math.round(Ee(Jn.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Jn.copy(this),e);let i=Jn.r,s=Jn.g,r=Jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,f,h=(o+a)/2;if(o===a)l=0,f=0;else{let p=a-o;switch(f=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=f,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=Gn){Ne.workingToColorSpace(Jn.copy(this),t);let e=Jn.r,i=Jn.g,s=Jn.b;return t!==Gn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(pr),Ui.s===0&&(Ui.h=pr.h),pr.s===0&&(pr.h=Ui.h);let i=Of(Ui.h,pr.h,e),s=Of(Ui.s,pr.s,e),r=Of(Ui.l,pr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new Vt;Vt.NAMES=Zp;var $a=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var es=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new k,gs=new k,Xf=new k,xs=new k,Yr=new k,$r=new k,Vu=new k,Yf=new k,$f=new k,Zf=new k,Jf=new We,jf=new We,Kf=new We,Za=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fi.subVectors(s,e),gs.subVectors(i,e),Xf.subVectors(t,e);let a=Fi.dot(Fi),o=Fi.dot(gs),l=Fi.dot(Xf),f=gs.dot(gs),h=gs.dot(Xf),p=a*f-o*o;if(p===0)return r.set(0,0,0),null;let x=1/p,c=(f*l-o*h)*x,d=(a*h-o*l)*x;return r.set(1-c-d,d,c)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(a,xs.y),l.addScaledVector(o,xs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Jf.setScalar(0),jf.setScalar(0),Kf.setScalar(0),Jf.fromBufferAttribute(t,e),jf.fromBufferAttribute(t,i),Kf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jf,r.x),a.addScaledVector(jf,r.y),a.addScaledVector(Kf,r.z),a}static isFrontFacing(t,e,i,s){return Fi.subVectors(i,e),gs.subVectors(t,e),Fi.cross(gs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Fi.cross(gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Yr.subVectors(s,i),$r.subVectors(r,i),Yf.subVectors(t,i);let l=Yr.dot(Yf),f=$r.dot(Yf);if(l<=0&&f<=0)return e.copy(i);$f.subVectors(t,s);let h=Yr.dot($f),p=$r.dot($f);if(h>=0&&p<=h)return e.copy(s);let x=l*p-h*f;if(x<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Yr,a);Zf.subVectors(t,r);let c=Yr.dot(Zf),d=$r.dot(Zf);if(d>=0&&c<=d)return e.copy(r);let m=c*f-l*d;if(m<=0&&f>=0&&d<=0)return o=f/(f-d),e.copy(i).addScaledVector($r,o);let u=h*d-c*p;if(u<=0&&p-h>=0&&c-d>=0)return Vu.subVectors(r,s),o=(p-h)/(p-h+(c-d)),e.copy(s).addScaledVector(Vu,o);let g=1/(u+m+x);return a=m*g,o=x*g,e.copy(i).addScaledVector(Yr,a).addScaledVector($r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ns=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Da),Ko.subVectors(this.max,Da),Zr.subVectors(t.a,Da),Jr.subVectors(t.b,Da),jr.subVectors(t.c,Da),!Qf(Rg,Zr,Jr,jr,Ko)))return!1;zs.subVectors(Jr,Zr),Bs.subVectors(jr,Jr),mr.subVectors(Zr,jr);let e=[0,-zs.z,zs.y,0,-Bs.z,Bs.y,0,-mr.z,mr.y,zs.z,0,-zs.x,Bs.z,0,-Bs.x,mr.z,0,-mr.x,-zs.y,zs.x,0,-Bs.y,Bs.x,0,-mr.y,mr.x,0];return Qf(e,Zr,Jr,jr,Ko)?(Qo.crossVectors(zs,Bs),e=[Qo.x,Qo.y,Qo.z],Qf(e,Zr,Jr,jr,Ko)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vs=[new k,new k,new k,new k,new k,new k,new k,new k],Oi=new k,jo=new ns,Zr=new k,Jr=new k,jr=new k,zs=new k,Bs=new k,mr=new k,Da=new k,Ko=new k,Qo=new k,gr=new k,Rg=[1,0,0,0,1,0,0,0,1];function Qf(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gr.fromArray(n,r);let o=s.x*Math.abs(gr.x)+s.y*Math.abs(gr.y)+s.z*Math.abs(gr.z),l=t.dot(gr),f=e.dot(gr),h=i.dot(gr);if(Math.max(-Math.max(l,f,h),Math.min(l,f,h))>o)return!1}return!0}var Rn=new k,tl=new vt,Cg=0,Je=class extends ts{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wp,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?Yd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix3(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xg(t,this.array)}};var ca=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fa=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},Pg=new ns,Na=new k,td=new k,Ms=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Pg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Na.subVectors(t,this.center);let e=Na.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Na,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(td.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Na.copy(t.center).add(td)),this.expandByPoint(Na.copy(t.center).sub(td))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ig=0,wi=new se,ed=new Vn,Kr=new k,gi=new ns,Ua=new ns,ji=new k,el=new k,nl=new k,ve=class n extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hg(t)?fa:ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ue().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return ed.lookAt(t),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(el.addVectors(this.boundingBox.min,gi.min),nl.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(el),this.boundingBox.expandByPoint(nl)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ua.setFromBufferAttribute(o),this.morphTargetsRelative?(el.addVectors(gi.min,Ua.min),nl.addVectors(gi.max,Ua.max),gi.expandByPoint(el),gi.expandByPoint(nl)):(gi.expandByPoint(Ua.min),gi.expandByPoint(Ua.max))}gi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ji.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ji));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let f=0,h=o.count;f<h;f++)ji.fromBufferAttribute(o,f),l&&(Kr.fromBufferAttribute(t,f),ji.add(Kr)),s=Math.max(s,i.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Je(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],f=new Uint8Array(i.count);for(let w=0;w<i.count;w++)o[w]=new k,l[w]=new k;let h=new k,p=new k,x=new k,c=new vt,d=new vt,m=new vt,u=new k,g=new k;function y(w,T,A){f[w]=f[T]=f[A]=1,h.fromBufferAttribute(i,w),p.fromBufferAttribute(i,T),x.fromBufferAttribute(i,A),c.fromBufferAttribute(r,w),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,A),p.sub(h),x.sub(h),d.sub(c),m.sub(c);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(u.copy(p).multiplyScalar(m.y).addScaledVector(x,-d.y).multiplyScalar(I),g.copy(x).multiplyScalar(d.x).addScaledVector(p,-m.x).multiplyScalar(I),o[w].add(u),o[T].add(u),o[A].add(u),l[w].add(g),l[T].add(g),l[A].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,T=S.length;w<T;++w){let A=S[w],I=A.start,C=A.count;for(let N=I,R=Math.min(t.count,I+C);N<R;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new k,E=new k,M=new k,v=new k;function _(w){M.fromBufferAttribute(s,w),v.copy(M);let T=o[w];b.copy(T),b.sub(M.multiplyScalar(M.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),E.crossVectors(v,T);let I=E.dot(l[w])<0?-1:1;a.setXYZW(w,b.x,b.y,b.z,I)}for(let w=0,T=i.count;w<T;++w)f[w]&&_(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let x=0,c=i.count;x<c;x++)i.setXYZ(x,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,f=new k,h=new k,p=new k;if(t)for(let x=0,c=t.count;x<c;x+=3){let d=t.getX(x+0),m=t.getX(x+1),u=t.getX(x+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,u),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,m),f.fromBufferAttribute(i,u),o.add(h),l.add(h),f.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(u,f.x,f.y,f.z)}else for(let x=0,c=e.count;x<c;x+=3)s.fromBufferAttribute(e,x+0),r.fromBufferAttribute(e,x+1),a.fromBufferAttribute(e,x+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(x+0,h.x,h.y,h.z),i.setXYZ(x+1,h.x,h.y,h.z),i.setXYZ(x+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ji.fromBufferAttribute(t,e),ji.normalize(),t.setXYZ(e,ji.x,ji.y,ji.z)}toNonIndexed(){function t(o,l){let f=o.array,h=o.itemSize,p=o.normalized,x=new f.constructor(l.length*h),c=0,d=0;for(let m=0,u=l.length;m<u;m++){o.isInterleavedBufferAttribute?c=l[m]*o.data.stride+o.offset:c=l[m]*h;for(let g=0;g<h;g++)x[d++]=f[c++]}return new Je(x,h,p)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],f=t(l,i);e.setAttribute(o,f)}let r=this.morphAttributes;for(let o in r){let l=[],f=r[o];for(let h=0,p=f.length;h<p;h++){let x=f[h],c=t(x,i);l.push(c)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let f=a[o];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(t[f]=l[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let f=i[l];t.data.attributes[l]=f.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],h=[];for(let p=0,x=f.length;p<x;p++){let c=f[p];h.push(c.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let h=s[f];this.setAttribute(f,h.clone(e))}let r=t.morphAttributes;for(let f in r){let h=[],p=r[f];for(let x=0,c=p.length;x<c;x++)h.push(p[x].clone(e));this.morphAttributes[f]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let f=0,h=a.length;f<h;f++){let p=a[f];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nd=new k,Lg=new k,Dg=new ue,zi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nd.subVectors(i,e).cross(Lg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dg.getNormalMatrix(t),s=this.coplanarPoint(nd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ng=0,bs=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=va(),this.name="",this.type="Material",this.blending=ga,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wd,this.blendDst=vo,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new zi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _s=new k,id=new k,il=new k,sl=new k,Ja=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){id.copy(t).add(e).multiplyScalar(.5),il.copy(e).sub(t).normalize(),sl.copy(this.origin).sub(id);let r=t.distanceTo(e)*.5,a=-this.direction.dot(il),o=sl.dot(this.direction),l=-sl.dot(il),f=sl.lengthSq(),h=Math.abs(1-a*a),p,x,c,d;if(h>0)if(p=a*l-o,x=a*o-l,d=r*h,p>=0)if(x>=-d)if(x<=d){let m=1/h;p*=m,x*=m,c=p*(p+a*x+2*o)+x*(a*p+x+2*l)+f}else x=r,p=Math.max(0,-(a*x+o)),c=-p*p+x*(x+2*l)+f;else x=-r,p=Math.max(0,-(a*x+o)),c=-p*p+x*(x+2*l)+f;else x<=-d?(p=Math.max(0,-(-a*r+o)),x=p>0?-r:Math.min(Math.max(-r,-l),r),c=-p*p+x*(x+2*l)+f):x<=d?(p=0,x=Math.min(Math.max(-r,-l),r),c=x*(x+2*l)+f):(p=Math.max(0,-(a*r+o)),x=p>0?r:Math.min(Math.max(-r,-l),r),c=-p*p+x*(x+2*l)+f);else x=a>0?-r:r,p=Math.max(0,-(a*x+o)),c=-p*p+x*(x+2*l)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(id).addScaledVector(il,x),c}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let i=_s.dot(this.direction),s=_s.dot(_s)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,f=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,x=this.origin;return f>=0?(i=(t.min.x-x.x)*f,s=(t.max.x-x.x)*f):(i=(t.max.x-x.x)*f,s=(t.min.x-x.x)*f),h>=0?(r=(t.min.y-x.y)*h,a=(t.max.y-x.y)*h):(r=(t.max.y-x.y)*h,a=(t.min.y-x.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-x.z)*p,l=(t.max.z-x.z)*p):(o=(t.max.z-x.z)*p,l=(t.min.z-x.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,f=o.y,h=o.z,p=t.x-a.x,x=t.y-a.y,c=t.z-a.z,d=e.x-a.x,m=e.y-a.y,u=e.z-a.z,g=i.x-a.x,y=i.y-a.y,S=i.z-a.z,b=Math.abs(l),E=Math.abs(f),M=Math.abs(h),v,_,w,T,A,I,C,N,R,U,D,O;if(b>=E&&b>=M?(w=l,I=p,R=d,O=g,l>=0?(v=f,_=h,T=x,A=c,C=m,N=u,U=y,D=S):(v=h,_=f,T=c,A=x,C=u,N=m,U=S,D=y)):E>=M?(w=f,I=x,R=m,O=y,f>=0?(v=h,_=l,T=c,A=p,C=u,N=d,U=S,D=g):(v=l,_=h,T=p,A=c,C=d,N=u,U=g,D=S)):(w=h,I=c,R=u,O=S,h>=0?(v=l,_=f,T=p,A=x,C=d,N=m,U=g,D=y):(v=f,_=l,T=x,A=p,C=m,N=d,U=y,D=g)),w===0)return null;let z=v/w,H=_/w,V=1/w,Y=T-z*I,X=A-H*I,G=C-z*R,Z=N-H*R,J=U-z*O,W=D-H*O,$=J*Z-W*G,rt=Y*W-X*J,lt=G*X-Z*Y;if(s){if($<0||rt<0||lt<0)return null}else if(($<0||rt<0||lt<0)&&($>0||rt>0||lt>0))return null;let it=$+rt+lt;if(it===0)return null;let bt=V*($*I+rt*R+lt*O);return(it>0?bt<0:bt>0)?null:this.at(bt/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wu=new se,xr=new Ja,rl=new Ms,qu=new k,al=new k,ol=new k,ll=new k,Xu=new k,Yu=new k,$u=new k,cl=new vt,fl=new vt,dl=new vt,sd=new We,hl=new We,Zu=new k,ul=new k,Zt=class extends Vn{constructor(t=new ve,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){hl.setScalar(0);for(let f=0,h=a.length;f<h;f++){let p=l[f];p!==0&&(sd.fromBufferAttribute(a[f],e),o?hl.addScaledVector(sd,p):hl.addScaledVector(sd.sub(i),p))}i.add(hl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(r),xr.copy(t.ray).recast(t.near),!(rl.containsPoint(xr.origin)===!1&&(xr.intersectSphere(rl,qu)===null||xr.origin.distanceToSquared(qu)>(t.far-t.near)**2))&&(Wu.copy(r).invert(),xr.copy(t.ray).applyMatrix4(Wu),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,f=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,x=r.groups,c=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,m=x.length;d<m;d++){let u=x[d],g=a[u.materialIndex],y=Math.max(u.start,c.start),S=Math.min(o.count,Math.min(u.start+u.count,c.start+c.count));for(let b=y,E=S;b<E;b+=3){let M=o.getX(b),v=o.getX(b+1),_=o.getX(b+2);s=pl(this,g,t,i,f,h,p,M,v,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let d=Math.max(0,c.start),m=Math.min(o.count,c.start+c.count);for(let u=d,g=m;u<g;u+=3){let y=o.getX(u),S=o.getX(u+1),b=o.getX(u+2);s=pl(this,a,t,i,f,h,p,y,S,b),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,m=x.length;d<m;d++){let u=x[d],g=a[u.materialIndex],y=Math.max(u.start,c.start),S=Math.min(l.count,Math.min(u.start+u.count,c.start+c.count));for(let b=y,E=S;b<E;b+=3){let M=b,v=b+1,_=b+2;s=pl(this,g,t,i,f,h,p,M,v,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let d=Math.max(0,c.start),m=Math.min(l.count,c.start+c.count);for(let u=d,g=m;u<g;u+=3){let y=u,S=u+1,b=u+2;s=pl(this,a,t,i,f,h,p,y,S,b),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function Ug(n,t,e,i,s,r,a,o){let l;if(t.side===Wn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ys,o),l===null)return null;ul.copy(o),ul.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(ul);return f<e.near||f>e.far?null:{distance:f,point:ul.clone(),object:n}}function pl(n,t,e,i,s,r,a,o,l,f){n.getVertexAttribute("position",o,al),n.getVertexAttribute("position",l,ol),n.getVertexAttribute("position",f,ll);let h=Ug(n,t,e,i,al,ol,ll,Zu);if(h){let p=new k;Za.getBarycoord(Zu,al,ol,ll,p),s&&(n.getVertexAttribute("uv",o,cl),n.getVertexAttribute("uv",l,fl),n.getVertexAttribute("uv",f,dl),h.uv=new vt().addScaledVector(cl,p.x).addScaledVector(fl,p.y).addScaledVector(dl,p.z)),r&&(n.getVertexAttribute("uv1",o,cl),n.getVertexAttribute("uv1",l,fl),n.getVertexAttribute("uv1",f,dl),h.uv1=new vt().addScaledVector(cl,p.x).addScaledVector(fl,p.y).addScaledVector(dl,p.z)),a&&(n.getVertexAttribute("normal",o,Xu),n.getVertexAttribute("normal",l,Yu),n.getVertexAttribute("normal",f,$u),h.normal=new k().addScaledVector(Xu,p.x).addScaledVector(Yu,p.y).addScaledVector($u,p.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let x={a:o,b:l,c:f,normal:new k,materialIndex:0};Za.getNormal(al,ol,ll,x.normal),h.face=x,h.barycoord=p}return h}var Ss=class extends ii{constructor(t=null,e=1,i=1,s,r,a,o,l,f=hn,h=hn,p,x){super(null,a,o,l,f,h,s,r,p,x),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var da=class extends Je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qr=new se,Ju=new se,ml=[],ju=new ns,Fg=new se,Fa=new Zt,Oa=new Ms,_n=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ns),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),ju.copy(t.boundingBox).applyMatrix4(Qr),this.boundingBox.union(ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),Oa.copy(t.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(i),t.ray.intersectsSphere(Oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),Ju.multiplyMatrices(i,Qr),Fa.matrixWorld=Ju,Fa.raycast(t,ml);for(let a=0,o=ml.length;a<o;a++){let l=ml[a];l.instanceId=r,l.object=this,e.push(l)}ml.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(s*this.count),s,this.count,pc,ai));let r=this.morphTexture.source.data.data,a=0;for(let f=0;f<i.length;f++)a+=i[f];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vr=new Ms,Og=new vt(.5,.5),gl=new k,Hs=class{constructor(t=new zi,e=new zi,i=new zi,s=new zi,r=new zi,a=new zi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],f=r[3],h=r[4],p=r[5],x=r[6],c=r[7],d=r[8],m=r[9],u=r[10],g=r[11],y=r[12],S=r[13],b=r[14],E=r[15];if(s[0].setComponents(f-a,c-h,g-d,E-y).normalize(),s[1].setComponents(f+a,c+h,g+d,E+y).normalize(),s[2].setComponents(f+o,c+p,g+m,E+S).normalize(),s[3].setComponents(f-o,c-p,g-m,E-S).normalize(),i)s[4].setComponents(l,x,u,b).normalize(),s[5].setComponents(f-l,c-x,g-u,E-b).normalize();else if(s[4].setComponents(f-l,c-x,g-u,E-b).normalize(),e===Ei)s[5].setComponents(f+l,c+x,g+u,E+b).normalize();else if(e===ra)s[5].setComponents(l,x,u,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(t){vr.center.set(0,0,0);let e=Og.distanceTo(t.center);return vr.radius=.7071067811865476+e,vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(gl.x=s.normal.x>0?t.max.x:t.min.x,gl.y=s.normal.y>0?t.max.y:t.min.y,gl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ku=new se,Bl=class n{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ku.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Hs),i[s].setFromProjectionMatrix(Ku,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var kl=class extends bs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qu=new se,ud=new Ja,xl=new Ms,vl=new k,Bi=class extends Vn{constructor(t=new ve,e=new kl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,t.ray.intersectsSphere(xl)===!1)return;Qu.copy(s).invert(),ud.copy(t.ray).applyMatrix4(Qu);let o=r/s.getMaxScaleOnAxis(),l=o*o,f=i.index,p=i.attributes.position;if(f!==null){let x=Math.max(0,a.start),c=Math.min(f.count,a.start+a.count);for(let d=x,m=c;d<m;d++){let u=f.getX(d);vl.fromBufferAttribute(p,u),tp(vl,u,l,s,t,e,this)}}else{let x=Math.max(0,a.start),c=Math.min(p.count,a.start+a.count);for(let d=x,m=c;d<m;d++)vl.fromBufferAttribute(p,d),tp(vl,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function tp(n,t,e,i,s,r,a){let o=ud.distanceSqToPoint(n);if(o<e){let l=new k;ud.closestPointToPoint(n,l),l.applyMatrix4(i);let f=s.ray.origin.distanceTo(l);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ja=class extends ii{constructor(t=[],e=Rs,i,s,r,a,o,l,f,h){super(t,e,i,s,r,a,o,l,f,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ka=class extends ii{constructor(t,e,i,s,r,a,o,l,f){super(t,e,i,s,r,a,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class extends ii{constructor(t,e,i=ki,s,r,a,o=hn,l=hn,f,h=Qi,p=1){if(h!==Qi&&h!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:p};super(x,s,r,a,o,l,h,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qa=class extends ws{constructor(t,e=ki,i=Rs,s,r,a=hn,o=hn,l,f=Qi){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,f),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},to=class extends ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ci=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],f=[],h=[],p=[],x=0,c=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,s,a,2),d("x","z","y",1,-1,t,i,-e,s,a,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(p,2));function d(m,u,g,y,S,b,E,M,v,_,w){let T=b/v,A=E/_,I=b/2,C=E/2,N=M/2,R=v+1,U=_+1,D=0,O=0,z=new k;for(let H=0;H<U;H++){let V=H*A-C;for(let Y=0;Y<R;Y++){let X=Y*T-I;z[m]=X*y,z[u]=V*S,z[g]=N,f.push(z.x,z.y,z.z),z[m]=0,z[u]=0,z[g]=M>0?1:-1,h.push(z.x,z.y,z.z),p.push(Y/v),p.push(1-H/_),D+=1}}for(let H=0;H<_;H++)for(let V=0;V<v;V++){let Y=x+V+R*H,X=x+V+R*(H+1),G=x+(V+1)+R*(H+1),Z=x+(V+1)+R*H;l.push(Y,X,Z),l.push(X,G,Z),O+=6}o.addGroup(c,O,w),c+=O,x+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},si=class n extends ve{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],f=[],h=e/2,p=Math.PI/2*t,x=e,c=2*p+x,d=i*2+r,m=s+1,u=new k,g=new k;for(let y=0;y<=d;y++){let S=0,b=0,E=0,M=0;if(y<=i){let w=y/i,T=w*Math.PI/2;b=-h-t*Math.cos(T),E=t*Math.sin(T),M=-t*Math.cos(T),S=w*p}else if(y<=i+r){let w=(y-i)/r;b=-h+w*e,E=t,M=0,S=p+w*x}else{let w=(y-i-r)/i,T=w*Math.PI/2;b=h+t*Math.sin(T),E=t*Math.cos(T),M=t*Math.sin(T),S=p+x+w*p}let v=Math.max(0,Math.min(1,S/c)),_=0;y===0?_=-.5/s:y===d&&(_=.5/s);for(let w=0;w<=s;w++){let T=w/s,A=T*Math.PI*2,I=Math.sin(A),C=Math.cos(A);g.x=-E*C,g.y=b,g.z=E*I,o.push(g.x,g.y,g.z),u.set(-E*C,M,E*I),u.normalize(),l.push(u.x,u.y,u.z),f.push(T+_,v)}if(y>0){let w=(y-1)*m;for(let T=0;T<s;T++){let A=w+T,I=w+T+1,C=y*m+T,N=y*m+T+1;a.push(A,I,C),a.push(I,N,C)}}}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},eo=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],f=new k,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,x=3;p<=e;p++,x+=3){let c=i+p/e*s;f.x=t*Math.cos(c),f.y=t*Math.sin(c),a.push(f.x,f.y,f.z),o.push(0,0,1),h.x=(a[x]/t+1)/2,h.y=(a[x+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gs=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let f=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],x=[],c=[],d=0,m=[],u=i/2,g=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(c,2));function y(){let b=new k,E=new k,M=0,v=(e-t)/i;for(let _=0;_<=r;_++){let w=[],T=_/r,A=T*(e-t)+t;for(let I=0;I<=s;I++){let C=I/s,N=C*l+o,R=Math.sin(N),U=Math.cos(N);E.x=A*R,E.y=-T*i+u,E.z=A*U,p.push(E.x,E.y,E.z),b.set(R,v,U).normalize(),x.push(b.x,b.y,b.z),c.push(C,1-T),w.push(d++)}m.push(w)}for(let _=0;_<s;_++)for(let w=0;w<r;w++){let T=m[w][_],A=m[w+1][_],I=m[w+1][_+1],C=m[w][_+1];(t>0||w!==0)&&(h.push(T,A,C),M+=3),(e>0||w!==r-1)&&(h.push(A,I,C),M+=3)}f.addGroup(g,M,0),g+=M}function S(b){let E=d,M=new vt,v=new k,_=0,w=b===!0?t:e,T=b===!0?1:-1;for(let I=1;I<=s;I++)p.push(0,u*T,0),x.push(0,T,0),c.push(.5,.5),d++;let A=d;for(let I=0;I<=s;I++){let N=I/s*l+o,R=Math.cos(N),U=Math.sin(N);v.x=w*U,v.y=u*T,v.z=w*R,p.push(v.x,v.y,v.z),x.push(0,T,0),M.x=R*.5+.5,M.y=U*.5*T+.5,c.push(M.x,M.y),d++}for(let I=0;I<s;I++){let C=E+I,N=A+I;b===!0?h.push(N,N+1,C):h.push(N+1,N,C),_+=3}f.addGroup(g,_,b===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Es=class n extends Gs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hl=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),f(i),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new k,b=new k,E=new k;for(let M=0;M<e.length;M+=3)c(e[M+0],S),c(e[M+1],b),c(e[M+2],E),l(S,b,E,y)}function l(y,S,b,E){let M=E+1,v=[];for(let _=0;_<=M;_++){v[_]=[];let w=y.clone().lerp(b,_/M),T=S.clone().lerp(b,_/M),A=M-_;for(let I=0;I<=A;I++)I===0&&_===M?v[_][I]=w:v[_][I]=w.clone().lerp(T,I/A)}for(let _=0;_<M;_++)for(let w=0;w<2*(M-_)-1;w++){let T=Math.floor(w/2);w%2===0?(x(v[_][T+1]),x(v[_+1][T]),x(v[_][T])):(x(v[_][T+1]),x(v[_+1][T+1]),x(v[_+1][T]))}}function f(y){let S=new k;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(y),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function h(){let y=new k;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let b=u(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(b,1-E)}d(),p()}function p(){for(let y=0;y<a.length;y+=6){let S=a[y+0],b=a[y+2],E=a[y+4],M=Math.max(S,b,E),v=Math.min(S,b,E);M>.9&&v<.1&&(S<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function x(y){r.push(y.x,y.y,y.z)}function c(y,S){let b=y*3;S.x=t[b+0],S.y=t[b+1],S.z=t[b+2]}function d(){let y=new k,S=new k,b=new k,E=new k,M=new vt,v=new vt,_=new vt;for(let w=0,T=0;w<r.length;w+=9,T+=6){y.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),M.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),_.set(a[T+4],a[T+5]),E.copy(y).add(S).add(b).divideScalar(3);let A=u(E);m(M,T+0,y,A),m(v,T+2,S,A),m(_,T+4,b,A)}}function m(y,S,b,E){E<0&&y.x===1&&(a[S]=y.x-1),b.x===0&&b.z===0&&(a[S]=E/2/Math.PI+.5)}function u(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,f;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),f=i[s]-a,f<0)o=s+1;else if(f>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],x=i[s+1]-h,c=(a-h)/x;return(s+c)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],a=[],o=new k,l=new se;for(let c=0;c<=t;c++){let d=c/t;s[c]=this.getTangentAt(d,new k)}r[0]=new k,a[0]=new k;let f=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),x=Math.abs(s[0].z);h<=f&&(f=h,i.set(1,0,0)),p<=f&&(f=p,i.set(0,1,0)),x<=f&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let c=1;c<=t;c++){if(r[c]=r[c-1].clone(),a[c]=a[c-1].clone(),o.crossVectors(s[c-1],s[c]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Ee(s[c-1].dot(s[c]),-1,1));r[c].applyMatrix4(l.makeRotationAxis(o,d))}a[c].crossVectors(s[c],r[c])}if(e===!0){let c=Math.acos(Ee(r[0].dot(r[t]),-1,1));c/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(c=-c);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],c*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ha=class extends xi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),f=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),x=l-this.aX,c=f-this.aY;l=x*h-c*p+this.aX,f=x*p+c*h+this.aY}return i.set(l,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gl=class extends ha{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $d(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,f){s(a,o,f*(o-r),f*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,f,h,p){let x=(a-r)/f-(o-r)/(f+h)+(o-a)/h,c=(o-a)/h-(l-a)/(h+p)+(l-o)/p;x*=h,c*=h,s(a,o,x,c)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ep=new k,np=new k,rd=new $d,ad=new $d,od=new $d,is=class extends xi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let f,h;this.closed||o>0?f=s[(o-1)%r]:(np.subVectors(s[0],s[1]).add(s[0]),f=np);let p=s[o%r],x=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ep),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,d=Math.pow(f.distanceToSquared(p),c),m=Math.pow(p.distanceToSquared(x),c),u=Math.pow(x.distanceToSquared(h),c);m<1e-4&&(m=1),d<1e-4&&(d=m),u<1e-4&&(u=m),rd.initNonuniformCatmullRom(f.x,p.x,x.x,h.x,d,m,u),ad.initNonuniformCatmullRom(f.y,p.y,x.y,h.y,d,m,u),od.initNonuniformCatmullRom(f.z,p.z,x.z,h.z,d,m,u)}else this.curveType==="catmullrom"&&(rd.initCatmullRom(f.x,p.x,x.x,h.x,this.tension),ad.initCatmullRom(f.y,p.y,x.y,h.y,this.tension),od.initCatmullRom(f.z,p.z,x.z,h.z,this.tension));return i.set(rd.calc(l),ad.calc(l),od.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ip(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function zg(n,t){let e=1-n;return e*e*t}function Bg(n,t){return 2*(1-n)*n*t}function kg(n,t){return n*n*t}function Ba(n,t,e,i){return zg(n,t)+Bg(n,e)+kg(n,i)}function Hg(n,t){let e=1-n;return e*e*e*t}function Gg(n,t){let e=1-n;return 3*e*e*n*t}function Vg(n,t){return 3*(1-n)*n*n*t}function Wg(n,t){return n*n*n*t}function ka(n,t,e,i,s){return Hg(n,t)+Gg(n,e)+Vg(n,i)+Wg(n,s)}var no=class extends xi{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ka(t,s.x,r.x,a.x,o.x),ka(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends xi{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ka(t,s.x,r.x,a.x,o.x),ka(t,s.y,r.y,a.y,o.y),ka(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},io=class extends xi{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends xi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends xi{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ba(t,s.x,r.x,a.x),Ba(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends xi{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ba(t,s.x,r.x,a.x),Ba(t,s.y,r.y,a.y),Ba(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],f=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(ip(o,l.x,f.x,h.x,p.x),ip(o,l.y,f.y,h.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},ql=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:is,CubicBezierCurve:no,CubicBezierCurve3:Vl,EllipseCurve:ha,LineCurve:io,LineCurve3:Wl,QuadraticBezierCurve:so,QuadraticBezierCurve3:ro,SplineCurve:ao}),Xl=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ql[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),f=l===0?0:1-a/l;return o.getPointAt(f,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let f=0;f<l.length;f++){let h=l[f];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ql[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Mr=class extends Xl{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new io(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new so(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new no(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ao(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let f=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+f,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let f=new ha(t,e,i,s,r,a,o,l);if(this.curves.length>0){let p=f.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(f);let h=f.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ri=class extends Mr{constructor(t){super(t),this.uuid=va(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Mr().fromJSON(s))}return this}};function qg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Jp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,f;if(i&&(r=Jg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,p=l;for(let x=e;x<s;x+=e){let c=n[x],d=n[x+1];c<o&&(o=c),d<l&&(l=d),c>h&&(h=c),d>p&&(p=d)}f=Math.max(h-o,p-l),f=f!==0?32767/f:0}return oo(r,a,e,o,l,f,0),a}function Jp(n,t,e,i,s){let r;if(s===o1(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=sp(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=sp(a/i|0,n[a],n[a+1],r);return r&&ua(r,r.next)&&(co(r),r=r.next),r}function br(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ua(e,e.next)||dn(e.prev,e,e.next)===0)){if(co(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function oo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&e1(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,f=n.next;if(r?Yg(n,i,s,r):Xg(n)){t.push(l.i,n.i,f.i),co(n),n=f.next,o=f.next;continue}if(n=f,n===o){a?a===1?(n=$g(br(n),t),oo(n,t,e,i,s,r,2)):a===2&&Zg(n,t,e,i,s,r):oo(br(n),t,e,i,s,r,1);break}}}function Xg(n){let t=n.prev,e=n,i=n.next;if(dn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,f=i.y,h=Math.min(s,r,a),p=Math.min(o,l,f),x=Math.max(s,r,a),c=Math.max(o,l,f),d=i.next;for(;d!==t;){if(d.x>=h&&d.x<=x&&d.y>=p&&d.y<=c&&za(s,o,r,l,a,f,d.x,d.y)&&dn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Yg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(dn(s,r,a)>=0)return!1;let o=s.x,l=r.x,f=a.x,h=s.y,p=r.y,x=a.y,c=Math.min(o,l,f),d=Math.min(h,p,x),m=Math.max(o,l,f),u=Math.max(h,p,x),g=pd(c,d,t,e,i),y=pd(m,u,t,e,i),S=n.prevZ,b=n.nextZ;for(;S&&S.z>=g&&b&&b.z<=y;){if(S.x>=c&&S.x<=m&&S.y>=d&&S.y<=u&&S!==s&&S!==a&&za(o,h,l,p,f,x,S.x,S.y)&&dn(S.prev,S,S.next)>=0||(S=S.prevZ,b.x>=c&&b.x<=m&&b.y>=d&&b.y<=u&&b!==s&&b!==a&&za(o,h,l,p,f,x,b.x,b.y)&&dn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;S&&S.z>=g;){if(S.x>=c&&S.x<=m&&S.y>=d&&S.y<=u&&S!==s&&S!==a&&za(o,h,l,p,f,x,S.x,S.y)&&dn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;b&&b.z<=y;){if(b.x>=c&&b.x<=m&&b.y>=d&&b.y<=u&&b!==s&&b!==a&&za(o,h,l,p,f,x,b.x,b.y)&&dn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function $g(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ua(i,s)&&Kp(i,e,e.next,s)&&lo(i,s)&&lo(s,i)&&(t.push(i.i,e.i,s.i),co(e),co(e.next),e=n=s),e=e.next}while(e!==n);return br(e)}function Zg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&s1(a,o)){let l=Qp(a,o);a=br(a,a.next),l=br(l,l.next),oo(a,t,e,i,s,r,0),oo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Jg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,f=Jp(n,o,l,i,!1);f===f.next&&(f.steiner=!0),s.push(i1(f))}s.sort(jg);for(let r=0;r<s.length;r++)e=Kg(s[r],e);return e}function jg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Kg(n,t){let e=Qg(n,t);if(!e)return t;let i=Qp(e,n);return br(i,i.next),br(e,e.next)}function Qg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ua(n,e))return e;do{if(ua(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=i&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,f=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&jp(s<f?i:r,s,l,f,s<f?r:i,s,e.x,e.y)){let p=Math.abs(s-e.y)/(i-e.x);lo(e,n)&&(p<h||p===h&&(e.x>a.x||e.x===a.x&&t1(a,e)))&&(a=e,h=p)}e=e.next}while(e!==o);return a}function t1(n,t){return dn(n.prev,n,t.prev)<0&&dn(t.next,n,n.next)<0}function e1(n,t,e,i){let s=n;do s.z===0&&(s.z=pd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,n1(s)}function n1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let f=0;f<e&&(o++,a=a.nextZ,!!a);f++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function pd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function i1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function jp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function za(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&jp(n,t,e,i,s,r,a,o)}function s1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!r1(n,t)&&(lo(n,t)&&lo(t,n)&&a1(n,t)&&(dn(n.prev,n,t.prev)||dn(n,t.prev,t))||ua(n,t)&&dn(n.prev,n,n.next)>0&&dn(t.prev,t,t.next)>0)}function dn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ua(n,t){return n.x===t.x&&n.y===t.y}function Kp(n,t,e,i){let s=yl(dn(n,t,e)),r=yl(dn(n,t,i)),a=yl(dn(e,i,n)),o=yl(dn(e,i,t));return!!(s!==r&&a!==o||s===0&&_l(n,e,t)||r===0&&_l(n,i,t)||a===0&&_l(e,n,i)||o===0&&_l(e,t,i))}function _l(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function yl(n){return n>0?1:n<0?-1:0}function r1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Kp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function lo(n,t){return dn(n.prev,n,n.next)<0?dn(n,t,n.next)>=0&&dn(n,n.prev,t)>=0:dn(n,t,n.prev)<0||dn(n,n.next,t)<0}function a1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Qp(n,t){let e=md(n.i,n.x,n.y),i=md(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function sp(n,t,e,i){let s=md(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function co(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function md(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o1(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var gd=class{static triangulate(t,e,i=2){return qg(t,e,i)}},_r=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];rp(t),ap(i,t);let a=t.length;e.forEach(rp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ap(i,e[l]);let o=gd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function rp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ap(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var fi=class n extends ve{constructor(t=new ri([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let f=t[o];a(f)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){let l=[],f=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,x=e.bevelEnabled!==void 0?e.bevelEnabled:!0,c=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:c-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,u=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:l1,S,b=!1,E,M,v,_;if(g){S=g.getSpacedPoints(h),b=!0,x=!1;let et=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,et),M=new k,v=new k,_=new k}x||(u=0,c=0,d=0,m=0);let w=o.extractPoints(f),T=w.shape,A=w.holes;!_r.isClockWise(T)&&(T=T.reverse());for(let et=0,xt=A.length;et<xt;et++){let gt=A[et];_r.isClockWise(gt)&&(A[et]=gt.reverse())}function C(et){let gt=10000000000000001e-36,Ot=et[0];for(let At=1;At<=et.length;At++){let ge=At%et.length,te=et[ge],Re=te.x-Ot.x,Le=te.y-Ot.y,Be=Re*Re+Le*Le,K=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(Ot.x),Math.abs(Ot.y)),Tn=gt*K*K;if(Be<=Tn){et.splice(ge,1),At--;continue}Ot=te}}C(T),A.forEach(C);let N=A.length,R=T;for(let et=0;et<N;et++){let xt=A[et];T=T.concat(xt)}function U(et,xt,gt){return xt||oe("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(xt,gt)}let D=T.length;function O(et,xt,gt){let Ot,At,ge,te=et.x-xt.x,Re=et.y-xt.y,Le=gt.x-et.x,Be=gt.y-et.y,K=te*te+Re*Re,Tn=te*Be-Re*Le;if(Math.abs(Tn)>Number.EPSILON){let Ce=Math.sqrt(K),Qe=Math.sqrt(Le*Le+Be*Be),Rt=xt.x-Re/Ce,xn=xt.y+te/Ce,ae=gt.x-Be/Qe,de=gt.y+Le/Qe,B=((ae-Rt)*Be-(de-xn)*Le)/(te*Be-Re*Le);Ot=Rt+te*B-et.x,At=xn+Re*B-et.y;let P=Ot*Ot+At*At;if(P<=2)return new vt(Ot,At);ge=Math.sqrt(P/2)}else{let Ce=!1;te>Number.EPSILON?Le>Number.EPSILON&&(Ce=!0):te<-Number.EPSILON?Le<-Number.EPSILON&&(Ce=!0):Math.sign(Re)===Math.sign(Be)&&(Ce=!0),Ce?(Ot=-Re,At=te,ge=Math.sqrt(K)):(Ot=te,At=Re,ge=Math.sqrt(K/2))}return new vt(Ot/ge,At/ge)}let z=[];for(let et=0,xt=R.length,gt=xt-1,Ot=et+1;et<xt;et++,gt++,Ot++)gt===xt&&(gt=0),Ot===xt&&(Ot=0),z[et]=O(R[et],R[gt],R[Ot]);let H=[],V,Y=z.concat();for(let et=0,xt=N;et<xt;et++){let gt=A[et];V=[];for(let Ot=0,At=gt.length,ge=At-1,te=Ot+1;Ot<At;Ot++,ge++,te++)ge===At&&(ge=0),te===At&&(te=0),V[Ot]=O(gt[Ot],gt[ge],gt[te]);H.push(V),Y=Y.concat(V)}let X;if(u===0)X=_r.triangulateShape(R,A);else{let et=[],xt=[];for(let gt=0;gt<u;gt++){let Ot=gt/u,At=c*Math.cos(Ot*Math.PI/2),ge=d*Math.sin(Ot*Math.PI/2)+m;for(let te=0,Re=R.length;te<Re;te++){let Le=U(R[te],z[te],ge);rt(Le.x,Le.y,-At),Ot===0&&et.push(Le)}for(let te=0,Re=N;te<Re;te++){let Le=A[te];V=H[te];let Be=[];for(let K=0,Tn=Le.length;K<Tn;K++){let Ce=U(Le[K],V[K],ge);rt(Ce.x,Ce.y,-At),Ot===0&&Be.push(Ce)}Ot===0&&xt.push(Be)}}X=_r.triangulateShape(et,xt)}let G=X.length,Z=d+m;for(let et=0;et<D;et++){let xt=x?U(T[et],Y[et],Z):T[et];b?(v.copy(E.normals[0]).multiplyScalar(xt.x),M.copy(E.binormals[0]).multiplyScalar(xt.y),_.copy(S[0]).add(v).add(M),rt(_.x,_.y,_.z)):rt(xt.x,xt.y,0)}for(let et=1;et<=h;et++)for(let xt=0;xt<D;xt++){let gt=x?U(T[xt],Y[xt],Z):T[xt];b?(v.copy(E.normals[et]).multiplyScalar(gt.x),M.copy(E.binormals[et]).multiplyScalar(gt.y),_.copy(S[et]).add(v).add(M),rt(_.x,_.y,_.z)):rt(gt.x,gt.y,p/h*et)}for(let et=u-1;et>=0;et--){let xt=et/u,gt=c*Math.cos(xt*Math.PI/2),Ot=d*Math.sin(xt*Math.PI/2)+m;for(let At=0,ge=R.length;At<ge;At++){let te=U(R[At],z[At],Ot);rt(te.x,te.y,p+gt)}for(let At=0,ge=A.length;At<ge;At++){let te=A[At];V=H[At];for(let Re=0,Le=te.length;Re<Le;Re++){let Be=U(te[Re],V[Re],Ot);b?rt(Be.x,Be.y+S[h-1].y,S[h-1].x+gt):rt(Be.x,Be.y,p+gt)}}}J(),W();function J(){let et=s.length/3;if(x){let xt=0,gt=D*xt;for(let Ot=0;Ot<G;Ot++){let At=X[Ot];lt(At[2]+gt,At[1]+gt,At[0]+gt)}xt=h+u*2,gt=D*xt;for(let Ot=0;Ot<G;Ot++){let At=X[Ot];lt(At[0]+gt,At[1]+gt,At[2]+gt)}}else{for(let xt=0;xt<G;xt++){let gt=X[xt];lt(gt[2],gt[1],gt[0])}for(let xt=0;xt<G;xt++){let gt=X[xt];lt(gt[0]+D*h,gt[1]+D*h,gt[2]+D*h)}}i.addGroup(et,s.length/3-et,0)}function W(){let et=s.length/3,xt=0;$(R,xt),xt+=R.length;for(let gt=0,Ot=A.length;gt<Ot;gt++){let At=A[gt];$(At,xt),xt+=At.length}i.addGroup(et,s.length/3-et,1)}function $(et,xt){let gt=et.length;for(;--gt>=0;){let Ot=gt,At=gt-1;At<0&&(At=et.length-1);for(let ge=0,te=h+u*2;ge<te;ge++){let Re=D*ge,Le=D*(ge+1),Be=xt+Ot+Re,K=xt+At+Re,Tn=xt+At+Le,Ce=xt+Ot+Le;it(Be,K,Tn,Ce)}}}function rt(et,xt,gt){l.push(et),l.push(xt),l.push(gt)}function lt(et,xt,gt){bt(et),bt(xt),bt(gt);let Ot=s.length/3,At=y.generateTopUV(i,s,Ot-3,Ot-2,Ot-1);Ht(At[0]),Ht(At[1]),Ht(At[2])}function it(et,xt,gt,Ot){bt(et),bt(xt),bt(Ot),bt(xt),bt(gt),bt(Ot);let At=s.length/3,ge=y.generateSideWallUV(i,s,At-6,At-3,At-2,At-1);Ht(ge[0]),Ht(ge[1]),Ht(ge[3]),Ht(ge[1]),Ht(ge[2]),Ht(ge[3])}function bt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function Ht(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return c1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ql[s.type]().fromJSON(s)),new n(i,t.options)}},l1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],f=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(f,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],f=t[i*3],h=t[i*3+1],p=t[i*3+2],x=t[s*3],c=t[s*3+1],d=t[s*3+2],m=t[r*3],u=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-f)?[new vt(a,1-l),new vt(f,1-p),new vt(x,1-d),new vt(m,1-g)]:[new vt(o,1-l),new vt(h,1-p),new vt(c,1-d),new vt(u,1-g)]}};function c1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fo=class n extends Hl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ho=class n extends ve{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],f=[],h=1/e,p=new k,x=new vt,c=new k,d=new k,m=new k,u=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:u=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,c.x=g*1,c.y=-u,c.z=g*0,m.copy(c),c.normalize(),l.push(c.x,c.y,c.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:u=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,c.x=g*1,c.y=-u,c.z=g*0,d.copy(c),c.x+=m.x,c.y+=m.y,c.z+=m.z,c.normalize(),l.push(c.x,c.y,c.z),m.copy(d)}for(let y=0;y<=e;y++){let S=i+y*h*s,b=Math.sin(S),E=Math.cos(S);for(let M=0;M<=t.length-1;M++){p.x=t[M].x*b,p.y=t[M].y,p.z=t[M].x*E,a.push(p.x,p.y,p.z),x.x=y/e,x.y=M/(t.length-1),o.push(x.x,x.y);let v=l[3*M+0]*b,_=l[3*M+1],w=l[3*M+0]*E;f.push(v,_,w)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let b=S+y*t.length,E=b,M=b+t.length,v=b+t.length+1,_=b+1;r.push(E,M,_),r.push(v,_,M)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Oe=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),f=o+1,h=l+1,p=t/o,x=e/l,c=[],d=[],m=[],u=[];for(let g=0;g<h;g++){let y=g*x-a;for(let S=0;S<f;S++){let b=S*p-r;d.push(b,-y,0),m.push(0,0,1),u.push(S/o),u.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let S=y+f*g,b=y+f*(g+1),E=y+1+f*(g+1),M=y+1+f*g;c.push(S,b,M),c.push(b,E,M)}this.setIndex(c),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(m,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ts=class n extends ve{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],f=[],h=[],p=t,x=(e-t)/s,c=new k,d=new vt;for(let m=0;m<=s;m++){for(let u=0;u<=i;u++){let g=r+u/i*a;c.x=p*Math.cos(g),c.y=p*Math.sin(g),l.push(c.x,c.y,c.z),f.push(0,0,1),d.x=(c.x/e+1)/2,d.y=(c.y/e+1)/2,h.push(d.x,d.y)}p+=x}for(let m=0;m<s;m++){let u=m*(i+1);for(let g=0;g<i;g++){let y=g+u,S=y,b=y+i+1,E=y+i+2,M=y+1;o.push(S,b,M),o.push(b,E,M)}}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var pn=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),f=0,h=[],p=new k,x=new k,c=[],d=[],m=[],u=[];for(let g=0;g<=i;g++){let y=[],S=g/i,b=a+S*o,E=t*Math.cos(b),M=Math.sqrt(t*t-E*E),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let _=0;_<=e;_++){let w=_/e,T=s+w*r;p.x=-M*Math.cos(T),p.y=E,p.z=M*Math.sin(T),d.push(p.x,p.y,p.z),x.copy(p).normalize(),m.push(x.x,x.y,x.z),u.push(w+v,1-S),y.push(f++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let S=h[g][y+1],b=h[g][y],E=h[g+1][y],M=h[g+1][y+1];(g!==0||a>0)&&c.push(S,b,M),(g!==i-1||l<Math.PI)&&c.push(b,E,M)}this.setIndex(c),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(m,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ss=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],f=[],h=[],p=[],x=new k,c=new k,d=new k;for(let m=0;m<=i;m++){let u=a+m/i*o;for(let g=0;g<=s;g++){let y=g/s*r;c.x=(t+e*Math.cos(u))*Math.cos(y),c.y=(t+e*Math.cos(u))*Math.sin(y),c.z=e*Math.sin(u),f.push(c.x,c.y,c.z),x.x=t*Math.cos(y),x.y=t*Math.sin(y),d.subVectors(c,x).normalize(),h.push(d.x,d.y,d.z),p.push(g/s),p.push(m/i)}}for(let m=1;m<=i;m++)for(let u=1;u<=s;u++){let g=(s+1)*m+u-1,y=(s+1)*(m-1)+u-1,S=(s+1)*(m-1)+u,b=(s+1)*m+u;l.push(g,y,b),l.push(y,S,b)}this.setIndex(l),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var uo=class n extends ve{constructor(t=new ro(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,f=new vt,h=new k,p=[],x=[],c=[],d=[];m(),this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(c,2));function m(){for(let S=0;S<e;S++)u(S);u(r===!1?e:0),y(),g()}function u(S){h=t.getPointAt(S/e,h);let b=a.normals[S],E=a.binormals[S];for(let M=0;M<=s;M++){let v=M/s*Math.PI*2,_=Math.sin(v),w=-Math.cos(v);l.x=w*b.x+_*E.x,l.y=w*b.y+_*E.y,l.z=w*b.z+_*E.z,l.normalize(),x.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let b=1;b<=s;b++){let E=(s+1)*(S-1)+(b-1),M=(s+1)*S+(b-1),v=(s+1)*S+b,_=(s+1)*(S-1)+b;d.push(E,M,_),d.push(M,v,_)}}function y(){for(let S=0;S<=e;S++)for(let b=0;b<=s;b++)f.x=S/e,f.y=b/s,c.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ql[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(op(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(op(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Kn(n){let t={};for(let e=0;e<n.length;e++){let i=Cr(n[e]);for(let s in i)t[s]=i[s]}return t}function op(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function f1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var t0={clone:Cr,merge:Kn},d1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d1,this.fragmentShader=h1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cr(t.uniforms),this.uniformsGroups=f1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new We().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yl=class extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},me=class extends bs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},jn=class extends me{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var $l=class extends bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ta(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ml(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fd,endingEnd:fd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dd:r=t,o=2*e-i;break;case hd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case dd:a=t,l=2*i-e;break;case hd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let f=(i-e)*.5,h=this.valueSize;this._weightPrev=f/(e-o),this._weightNext=f/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,f=l-o,h=this._offsetPrev,p=this._offsetNext,x=this._weightPrev,c=this._weightNext,d=(i-e)/(s-e),m=d*d,u=m*d,g=-x*u+2*x*m-x*d,y=(1+x)*u+(-1.5-2*x)*m+(-.5+x)*d+1,S=(-1-c)*u+(1.5+c)*m+.5*d,b=c*u-c*m;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+y*a[f+E]+S*a[l+E]+b*a[p+E];return r}},jl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,f=l-o,h=(i-e)/(s-e),p=1-h;for(let x=0;x!==o;++x)r[x]=a[f+x]*p+a[l+x]*h;return r}},Kl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ql=class extends Vs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,f=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(i-e)/(s-e),m=1-d;for(let u=0;u!==o;++u)r[u]=a[f+u]*m+a[l+u]*d;return r}let x=o*2,c=t-1;for(let d=0;d!==o;++d){let m=a[f+d],u=a[l+d],g=c*x+d*2,y=p[g],S=p[g+1],b=t*x+d*2,E=h[b],M=h[b+1],v=p1(i,e,y,E,s);r[d]=e0(v,m,S,M,u)}return r}};function e0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function u1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function p1(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=e0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=u1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ml(t.settings)&&(i.settings={inTangents:ta(t.settings.inTangents,Array),outTangents:ta(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ha:e=this.InterpolantFactoryMethodDiscrete;break;case Ul:e=this.InterpolantFactoryMethodLinear;break;case El:e=this.InterpolantFactoryMethodSmooth;break;case cd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ce("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return El;case this.InterpolantFactoryMethodBezier:return cd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ml(this.settings)&&(lp(this.settings.inTangents,t),lp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ml(this.settings)&&(cp(this.settings.inTangents,t),cp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&pg(s))for(let o=0,l=s.length;o!==l;++o){let f=s[o];if(isNaN(f)){oe("KeyframeTrack: Value is not a valid number.",this,o,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===El,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,f=t[o],h=t[o+1];if(f!==h&&(o!==1||f!==t[0]))if(s)l=!0;else{let p=o*i,x=p-i,c=p+i;for(let d=0;d!==i;++d){let m=e[p+d];if(m!==e[x+d]||m!==e[c+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*i,x=a*i;for(let c=0;c!==i;++c)e[x+c]=e[p+c]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,f=0;f!==i;++f)e[l+f]=e[o+f];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ml(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function cp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=Ul;var Ws=class extends vi{constructor(t,e,i){super(t,e,i)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ha;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends vi{constructor(t,e,i,s){super(t,e,i,s)}};tc.prototype.ValueTypeName="color";var ec=class extends vi{constructor(t,e,i,s){super(t,e,i,s)}};ec.prototype.ValueTypeName="number";var nc=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),f=t*o;for(let h=f+o;f!==h;f+=4)Te.slerpFlat(r,0,a,f-o,a,f,l);return r}},po=class extends vi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends vi{constructor(t,e,i){super(t,e,i)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Ha;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends vi{constructor(t,e,i,s){super(t,e,i,s)}};ic.prototype.ValueTypeName="vector";var sc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return f.push(h,p),this},this.removeHandler=function(h){let p=f.indexOf(h);return p!==-1&&f.splice(p,2),this},this.getHandler=function(h){for(let p=0,x=f.length;p<x;p+=2){let c=f[p],d=f[p+1];if(c.global&&(c.lastIndex=0),c.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},n0=new sc,rc=class{constructor(t){this.manager=t!==void 0?t:n0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=class extends Vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sr=class extends pa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ld=new se,fp=new k,dp=new k,mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(fp),dp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ld,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,f=s?s.y/r.y:0;t.coordinateSystem===ra||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+f,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+f,0,0,.5,.5,0,0,0,1),e.multiply(ld)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bl=new k,Sl=new Te,Ki=new k,wr=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bl,Sl,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,Sl,Ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(bl,Sl,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,Sl,Ki.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ks=new k,hp=new vt,up=new vt,Bn=class extends wr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ff*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(Ff*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,hp,up),e.subVectors(up,hp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ff*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,f=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/f,s*=a.width/l,i*=a.height/f}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xd=class extends mo{constructor(){super(new Bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=qa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},go=class extends pa{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new xd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var xo=class extends wr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,a=r+f*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vd=class extends mo{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new vd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ea=-90,na=1,Xs=class extends Vn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(ea,na,t,e);s.layers=this.layers,this.add(s);let r=new Bn(ea,na,t,e);r.layers=this.layers,this.add(r);let a=new Bn(ea,na,t,e);a.layers=this.layers,this.add(a);let o=new Bn(ea,na,t,e);o.layers=this.layers,this.add(o);let l=new Bn(ea,na,t,e);l.layers=this.layers,this.add(l);let f=new Bn(ea,na,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let f of e)this.remove(f);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,f,h]=this.children,p=t.getRenderTarget(),x=t.getActiveCubeFace(),c=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=m,t.setRenderTarget(i,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,x,c),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},ac=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jd="\\[\\]\\.:\\/",m1=new RegExp("["+Jd+"]","g"),jd="[^"+Jd+"]",g1="[^"+Jd.replace("\\.","")+"]",x1=/((?:WC+[\/:])*)/.source.replace("WC",jd),v1=/(WCOD+)?/.source.replace("WCOD",g1),_1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jd),y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jd),M1=new RegExp("^"+x1+v1+_1+y1+"$"),b1=["material","materials","bones","map"],wl=["__proto__","constructor","prototype"],_d=class{constructor(t,e,i){let s=i||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},on=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(m1,"")}static parseTrackName(t){let e=M1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);b1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(wl.includes(i)||wl.includes(e.objectIndex)||wl.includes(s)||wl.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===f){f=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let a=t[s];if(a===void 0){let f=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=_d;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);var ih=class ih{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ih.prototype.isMatrix2=!0;var yd=ih;function Kd(n,t,e,i){let s=S1(i);switch(e){case Bd:return n*t;case pc:return n*t/s.components*s.byteLength;case mc:return n*t/s.components*s.byteLength;case Zs:return n*t*2/s.components*s.byteLength;case gc:return n*t*2/s.components*s.byteLength;case kd:return n*t*3/s.components*s.byteLength;case Hi:return n*t*4/s.components*s.byteLength;case xc:return n*t*4/s.components*s.byteLength;case Mo:case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case So:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _c:case Mc:return Math.max(n,16)*Math.max(t,8)/4;case vc:case yc:return Math.max(n,8)*Math.max(t,8)/2;case bc:case Sc:case Ec:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wc:case Eo:case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Vc:case Wc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case To:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S1(n){switch(n){case di:case Ud:return{byteLength:1,components:1};case xa:case Fd:case kn:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case ki:case dc:case ai:return{byteLength:4,components:1};case Od:case zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function w0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function I1(n){let t=new WeakMap;function e(l,f){let h=l.array,p=l.usage,x=h.byteLength,c=n.createBuffer();n.bindBuffer(f,c),n.bufferData(f,h,p),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:x}}function i(l,f,h){let p=f.array,x=f.updateRanges;if(n.bindBuffer(h,l),x.length===0)n.bufferSubData(h,0,p);else{x.sort(s);let c=0;for(let d=1;d<x.length;d++){let m=x[c],u=x[d];u.start<=m.start+m.count+1?m.count=Math.max(m.count,u.start+u.count-m.start):(++c,x[c]=u)}x.length=c+1;for(let d=0,m=x.length;d<m;d++){let u=x[d];n.bufferSubData(h,u.start*p.BYTES_PER_ELEMENT,p,u.start,u.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(l,f){return l.start-f.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=t.get(l);f&&(n.deleteBuffer(f.buffer),t.delete(l))}function o(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,f));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,f),h.version=l.version}}return{get:r,remove:a,update:o}}var L1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D1=`#ifdef USE_ALPHAHASH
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
#endif`,N1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z1=`#ifdef USE_AOMAP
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
#endif`,B1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k1=`#ifdef USE_BATCHING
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
#endif`,H1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q1=`#ifdef USE_IRIDESCENCE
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
#endif`,X1=`#ifdef USE_BUMPMAP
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
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e2=`#define PI 3.141592653589793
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
} // validated`,n2=`vec3 transformedNormal = objectNormal;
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
#endif`,i2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o2="gl_FragColor = linearToOutputTexel( gl_FragColor );",l2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c2=`#ifdef USE_ENVMAP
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
#endif`,f2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d2=`#ifdef USE_ENVMAP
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
#endif`,h2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u2=`#ifdef USE_ENVMAP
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
#endif`,p2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v2=`#ifdef USE_GRADIENTMAP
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
}`,_2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,S2=`#ifdef USE_ANISOTROPY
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
#endif`,w2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R2=`PhysicalMaterial material;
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
#endif`,C2=`uniform sampler2D dfgLUT;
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
}`,P2=`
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
#endif`,I2=`#if defined( RE_IndirectDiffuse )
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
#endif`,L2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,N2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H2=`#if defined( USE_POINTS_UV )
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
#endif`,G2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q2=`#if defined( USE_MORPHCOLORS )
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
#endif`,X2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y2=`#ifdef USE_MORPHTARGETS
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
#endif`,$2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gx=`float getShadowMask() {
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
}`,xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,Mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wx=`#ifndef saturate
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
#endif`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lx=`uniform sampler2D t2D;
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`uniform float backgroundBlurriness;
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
}`,Ux=`varying vec3 vWorldDirection;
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
}`,Ox=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,Bx=`#define DISTANCE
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
}`,kx=`#define DISTANCE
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
}`,Gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`uniform float scale;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Xx=`uniform vec3 diffuse;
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
}`,Yx=`#define LAMBERT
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
}`,$x=`#define LAMBERT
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
}`,Zx=`#define MATCAP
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
}`,Jx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Kx=`#define NORMAL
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
}`,Qx=`#define PHONG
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
}`,tv=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,cv=`uniform float rotation;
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
}`,fv=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:L1,alphahash_pars_fragment:D1,alphamap_fragment:N1,alphamap_pars_fragment:U1,alphatest_fragment:F1,alphatest_pars_fragment:O1,aomap_fragment:z1,aomap_pars_fragment:B1,batching_pars_vertex:k1,batching_vertex:H1,begin_vertex:G1,beginnormal_vertex:V1,bsdfs:W1,iridescence_fragment:q1,bumpmap_pars_fragment:X1,clipping_planes_fragment:Y1,clipping_planes_pars_fragment:$1,clipping_planes_pars_vertex:Z1,clipping_planes_vertex:J1,color_fragment:j1,color_pars_fragment:K1,color_pars_vertex:Q1,color_vertex:t2,common:e2,defaultnormal_vertex:n2,displacementmap_pars_vertex:i2,displacementmap_vertex:s2,emissivemap_fragment:r2,emissivemap_pars_fragment:a2,colorspace_fragment:o2,colorspace_pars_fragment:l2,envmap_fragment:c2,envmap_common_pars_fragment:f2,envmap_pars_fragment:d2,envmap_pars_vertex:h2,envmap_physical_pars_fragment:S2,envmap_vertex:u2,fog_vertex:p2,fog_pars_vertex:m2,fog_fragment:g2,fog_pars_fragment:x2,gradientmap_pars_fragment:v2,lightmap_pars_fragment:_2,lights_lambert_fragment:y2,lights_lambert_pars_fragment:M2,lights_pars_begin:b2,lights_toon_fragment:w2,lights_toon_pars_fragment:E2,lights_phong_fragment:T2,lights_phong_pars_fragment:A2,lights_physical_fragment:R2,lights_physical_pars_fragment:C2,lights_fragment_begin:P2,lights_fragment_maps:I2,lights_fragment_end:L2,lightprobes_pars_fragment:D2,logdepthbuf_fragment:N2,logdepthbuf_pars_fragment:U2,logdepthbuf_pars_vertex:F2,logdepthbuf_vertex:O2,map_fragment:z2,map_pars_fragment:B2,map_particle_fragment:k2,map_particle_pars_fragment:H2,metalnessmap_fragment:G2,metalnessmap_pars_fragment:V2,morphinstance_vertex:W2,morphcolor_vertex:q2,morphnormal_vertex:X2,morphtarget_pars_vertex:Y2,morphtarget_vertex:$2,normal_fragment_begin:Z2,normal_fragment_maps:J2,normal_pars_fragment:j2,normal_pars_vertex:K2,normal_vertex:Q2,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:ex,clearcoat_normal_fragment_maps:nx,clearcoat_pars_fragment:ix,iridescence_pars_fragment:sx,opaque_fragment:rx,packing:ax,premultiplied_alpha_fragment:ox,project_vertex:lx,dithering_fragment:cx,dithering_pars_fragment:fx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:ux,shadowmap_pars_vertex:px,shadowmap_vertex:mx,shadowmask_pars_fragment:gx,skinbase_vertex:xx,skinning_pars_vertex:vx,skinning_vertex:_x,skinnormal_vertex:yx,specularmap_fragment:Mx,specularmap_pars_fragment:bx,tonemapping_fragment:Sx,tonemapping_pars_fragment:wx,transmission_fragment:Ex,transmission_pars_fragment:Tx,uv_pars_fragment:Ax,uv_pars_vertex:Rx,uv_vertex:Cx,worldpos_vertex:Px,background_vert:Ix,background_frag:Lx,backgroundCube_vert:Dx,backgroundCube_frag:Nx,cube_vert:Ux,cube_frag:Fx,depth_vert:Ox,depth_frag:zx,distance_vert:Bx,distance_frag:kx,equirect_vert:Hx,equirect_frag:Gx,linedashed_vert:Vx,linedashed_frag:Wx,meshbasic_vert:qx,meshbasic_frag:Xx,meshlambert_vert:Yx,meshlambert_frag:$x,meshmatcap_vert:Zx,meshmatcap_frag:Jx,meshnormal_vert:jx,meshnormal_frag:Kx,meshphong_vert:Qx,meshphong_frag:tv,meshphysical_vert:ev,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:av,shadow_vert:ov,shadow_frag:lv,sprite_vert:cv,sprite_frag:fv},Pr=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:Tr});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=Nn),new Xs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Kc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new Zt(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Rs||t.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=s0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qc(n,t,e){return new Pr(n,{minFilter:Ri,generateMipmaps:t,type:kn,colorSpace:Ga,depthBuffer:e})}function Ma(n,t,e){return new Ue({name:n,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Wn,blending:Tr,depthTest:!1,depthWrite:!1})}function i0(n){return Ma(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function s0(n){return Ma(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dv=256,r0=256,hv=512,ah=class{constructor(t){this._cubeMapGenerator=new Kc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zc(6/r),16),dv),o=Math.min(2*a,r0),l=2/o,f=2/a,h=Math.max(Math.sqrt(Math.max(r*r-f*f/3-l*l/6,0)),.25*f);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Qc(a,!1,!1),i.texture.minFilter=Nn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=uv());let x=this._blurMaterial.uniforms;return x.envMap.value=p.texture,x.falloff.value=-.5/(h*h),x.level.value=Math.log2(p.width/o),x.sourceSize.value=o,x.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Rs||t.mapping===$s?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zc(s),r0),hv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function uv(){return Ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},os={basic:{uniforms:Kn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Kn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Kn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Kn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Kn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Kn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Kn([kt.points,kt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Kn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Kn([kt.common,kt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Kn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Kn([kt.sprite,kt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Kn([kt.common,kt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Kn([kt.lights,kt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};os.physical={uniforms:Kn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Jc={r:0,b:0,g:0},pv=new se,E0=new ue;E0.set(-1,0,0,0,1,0,0,0,1);function mv(n,t,e,i,s,r){let a=new Vt(0),o=s===!0?0:1,l,f,h=null,p=0,x=null,c=new WeakMap,d=null;function m(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Rs||v===$s||v===_o||v===yo)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=u(E):M=t.get(M)}return M}function u(E){let M=E.background,v=c.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},c.set(E,v));let _=E.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==_){let w=M.image;if(!(w&&(M.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;d===null&&(d=new ah(n)),v.renderTarget=d.fromTexture(M,_,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function g(E){let M=!1,v=m(E);v===null?S(a,o):v&&v.isColor&&(S(v,1),M=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(E,M){let v=m(M);v&&v.isCubeTexture?(f===void 0&&(f=new Zt(new ci(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Cr(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(_,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=v,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(pv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(E0),f.material.toneMapped=Ne.getTransfer(v.colorSpace)!==Ve,(h!==v||p!==v.version||x!==n.toneMapping)&&(f.material.needsUpdate=!0,h=v,p=v.version,x=n.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Zt(new Oe(2,2),new Ue({name:"BackgroundMaterial",uniforms:Cr(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(v.colorSpace)!==Ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||p!==v.version||x!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,p=v.version,x=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,M){E.getRGB(Jc,Zd(n)),e.buffers.color.setClear(Jc.r,Jc.g,Jc.b,M,r)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:g,addToRenderList:y,dispose:b}}function gv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=x(null),r=s,a=!1;function o(A,I,C,N,R){let U=!1,D=p(A,N,C,I);r!==D&&(r=D,f(r.object)),U=c(A,N,C,R),U&&d(A,N,C,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(A,I,C,N),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return n.createVertexArray()}function f(A){return n.bindVertexArray(A)}function h(A){return n.deleteVertexArray(A)}function p(A,I,C,N){let R=N.wireframe===!0,U=i[I.id];U===void 0&&(U={},i[I.id]=U);let D=A.isInstancedMesh===!0?A.id:0,O=U[D];O===void 0&&(O={},U[D]=O);let z=O[C.id];z===void 0&&(z={},O[C.id]=z);let H=z[R];return H===void 0&&(H=x(l()),z[R]=H),H}function x(A){let I=[],C=[],N=[];for(let R=0;R<e;R++)I[R]=0,C[R]=0,N[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:N,object:A,attributes:{},index:null}}function c(A,I,C,N){let R=r.attributes,U=I.attributes,D=0,O=C.getAttributes();for(let z in O)if(O[z].location>=0){let V=R[z],Y=U[z];if(Y===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),V===void 0||V.attribute!==Y||Y&&V.data!==Y.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function d(A,I,C,N){let R={},U=I.attributes,D=0,O=C.getAttributes();for(let z in O)if(O[z].location>=0){let V=U[z];V===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(V=A.instanceColor));let Y={};Y.attribute=V,V&&V.data&&(Y.data=V.data),R[z]=Y,D++}r.attributes=R,r.attributesNum=D,r.index=N}function m(){let A=r.newAttributes;for(let I=0,C=A.length;I<C;I++)A[I]=0}function u(A){g(A,0)}function g(A,I){let C=r.newAttributes,N=r.enabledAttributes,R=r.attributeDivisors;C[A]=1,N[A]===0&&(n.enableVertexAttribArray(A),N[A]=1),R[A]!==I&&(n.vertexAttribDivisor(A,I),R[A]=I)}function y(){let A=r.newAttributes,I=r.enabledAttributes;for(let C=0,N=I.length;C<N;C++)I[C]!==A[C]&&(n.disableVertexAttribArray(C),I[C]=0)}function S(A,I,C,N,R,U,D){D===!0?n.vertexAttribIPointer(A,I,C,R,U):n.vertexAttribPointer(A,I,C,N,R,U)}function b(A,I,C,N){m();let R=N.attributes,U=C.getAttributes(),D=I.defaultAttributeValues;for(let O in U){let z=U[O];if(z.location>=0){let H=R[O];if(H===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(H=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(H=A.instanceColor)),H!==void 0){let V=H.normalized,Y=H.itemSize,X=t.get(H);if(X===void 0)continue;let G=X.buffer,Z=X.type,J=X.bytesPerElement,W=Z===n.INT||Z===n.UNSIGNED_INT||H.gpuType===dc;if(H.isInterleavedBufferAttribute){let $=H.data,rt=$.isInterleavedBuffer===!0?$.stride:$.itemSize,lt=H.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let it=0;it<z.locationSize;it++)g(z.location+it,$.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let it=0;it<z.locationSize;it++)u(z.location+it);n.bindBuffer(n.ARRAY_BUFFER,G);for(let it=0;it<z.locationSize;it++)S(z.location+it,Y/z.locationSize,Z,V,rt*J,(lt+Y/z.locationSize*it)*J,W)}else{if(H.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)g(z.location+$,H.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let $=0;$<z.locationSize;$++)u(z.location+$);n.bindBuffer(n.ARRAY_BUFFER,G);for(let $=0;$<z.locationSize;$++)S(z.location+$,Y/z.locationSize,Z,V,Y*J,Y/z.locationSize*$*J,W)}}else if(D!==void 0){let V=D[O];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(z.location,V);break;case 3:n.vertexAttrib3fv(z.location,V);break;case 4:n.vertexAttrib4fv(z.location,V);break;default:n.vertexAttrib1fv(z.location,V)}}}}y()}function E(){w();for(let A in i){let I=i[A];for(let C in I){let N=I[C];for(let R in N){let U=N[R];for(let D in U)h(U[D].object),delete U[D];delete N[R]}}delete i[A]}}function M(A){if(i[A.id]===void 0)return;let I=i[A.id];for(let C in I){let N=I[C];for(let R in N){let U=N[R];for(let D in U)h(U[D].object),delete U[D];delete N[R]}}delete i[A.id]}function v(A){for(let I in i){let C=i[I];for(let N in C){let R=C[N];if(R[A.id]===void 0)continue;let U=R[A.id];for(let D in U)h(U[D].object),delete U[D];delete R[A.id]}}}function _(A){for(let I in i){let C=i[I],N=A.isInstancedMesh===!0?A.id:0,R=C[N];if(R!==void 0){for(let U in R){let D=R[U];for(let O in D)h(D[O].object),delete D[O];delete R[U]}delete C[N],Object.keys(C).length===0&&delete i[I]}}}function w(){T(),a=!0,r!==s&&(r=s,f(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:u,disableUnusedAttributes:y}}function xv(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function a(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),e.update(f,i,h))}function o(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let x=0;for(let c=0;c<h;c++)x+=f[c];e.update(x,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Hi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==di&&v!==ai&&!_&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",h=l(f);h!==f&&(ce("WebGLRenderer:",f,"not supported, using",h,"instead."),f=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let c=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:x,reversedDepthBuffer:p,maxTextures:c,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:u,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,maxSamples:E,samples:M}}function _v(n){let t=this,e=null,i=0,s=!1,r=!1,a=new zi,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){let c=p.length!==0||x||i!==0||s;return s=x,i=p.length,c},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,x){e=h(p,x,0)},this.setState=function(p,x,c){let d=p.clippingPlanes,m=p.clipIntersection,u=p.clipShadows,g=n.get(p);if(!s||d===null||d.length===0||r&&!u)r?h(null):f();else{let y=r?0:i,S=y*4,b=g.clippingState||null;l.value=b,b=h(d,x,S,c);for(let E=0;E!==S;++E)b[E]=e[E];g.clippingState=b,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function f(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,x,c,d){let m=p!==null?p.length:0,u=null;if(m!==0){if(u=l.value,d!==!0||u===null){let g=c+m*4,y=x.matrixWorldInverse;o.getNormalMatrix(y),(u===null||u.length<g)&&(u=new Float32Array(g));for(let S=0,b=c;S!==m;++S,b+=4)a.copy(p[S]).applyMatrix4(y,o),a.normal.toArray(u,b),u[b+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,u}}var a0=256,yv=3,Mv=20,T0=256,A0=16,bv=3,Sv=new k,wv=new Vt,ya=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Sv}=r,l=this._renderer;this._setSize(a);let f=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,x=l.autoClearColor,c=l.autoClearDepth,d=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(wv));let u=new Xs(i,s,h);return u.position.copy(o),u.update(l,t),l.autoClear=p,l.autoClearColor=x,l.autoClearDepth=c,l.autoClearStencil=d,t.background=m,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(a0,Zc(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===$s?this._setSize(t.image.length===0?a0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Qc(t,!1,!1),i=Math.log2(t)-yv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ev(),this._integrationMaterial=Tv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/A0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-bv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(T0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Av());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Ev(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${T0}u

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
	`)}function Tv(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:A0}},`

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
	`)}function Av(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Rv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(x,c=!1){return x==null?null:c?a(x):r(x)}function r(x){if(x&&x.isTexture){let c=x.mapping;if(c===_o||c===yo)if(t.has(x)){let d=t.get(x).texture;return o(d,x.mapping)}else{let d=x.image;if(d&&d.height>0){let m=new Pr(d.height);return m.fromEquirectangularTexture(n,x),t.set(x,m),x.addEventListener("dispose",f),o(m.texture,x.mapping)}else return null}}return x}function a(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let c=x.mapping,d=c===_o||c===yo,m=c===Rs||c===$s;if(d||m){let u=e.get(x),g=u!==void 0?u.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==g)return i===null&&(i=new ya(n)),u=d?i.fromEquirectangular(x,u):i.fromCubemap(x,u),u.texture.pmremVersion=x.pmremVersion,e.set(x,u),u.texture;if(u!==void 0)return u.texture;{let y=x.image;return d&&y&&y.height>0||m&&y&&l(y)?(i===null&&(i=new ya(n)),u=d?i.fromEquirectangular(x):i.fromCubemap(x),u.texture.pmremVersion=x.pmremVersion,e.set(x,u),x.addEventListener("dispose",h),u.texture):null}}}return x}function o(x,c){return c===_o?x.mapping=Rs:c===yo&&(x.mapping=$s),x}function l(x){let c=0,d=6;for(let m=0;m<d;m++)x[m]!==void 0&&c++;return c===d}function f(x){let c=x.target;c.removeEventListener("dispose",f);let d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function h(x){let c=x.target;c.removeEventListener("dispose",h);let d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Cv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ti("WebGLRenderer: "+i+" extension not supported."),s}}}function Pv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let u in d.attributes)t.remove(d.attributes[u]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let m=r.get(d);m&&(t.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function f(d,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),e.memory.geometries++),m}function h(d){let m=d.attributes;for(let u in m)t.update(m[u],n.ARRAY_BUFFER)}function p(d){let m=d.index,u=d.attributes.position,g=0;if(u===void 0)return;let y=m!==null?m.count:u.count-1,S=u.count>=65535?fa:ca,b=new S(Math.ceil(y/3)*6,1),E=b.array;if(m!==null){let v=m.array;g=m.version;for(let _=0,w=0;_<y;_+=3){let T=v[_+0],A=v[_+1],I=v[_+2];E[w++]=T,E[w++]=A,E[w++]=A,E[w++]=I,E[w++]=I,E[w++]=T}}else{g=u.version;for(let v=0,_=0;v<y;v+=3){let w=v+0,T=v+1,A=v+2;E[_++]=w,E[_++]=T,E[_++]=T,E[_++]=A,E[_++]=A,E[_++]=w}}b.version=g;let M=r.get(d);M&&t.remove(M),r.set(d,b)}function x(d){let m=r.get(d);if(m){let u=d.index;u!==null&&m.version<u.version&&p(d)}else p(d);return r.get(d)}function c(){for(let d in s){let m=s[d].deref();m!==void 0&&l(m)}}return{get:f,update:h,getWireframeAttribute:x,dispose:c}}function Iv(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,x){n.drawElements(i,x,r,p*a),e.update(x,i,1)}function f(p,x,c){c!==0&&(n.drawElementsInstanced(i,x,r,p*a,c),e.update(x,i,c))}function h(p,x,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,r,p,0,c);let m=0;for(let u=0;u<c;u++)m+=x[u];e.update(m,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=h}function Lv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Dv(n,t,e){let i=new WeakMap,s=new We;function r(a,o,l){let f=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,x=i.get(o);if(x===void 0||x.count!==p){let w=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",w)};x!==void 0&&x.texture.dispose();let c=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;c===!0&&(S=1),d===!0&&(S=2),m===!0&&(S=3);let b=o.attributes.position.count*S,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*E*4*p),v=new Xa(M,b,E,p);v.type=ai,v.needsUpdate=!0;let _=S*4;for(let T=0;T<p;T++){let A=u[T],I=g[T],C=y[T],N=b*E*4*T;for(let R=0;R<A.count;R++){let U=R*_;c===!0&&(s.fromBufferAttribute(A,R),M[N+U+0]=s.x,M[N+U+1]=s.y,M[N+U+2]=s.z,M[N+U+3]=0),d===!0&&(s.fromBufferAttribute(I,R),M[N+U+4]=s.x,M[N+U+5]=s.y,M[N+U+6]=s.z,M[N+U+7]=0),m===!0&&(s.fromBufferAttribute(C,R),M[N+U+8]=s.x,M[N+U+9]=s.y,M[N+U+10]=s.z,M[N+U+11]=C.itemSize===4?s.w:1)}}x={count:p,texture:v,size:new vt(b,E)},i.set(o,x),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let c=0;for(let m=0;m<f.length;m++)c+=f[m];let d=o.morphTargetsRelative?1:1-c;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",f)}l.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}return{update:r}}function Nv(n,t,e,i,s){let r=new WeakMap;function a(f){let h=s.render.frame,p=f.geometry,x=t.get(f,p);if(r.get(x)!==h&&(t.update(x),r.set(x,h)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),r.get(f)!==h&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),r.set(f,h))),f.isSkinnedMesh){let c=f.skeleton;r.get(c)!==h&&(c.update(),r.set(c,h))}return x}function o(){r=new WeakMap}function l(f){let h=f.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Uv={[Td]:"LINEAR_TONE_MAPPING",[Ad]:"REINHARD_TONE_MAPPING",[Rd]:"CINEON_TONE_MAPPING",[Cd]:"ACES_FILMIC_TONE_MAPPING",[Id]:"AGX_TONE_MAPPING",[Ld]:"NEUTRAL_TONE_MAPPING",[Pd]:"CUSTOM_TONE_MAPPING"};function Fv(n,t,e,i,s,r){let a=new Cn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,f=null,h=new ve;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let p=new Yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new Zt(h,p),c=new xo(-1,1,1,-1,0,1),d=null,m=null,u=!1,g,y=null,S=[],b=!1,E=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let _=0;_<S.length;_++){let w=S[_];w.setSize&&w.setSize(M,v)}},this.setEffects=function(M){S=M,b=S.length>0&&S[0].isRenderPass===!0;let v=a.width,_=a.height;S.length>0&&o===null&&(o=new Cn(v,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(v,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(T=>T.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&f===null&&(f=new ws(v,_),r===!0&&(f.format=rs,f.type=Rr)),a.dispose(),a.depthTexture=w?f:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let T=0;T<S.length;T++){let A=S[T];A.setSize&&A.setSize(v,_),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(f)}},this.begin=function(M,v){if(u||M.toneMapping===Ai&&S.length===0)return!1;if(y=v,v!==null){let _=v.width,w=v.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return b===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Ai,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,u=!0;let v=performance.now(),_=(v-E)/1e3;E=v;let w=a,T=o;for(let A=0;A<S.length;A++){let I=S[A];I.enabled!==!1&&(I.render(M,T,w,_),I.needsSwap!==!1&&(w=T,T=T===o?l:o))}if(d!==M.outputColorSpace||m!==M.toneMapping){d=M.outputColorSpace,m=M.toneMapping,p.defines={},Ne.getTransfer(d)===Ve&&(p.defines.SRGB_TRANSFER="");let A=Uv[m];A&&(p.defines[A]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(y),M.render(x,c),y=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f!==null&&f.dispose(),h.dispose(),p.dispose()}}var R0=new ii,C0=new ws(1,1),P0=new Qa(1),I0=new Xa,L0=new zl,D0=new ja,o0=[],l0=[],c0=new Float32Array(16),f0=new Float32Array(9),d0=new Float32Array(4);function ba(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=o0[s];if(r===void 0&&(r=new Float32Array(s),o0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ef(n,t){let e=l0[t];e===void 0&&(e=new Int32Array(t),l0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ov(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;n.uniform2fv(this.addr,t),Fn(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Un(e,t))return;n.uniform3fv(this.addr,t),Fn(e,t)}}function kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;n.uniform4fv(this.addr,t),Fn(e,t)}}function Hv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fn(e,t)}else{if(Un(e,i))return;d0.set(i),n.uniformMatrix2fv(this.addr,!1,d0),Fn(e,i)}}function Gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fn(e,t)}else{if(Un(e,i))return;f0.set(i),n.uniformMatrix3fv(this.addr,!1,f0),Fn(e,i)}}function Vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fn(e,t)}else{if(Un(e,i))return;c0.set(i),n.uniformMatrix4fv(this.addr,!1,c0),Fn(e,i)}}function Wv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;n.uniform2iv(this.addr,t),Fn(e,t)}}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;n.uniform3iv(this.addr,t),Fn(e,t)}}function Yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;n.uniform4iv(this.addr,t),Fn(e,t)}}function $v(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;n.uniform2uiv(this.addr,t),Fn(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;n.uniform3uiv(this.addr,t),Fn(e,t)}}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;n.uniform4uiv(this.addr,t),Fn(e,t)}}function nf(n){return n.version===0&&(n.compareFunction=Vd,n.needsUpdate=!0),n}function Kv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nf(C0):r=R0,e.setTexture2D(t||r,s)}function Qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||L0,s)}function t_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nf(P0):r=D0,e.setTextureCube(t||r,s)}function e_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||I0,s)}function n_(n){switch(n){case 5126:return Ov;case 35664:return zv;case 35665:return Bv;case 35666:return kv;case 35674:return Hv;case 35675:return Gv;case 35676:return Vv;case 5124:case 35670:return Wv;case 35667:case 35671:return qv;case 35668:case 35672:return Xv;case 35669:case 35673:return Yv;case 5125:return $v;case 36294:return Zv;case 36295:return Jv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function i_(n,t){n.uniform1fv(this.addr,t)}function s_(n,t){let e=ba(t,this.size,2);n.uniform2fv(this.addr,e)}function r_(n,t){let e=ba(t,this.size,3);n.uniform3fv(this.addr,e)}function a_(n,t){let e=ba(t,this.size,4);n.uniform4fv(this.addr,e)}function o_(n,t){let e=ba(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function l_(n,t){let e=ba(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function c_(n,t){let e=ba(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function f_(n,t){n.uniform1iv(this.addr,t)}function d_(n,t){n.uniform2iv(this.addr,t)}function h_(n,t){n.uniform3iv(this.addr,t)}function u_(n,t){n.uniform4iv(this.addr,t)}function p_(n,t){n.uniform1uiv(this.addr,t)}function m_(n,t){n.uniform2uiv(this.addr,t)}function g_(n,t){n.uniform3uiv(this.addr,t)}function x_(n,t){n.uniform4uiv(this.addr,t)}function v_(n,t,e){let i=this.cache,s=t.length,r=ef(e,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=nf(C0):a=R0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function __(n,t,e){let i=this.cache,s=t.length,r=ef(e,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||L0,r[a])}function y_(n,t,e){let i=this.cache,s=t.length,r=ef(e,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nf(P0):a=D0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function M_(n,t,e){let i=this.cache,s=t.length,r=ef(e,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||I0,r[a])}function b_(n){switch(n){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return M_}}var oh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}},lh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}},ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},sh=/(\w+)(\])?(\[|\.)?/g;function h0(n,t){n.seq.push(t),n.map[t.id]=t}function S_(n,t,e){let i=n.name,s=i.length;for(sh.lastIndex=0;;){let r=sh.exec(i),a=sh.lastIndex,o=r[1],l=r[2]==="]",f=r[3];if(l&&(o=o|0),f===void 0||f==="["&&a+2===s){h0(e,f===void 0?new oh(o,n,t):new lh(o,n,t));break}else{let p=e.map[o];p===void 0&&(p=new ch(o),h0(e,p)),e=p}}}var _a=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);S_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function u0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var w_=37297,E_=0;function T_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var p0=new ue;function A_(n){Ne._getMatrix(p0,Ne.workingColorSpace,n);let t=`mat3( ${p0.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(n)){case Va:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function m0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+T_(n.getShaderSource(t),o)}else return r}function R_(n,t){let e=A_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C_={[Td]:"Linear",[Ad]:"Reinhard",[Rd]:"Cineon",[Cd]:"ACESFilmic",[Id]:"AgX",[Ld]:"Neutral",[Pd]:"Custom"};function P_(n,t){let e=C_[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new k;function I_(){Ne.getLuminanceCoefficients(jc);let n=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function D_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function N_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ro(n){return n!==""}function g0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(n){return n.replace(U_,F_)}function F_(n,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fh(e)}var O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v0(n){return n.replace(O_,z_)}function z_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var B_={[Er]:"SHADOWMAP_TYPE_PCF",[ma]:"SHADOWMAP_TYPE_VSM"};function k_(n){return B_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H_={[$s]:"ENVMAP_MODE_REFRACTION"};function G_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":H_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V_={[Ed]:"ENVMAP_BLENDING_MULTIPLY",[Dp]:"ENVMAP_BLENDING_MIX",[Np]:"ENVMAP_BLENDING_ADD"};function W_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":V_[n.combine]||"ENVMAP_BLENDING_NONE"}function q_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=k_(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G_(e),p=W_(e),x=L_(e),c=D_(r),d=s.createProgram(),m,u,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c].filter(Ro).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c].filter(Ro).join(`
`),u.length>0&&(u+=`
`)):(m=[_0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),u=[_0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?ye.tonemapping_pars_fragment:"",e.toneMapping!==Ai?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,R_("linearToOutputTexel",e.outputColorSpace),I_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ro).join(`
`)),a=fh(a),a=g0(a,e),a=x0(a,e),o=fh(o),o=g0(o,e),o=x0(o,e),a=v0(a),o=v0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=g+m+a,S=g+u+o,b=u0(s,s.VERTEX_SHADER,y),E=u0(s,s.FRAGMENT_SHADER,S);s.attachShader(d,b),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(T){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(d)||"",I=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(E)||"",N=A.trim(),R=I.trim(),U=C.trim(),D=!0,O=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,b,E);else{let z=m0(s,b,"vertex"),H=m0(s,E,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+z+`
`+H)}else N!==""?ce("WebGLProgram: Program Info Log:",N):(R===""||U==="")&&(O=!1);O&&(T.diagnostics={runnable:D,programLog:N,vertexShader:{log:R,prefix:m},fragmentShader:{log:U,prefix:u}})}s.deleteShader(b),s.deleteShader(E),v=new _a(s,d),_=N_(s,d)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(d,w_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=E,this}var X_=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new hh(t),e.set(t,i)),i}},hh=class{constructor(t){this.id=X_++,this.code=t,this.usedTimes=0}};function Y_(n){return n===Zs||n===Eo||n===To}function $_(n,t,e,i,s,r){let a=new Ya,o=new dh,l=new Set,f=[],h=new Map,p=i.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(v){return l.add(v),v===0?"uv":`uv${v}`}function d(v,_,w,T,A,I){let C=T.fog,N=A.geometry,R=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=t.get(v.envMap||R,U),O=x[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&ce("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let H=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,V=H!==void 0?H.length:0,Y=0;N.morphAttributes.position!==void 0&&(Y=1),N.morphAttributes.normal!==void 0&&(Y=2),N.morphAttributes.color!==void 0&&(Y=3);let X,G,Z,J;if(O){let Bt=os[O];X=Bt.vertexShader,G=Bt.fragmentShader}else{X=v.vertexShader,G=v.fragmentShader;let Bt=o.getVertexShaderStage(v),we=o.getFragmentShaderStage(v);o.update(v,Bt,we),Z=Bt.id,J=we.id}let W=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),rt=A.isInstancedMesh===!0,lt=A.isBatchedMesh===!0,it=!!v.map,bt=!!v.matcap,Ht=!!D,et=Ht&&D.isPMREMTexture===!0,xt=!!v.aoMap,gt=!!v.lightMap,Ot=!!v.bumpMap&&v.wireframe===!1,At=!!v.normalMap,ge=!!v.displacementMap,te=!!v.emissiveMap,Re=!!v.metalnessMap,Le=!!v.roughnessMap,Be=v.anisotropy>0,K=v.clearcoat>0,Tn=v.diffuseRoughness>0,Ce=v.dispersion>0,Qe=v.retroreflectivity>0,Rt=v.iridescence>0,xn=v.sheen>0,ae=v.transmission>0,de=Be&&!!v.anisotropyMap,B=K&&!!v.clearcoatMap,P=K&&!!v.clearcoatNormalMap,Q=K&&!!v.clearcoatRoughnessMap,_t=Tn&&!!v.diffuseRoughnessMap,ht=Rt&&!!v.iridescenceMap,Ct=Rt&&!!v.iridescenceThicknessMap,Lt=xn&&!!v.sheenColorMap,ft=xn&&!!v.sheenRoughnessMap,dt=!!v.specularMap,Pt=!!v.specularColorMap,Xt=!!v.specularIntensityMap,q=ae&&!!v.transmissionMap,ct=ae&&!!v.thicknessMap,yt=!!v.gradientMap,Tt=!!v.alphaMap,Ut=v.alphaTest>0,zt=!!v.alphaHash,le=!!v.extensions,Mt=Ai;v.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let Me=et?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Qt={shaderID:O,shaderType:v.type,shaderName:v.name,vertexShader:X,fragmentShader:G,defines:v.defines,customVertexShaderID:Z,customFragmentShaderID:J,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:lt,batchingColor:lt&&A._colorsTexture!==null,instancing:rt,instancingColor:rt&&A.instanceColor!==null,instancingMorph:rt&&A.morphTexture!==null,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:it,matcap:bt,envMap:Ht,envMapMode:Ht&&D.mapping,envMapPMREM:et,envMapMaxLod:et?Me.length-1:null,envMapSize:et?Me[0].width:null,aoMap:xt,lightMap:gt,bumpMap:Ot,normalMap:At,displacementMap:ge,emissiveMap:te,normalMapObjectSpace:At&&v.normalMapType===Op,normalMapTangentSpace:At&&v.normalMapType===$c,packedNormalMap:At&&v.normalMapType===$c&&Y_(v.normalMap.format),metalnessMap:Re,roughnessMap:Le,anisotropy:Be,anisotropyMap:de,clearcoat:K,clearcoatMap:B,clearcoatNormalMap:P,clearcoatRoughnessMap:Q,diffuseRoughness:Tn,diffuseRoughnessMap:_t,dispersion:Ce,retroreflection:Qe,iridescence:Rt,iridescenceMap:ht,iridescenceThicknessMap:Ct,sheen:xn,sheenColorMap:Lt,sheenRoughnessMap:ft,specularMap:dt,specularColorMap:Pt,specularIntensityMap:Xt,transmission:ae,transmissionMap:q,thicknessMap:ct,gradientMap:yt,opaque:v.transparent===!1&&v.blending===ga&&v.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Ut,alphaHash:zt,combine:v.combine,mapUv:it&&c(v.map.channel),aoMapUv:xt&&c(v.aoMap.channel),lightMapUv:gt&&c(v.lightMap.channel),bumpMapUv:Ot&&c(v.bumpMap.channel),normalMapUv:At&&c(v.normalMap.channel),displacementMapUv:ge&&c(v.displacementMap.channel),emissiveMapUv:te&&c(v.emissiveMap.channel),metalnessMapUv:Re&&c(v.metalnessMap.channel),roughnessMapUv:Le&&c(v.roughnessMap.channel),anisotropyMapUv:de&&c(v.anisotropyMap.channel),clearcoatMapUv:B&&c(v.clearcoatMap.channel),clearcoatNormalMapUv:P&&c(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&c(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&c(v.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&c(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&c(v.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&c(v.sheenColorMap.channel),sheenRoughnessMapUv:ft&&c(v.sheenRoughnessMap.channel),specularMapUv:dt&&c(v.specularMap.channel),specularColorMapUv:Pt&&c(v.specularColorMap.channel),specularIntensityMapUv:Xt&&c(v.specularIntensityMap.channel),transmissionMapUv:q&&c(v.transmissionMap.channel),thicknessMapUv:ct&&c(v.thicknessMap.channel),alphaMapUv:Tt&&c(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(At||Be),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(it||Tt),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&At===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:$,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Y,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:it&&v.map.isVideoTexture===!0&&Ne.getTransfer(v.map.colorSpace)===Ve,decodeVideoTextureEmissive:te&&v.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(v.emissiveMap.colorSpace)===Ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===be,flipSided:v.side===Wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:le&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&v.extensions.multiDraw===!0||lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function m(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let w in v.defines)_.push(w),_.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(u(_,v),g(_,v)),_.push(v.customProgramCacheKey),_.join()}function u(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function g(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let _=x[v.type],w;if(_){let T=os[_];w=t0.clone(T.uniforms)}else w=v.uniforms;return w}function S(v,_){let w=h.get(_);return w!==void 0?++w.usedTimes:(w=new q_(n,_,v,s),f.push(w),h.set(_,w)),w}function b(v){if(--v.usedTimes===0){let _=f.indexOf(v);f[_]=f[f.length-1],f.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function M(){o.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:E,programs:f,dispose:M}}function Z_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function J_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function y0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function M0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(x){let c=0;return x.isInstancedMesh&&(c+=2),x.isSkinnedMesh&&(c+=1),c}function o(x,c,d,m,u,g){let y=n[t];return y===void 0?(y={id:x.id,object:x,geometry:c,material:d,materialVariant:a(x),groupOrder:m,renderOrder:x.renderOrder,z:u,group:g},n[t]=y):(y.id=x.id,y.object=x,y.geometry=c,y.material=d,y.materialVariant=a(x),y.groupOrder=m,y.renderOrder=x.renderOrder,y.z=u,y.group=g),t++,y}function l(x,c,d,m,u,g,y){y.reversedDepth===!0&&(u=-u);let S=o(x,c,d,m,u,g);d.transmission>0?i.push(S):d.transparent===!0?s.push(S):e.push(S)}function f(x,c,d,m,u,g){let y=o(x,c,d,m,u,g);d.transmission>0?i.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function h(x,c){e.length>1&&e.sort(x||J_),i.length>1&&i.sort(c||y0),s.length>1&&s.sort(c||y0)}function p(){for(let x=t,c=n.length;x<c;x++){let d=n[x];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:f,finish:p,sort:h}}function j_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new M0,n.set(i,[a])):s>=r.length?(a=new M0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function K_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Vt};break;case"SpotLight":e={position:new k,direction:new k,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Q_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ty=0;function ey(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ny(n){let t=new K_,e=Q_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new se,a=new se;function o(f){let h=0,p=0,x=0,c=0,d=0,m=0,u=0,g=0,y=0,S=0,b=0,E=0,M=0,v=0,_=0,w=0;f.sort(ey);for(let A=0,I=f.length;A<I;A++){let C=f[A],N=C.color,R=C.intensity,U=C.distance,D=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Zs?D=C.shadow.map.texture:D=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*R,p+=N.g*R,x+=N.b*R;else if(C.isSunLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,H=e.get(C);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[d]=H,i.sunShadowMap[d]=D;let V=z.getViewportCount();for(let Y=0;Y<V;Y++)i.sunShadowMatrix[m+Y]=z.getMatrix(Y),i.sunShadowCascade[m+Y]=z._cascadeData[Y];m+=V,d++}i.sun[c]=O,c++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,H=e.get(C);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,i.directionalShadow[u]=H,i.directionalShadowMap[u]=D,i.directionalShadowMatrix[u]=C.shadow.matrix,E++}i.directional[u]=O,u++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(N).multiplyScalar(R),O.distance=U,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[y]=O;let z=C.shadow;if(C.map&&(i.spotLightMap[_]=C.map,_++,z.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[y]=z.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,i.spotShadow[y]=H,i.spotShadowMap[y]=D,v++}y++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(N).multiplyScalar(R),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[S]=O,S++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let z=C.shadow,H=e.get(C);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,H.shadowCameraNear=z.camera.near,H.shadowCameraFar=z.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=C.shadow.matrix,M++}i.point[g]=O,g++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(R),O.groundColor.copy(C.groundColor).multiplyScalar(R),i.hemi[b]=O,b++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=x;let T=i.hash;(T.sunLength!==c||T.directionalLength!==u||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==S||T.hemiLength!==b||T.numSunShadows!==d||T.numDirectionalShadows!==E||T.numPointShadows!==M||T.numSpotShadows!==v||T.numSpotMaps!==_)&&(i.sun.length=c,i.directional.length=u,i.spot.length=y,i.rectArea.length=S,i.point.length=g,i.hemi.length=b,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,T.sunLength=c,T.directionalLength=u,T.pointLength=g,T.spotLength=y,T.rectAreaLength=S,T.hemiLength=b,T.numSunShadows=d,T.numDirectionalShadows=E,T.numPointShadows=M,T.numSpotShadows=v,T.numSpotMaps=_,i.version=ty++)}function l(f,h){let p=0,x=0,c=0,d=0,m=0,u=0,g=h.matrixWorldInverse;for(let y=0,S=f.length;y<S;y++){let b=f[y];if(b.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),p++}else if(b.isDirectionalLight){let E=i.directional[x];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),x++}else if(b.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let E=i.rectArea[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let E=i.point[c];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),c++}else if(b.isHemisphereLight){let E=i.hemi[u];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),u++}}}return{setup:o,setupView:l,state:i}}function b0(n){let t=new ny(n),e=[],i=[],s=[];function r(p){h.camera=p,e.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){i.push(p)}function l(){t.setup(e),s.sort((p,x)=>p.priority-x.priority||p.id-x.id)}function f(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o}}function iy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new b0(n),t.set(s,[o])):r>=a.length?(o=new b0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`,ay=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],oy=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],S0=new se,Ao=new k,rh=new k;function ly(n,t,e){let i=new Hs,s=new vt,r=new vt,a=new We,o=new $l,l=new Zl,f={},h=e.maxTextureSize,p={[Ys]:Wn,[Wn]:Ys,[be]:be},x=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),c=x.clone();c.defines.HORIZONTAL_PASS=1;let d=new ve;d.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Zt(d,x),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let g=this.type;this.render=function(M,v,_){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||M.length===0)return;this.type===gp&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let w=n.getRenderTarget(),T=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Tr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=g!==this.type;C&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(R=>R.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,R=M.length;N<R;N++){let U=M[N],D=U.shadow;if(D===void 0){ce("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let O=D.getFrameExtents();s.multiply(O),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,D.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=z,D.map===null||C===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ma){if(U.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Cn(s.x,s.y,{format:Zs,type:kn,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new ws(s.x,s.y,ai),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=Qi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=hn,D.map.depthTexture.magFilter=hn}else U.isPointLight?(D.map=new Pr(s.x),D.map.depthTexture=new Qa(s.x,ki)):(D.map=new Cn(s.x,s.y),D.map.depthTexture=new ws(s.x,s.y,ki)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=Qi,this.type===Er?(D.map.depthTexture.compareFunction=z?Gd:Hd,D.map.depthTexture.minFilter=Nn,D.map.depthTexture.magFilter=Nn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=hn,D.map.depthTexture.magFilter=hn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let H=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();U.isPointLight!==!0&&D.updateMatrices(U,_);let V=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:_.layers;for(let Y=0;Y<H;Y++){let X=D.getCamera(Y);if(U.isPointLight){let G=D.camera,Z=D.matrix,J=U.distance||G.far;J!==G.far&&(G.far=J,G.updateProjectionMatrix()),Ao.setFromMatrixPosition(U.matrixWorld),G.position.copy(Ao),rh.copy(G.position),rh.add(ay[Y]),G.up.copy(oy[Y]),G.lookAt(rh),G.updateMatrixWorld(),Z.makeTranslation(-Ao.x,-Ao.y,-Ao.z),S0.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),D._frustum.setFromProjectionMatrix(S0,G.coordinateSystem,G.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(D.map),n.clear());let G=D.getViewport(Y);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),I.viewport(a)}i=D.getFrustum(Y),b(v,_,X,U,V,this.type)}D.isPointLightShadow!==!0&&this.type===ma&&y(D,_),D.needsUpdate=!1}g=this.type,u.needsUpdate=!1,n.setRenderTarget(w,T,A)};function y(M,v){let _=t.update(m);x.defines.VSM_SAMPLES!==M.blurSamples&&(x.defines.VSM_SAMPLES=M.blurSamples,c.defines.VSM_SAMPLES=M.blurSamples,x.needsUpdate=!0,c.needsUpdate=!0),M.mapPass===null?M.mapPass=new Cn(s.x,s.y,{format:Zs,type:kn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),x.uniforms.shadow_pass.value=M.map.depthTexture,x.uniforms.resolution.value.set(M.map.width,M.map.height),x.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,_,x,m,null),c.uniforms.shadow_pass.value=M.mapPass.texture,c.uniforms.resolution.value.set(M.map.width,M.map.height),c.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,_,c,m,null)}function S(M,v,_,w){let T=null,A=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)T=A;else if(T=_.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=T.uuid,C=v.uuid,N=f[I];N===void 0&&(N={},f[I]=N);let R=N[C];R===void 0&&(R=T.clone(),N[C]=R,v.addEventListener("dispose",E)),T=R}if(T.visible=v.visible,T.wireframe=v.wireframe,w===ma?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:p[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=n.properties.get(T);I.light=_}return T}function b(M,v,_,w,T,A){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===ma)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let N=t.update(M),R=M.material;if(Array.isArray(R)){let U=N.groups;for(let D=0,O=U.length;D<O;D++){let z=U[D],H=R[z.materialIndex];if(H&&H.visible){let V=S(M,H,w,A);M.onBeforeShadow(n,M,v,_,N,V,z),n.renderBufferDirect(_,null,N,V,M,z),M.onAfterShadow(n,M,v,_,N,V,z)}}}else if(R.visible){let U=S(M,R,w,A);M.onBeforeShadow(n,M,v,_,N,U,null),n.renderBufferDirect(_,null,N,U,M,null),M.onAfterShadow(n,M,v,_,N,U,null)}}let C=M.children;for(let N=0,R=C.length;N<R;N++)b(C[N],v,_,w,T,A)}function E(M){M.target.removeEventListener("dispose",E);for(let _ in f){let w=f[_],T=M.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function cy(n,t){function e(){let q=!1,ct=new We,yt=null,Tt=new We(0,0,0,0);return{setMask:function(Ut){yt!==Ut&&!q&&(n.colorMask(Ut,Ut,Ut,Ut),yt=Ut)},setLocked:function(Ut){q=Ut},setClear:function(Ut,zt,le,Mt,Me){Me===!0&&(Ut*=Mt,zt*=Mt,le*=Mt),ct.set(Ut,zt,le,Mt),Tt.equals(ct)===!1&&(n.clearColor(Ut,zt,le,Mt),Tt.copy(ct))},reset:function(){q=!1,yt=null,Tt.set(-1,0,0,0)}}}function i(){let q=!1,ct=!1,yt=null,Tt=null,Ut=null;return{setReversed:function(zt){if(ct!==zt){let le=t.get("EXT_clip_control");zt?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),ct=zt;let Mt=Ut;Ut=null,this.setClear(Mt)}},getReversed:function(){return ct},setTest:function(zt){zt?$(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(zt){yt!==zt&&!q&&(n.depthMask(zt),yt=zt)},setFunc:function(zt){if(ct&&(zt=$p[zt]),Tt!==zt){switch(zt){case Al:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Cl:n.depthFunc(n.LESS);break;case sa:n.depthFunc(n.LEQUAL);break;case Pl:n.depthFunc(n.EQUAL);break;case Il:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=zt}},setLocked:function(zt){q=zt},setClear:function(zt){Ut!==zt&&(Ut=zt,ct&&(zt=1-zt),n.clearDepth(zt))},reset:function(){q=!1,yt=null,Tt=null,Ut=null,ct=!1}}}function s(){let q=!1,ct=null,yt=null,Tt=null,Ut=null,zt=null,le=null,Mt=null,Me=null;return{setTest:function(Qt){q||(Qt?$(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(Qt){ct!==Qt&&!q&&(n.stencilMask(Qt),ct=Qt)},setFunc:function(Qt,Bt,we){(yt!==Qt||Tt!==Bt||Ut!==we)&&(n.stencilFunc(Qt,Bt,we),yt=Qt,Tt=Bt,Ut=we)},setOp:function(Qt,Bt,we){(zt!==Qt||le!==Bt||Mt!==we)&&(n.stencilOp(Qt,Bt,we),zt=Qt,le=Bt,Mt=we)},setLocked:function(Qt){q=Qt},setClear:function(Qt){Me!==Qt&&(n.clearStencil(Qt),Me=Qt)},reset:function(){q=!1,ct=null,yt=null,Tt=null,Ut=null,zt=null,le=null,Mt=null,Me=null}}}let r=new e,a=new i,o=new s,l={},f=new WeakMap,h={},p={},x={},c=new WeakMap,d=[],m=null,u=!1,g=null,y=null,S=null,b=null,E=null,M=null,v=null,_=new Vt(0,0,0),w=0,T=!1,A=null,I=null,C=null,N=null,R=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=O>=2);let H=null,V={},Y=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),G=new We().fromArray(Y),Z=new We().fromArray(X);function J(q,ct,yt,Tt){let Ut=new Uint8Array(4),zt=n.createTexture();n.bindTexture(q,zt),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let le=0;le<yt;le++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,Ut):n.texImage2D(ct+le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ut);return zt}let W={};W[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(n.DEPTH_TEST),a.setFunc(sa),At(!1),ge(Md),$(n.CULL_FACE),gt(Tr);function $(q){h[q]!==!0&&(n.enable(q),h[q]=!0)}function rt(q){h[q]!==!1&&(n.disable(q),h[q]=!1)}function lt(q,ct){return q===n.FRAMEBUFFER?x[n.DRAW_FRAMEBUFFER]===ct&&x[n.READ_FRAMEBUFFER]===ct?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ct),x[n.DRAW_FRAMEBUFFER]=ct,x[n.READ_FRAMEBUFFER]=ct,!0):x[q]===ct?!1:(n.bindFramebuffer(q,ct),x[q]=ct,!0)}function it(q){return q===n.FRAMEBUFFER&&(q=n.DRAW_FRAMEBUFFER),x[q]||null}function bt(q,ct){let yt=d,Tt=!1;if(q){yt=c.get(ct),yt===void 0&&(yt=[],c.set(ct,yt));let Ut=q.textures;if(yt.length!==Ut.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let zt=0,le=Ut.length;zt<le;zt++)yt[zt]=n.COLOR_ATTACHMENT0+zt;yt.length=Ut.length,Tt=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(yt)}function Ht(q){return m!==q?(n.useProgram(q),m=q,!0):!1}let et={[Ar]:n.FUNC_ADD,[xp]:n.FUNC_SUBTRACT,[vp]:n.FUNC_REVERSE_SUBTRACT};et[_p]=n.MIN,et[yp]=n.MAX;let xt={[Mp]:n.ZERO,[cc]:n.ONE,[bp]:n.SRC_COLOR,[wd]:n.SRC_ALPHA,[Rp]:n.SRC_ALPHA_SATURATE,[Tp]:n.DST_COLOR,[wp]:n.DST_ALPHA,[Sp]:n.ONE_MINUS_SRC_COLOR,[vo]:n.ONE_MINUS_SRC_ALPHA,[Ap]:n.ONE_MINUS_DST_COLOR,[Ep]:n.ONE_MINUS_DST_ALPHA,[Cp]:n.CONSTANT_COLOR,[Pp]:n.ONE_MINUS_CONSTANT_COLOR,[Ip]:n.CONSTANT_ALPHA,[Lp]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(q,ct,yt,Tt,Ut,zt,le,Mt,Me,Qt){if(q===Tr){u===!0&&(rt(n.BLEND),u=!1);return}if(u===!1&&($(n.BLEND),u=!0),q!==lc){if(q!==g||Qt!==T){if((y!==Ar||E!==Ar)&&(n.blendEquation(n.FUNC_ADD),y=Ar,E=Ar),Qt)switch(q){case ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yn:n.blendFunc(n.ONE,n.ONE);break;case bd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:oe("WebGLState: Invalid blending: ",q);break}else switch(q){case ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bd:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sd:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",q);break}S=null,b=null,M=null,v=null,_.set(0,0,0),w=0,g=q,T=Qt}return}Ut=Ut||ct,zt=zt||yt,le=le||Tt,(ct!==y||Ut!==E)&&(n.blendEquationSeparate(et[ct],et[Ut]),y=ct,E=Ut),(yt!==S||Tt!==b||zt!==M||le!==v)&&(n.blendFuncSeparate(xt[yt],xt[Tt],xt[zt],xt[le]),S=yt,b=Tt,M=zt,v=le),(Mt.equals(_)===!1||Me!==w)&&(n.blendColor(Mt.r,Mt.g,Mt.b,Me),_.copy(Mt),w=Me),g=q,T=!1}function Ot(q,ct){q.side===be?rt(n.CULL_FACE):$(n.CULL_FACE);let yt=q.side===Wn;ct&&(yt=!yt),At(yt),q.blending===ga&&q.transparent===!1?gt(Tr):gt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Tt=q.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Re(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(q){A!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),A=q)}function ge(q){q!==pp?($(n.CULL_FACE),q!==I&&(q===Md?n.cullFace(n.BACK):q===mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),I=q}function te(q){q!==C&&(D&&n.lineWidth(q),C=q)}function Re(q,ct,yt){q?($(n.POLYGON_OFFSET_FILL),(N!==ct||R!==yt)&&(N=ct,R=yt,a.getReversed()&&(ct=-ct,yt=-yt),n.polygonOffset(ct,yt))):rt(n.POLYGON_OFFSET_FILL)}function Le(q){q?$(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function Be(q){q===void 0&&(q=n.TEXTURE0+U-1),H!==q&&(n.activeTexture(q),H=q)}function K(q,ct,yt){yt===void 0&&(H===null?yt=n.TEXTURE0+U-1:yt=H);let Tt=V[yt];Tt===void 0&&(Tt={type:void 0,texture:void 0},V[yt]=Tt),(Tt.type!==q||Tt.texture!==ct)&&(H!==yt&&(n.activeTexture(yt),H=yt),n.bindTexture(q,ct||W[q]),Tt.type=q,Tt.texture=ct)}function Tn(){let q=V[H];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Ce(){try{n.compressedTexImage2D(...arguments)}catch(q){oe("WebGLState:",q)}}function Qe(){try{n.compressedTexImage3D(...arguments)}catch(q){oe("WebGLState:",q)}}function Rt(){try{n.texSubImage2D(...arguments)}catch(q){oe("WebGLState:",q)}}function xn(){try{n.texSubImage3D(...arguments)}catch(q){oe("WebGLState:",q)}}function ae(){try{n.compressedTexSubImage2D(...arguments)}catch(q){oe("WebGLState:",q)}}function de(){try{n.compressedTexSubImage3D(...arguments)}catch(q){oe("WebGLState:",q)}}function B(){try{n.texStorage2D(...arguments)}catch(q){oe("WebGLState:",q)}}function P(){try{n.texStorage3D(...arguments)}catch(q){oe("WebGLState:",q)}}function Q(){try{n.texImage2D(...arguments)}catch(q){oe("WebGLState:",q)}}function _t(){try{n.texImage3D(...arguments)}catch(q){oe("WebGLState:",q)}}function ht(q){return p[q]!==void 0?p[q]:n.getParameter(q)}function Ct(q,ct){p[q]!==ct&&(n.pixelStorei(q,ct),p[q]=ct)}function Lt(q){G.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),G.copy(q))}function ft(q){Z.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),Z.copy(q))}function dt(q,ct){let yt=f.get(ct);yt===void 0&&(yt=new WeakMap,f.set(ct,yt));let Tt=yt.get(q);Tt===void 0&&(Tt=n.getUniformBlockIndex(ct,q.name),n.uniformBlockBinding(ct,Tt,Tt),yt.set(q,Tt))}function Pt(q,ct,yt){let Ut=f.get(ct).get(q);l[Ut]!==yt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ut,yt),l[Ut]=yt)}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},H=null,V={},x={},l={},c=new WeakMap,d=[],m=null,u=!1,g=null,y=null,S=null,b=null,E=null,M=null,v=null,_=new Vt(0,0,0),w=0,T=!1,A=null,I=null,C=null,N=null,R=null,G.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:rt,bindFramebuffer:lt,getBoundFramebuffer:it,drawBuffers:bt,useProgram:Ht,setBlending:gt,setMaterial:Ot,setFlipSided:At,setCullFace:ge,setLineWidth:te,setPolygonOffset:Re,setScissorTest:Le,activeTexture:Be,bindTexture:K,unbindTexture:Tn,compressedTexImage2D:Ce,compressedTexImage3D:Qe,texImage2D:Q,texImage3D:_t,pixelStorei:Ct,getParameter:ht,updateUBOMapping:dt,uniformBlockBinding:Pt,texStorage2D:B,texStorage3D:P,texSubImage2D:Rt,texSubImage3D:xn,compressedTexSubImage2D:ae,compressedTexSubImage3D:de,scissor:Lt,viewport:ft,reset:Xt}}function fy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new vt,h=new WeakMap,p=new Set,x,c=new WeakMap,d=new Set,m=new FinalizationRegistry(B=>d.delete(B)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,P){return u?new OffscreenCanvas(B,P):Wa("canvas")}function y(B,P,Q){let _t=1,ht=de(B);if((ht.width>Q||ht.height>Q)&&(_t=Q/Math.max(ht.width,ht.height)),_t<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Ct=Math.floor(_t*ht.width),Lt=Math.floor(_t*ht.height);x===void 0&&(x=g(Ct,Lt));let ft=P?g(Ct,Lt):x;return ft.width=Ct,ft.height=Lt,ft.getContext("2d").drawImage(B,0,0,Ct,Lt),ce("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Ct+"x"+Lt+")."),ft}else return"data"in B&&ce("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),B;return B}function S(B){return B.type===ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function b(B){n.generateMipmap(B)}function E(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(B,P,Q,_t,ht,Ct=!1){if(B!==null){if(n[B]!==void 0)return n[B];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Lt;_t&&(Lt=t.get("EXT_texture_norm16"),Lt||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=P;if(P===n.RED&&(Q===n.FLOAT&&(ft=n.R32F),Q===n.HALF_FLOAT&&(ft=n.R16F),Q===n.UNSIGNED_BYTE&&(ft=n.R8),Q===n.UNSIGNED_SHORT&&Lt&&(ft=Lt.R16_EXT),Q===n.SHORT&&Lt&&(ft=Lt.R16_SNORM_EXT)),P===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ft=n.R8UI),Q===n.UNSIGNED_SHORT&&(ft=n.R16UI),Q===n.UNSIGNED_INT&&(ft=n.R32UI),Q===n.BYTE&&(ft=n.R8I),Q===n.SHORT&&(ft=n.R16I),Q===n.INT&&(ft=n.R32I)),P===n.RG&&(Q===n.FLOAT&&(ft=n.RG32F),Q===n.HALF_FLOAT&&(ft=n.RG16F),Q===n.UNSIGNED_BYTE&&(ft=n.RG8),Q===n.UNSIGNED_SHORT&&Lt&&(ft=Lt.RG16_EXT),Q===n.SHORT&&Lt&&(ft=Lt.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ft=n.RG8UI),Q===n.UNSIGNED_SHORT&&(ft=n.RG16UI),Q===n.UNSIGNED_INT&&(ft=n.RG32UI),Q===n.BYTE&&(ft=n.RG8I),Q===n.SHORT&&(ft=n.RG16I),Q===n.INT&&(ft=n.RG32I)),P===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ft=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(ft=n.RGB16UI),Q===n.UNSIGNED_INT&&(ft=n.RGB32UI),Q===n.BYTE&&(ft=n.RGB8I),Q===n.SHORT&&(ft=n.RGB16I),Q===n.INT&&(ft=n.RGB32I)),P===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ft=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(ft=n.RGBA16UI),Q===n.UNSIGNED_INT&&(ft=n.RGBA32UI),Q===n.BYTE&&(ft=n.RGBA8I),Q===n.SHORT&&(ft=n.RGBA16I),Q===n.INT&&(ft=n.RGBA32I)),P===n.RGB&&(Q===n.UNSIGNED_SHORT&&Lt&&(ft=Lt.RGB16_EXT),Q===n.SHORT&&Lt&&(ft=Lt.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(ft=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ft=n.R11F_G11F_B10F)),P===n.RGBA){let dt=Ct?Va:Ne.getTransfer(ht);Q===n.FLOAT&&(ft=n.RGBA32F),Q===n.HALF_FLOAT&&(ft=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(ft=dt===Ve?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Lt&&(ft=Lt.RGBA16_EXT),Q===n.SHORT&&Lt&&(ft=Lt.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(ft=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(ft=n.RGB5_A1)}return(ft===n.R16F||ft===n.R32F||ft===n.RG16F||ft===n.RG32F||ft===n.RGBA16F||ft===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function v(B,P){let Q;return B?P===null||P===ki||P===Rr?Q=n.DEPTH24_STENCIL8:P===ai?Q=n.DEPTH32F_STENCIL8:P===xa&&(Q=n.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ki||P===Rr?Q=n.DEPTH_COMPONENT24:P===ai?Q=n.DEPTH_COMPONENT32F:P===xa&&(Q=n.DEPTH_COMPONENT16),Q}function _(B,P){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==hn&&B.minFilter!==Nn?Math.log2(Math.max(P.width,P.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?P.mipmaps.length:1}function w(B){let P=new WeakRef(B);i.get(B).__ref=P,d.add(P),m.register(B,P,P)}function T(B){let P=i.get(B).__ref;P!==void 0&&(d.delete(P),m.unregister(P))}function A(B){C(B.target)}function I(B){N(B.target)}function C(B){B.removeEventListener("dispose",A),T(B),U(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&p.delete(B)}function N(B){B.removeEventListener("dispose",I),T(B),O(B)}function R(){for(let B of d){let P=B.deref();P!==void 0&&(P.isRenderTarget===!0?N(P):C(P))}d.clear(),p.clear()}function U(B){let P=i.get(B);if(P.__webglInit===void 0)return;let Q=B.source,_t=c.get(Q);if(_t){let ht=_t[P.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&D(B),Object.keys(_t).length===0&&c.delete(Q)}i.remove(B)}function D(B){let P=i.get(B);n.deleteTexture(P.__webglTexture);let Q=B.source,_t=c.get(Q);delete _t[P.__cacheKey],a.memory.textures--}function O(B){let P=i.get(B);P.__depthDisposeCallback&&P.__depthDisposeCallback();let Q=B.depthTexture;if(Q&&Q.renderTarget===B&&C(Q),B.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(P.__webglFramebuffer[ht]))for(let Ct=0;Ct<P.__webglFramebuffer[ht].length;Ct++)n.deleteFramebuffer(P.__webglFramebuffer[ht][Ct]);else n.deleteFramebuffer(P.__webglFramebuffer[ht]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[ht])}else{if(Array.isArray(P.__webglFramebuffer))for(let ht=0;ht<P.__webglFramebuffer.length;ht++)n.deleteFramebuffer(P.__webglFramebuffer[ht]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ht=0;ht<P.__webglColorRenderbuffer.length;ht++)P.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[ht]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let _t=B.textures;for(let ht=0,Ct=_t.length;ht<Ct;ht++){let Lt=i.get(_t[ht]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),a.memory.textures--),i.remove(_t[ht])}i.remove(B)}let z=0;function H(){z=0}function V(){return z}function Y(B){z=B}function X(){let B=z;return B>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,B}function G(B){let P=[];return P.push(B.wrapS),P.push(B.wrapT),P.push(B.wrapR||0),P.push(B.magFilter),P.push(B.minFilter),P.push(B.anisotropy),P.push(B.internalFormat),P.push(B.format),P.push(B.type),P.push(B.generateMipmaps),P.push(B.mipmapsAutoUpdate),P.push(B.premultiplyAlpha),P.push(B.flipY),P.push(B.unpackAlignment),P.push(B.colorSpace),P.join()}function Z(B,P){let Q=i.get(B);if(B.isVideoTexture&&xn(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Q.__version!==B.version){let _t=B.image;if(_t===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(Q,B,P);return}}else B.isExternalTexture&&(Q.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+P)}function J(B,P){let Q=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Q.__version!==B.version){gt(Q,B,P);return}else B.isExternalTexture&&(Q.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+P)}function W(B,P){let Q=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Q.__version!==B.version){gt(Q,B,P);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+P)}function $(B,P){let Q=i.get(B);if(B.version>0&&Q.__version!==B.version){Ot(Q,B,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+P)}let rt={[yr]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[Nl]:n.MIRRORED_REPEAT},lt={[hn]:n.NEAREST,[fc]:n.NEAREST_MIPMAP_NEAREST,[Nd]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[Up]:n.LINEAR_MIPMAP_NEAREST,[Ri]:n.LINEAR_MIPMAP_LINEAR},it={[Bp]:n.NEVER,[Vd]:n.ALWAYS,[kp]:n.LESS,[Hd]:n.LEQUAL,[Hp]:n.EQUAL,[Gd]:n.GEQUAL,[Gp]:n.GREATER,[Vp]:n.NOTEQUAL};function bt(B,P){let Q=P.magFilter,_t=P.minFilter;if(P.type===ai&&P.format!==Qi&&P.format!==rs&&t.has("OES_texture_float_linear")===!1&&((Q!==hn||_t!==hn&&_t!==fc)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=hn,_t=_t!==hn&&_t!==Nn&&P.mipmaps.length>0?fc:hn),n.texParameteri(B,n.TEXTURE_WRAP_S,rt[P.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,rt[P.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,rt[P.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,lt[Q]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,lt[_t]),P.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,it[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===hn||P.minFilter!==Nd&&P.minFilter!==Ri||P.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Ht(B,P){let Q=!1;B.__webglInit===void 0&&(B.__webglInit=!0,P.addEventListener("dispose",A),w(P));let _t=P.source,ht=c.get(_t);ht===void 0&&(ht={},c.set(_t,ht));let Ct=G(P);if(Ct!==B.__cacheKey){ht[Ct]===void 0&&(ht[Ct]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ht[Ct].usedTimes++;let Lt=ht[B.__cacheKey];Lt!==void 0&&(ht[B.__cacheKey].usedTimes--,Lt.usedTimes===0&&D(P)),B.__cacheKey=Ct,B.__webglTexture=ht[Ct].texture}return Q}function et(B,P,Q){return Math.floor(Math.floor(B/Q)/P)}function xt(B,P,Q,_t){let Ct=B.updateRanges;if(Ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,Q,_t,P.data);else{Ct.sort((Xt,q)=>Xt.start-q.start);let Lt=0;for(let Xt=1;Xt<Ct.length;Xt++){let q=Ct[Lt],ct=Ct[Xt],yt=q.start+q.count,Tt=et(ct.start,P.width,4),Ut=et(q.start,P.width,4);ct.start<=yt+1&&Tt===Ut&&et(ct.start+ct.count-1,P.width,4)===Tt?q.count=Math.max(q.count,ct.start+ct.count-q.start):(++Lt,Ct[Lt]=ct)}Ct.length=Lt+1;let ft=e.getParameter(n.UNPACK_ROW_LENGTH),dt=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let Xt=0,q=Ct.length;Xt<q;Xt++){let ct=Ct[Xt],yt=Math.floor(ct.start/4),Tt=Math.ceil(ct.count/4),Ut=yt%P.width,zt=Math.floor(yt/P.width),le=Tt,Mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(n.TEXTURE_2D,0,Ut,zt,le,Mt,Q,_t,P.data)}B.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ft),e.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function gt(B,P,Q){let _t=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(_t=n.TEXTURE_3D);let ht=Ht(B,P),Ct=P.source;e.bindTexture(_t,B.__webglTexture,n.TEXTURE0+Q);let Lt=i.get(Ct);if(Ct.version!==Lt.__version||ht===!0){if(e.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let Mt=Ne.getPrimaries(Ne.workingColorSpace),Me=P.colorSpace===Cs?null:Ne.getPrimaries(P.colorSpace),Qt=P.colorSpace===Cs||Mt===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let dt=y(P.image,!1,s.maxTextureSize);dt=ae(P,dt);let Pt=r.convert(P.format,P.colorSpace),Xt=r.convert(P.type),q=M(P.internalFormat,Pt,Xt,P.normalized,P.colorSpace,P.isVideoTexture);bt(_t,P);let ct,yt=P.mipmaps,Tt=P.isVideoTexture!==!0,Ut=Lt.__version===void 0||ht===!0,zt=Ct.dataReady,le=_(P,dt);if(P.isDepthTexture)q=v(P.format===rs,P.type),Ut&&(Tt?e.texStorage2D(n.TEXTURE_2D,1,q,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,q,dt.width,dt.height,0,Pt,Xt,null));else if(P.isDataTexture)if(yt.length>0){Tt&&Ut&&e.texStorage2D(n.TEXTURE_2D,le,q,yt[0].width,yt[0].height);for(let Mt=0,Me=yt.length;Mt<Me;Mt++)ct=yt[Mt],Tt?zt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,ct.width,ct.height,Pt,Xt,ct.data):e.texImage2D(n.TEXTURE_2D,Mt,q,ct.width,ct.height,0,Pt,Xt,ct.data);P.generateMipmaps=!1}else Tt?(Ut&&e.texStorage2D(n.TEXTURE_2D,le,q,dt.width,dt.height),zt&&xt(P,dt,Pt,Xt)):e.texImage2D(n.TEXTURE_2D,0,q,dt.width,dt.height,0,Pt,Xt,dt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Tt&&Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,le,q,yt[0].width,yt[0].height,dt.depth);for(let Mt=0,Me=yt.length;Mt<Me;Mt++)if(ct=yt[Mt],P.format!==Hi)if(Pt!==null)if(Tt){if(zt)if(P.layerUpdates.size>0){let Qt=Kd(ct.width,ct.height,P.format,P.type);for(let Bt of P.layerUpdates){let we=ct.data.subarray(Bt*Qt/ct.data.BYTES_PER_ELEMENT,(Bt+1)*Qt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Bt,ct.width,ct.height,1,Pt,we)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,ct.width,ct.height,dt.depth,Pt,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,q,ct.width,ct.height,dt.depth,0,ct.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?zt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,ct.width,ct.height,dt.depth,Pt,Xt,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,q,ct.width,ct.height,dt.depth,0,Pt,Xt,ct.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Tt&&Ut&&e.texStorage2D(n.TEXTURE_2D,le,q,yt[0].width,yt[0].height);for(let Mt=0,Me=yt.length;Mt<Me;Mt++)ct=yt[Mt],P.format!==Hi?Pt!==null?Tt?zt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,ct.width,ct.height,Pt,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,q,ct.width,ct.height,0,ct.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?zt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,ct.width,ct.height,Pt,Xt,ct.data):e.texImage2D(n.TEXTURE_2D,Mt,q,ct.width,ct.height,0,Pt,Xt,ct.data)}else if(P.isDataArrayTexture)if(Tt){if(Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,le,q,dt.width,dt.height,dt.depth),zt)if(P.layerUpdates.size>0){let Mt=Kd(dt.width,dt.height,P.format,P.type);for(let Me of P.layerUpdates){let Qt=dt.data.subarray(Me*Mt/dt.data.BYTES_PER_ELEMENT,(Me+1)*Mt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,dt.width,dt.height,1,Pt,Xt,Qt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Pt,Xt,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,q,dt.width,dt.height,dt.depth,0,Pt,Xt,dt.data);else if(P.isData3DTexture)Tt?(Ut&&e.texStorage3D(n.TEXTURE_3D,le,q,dt.width,dt.height,dt.depth),zt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Pt,Xt,dt.data)):e.texImage3D(n.TEXTURE_3D,0,q,dt.width,dt.height,dt.depth,0,Pt,Xt,dt.data);else if(P.isFramebufferTexture){if(Ut)if(Tt)e.texStorage2D(n.TEXTURE_2D,le,q,dt.width,dt.height);else{let Mt=dt.width,Me=dt.height;for(let Qt=0;Qt<le;Qt++)e.texImage2D(n.TEXTURE_2D,Qt,q,Mt,Me,0,Pt,Xt,null),Mt>>=1,Me>>=1}}else if(P.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Mt=n.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==Mt){Mt.appendChild(dt),p.add(P),Mt.onpaint=we=>{let An=we.changedElements;for(let Li of p)An.includes(Li.image)&&(Li.needsUpdate=!0)},Mt.requestPaint();return}let Me;try{Me=Mt.getElementImageDefaultSize(dt)}catch(we){if(we.name!=="InvalidStateError")throw we;Mt.requestPaint();return}let Qt=Math.ceil(Me.width),Bt=Math.ceil(Me.height);if(Qt===0||Bt===0)return;(Ut||B.__width!==Qt||B.__height!==Bt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Qt,Bt,0,n.RGBA,n.UNSIGNED_BYTE,null),B.__width=Qt,B.__height=Bt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,dt,{width:Qt,height:Bt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(yt.length>0){if(Tt&&Ut){let Mt=de(yt[0]);e.texStorage2D(n.TEXTURE_2D,le,q,Mt.width,Mt.height)}for(let Mt=0,Me=yt.length;Mt<Me;Mt++)ct=yt[Mt],Tt?zt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Pt,Xt,ct):e.texImage2D(n.TEXTURE_2D,Mt,q,Pt,Xt,ct);P.generateMipmaps=!1}else if(Tt){if(Ut){let Mt=de(dt);e.texStorage2D(n.TEXTURE_2D,le,q,Mt.width,Mt.height)}zt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,Xt,dt)}else e.texImage2D(n.TEXTURE_2D,0,q,Pt,Xt,dt);S(P)&&P.mipmapsAutoUpdate===!0&&b(_t),Lt.__version=Ct.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function Ot(B,P,Q){if(P.image.length!==6)return;let _t=Ht(B,P),ht=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+Q);let Ct=i.get(ht);if(ht.version!==Ct.__version||_t===!0){e.activeTexture(n.TEXTURE0+Q);let Lt=Ne.getPrimaries(Ne.workingColorSpace),ft=P.colorSpace===Cs?null:Ne.getPrimaries(P.colorSpace),dt=P.colorSpace===Cs||Lt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Pt=P.isCompressedTexture||P.image[0].isCompressedTexture,Xt=P.image[0]&&P.image[0].isDataTexture,q=[];for(let Bt=0;Bt<6;Bt++)!Pt&&!Xt?q[Bt]=y(P.image[Bt],!0,s.maxCubemapSize):q[Bt]=Xt?P.image[Bt].image:P.image[Bt],q[Bt]=ae(P,q[Bt]);let ct=q[0],yt=r.convert(P.format,P.colorSpace),Tt=r.convert(P.type),Ut=M(P.internalFormat,yt,Tt,P.normalized,P.colorSpace),zt=P.isVideoTexture!==!0,le=Ct.__version===void 0||_t===!0,Mt=ht.dataReady,Me=_(P,ct);bt(n.TEXTURE_CUBE_MAP,P);let Qt;if(P.isDepthTexture){if(Ut=v(P.format===rs,P.type),le)if(zt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ut,ct.width,ct.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,ct.width,ct.height,0,yt,Tt,null)}else if(Pt){zt&&le&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ut,ct.width,ct.height);for(let Bt=0;Bt<6;Bt++){Qt=q[Bt].mipmaps;for(let we=0;we<Qt.length;we++){let An=Qt[we];P.format!==Hi?yt!==null?zt?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we,0,0,An.width,An.height,yt,An.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we,Ut,An.width,An.height,0,An.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we,0,0,An.width,An.height,yt,Tt,An.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we,Ut,An.width,An.height,0,yt,Tt,An.data)}}}else{if(Qt=P.mipmaps,zt&&le){Qt.length>0&&Me++;let Bt=de(q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ut,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Xt){zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,q[Bt].width,q[Bt].height,yt,Tt,q[Bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,q[Bt].width,q[Bt].height,0,yt,Tt,q[Bt].data);for(let we=0;we<Qt.length;we++){let Li=Qt[we].image[Bt].image;zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we+1,0,0,Li.width,Li.height,yt,Tt,Li.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we+1,Ut,Li.width,Li.height,0,yt,Tt,Li.data)}}else{zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,yt,Tt,q[Bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,yt,Tt,q[Bt]);for(let we=0;we<Qt.length;we++){let An=Qt[we];zt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we+1,0,0,yt,Tt,An.image[Bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,we+1,Ut,yt,Tt,An.image[Bt])}}}S(P)&&P.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Ct.__version=ht.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function At(B,P,Q,_t,ht,Ct){let Lt=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),dt=M(Q.internalFormat,Lt,ft,Q.normalized,Q.colorSpace),Pt=i.get(P),Xt=i.get(Q);if(Xt.__renderTarget=P,!Pt.__hasExternalTextures){let q=Math.max(1,P.width>>Ct),ct=Math.max(1,P.height>>Ct);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,Ct,dt,q,ct,P.depth,0,Lt,ft,null):e.texImage2D(ht,Ct,dt,q,ct,0,Lt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),Rt(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,ht,Xt.__webglTexture,0,Qe(P)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,ht,Xt.__webglTexture,Ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(B,P,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,B),P.depthBuffer){let _t=P.depthTexture,ht=_t&&_t.isDepthTexture?_t.type:null,Ct=v(P.stencilBuffer,ht),Lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Rt(P)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(P),Ct,P.width,P.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(P),Ct,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,B)}else{let _t=P.textures;for(let ht=0;ht<_t.length;ht++){let Ct=_t[ht],Lt=r.convert(Ct.format,Ct.colorSpace),ft=r.convert(Ct.type),dt=M(Ct.internalFormat,Lt,ft,Ct.normalized,Ct.colorSpace);Rt(P)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(P),dt,P.width,P.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(P),dt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,dt,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(B,P,Q){let _t=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=i.get(P.depthTexture);ht.__renderTarget=P;let Ct=_t?P.depthTexture.image[0]:P.depthTexture.image;(!ht.__webglTexture||Ct.width!==P.width||Ct.height!==P.height)&&(Ct.width=P.width,Ct.height=P.height,P.depthTexture.needsUpdate=!0),_t?$(P.depthTexture,0):Z(P.depthTexture,0);let Lt=ht.__webglTexture,ft=Qe(P),dt=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,Pt=P.depthTexture.format===rs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===Qi)Rt(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,dt,Lt,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,dt,Lt,0);else if(P.depthTexture.format===rs)Rt(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,dt,Lt,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,dt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(B){let P=i.get(B),Q=B.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==B.depthTexture){let _t=B.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),_t){let ht=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,_t.removeEventListener("dispose",ht)};_t.addEventListener("dispose",ht),P.__depthDisposeCallback=ht}P.__boundDepthTexture=_t}if(B.depthTexture&&!P.__autoAllocateDepthBuffer)if(Q)for(let _t=0;_t<6;_t++)te(P.__webglFramebuffer[_t],B,_t);else B.texture.mipmaps.length>0?te(P.__webglFramebuffer[0],B,0):te(P.__webglFramebuffer,B,0);else if(Q){P.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[_t]),P.__webglDepthbuffer[_t]===void 0)P.__webglDepthbuffer[_t]=n.createRenderbuffer(),ge(P.__webglDepthbuffer[_t],B,!1);else{let ht=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=P.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Ct)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ge(P.__webglDepthbuffer,B,!1);else{let ht=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(B,P,Q){let _t=i.get(B);P!==void 0&&At(_t.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Re(B)}function Be(B){let P=B.texture,Q=i.get(B),_t=i.get(P);B.addEventListener("dispose",I),w(B);let ht=B.textures,Ct=B.isWebGLCubeRenderTarget===!0,Lt=ht.length>1;if(Lt||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=P.version,a.memory.textures++),Ct){Q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(P.mipmaps.length>0){Q.__webglFramebuffer[ft]=[];for(let dt=0;dt<P.mipmaps.length;dt++)Q.__webglFramebuffer[ft][dt]=n.createFramebuffer()}else Q.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(P.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ft=0;ft<P.mipmaps.length;ft++)Q.__webglFramebuffer[ft]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ft=0,dt=ht.length;ft<dt;ft++){let Pt=i.get(ht[ft]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(B.samples>0&&Rt(B)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ft=0;ft<ht.length;ft++){let dt=ht[ft];Q.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[ft]);let Pt=r.convert(dt.format,dt.colorSpace),Xt=r.convert(dt.type),q=M(dt.internalFormat,Pt,Xt,dt.normalized,dt.colorSpace,B.isXRRenderTarget===!0),ct=Qe(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,q,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,Q.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(Q.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),bt(n.TEXTURE_CUBE_MAP,P);for(let ft=0;ft<6;ft++)if(P.mipmaps.length>0)for(let dt=0;dt<P.mipmaps.length;dt++)At(Q.__webglFramebuffer[ft][dt],B,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,dt);else At(Q.__webglFramebuffer[ft],B,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);S(P)?b(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let ft=0,dt=ht.length;ft<dt;ft++){let Pt=ht[ft],Xt=i.get(Pt),q=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(q=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(q,Xt.__webglTexture),bt(q,Pt),At(Q.__webglFramebuffer,B,Pt,n.COLOR_ATTACHMENT0+ft,q,0),S(Pt)&&b(q)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ft=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,_t.__webglTexture),bt(ft,P),P.mipmaps.length>0)for(let dt=0;dt<P.mipmaps.length;dt++)At(Q.__webglFramebuffer[dt],B,P,n.COLOR_ATTACHMENT0,ft,dt);else At(Q.__webglFramebuffer,B,P,n.COLOR_ATTACHMENT0,ft,0);S(P)?b(ft):P.mipmaps.length>0&&n.texParameteri(ft,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&Re(B)}function K(B){let P=B.textures;for(let Q=0,_t=P.length;Q<_t;Q++){let ht=P[Q];if(S(ht)&&ht.mipmapsAutoUpdate===!0){let Ct=E(B),Lt=i.get(ht).__webglTexture;e.bindTexture(Ct,Lt),b(Ct),e.unbindTexture()}}}let Tn=[];function Ce(B){if(B.samples>0){if(Rt(B)===!1){let P=B.textures,Q=B.width,_t=B.height,ht=n.COLOR_BUFFER_BIT,Ct=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(B),ft=P.length>1;if(ft)for(let Pt=0;Pt<P.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Pt=0;Pt<P.length;Pt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let Xt=i.get(P[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xt,0)}n.blitFramebuffer(0,0,Q,_t,0,0,Q,_t,ht,n.NEAREST),l===!0&&(Tn.length=0,Tn.push(n.COLOR_ATTACHMENT0+Pt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Tn.push(Ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Pt=0;Pt<P.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let Xt=i.get(P[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,Xt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let P=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function Qe(B){return Math.min(s.maxSamples,B.samples)}function Rt(B){let P=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function xn(B){let P=a.render.frame;h.get(B)!==P&&(h.set(B,P),B.update())}function ae(B,P){let Q=B.colorSpace,_t=B.format,ht=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Q!==Ga&&Q!==Cs&&(Ne.getTransfer(Q)===Ve?(_t!==Hi||ht!==di)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",Q)),P}function de(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(f.width=B.naturalWidth||B.width,f.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(f.width=B.displayWidth,f.height=B.displayHeight):(f.width=B.width,f.height=B.height),f}this.allocateTextureUnit=X,this.resetTextureUnits=H,this.getTextureUnits=V,this.setTextureUnits=Y,this.setTexture2D=Z,this.setTexture2DArray=J,this.setTexture3D=W,this.setTextureCube=$,this.rebindTextures=Le,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Rt,this.dispose=R}function dy(n,t){function e(i,s=Cs){let r,a=Ne.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Od)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ud)return n.BYTE;if(i===Fd)return n.SHORT;if(i===xa)return n.UNSIGNED_SHORT;if(i===dc)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===Bd)return n.ALPHA;if(i===kd)return n.RGB;if(i===Hi)return n.RGBA;if(i===Qi)return n.DEPTH_COMPONENT;if(i===rs)return n.DEPTH_STENCIL;if(i===pc)return n.RED;if(i===mc)return n.RED_INTEGER;if(i===Zs)return n.RG;if(i===gc)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===Mo||i===bo||i===So||i===wo)if(a===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===_c||i===yc||i===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===Sc||i===wc||i===Ec||i===Tc||i===Eo||i===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bc||i===Sc)return a===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ec)return r.COMPRESSED_R11_EAC;if(i===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Eo)return r.COMPRESSED_RG11_EAC;if(i===Ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rc||i===Cc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===zc||i===Bc||i===kc||i===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Vc||i===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gc)return a===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qc||i===Xc||i===To||i===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uy=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new to(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ue({vertexShader:hy,fragmentShader:uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Oe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends ts{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,f=null,h=null,p=null,x=null,c=null,d=null,m=typeof XRWebGLBinding<"u",u=new uh,g={},y=e.getContextAttributes(),S=null,b=null,E=[],M=[],v=new vt,_=null,w=null,T=new Bn;T.viewport=new We;let A=new Bn;A.viewport=new We;let I=[T,A],C=new ac,N=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=E[G];return Z===void 0&&(Z=new la,E[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=E[G];return Z===void 0&&(Z=new la,E[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=E[G];return Z===void 0&&(Z=new la,E[G]=Z),Z.getHandSpace()};function U(G){let Z=M.indexOf(G.inputSource);if(Z===-1)return;let J=E[Z];J!==void 0&&(J.update(G.inputSource,G.frame,f||a),J.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",O);for(let G=0;G<E.length;G++){let Z=M[G];Z!==null&&(M[G]=null,E[G].disconnect(Z))}N=null,R=null,u.reset();for(let G in g)delete g[G];if(t.setRenderTarget(S),c=null,x=null,p=null,s=null,b=null,X.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(v.width,v.height,!1),w!==null){let G=w.camera;G.fov=w.fov,G.zoom=w.zoom,G.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(G){f=G},this.getBaseLayer=function(){return x!==null?x:c},this.getBinding=function(){return p===null&&m&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,W=null,$=null;y.depth&&($=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?rs:Qi,W=y.stencil?Rr:ki);let rt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};p=this.getBinding(),x=p.createProjectionLayer(rt),s.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),b=new Cn(x.textureWidth,x.textureHeight,{format:Hi,type:di,depthTexture:new ws(x.textureWidth,x.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:c}),t.setPixelRatio(1),t.setSize(c.framebufferWidth,c.framebufferHeight,!1),b=new Cn(c.framebufferWidth,c.framebufferHeight,{format:Hi,type:di,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),f=null,a=await s.requestReferenceSpace(o),X.setContext(s),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function O(G){for(let Z=0;Z<G.removed.length;Z++){let J=G.removed[Z],W=M.indexOf(J);W>=0&&(M[W]=null,E[W].disconnect(J))}for(let Z=0;Z<G.added.length;Z++){let J=G.added[Z],W=M.indexOf(J);if(W===-1){for(let rt=0;rt<E.length;rt++)if(rt>=M.length){M.push(J),W=rt;break}else if(M[rt]===null){M[rt]=J,W=rt;break}if(W===-1)break}let $=E[W];$&&$.connect(J)}}function z(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Z=G.near,J=G.far;u.texture!==null&&(u.depthNear>0&&(Z=u.depthNear),u.depthFar>0&&(J=u.depthFar)),C.near=A.near=T.near=Z,C.far=A.far=T.far=J,(N!==C.near||R!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,R=C.far),C.layers.mask=G.layers.mask|6,T.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let W=G.parent,$=C.cameras;z(C,W);for(let rt=0;rt<$.length;rt++)z($[rt],W);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&G.isPerspectiveCamera&&(w={camera:G,fov:G.fov,zoom:G.zoom}),H(G,C,W)};function H(G,Z,J){J===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(J.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=qa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(x===null&&c===null))return l},this.setFoveation=function(G){l=G,x!==null&&(x.fixedFoveation=G),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=G)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(C)},this.getCameraTexture=function(G){return g[G]};let V=null;function Y(G,Z){if(h=Z.getViewerPose(f||a),d=Z,h!==null){let J=h.views;c!==null&&(t.setRenderTargetFramebuffer(b,c.framebuffer),t.setRenderTarget(b));let W=!1;J.length!==C.cameras.length&&(C.cameras.length=0,W=!0);for(let it=0;it<J.length;it++){let bt=J[it],Ht=null;if(c!==null)Ht=c.getViewport(bt);else{let xt=p.getViewSubImage(x,bt);Ht=xt.viewport,it===0&&(t.setRenderTargetTextures(b,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(b))}let et=I[it];et===void 0&&(et=new Bn,et.layers.enable(it),et.viewport=new We,I[it]=et),et.matrix.fromArray(bt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(bt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),it===0&&(C.matrix.copy(et.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),W===!0&&C.cameras.push(et)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){p=i.getBinding();let it=p.getDepthInformation(J[0]);it&&it.isValid&&it.texture&&u.init(it,s.renderState)}if($&&$.includes("camera-access")&&m){t.state.unbindTexture(),p=i.getBinding();for(let it=0;it<J.length;it++){let bt=J[it].camera;if(bt){let Ht=g[bt];Ht||(Ht=new to,g[bt]=Ht);let et=p.getCameraImage(bt);Ht.sourceTexture=et}}}}for(let J=0;J<E.length;J++){let W=M[J],$=E[J];W!==null&&$!==void 0&&$.update(W,Z,f||a)}V&&V(G,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),d=null}let X=new w0;X.setAnimationLoop(Y),this.setAnimationLoop=function(G){V=G},this.dispose=function(){}}},py=new se,N0=new ue;N0.set(-1,0,0,0,1,0,0,0,1);function my(n,t){function e(u,g){u.matrixAutoUpdate===!0&&u.updateMatrix(),g.value.copy(u.matrix)}function i(u,g){g.color.getRGB(u.fogColor.value,Zd(n)),g.isFog?(u.fogNear.value=g.near,u.fogFar.value=g.far):g.isFogExp2&&(u.fogDensity.value=g.density)}function s(u,g,y,S,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(u,g):g.isMeshLambertMaterial?(r(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(u,g),p(u,g)):g.isMeshPhongMaterial?(r(u,g),h(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(u,g),x(u,g),g.isMeshPhysicalMaterial&&c(u,g,b)):g.isMeshMatcapMaterial?(r(u,g),d(u,g)):g.isMeshDepthMaterial?r(u,g):g.isMeshDistanceMaterial?(r(u,g),m(u,g)):g.isMeshNormalMaterial?r(u,g):g.isLineBasicMaterial?(a(u,g),g.isLineDashedMaterial&&o(u,g)):g.isPointsMaterial?l(u,g,y,S):g.isSpriteMaterial?f(u,g):g.isShadowMaterial?(u.color.value.copy(g.color),u.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(u,g){u.opacity.value=g.opacity,g.color&&u.diffuse.value.copy(g.color),g.emissive&&u.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(u.map.value=g.map,e(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.bumpMap&&(u.bumpMap.value=g.bumpMap,e(g.bumpMap,u.bumpMapTransform),u.bumpScale.value=g.bumpScale,g.side===Wn&&(u.bumpScale.value*=-1)),g.normalMap&&(u.normalMap.value=g.normalMap,e(g.normalMap,u.normalMapTransform),u.normalScale.value.copy(g.normalScale),g.side===Wn&&u.normalScale.value.negate()),g.displacementMap&&(u.displacementMap.value=g.displacementMap,e(g.displacementMap,u.displacementMapTransform),u.displacementScale.value=g.displacementScale,u.displacementBias.value=g.displacementBias),g.emissiveMap&&(u.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,u.emissiveMapTransform)),g.specularMap&&(u.specularMap.value=g.specularMap,e(g.specularMap,u.specularMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest);let y=t.get(g),S=y.envMap,b=y.envMapRotation;S&&(u.envMap.value=S,u.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(N0),u.reflectivity.value=g.reflectivity,u.ior.value=g.ior,u.refractionRatio.value=g.refractionRatio),g.lightMap&&(u.lightMap.value=g.lightMap,u.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,u.lightMapTransform)),g.aoMap&&(u.aoMap.value=g.aoMap,u.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,u.aoMapTransform))}function a(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,g.map&&(u.map.value=g.map,e(g.map,u.mapTransform))}function o(u,g){u.dashSize.value=g.dashSize,u.totalSize.value=g.dashSize+g.gapSize,u.scale.value=g.scale}function l(u,g,y,S){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.size.value=g.size*y,u.scale.value=S*.5,g.map&&(u.map.value=g.map,e(g.map,u.uvTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function f(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.rotation.value=g.rotation,g.map&&(u.map.value=g.map,e(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function h(u,g){u.specular.value.copy(g.specular),u.shininess.value=Math.max(g.shininess,1e-4)}function p(u,g){g.gradientMap&&(u.gradientMap.value=g.gradientMap)}function x(u,g){u.metalness.value=g.metalness,g.metalnessMap&&(u.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,u.metalnessMapTransform)),u.roughness.value=g.roughness,g.roughnessMap&&(u.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,u.roughnessMapTransform)),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)}function c(u,g,y){u.ior.value=g.ior,g.diffuseRoughness>0&&(u.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),g.sheen>0&&(u.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),u.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(u.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,u.sheenColorMapTransform)),g.sheenRoughnessMap&&(u.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,u.sheenRoughnessMapTransform))),g.clearcoat>0&&(u.clearcoat.value=g.clearcoat,u.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(u.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,u.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(u.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wn&&u.clearcoatNormalScale.value.negate())),g.dispersion>0&&(u.dispersion.value=g.dispersion),g.retroreflectivity>0&&(u.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(u.iridescence.value=g.iridescence,u.iridescenceIOR.value=g.iridescenceIOR,u.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(u.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,u.iridescenceMapTransform)),g.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),g.transmission>0&&(u.transmission.value=g.transmission,u.transmissionSamplerMap.value=y.texture,u.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(u.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,u.transmissionMapTransform)),u.thickness.value=g.thickness,g.thicknessMap&&(u.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=g.attenuationDistance,u.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(u.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(u.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=g.specularIntensity,u.specularColor.value.copy(g.specularColor),g.specularColorMap&&(u.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,u.specularColorMapTransform)),g.specularIntensityMap&&(u.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,u.specularIntensityMapTransform))}function d(u,g){g.matcap&&(u.matcap.value=g.matcap)}function m(u,g){let y=t.get(g).light;u.referencePosition.value.setFromMatrixPosition(y.matrixWorld),u.nearDistance.value=y.shadow.camera.near,u.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gy(n,t,e,i){let s={},r={};function a(y,S){let b=S.program;i.uniformBlockBinding(y,b,s[y.id])}function o(y,S){let b=s[y.id];b===void 0&&(d(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",u));let E=S.program;i.updateUBOMapping(y,E);let M=t.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function l(y){let S=n.createBuffer(),b=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function f(y){let S=s[y.id],b=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,v=b.length;M<v;M++){let _=b[M];if(Array.isArray(_))for(let w=0,T=_.length;w<T;w++)h(_[w],M,w,E);else h(_,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,S,b,E){if(x(y,S,b,E)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let _=0;for(let w=0;w<v.length;w++){let T=v[w],A=m(T,!0);p(T,y.__data,_),_+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function p(y,S,b){typeof y=="number"||typeof y=="boolean"?S[b]=y:y.isMatrix3?(S[b]=y.elements[0],S[b+1]=y.elements[1],S[b+2]=y.elements[2],S[b+3]=0,S[b+4]=y.elements[3],S[b+5]=y.elements[4],S[b+6]=y.elements[5],S[b+7]=0,S[b+8]=y.elements[6],S[b+9]=y.elements[7],S[b+10]=y.elements[8],S[b+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-b),b):y.toArray(S,b)}function x(y,S,b,E){let M=y.value,v=S+"_"+b;if(Array.isArray(M)){E[v]===void 0&&(E[v]=[]);let _=E[v],w=!1;for(let T=0;T<M.length;T++)c(M[T],_,T)===!0&&(w=!0);return w}return c(M,E,v)}function c(y,S,b){if(S[b]===void 0)return typeof y=="number"||typeof y=="boolean"?S[b]=y:ArrayBuffer.isView(y)?S[b]=y.slice():S[b]=y.clone(),!0;{let E=S[b];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return S[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function d(y){let S=y.uniforms,b=0,E=16;for(let v=0,_=S.length;v<_;v++){let w=Array.isArray(S[v])?S[v]:[S[v]];for(let T=0,A=w.length;T<A;T++){let I=w[T],C=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(S[v])||Array.isArray(I.value),R=b;for(let D=0,O=C.length;D<O;D++){let z=C[D],H=m(z,N),V=b%E,Y=V%H.boundary,X=V+Y;b+=Y,X!==0&&E-X<H.storage&&(b+=E-X),D===0&&(R=b),b+=H.storage}let U=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new U((b-R)/Float32Array.BYTES_PER_ELEMENT),I.__offset=R}}let M=b%E;return M>0&&(b+=E-M),y.__size=b,y.__cache={},this}function m(y,S){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function u(y){let S=y.target;S.removeEventListener("dispose",u),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function vy(){return as===null&&(as=new Ss(xy,16,16,Zs,kn),as.name="DFG_LUT",as.minFilter=Nn,as.magFilter=Nn,as.wrapS=ni,as.wrapT=ni,as.generateMipmaps=!1,as.needsUpdate=!0),as}var tf=class{constructor(t={}){let{canvas:e=qp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:x=!1,outputBufferType:c=di}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let m=c,u=new Set([xc,gc,mc]),g=new Set([di,ki,xa,Rr,hc,uc]),y=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,v=[],_=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,I=null,C=null,N=null,R=null;this._outputColorSpace=Gn;let U=0,D=0,O=null,z=-1,H=null,V=new We,Y=new We,X=null,G=new Vt(0),Z=0,J=e.width,W=e.height,$=1,rt=null,lt=null,it=new We(0,0,J,W),bt=new We(0,0,J,W),Ht=!1,et=new Hs,xt=new Bl,gt=!1,Ot=!1,At=new se,ge=new k,te=new We,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Be(){return O===null?$:1}let K=i;function Tn(L,j){return e.getContext(L,j)}let Ce,Qe,Rt,xn,ae,de,B,P,Q,_t,ht,Ct,Lt,ft,dt,Pt,Xt,q,ct,yt,Tt,Ut,zt;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Me,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),K===null){let j="webgl2";if(K=Tn(j,L),K===null)throw Tn(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(L){throw e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),oe("WebGLRenderer: "+L.message),L}function le(){Ce=new Cv(K),Ce.init(),Tt=new dy(K,Ce),Qe=new vv(K,Ce,t,Tt),Rt=new cy(K,Ce),Qe.reversedDepthBuffer&&x&&Rt.buffers.depth.setReversed(!0),C=K.createFramebuffer(),N=K.createFramebuffer(),R=K.createFramebuffer(),xn=new Lv(K),ae=new Z_,de=new fy(K,Ce,Rt,ae,Qe,Tt,xn),B=new Rv(T),P=new I1(K),Ut=new gv(K,P),Q=new Pv(K,P,xn,Ut),_t=new Nv(K,Q,P,Ut,xn),q=new Dv(K,Qe,de),dt=new _v(ae),ht=new $_(T,B,Ce,Qe,Ut,dt),Ct=new my(T,ae),Lt=new j_,ft=new iy(Ce),Xt=new mv(T,B,Rt,_t,d,l),Pt=new ly(T,_t,Qe),zt=new gy(K,xn,Qe,Rt),ct=new xv(K,Ce,xn),yt=new Iv(K,Ce,xn),xn.programs=ht.programs,T.capabilities=Qe,T.extensions=Ce,T.properties=ae,T.renderLists=Lt,T.shadowMap=Pt,T.state=Rt,T.info=xn}m!==di&&(w=new Fv(m,e.width,e.height,o,s,r));let Mt=new ph(T,K);this.xr=Mt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let L=Ce.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ce.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(L){L===void 0||L===$||($=L,this.setSize(J,W,!1))},this.getSize=function(L){return L.set(J,W)},this.setSize=function(L,j,at=!0){if(Mt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}J=L,W=j,e.width=Math.floor(L*$),e.height=Math.floor(j*$),at===!0&&(e.style.width=L+"px",e.style.height=j+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,L,j)},this.getDrawingBufferSize=function(L){return L.set(J*$,W*$).floor()},this.setDrawingBufferSize=function(L,j,at){J=L,W=j,$=at,e.width=Math.floor(L*at),e.height=Math.floor(j*at),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,L,j)},this.setEffects=function(L){if(m===di){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let j=0;j<L.length;j++)if(L[j].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(V)},this.getViewport=function(L){return L.copy(it)},this.setViewport=function(L,j,at,tt){L.isVector4?it.set(L.x,L.y,L.z,L.w):it.set(L,j,at,tt),Rt.viewport(V.copy(it).multiplyScalar(Be()).round())},this.getScissor=function(L){return L.copy(bt)},this.setScissor=function(L,j,at,tt){L.isVector4?bt.set(L.x,L.y,L.z,L.w):bt.set(L,j,at,tt),Rt.scissor(Y.copy(bt).multiplyScalar(Be()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(L){Rt.setScissorTest(Ht=L)},this.setOpaqueSort=function(L){rt=L},this.setTransparentSort=function(L){lt=L},this.getClearColor=function(L){return L.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(L=!0,j=!0,at=!0){let tt=0;if(L){let nt=!1;if(O!==null){let Dt=O.texture.format;nt=u.has(Dt)}if(nt){let Dt=O.texture.type,Yt=g.has(Dt),Nt=Xt.getClearColor(),Gt=Xt.getClearAlpha(),ne=Nt.r,fe=Nt.g,De=Nt.b;Yt?(y[0]=ne,y[1]=fe,y[2]=De,y[3]=Gt,K.clearBufferuiv(K.COLOR,0,y)):(S[0]=ne,S[1]=fe,S[2]=De,S[3]=Gt,K.clearBufferiv(K.COLOR,0,S))}else tt|=K.COLOR_BUFFER_BIT}j&&(tt|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(tt|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&K.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),I=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),w!==null&&w.dispose(),Xt.dispose(),Lt.dispose(),ft.dispose(),de.dispose(),ae.dispose(),B.dispose(),_t.dispose(),Q.dispose(),Ut.dispose(),zt.dispose(),ht.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",bu),Mt.removeEventListener("sessionend",Su),dr.stop()};function Me(L){L.preventDefault(),Xd("WebGLRenderer: Context Lost."),A=!0}function Qt(){Xd("WebGLRenderer: Context Restored."),A=!1;let L=xn.autoReset,j=Pt.enabled,at=Pt.autoUpdate,tt=Pt.needsUpdate,nt=Pt.type;le(),xn.autoReset=L,Pt.enabled=j,Pt.autoUpdate=at,Pt.needsUpdate=tt,Pt.type=nt}function Bt(L){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function we(L){let j=L.target;j.removeEventListener("dispose",we),An(j)}function An(L){Li(L),ae.remove(L)}function Li(L){let j=ae.get(L).programs;j!==void 0&&(j.forEach(function(at){ht.releaseProgram(at)}),(L.isShaderMaterial||L.isNodeMaterial)&&ht.releaseShaderCache(L))}this.renderBufferDirect=function(L,j,at,tt,nt,Dt){j===null&&(j=Re);let Yt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Nt=cg(L,j,at,tt,nt);Rt.setMaterial(tt,Yt);let Gt=at.index,ne=1;if(tt.wireframe===!0){if(Gt=Q.getWireframeAttribute(at),Gt===void 0)return;ne=2}let fe=at.drawRange,De=at.attributes.position,jt=fe.start*ne,Pe=(fe.start+fe.count)*ne;Dt!==null&&(jt=Math.max(jt,Dt.start*ne),Pe=Math.min(Pe,(Dt.start+Dt.count)*ne)),Gt!==null?(jt=Math.max(jt,0),Pe=Math.min(Pe,Gt.count)):De!=null&&(jt=Math.max(jt,0),Pe=Math.min(Pe,De.count));let vn=Pe-jt;if(vn<0||vn===1/0)return;Ut.setup(nt,tt,Nt,at,Gt);let rn,tn=ct;if(Gt!==null&&(rn=P.get(Gt),tn=yt,tn.setIndex(rn)),nt.isMesh)tt.wireframe===!0?(Rt.setLineWidth(tt.wireframeLinewidth*Be()),tn.setMode(K.LINES)):tn.setMode(K.TRIANGLES);else if(nt.isLine){let Yn=tt.linewidth;Yn===void 0&&(Yn=1),Rt.setLineWidth(Yn*Be()),nt.isLineSegments?tn.setMode(K.LINES):nt.isLineLoop?tn.setMode(K.LINE_LOOP):tn.setMode(K.LINE_STRIP)}else nt.isPoints?tn.setMode(K.POINTS):nt.isSprite&&tn.setMode(K.TRIANGLES);if(nt.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))tn.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Yn=nt._multiDrawStarts,$t=nt._multiDrawCounts,ei=nt._multiDrawCount,ke=Gt?P.get(Gt).bytesPerElement:1,hr=ae.get(tt).currentProgram.getUniforms();for(let $n=0;$n<ei;$n++)hr.setValue(K,"_gl_DrawID",$n),tn.render(Yn[$n]/ke,$t[$n])}else if(nt.isInstancedMesh)tn.renderInstances(jt,vn,nt.count);else if(at.isInstancedBufferGeometry){let Yn=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,$t=Math.min(at.instanceCount,Yn);tn.renderInstances(jt,vn,$t)}else tn.render(jt,vn)};function Mu(L,j,at,tt){I!==null&&L.isNodeMaterial&&I.setObject(tt,L),gt===!0&&dt.setState(L,at,!1),L.transparent===!0&&L.side===be&&L.forceSinglePass===!1?(L.side=Wn,L.needsUpdate=!0,Ia(L,j,tt),L.side=Ys,L.needsUpdate=!0,Ia(L,j,tt),L.side=be):Ia(L,j,tt)}this.compile=function(L,j,at=null){at===null&&(at=L),I!==null&&I.renderStart(L,j,at),M=ft.get(at),M.init(j),_.push(M),at.traverseVisible(function(nt){nt.isLight&&nt.layers.test(j.layers)&&(M.pushLight(nt),nt.castShadow&&M.pushShadow(nt))}),L!==at&&L.traverseVisible(function(nt){nt.isLight&&nt.layers.test(j.layers)&&(M.pushLight(nt),nt.castShadow&&M.pushShadow(nt))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),Ot=this.localClippingEnabled,gt=dt.init(this.clippingPlanes,Ot),gt===!0&&dt.setGlobalState(this.clippingPlanes,j),I!==null&&Pt.render(M.state.shadowsArray,at,j);let tt=new Set;return L.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Dt=nt.material;if(Dt)if(Array.isArray(Dt))for(let Yt=0;Yt<Dt.length;Yt++){let Nt=Dt[Yt];Mu(Nt,at,j,nt),tt.add(Nt)}else Mu(Dt,at,j,nt),tt.add(Dt)}),M=_.pop(),I!==null&&I.renderEnd(),tt},this.compileAsync=function(L,j,at=null){let tt=this.compile(L,j,at);return new Promise(nt=>{function Dt(){if(tt.forEach(function(Yt){let Gt=ae.get(Yt).currentProgram;(Gt===void 0||Gt.isReady())&&tt.delete(Yt)}),tt.size===0){nt(L);return}setTimeout(Dt,10)}Ce.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Nf=null;function og(L){Nf&&Nf(L)}function bu(){dr.stop()}function Su(){dr.start()}let dr=new w0;dr.setAnimationLoop(og),typeof self<"u"&&dr.setContext(self),this.setAnimationLoop=function(L){Nf=L,Mt.setAnimationLoop(L),L===null?dr.stop():dr.start()},Mt.addEventListener("sessionstart",bu),Mt.addEventListener("sessionend",Su),this.render=function(L,j){if(j!==void 0&&j.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(L,j);let at=Mt.enabled===!0&&Mt.isPresenting===!0,tt=w!==null&&(O===null||at)&&w.begin(T,O);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(j),j=Mt.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,j,O),M=ft.get(L,_.length),M.init(j),M.state.textureUnits=de.getTextureUnits(),_.push(M),At.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?xt.setFromArrayCamera(j):et.setFromProjectionMatrix(At,Ei,j.reversedDepth),Ot=this.localClippingEnabled,gt=dt.init(this.clippingPlanes,Ot),E=Lt.get(L,v.length),E.init(),v.push(E),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Yt=T.xr.getDepthSensingMesh();Yt!==null&&Uf(Yt,j,-1/0,T.sortObjects)}Uf(L,j,0,T.sortObjects),E.finish(),I!==null&&I.updateLights(M.state.lightsArray),T.sortObjects===!0&&E.sort(rt,lt),Le=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Le&&Xt.addToRenderList(E,L),this.info.autoReset===!0&&this.info.reset(),gt===!0&&dt.beginShadows();let nt=M.state.shadowsArray;if(Pt.render(nt,L,j),gt===!0&&dt.endShadows(),(tt&&w.hasRenderPass())===!1){let Yt=E.opaque,Nt=E.transmissive;if(M.setupLights(),j.isArrayCamera){let Gt=j.cameras;if(Nt.length>0)for(let ne=0,fe=Gt.length;ne<fe;ne++){let De=Gt[ne];Eu(Yt,Nt,L,De)}Le&&Xt.render(L);for(let ne=0,fe=Gt.length;ne<fe;ne++){let De=Gt[ne];wu(E,L,De,De.viewport)}}else Nt.length>0&&Eu(Yt,Nt,L,j),Le&&Xt.render(L),wu(E,L,j)}O!==null&&D===0&&(de.updateMultisampleRenderTarget(O),de.updateRenderTargetMipmap(O)),tt&&w.end(T),L.isScene===!0&&L.onAfterRender(T,L,j),Ut.resetDefaultState(),z=-1,H=null,_.pop(),_.length>0?(M=_[_.length-1],de.setTextureUnits(M.state.textureUnits),gt===!0&&dt.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,I!==null&&I.renderEnd()};function Uf(L,j,at,tt){if(L.visible===!1)return;if(L.layers.test(j.layers)){if(L.isGroup)at=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(j);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){let Yt=j.isArrayCamera?xt:et;if(!L.frustumCulled||L.intersectsFrustum(Yt)){tt&&te.setFromMatrixPosition(L.matrixWorld).applyMatrix4(At);let Nt=_t.update(L),Gt=L.material;Gt.visible&&E.push(L,Nt,Gt,at,te.z,null,j)}}else if(L.isMesh||L.isLine||L.isPoints){let Yt=j.isArrayCamera?xt:et;if(!L.frustumCulled||L.intersectsFrustum(Yt)){let Nt=_t.update(L),Gt=L.material;if(tt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),te.copy(L.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),te.copy(Nt.boundingSphere.center)),te.applyMatrix4(L.matrixWorld).applyMatrix4(At)),Array.isArray(Gt)){let ne=Nt.groups;for(let fe=0,De=ne.length;fe<De;fe++){let jt=ne[fe],Pe=Gt[jt.materialIndex];Pe&&Pe.visible&&E.push(L,Nt,Pe,at,te.z,jt,j)}}else Gt.visible&&E.push(L,Nt,Gt,at,te.z,null,j)}}}let Dt=L.children;for(let Yt=0,Nt=Dt.length;Yt<Nt;Yt++)Uf(Dt[Yt],j,at,tt)}function wu(L,j,at,tt){let{opaque:nt,transmissive:Dt,transparent:Yt}=L;M.setupLightsView(at),gt===!0&&dt.setGlobalState(T.clippingPlanes,at),tt&&Rt.viewport(V.copy(tt)),nt.length>0&&Yo(nt,j,at),Dt.length>0&&Yo(Dt,j,at),Yt.length>0&&Yo(Yt,j,at),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Eu(L,j,at,tt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[tt.id]===void 0){let jt=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[tt.id]=new Cn(1,1,{generateMipmaps:!0,type:jt?kn:di,minFilter:Ri,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let Dt=M.state.transmissionRenderTarget[tt.id],Yt=tt.viewport||V;Dt.setSize(Yt.z*T.transmissionResolutionScale,Yt.w*T.transmissionResolutionScale);let Nt=T.getRenderTarget(),Gt=T.getActiveCubeFace(),ne=T.getActiveMipmapLevel();T.setRenderTarget(Dt),T.getClearColor(G),Z=T.getClearAlpha(),Z<1&&T.setClearColor(16777215,.5),T.clear(),Le&&Xt.render(at);let fe=T.toneMapping;T.toneMapping=Ai;let De=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),M.setupLightsView(tt),gt===!0&&dt.setGlobalState(T.clippingPlanes,tt),Yo(L,at,tt),de.updateMultisampleRenderTarget(Dt),de.updateRenderTargetMipmap(Dt),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Pe=0,vn=j.length;Pe<vn;Pe++){let rn=j[Pe],{object:tn,geometry:Yn,material:$t,group:ei}=rn;if($t.side===be&&tn.layers.test(tt.layers)){let ke=$t.side;$t.side=Wn,$t.needsUpdate=!0,Tu(tn,at,tt,Yn,$t,ei),$t.side=ke,$t.needsUpdate=!0,jt=!0}}jt===!0&&(de.updateMultisampleRenderTarget(Dt),de.updateRenderTargetMipmap(Dt))}T.setRenderTarget(Nt,Gt,ne),T.setClearColor(G,Z),De!==void 0&&(tt.viewport=De),T.toneMapping=fe}function Yo(L,j,at){let tt=j.isScene===!0?j.overrideMaterial:null;for(let nt=0,Dt=L.length;nt<Dt;nt++){let Yt=L[nt],{object:Nt,geometry:Gt,group:ne}=Yt,fe=Yt.material;fe.allowOverride===!0&&tt!==null&&(fe=tt),Nt.layers.test(at.layers)&&Tu(Nt,j,at,Gt,fe,ne)}}function Tu(L,j,at,tt,nt,Dt){I!==null&&nt.isNodeMaterial&&I.setObject(L,nt),L.onBeforeRender(T,j,at,tt,nt,Dt),L.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),nt.onBeforeRender(T,j,at,tt,L,Dt),nt.transparent===!0&&nt.side===be&&nt.forceSinglePass===!1?(nt.side=Wn,nt.needsUpdate=!0,T.renderBufferDirect(at,j,tt,nt,L,Dt),nt.side=Ys,nt.needsUpdate=!0,T.renderBufferDirect(at,j,tt,nt,L,Dt),nt.side=be):T.renderBufferDirect(at,j,tt,nt,L,Dt),L.onAfterRender(T,j,at,tt,nt,Dt)}function Au(L){let j=0;for(let at of L)at.texture!==null&&j++;return j}function Ia(L,j,at){j.isScene!==!0&&(j=Re);let tt=ae.get(L),nt=M.state.lights,Dt=M.state.shadowsArray,Yt=nt.state.version,Nt=ht.getParameters(L,nt.state,Dt,j,at,M.state.lightProbeGridArray),Gt=ht.getProgramCacheKey(Nt),ne=tt.programs;tt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?j.environment:null,tt.fog=j.fog;let fe=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;tt.envMap=B.get(L.envMap||tt.environment,fe),tt.envMapRotation=tt.environment!==null&&L.envMap===null?j.environmentRotation:L.envMapRotation,ne===void 0&&(L.addEventListener("dispose",we),ne=new Map,tt.programs=ne,tt.programVariants=new Map);let De=ne.get(Gt);if(De!==void 0){if(tt.currentProgram===De&&tt.lightsStateVersion===Yt)return Cu(L,Nt),De}else Nt.uniforms=ht.getUniforms(L),I!==null&&L.isNodeMaterial&&I.build(L,at,Nt),L.onBeforeCompile(Nt,T),De=ht.acquireProgram(Nt,Gt),ne.set(Gt,De),tt.uniforms=Nt.uniforms;let jt=tt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(jt.clippingPlanes=dt.uniform),Cu(L,Nt),tt.needsLights=dg(L),tt.lightsStateVersion=Yt,tt.needsLights&&(jt.ambientLightColor.value=nt.state.ambient,jt.sunLights.value=nt.state.sun,jt.sunLightShadows.value=nt.state.sunShadow,jt.directionalLights.value=nt.state.directional,jt.directionalLightShadows.value=nt.state.directionalShadow,jt.spotLights.value=nt.state.spot,jt.spotLightShadows.value=nt.state.spotShadow,jt.rectAreaLights.value=nt.state.rectArea,jt.ltc_1.value=nt.state.rectAreaLTC1,jt.ltc_2.value=nt.state.rectAreaLTC2,jt.pointLights.value=nt.state.point,jt.pointLightShadows.value=nt.state.pointShadow,jt.hemisphereLights.value=nt.state.hemi,jt.sunShadowMatrix.value=nt.state.sunShadowMatrix,jt.sunShadowCascade.value=nt.state.sunShadowCascade,jt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,jt.spotLightMatrix.value=nt.state.spotLightMatrix,jt.spotLightMap.value=nt.state.spotLightMap,jt.pointShadowMatrix.value=nt.state.pointShadowMatrix),tt.numLightProbeGrids=Au(M.state.lightProbeGridArray),tt.currentProgram=De,tt.uniformsList=null,De}function lg(L,j,at,tt,nt){let Dt=ae.get(L),Yt=Dt.currentProgram.id+","+tt+","+nt,Nt=Dt.programVariants.get(Yt);return Nt===void 0?(Nt=Ia(L,j,at),Dt.programVariants.set(Yt,Nt)):(Dt.currentProgram=Nt,Dt.uniformsList=null,Dt.outputColorSpace=tt,Dt.toneMapping=nt),Nt}function Ru(L){if(L.uniformsList===null){let j=L.currentProgram.getUniforms();L.uniformsList=_a.seqWithValue(j.seq,L.uniforms)}return L.uniformsList}function Cu(L,j){let at=ae.get(L);at.outputColorSpace=j.outputColorSpace,at.batching=j.batching,at.batchingColor=j.batchingColor,at.instancing=j.instancing,at.instancingColor=j.instancingColor,at.instancingMorph=j.instancingMorph,at.skinning=j.skinning,at.morphTargets=j.morphTargets,at.morphNormals=j.morphNormals,at.morphColors=j.morphColors,at.morphTargetsCount=j.morphTargetsCount,at.numClippingPlanes=j.numClippingPlanes,at.numIntersection=j.numClipIntersection,at.vertexAlphas=j.vertexAlphas,at.vertexTangents=j.vertexTangents,at.toneMapping=j.toneMapping}function cg(L,j,at,tt,nt){j.isScene!==!0&&(j=Re),de.resetTextureUnits();let Dt=j.fog,Yt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?j.environment:null,Nt=O===null?T.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ne.workingColorSpace,Gt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,ne=B.get(tt.envMap||Yt,Gt),fe=tt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,De=!!at.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),jt=!!at.morphAttributes.position,Pe=!!at.morphAttributes.normal,vn=!!at.morphAttributes.color,rn=Ai;tt.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(rn=T.toneMapping);let tn=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Yn=tn!==void 0?tn.length:0,$t=ae.get(tt),ei=M.state.lights;if(gt===!0&&(Ot===!0||L!==H)){let an=L===H&&tt.id===z;dt.setState(tt,L,an)}let ke=!1,hr=!1;tt.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==ei.state.version||nt.isBatchedMesh&&$t.batching===!1||!nt.isBatchedMesh&&$t.batching===!0||nt.isBatchedMesh&&$t.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&$t.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&$t.instancing===!1||!nt.isInstancedMesh&&$t.instancing===!0||nt.isSkinnedMesh&&$t.skinning===!1||!nt.isSkinnedMesh&&$t.skinning===!0||nt.isInstancedMesh&&$t.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&$t.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&$t.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&$t.instancingMorph===!1&&nt.morphTexture!==null||$t.envMap!==ne||tt.fog===!0&&$t.fog!==Dt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==dt.numPlanes||$t.numIntersection!==dt.numIntersection)||$t.vertexAlphas!==fe||$t.vertexTangents!==De||$t.morphTargets!==jt||$t.morphNormals!==Pe||$t.morphColors!==vn||$t.morphTargetsCount!==Yn||$t.numLightProbeGrids!==Au(M.state.lightProbeGridArray)?ke=!0:($t.outputColorSpace!==Nt||$t.toneMapping!==rn)&&(hr=!0):(ke=!0,$t.__version=tt.version);let $n=$t.currentProgram;(ke===!0||hr===!0)&&($n=hr===!0?lg(tt,j,nt,Nt,rn):Ia(tt,j,nt),I&&tt.isNodeMaterial&&I.onUpdateProgram(tt,$n,$t));let $o=!1,Fs=!1,ur=!1,Fe=$n.getUniforms(),zn=$t.uniforms;if(Rt.useProgram($n.program)&&($o=!0,Fs=!0,ur=!0),tt.id!==z&&(z=tt.id,Fs=!0),$o||H!==L){Rt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Fe.setValue(K,"projectionMatrix",L.projectionMatrix),Fe.setValue(K,"viewMatrix",L.matrixWorldInverse);let Dn=Fe.map.cameraPosition;Dn!==void 0&&Dn.setValue(K,ge.setFromMatrixPosition(L.matrixWorld)),Qe.logarithmicDepthBuffer&&Fe.setValue(K,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Fe.setValue(K,"isOrthographic",L.isOrthographicCamera===!0),H!==L&&(H=L,Fs=!0,ur=!0)}if($t.needsLights&&(ei.state.sunShadowMap.length>0&&Fe.setValue(K,"sunShadowMap",ei.state.sunShadowMap,de),ei.state.directionalShadowMap.length>0&&Fe.setValue(K,"directionalShadowMap",ei.state.directionalShadowMap,de),ei.state.spotShadowMap.length>0&&Fe.setValue(K,"spotShadowMap",ei.state.spotShadowMap,de),ei.state.pointShadowMap.length>0&&Fe.setValue(K,"pointShadowMap",ei.state.pointShadowMap,de)),nt.isSkinnedMesh){Fe.setOptional(K,nt,"bindMatrix"),Fe.setOptional(K,nt,"bindMatrixInverse");let an=nt.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Fe.setValue(K,"boneTexture",an.boneTexture,de))}nt.isBatchedMesh&&(Fe.setOptional(K,nt,"batchingTexture"),Fe.setValue(K,"batchingTexture",nt._matricesTexture,de),Fe.setOptional(K,nt,"batchingIdTexture"),Fe.setValue(K,"batchingIdTexture",nt._indirectTexture,de),Fe.setOptional(K,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Fe.setValue(K,"batchingColorTexture",nt._colorsTexture,de));let Di=at.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&q.update(nt,at,$n),(Fs||$t.receiveShadow!==nt.receiveShadow)&&($t.receiveShadow=nt.receiveShadow,Fe.setValue(K,"receiveShadow",nt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&j.environment!==null&&(zn.envMapIntensity.value=j.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=vy()),Fs){if(Fe.setValue(K,"toneMappingExposure",T.toneMappingExposure),$t.needsLights&&fg(zn,ur),Dt&&tt.fog===!0&&Ct.refreshFogUniforms(zn,Dt),Ct.refreshMaterialUniforms(zn,tt,$,W,M.state.transmissionRenderTarget[L.id]),$t.needsLights&&$t.numLightProbeGrids>0){let an=b,Dn=0;for(let Ji of M.state.lightProbeGridArray)Ji.texture!==null&&(an.textures[Dn]=Ji.texture,an.min[Dn]=Ji.boundingBox.min,an.max[Dn]=Ji.boundingBox.max,an.resolution[Dn]=Ji.resolution,an.intensity[Dn]=Ji.intensity,Dn++);for(let Ji in an)an[Ji].length=Dn;zn.probesSH.value=an.textures,zn.probesMin.value=an.min,zn.probesMax.value=an.max,zn.probesResolution.value=an.resolution,zn.probesIntensity.value=an.intensity}_a.upload(K,Ru($t),zn,de)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(_a.upload(K,Ru($t),zn,de),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Fe.setValue(K,"center",nt.center),Fe.setValue(K,"modelViewMatrix",nt.modelViewMatrix),Fe.setValue(K,"normalMatrix",nt.normalMatrix),Fe.setValue(K,"modelMatrix",nt.matrixWorld),tt.uniformsGroups!==void 0){let an=tt.uniformsGroups;for(let Dn=0,Ji=an.length;Dn<Ji;Dn++){let Iu=an[Dn];zt.update(Iu,$n),zt.bind(Iu,$n)}}return $n}function fg(L,j){L.ambientLightColor.needsUpdate=j,L.sunLights.needsUpdate=j,L.sunLightShadows.needsUpdate=j,L.directionalLights.needsUpdate=j,L.directionalLightShadows.needsUpdate=j,L.pointLights.needsUpdate=j,L.pointLightShadows.needsUpdate=j,L.spotLights.needsUpdate=j,L.spotLightShadows.needsUpdate=j,L.rectAreaLights.needsUpdate=j,L.hemisphereLights.needsUpdate=j}function dg(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(L,j,at){let tt=ae.get(L);tt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ae.get(L.texture).__webglTexture=j,ae.get(L.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:at,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,j){let at=ae.get(L);at.__webglFramebuffer=j,at.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(L,j=0,at=0){O=L,U=j,D=at;let tt=null,nt=!1,Dt=!1;if(L){let Nt=ae.get(L);if(Nt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(K.FRAMEBUFFER,Nt.__webglFramebuffer),V.copy(L.viewport),Y.copy(L.scissor),X=L.scissorTest,Rt.viewport(V),Rt.scissor(Y),Rt.setScissorTest(X),z=-1;return}else if(Nt.__webglFramebuffer===void 0)de.setupRenderTarget(L);else if(Nt.__hasExternalTextures)de.rebindTextures(L,ae.get(L.texture).__webglTexture,ae.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let fe=L.depthTexture;if(Nt.__boundDepthTexture!==fe){if(fe!==null&&ae.has(fe)&&(L.width!==fe.image.width||L.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(L)}}let Gt=L.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Dt=!0);let ne=ae.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ne[j])?tt=ne[j][at]:tt=ne[j],nt=!0):L.samples>0&&de.useMultisampledRTT(L)===!1?tt=ae.get(L).__webglMultisampledFramebuffer:Array.isArray(ne)?tt=ne[at]:tt=ne,V.copy(L.viewport),Y.copy(L.scissor),X=L.scissorTest}else V.copy(it).multiplyScalar($).round(),Y.copy(bt).multiplyScalar($).round(),X=Ht;if(at!==0&&(tt=C),Rt.bindFramebuffer(K.FRAMEBUFFER,tt)&&Rt.drawBuffers(L,tt),Rt.viewport(V),Rt.scissor(Y),Rt.setScissorTest(X),nt){let Nt=ae.get(L.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+j,Nt.__webglTexture,at)}else if(Dt){let Nt=j;for(let Gt=0;Gt<L.textures.length;Gt++){let ne=ae.get(L.textures[Gt]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Gt,ne.__webglTexture,at,Nt)}}else if(L!==null&&at!==0){let Nt=ae.get(L.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Nt.__webglTexture,at)}z=-1};function Pu(L){let j=ae.get(L);return(j.__readFormat!==L.format||j.__readType!==L.type)&&(j.__readFormat=L.format,j.__readType=L.type,j.__formatReadable=Qe.textureFormatReadable(L.format),j.__typeReadable=Qe.textureTypeReadable(L.type)),j}this.readRenderTargetPixels=function(L,j,at,tt,nt,Dt,Yt,Nt=0){if(!(L&&L.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=ae.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Yt!==void 0&&(Gt=Gt[Yt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt){let ne=Rt.getBoundFramebuffer(K.READ_FRAMEBUFFER);Rt.bindFramebuffer(K.READ_FRAMEBUFFER,Gt);try{let fe=L.textures[Nt],De=fe.format,jt=fe.type;L.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Nt);let Pe=Pu(fe);if(Pe.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=L.width-tt&&at>=0&&at<=L.height-nt&&K.readPixels(j,at,tt,nt,Tt.convert(De),Tt.convert(jt),Dt)}finally{Rt.bindFramebuffer(K.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(L,j,at,tt,nt,Dt,Yt,Nt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=ae.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Yt!==void 0&&(Gt=Gt[Yt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt)if(j>=0&&j<=L.width-tt&&at>=0&&at<=L.height-nt){let ne=Rt.getBoundFramebuffer(K.READ_FRAMEBUFFER);Rt.bindFramebuffer(K.READ_FRAMEBUFFER,Gt);let fe=L.textures[Nt],De=fe.format,jt=fe.type;L.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Nt);let Pe=Pu(fe);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vn=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,vn),K.bufferData(K.PIXEL_PACK_BUFFER,Dt.byteLength,K.STREAM_READ),K.readPixels(j,at,tt,nt,Tt.convert(De),Tt.convert(jt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(K.READ_FRAMEBUFFER,ne);let rn=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Yp(K,rn,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,vn),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Dt),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(vn),K.deleteSync(rn),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,j=null,at=0){let tt=Math.pow(2,-at),nt=Math.floor(L.image.width*tt),Dt=Math.floor(L.image.height*tt),Yt=j!==null?j.x:0,Nt=j!==null?j.y:0;de.setTexture2D(L,0),Rt.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,at,0,0,Yt,Nt,nt,Dt),Rt.unbindTexture()},this.copyTextureToTexture=function(L,j,at=null,tt=null,nt=0,Dt=0){let Yt,Nt,Gt,ne,fe,De,jt,Pe,vn,rn=L.isCompressedTexture?L.mipmaps[Dt]:L.image;if(at!==null)Yt=at.max.x-at.min.x,Nt=at.max.y-at.min.y,Gt=at.isBox3?at.max.z-at.min.z:1,ne=at.min.x,fe=at.min.y,De=at.isBox3?at.min.z:0;else{let Fe=Math.pow(2,-nt);Yt=Math.floor(L.width*Fe),Nt=Math.floor(L.height*Fe),L.isDataArrayTexture?Gt=rn.depth:L.isData3DTexture?Gt=Math.floor(rn.depth*Fe):Gt=1,ne=0,fe=0,De=0}tt!==null?(jt=tt.x,Pe=tt.y,vn=tt.z):(jt=0,Pe=0,vn=0);let tn=Tt.convert(j.format),Yn=Tt.convert(j.type),$t;j.isData3DTexture?(de.setTexture3D(j,0),$t=K.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(de.setTexture2DArray(j,0),$t=K.TEXTURE_2D_ARRAY):(de.setTexture2D(j,0),$t=K.TEXTURE_2D),Rt.activeTexture(K.TEXTURE0),Rt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,j.flipY),Rt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Rt.pixelStorei(K.UNPACK_ALIGNMENT,j.unpackAlignment);let ei=Rt.getParameter(K.UNPACK_ROW_LENGTH),ke=Rt.getParameter(K.UNPACK_IMAGE_HEIGHT),hr=Rt.getParameter(K.UNPACK_SKIP_PIXELS),$n=Rt.getParameter(K.UNPACK_SKIP_ROWS),$o=Rt.getParameter(K.UNPACK_SKIP_IMAGES);Rt.pixelStorei(K.UNPACK_ROW_LENGTH,rn.width),Rt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,rn.height),Rt.pixelStorei(K.UNPACK_SKIP_PIXELS,ne),Rt.pixelStorei(K.UNPACK_SKIP_ROWS,fe),Rt.pixelStorei(K.UNPACK_SKIP_IMAGES,De);let Fs=L.isDataArrayTexture||L.isData3DTexture,ur=j.isDataArrayTexture||j.isData3DTexture;if(L.isDepthTexture){let Fe=ae.get(L),zn=ae.get(j),Di=ae.get(Fe.__renderTarget),an=ae.get(zn.__renderTarget);Rt.bindFramebuffer(K.READ_FRAMEBUFFER,Di.__webglFramebuffer),Rt.bindFramebuffer(K.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let Dn=0;Dn<Gt;Dn++)Fs&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ae.get(L).__webglTexture,nt,De+Dn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ae.get(j).__webglTexture,Dt,vn+Dn)),K.blitFramebuffer(ne,fe,ne+Yt,fe+Nt,jt,Pe,jt+Yt,Pe+Nt,K.DEPTH_BUFFER_BIT,K.NEAREST);Rt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(nt!==0||L.isRenderTargetTexture||ae.has(L)){let Fe=ae.get(L),zn=ae.get(j);Rt.bindFramebuffer(K.READ_FRAMEBUFFER,N),Rt.bindFramebuffer(K.DRAW_FRAMEBUFFER,R);for(let Di=0;Di<Gt;Di++)Fs?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Fe.__webglTexture,nt,De+Di):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Fe.__webglTexture,nt),ur?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,zn.__webglTexture,Dt,vn+Di):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,zn.__webglTexture,Dt),nt!==0?K.blitFramebuffer(ne,fe,ne+Yt,fe+Nt,jt,Pe,jt+Yt,Pe+Nt,K.COLOR_BUFFER_BIT,K.NEAREST):ur?K.copyTexSubImage3D($t,Dt,jt,Pe,vn+Di,ne,fe,Yt,Nt):K.copyTexSubImage2D($t,Dt,jt,Pe,ne,fe,Yt,Nt);Rt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else ur?L.isDataTexture||L.isData3DTexture?K.texSubImage3D($t,Dt,jt,Pe,vn,Yt,Nt,Gt,tn,Yn,rn.data):j.isCompressedArrayTexture?K.compressedTexSubImage3D($t,Dt,jt,Pe,vn,rn.width,rn.height,Gt,tn,rn.data):K.texSubImage3D($t,Dt,jt,Pe,vn,Yt,Nt,Gt,tn,Yn,rn):L.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Dt,jt,Pe,Yt,Nt,tn,Yn,rn.data):L.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Dt,jt,Pe,rn.width,rn.height,tn,rn.data):K.texSubImage2D(K.TEXTURE_2D,Dt,jt,Pe,Yt,Nt,tn,Yn,rn);Rt.pixelStorei(K.UNPACK_ROW_LENGTH,ei),Rt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ke),Rt.pixelStorei(K.UNPACK_SKIP_PIXELS,hr),Rt.pixelStorei(K.UNPACK_SKIP_ROWS,$n),Rt.pixelStorei(K.UNPACK_SKIP_IMAGES,$o),Dt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&K.generateMipmap($t),Rt.unbindTexture()},this.initRenderTarget=function(L){ae.get(L).__webglFramebuffer===void 0&&de.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?de.setTextureCube(L,0):L.isData3DTexture?de.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?de.setTexture2DArray(L,0):de.setTexture2D(L,0),Rt.unbindTexture()},this.resetState=function(){U=0,D=0,O=null,Rt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};function sf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let f=0;for(let h=0;h<n.length;++h){let p=n[h],x=0,c=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in p.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(p.attributes[d]),x++}if(x!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in p.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(p.morphAttributes[d]),c++}if(c!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=p.index.count;else if(p.attributes.position!==void 0)d=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,d,h),f+=d}}if(e){let h=0,p=[];for(let x=0;x<n.length;++x){let c=n[x].index;for(let d=0;d<c.count;++d)p.push(c.getX(d)+h);h+=n[x].attributes.position.count}l.setIndex(p)}for(let h in r){let p=U0(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let x=0;x<p;++x){let c=[];for(let m=0;m<a[h].length;++m)c.push(a[h][m][x]);let d=U0(c);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function U0(n){let t,e,i,s=-1,r=0;for(let f=0;f<n.length;++f){let h=n[f];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?ai:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Je(a,e,i),l=0;for(let f=0;f<n.length;++f){let h=n[f];if(h.isInterleavedBufferAttribute){let p=l/e;for(let x=0,c=h.count;x<c;x++)for(let d=0;d<e;d++){let m=h.getComponent(x,d);o.setComponent(x+p,d,m)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var _y=new Float64Array(1),GS=new Int32Array(_y.buffer);var Co=new k;function Ci(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Co.copy(t),Co[i]=0,Co.normalize();let f=.5*a/(a+o),h=1-Co.angleTo(n)/l;return Math.sign(Co[e])===1?h*f:o/(a+o)+f+f*(1-h)}var rf=class n extends ci{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,f=new k,h=new k(t,e,i).divideScalar(2).subScalar(r),p=this.attributes.position.array,x=this.attributes.normal.array,c=this.attributes.uv.array,d=p.length/6,m=new k,u=.5/a;for(let g=0,y=0;g<p.length;g+=3,y+=2)switch(l.fromArray(p,g),f.copy(l),f.x-=Math.sign(f.x)*u,f.y-=Math.sign(f.y)*u,f.z-=Math.sign(f.z)*u,f.normalize(),p[g+0]=h.x*Math.sign(l.x)+f.x*r,p[g+1]=h.y*Math.sign(l.y)+f.y*r,p[g+2]=h.z*Math.sign(l.z)+f.z*r,x[g+0]=f.x,x[g+1]=f.y,x[g+2]=f.z,Math.floor(g/d)){case 0:m.set(1,0,0),c[y+0]=Ci(m,f,"z","y",r,i),c[y+1]=1-Ci(m,f,"y","z",r,e);break;case 1:m.set(-1,0,0),c[y+0]=1-Ci(m,f,"z","y",r,i),c[y+1]=1-Ci(m,f,"y","z",r,e);break;case 2:m.set(0,1,0),c[y+0]=1-Ci(m,f,"x","z",r,t),c[y+1]=Ci(m,f,"z","x",r,i);break;case 3:m.set(0,-1,0),c[y+0]=1-Ci(m,f,"x","z",r,t),c[y+1]=1-Ci(m,f,"z","x",r,i);break;case 4:m.set(0,0,1),c[y+0]=1-Ci(m,f,"x","y",r,t),c[y+1]=1-Ci(m,f,"y","x",r,e);break;case 5:m.set(0,0,-1),c[y+0]=Ci(m,f,"x","y",r,t),c[y+1]=1-Ci(m,f,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var pe=(n,t,e)=>n<t?t:n>e?e:n,Jt=(n,t,e)=>n+(t-n)*e,ie=(n,t,e)=>{let i=pe((e-n)/(t-n),0,1);return i*i*(3-2*i)},Pn=(n,t,e,i)=>Jt(n,t,1-Math.exp(-e*i)),pt=Math.PI*2;function He(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Io=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Js(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return Jt(Jt(Io(e,i),Io(e+1,i),a),Jt(Io(e,i+1),Io(e+1,i+1),a),o)}var Ae=(n,t,e=4)=>{let i=.5,s=0;for(let r=0;r<e;r++)s+=i*Js(n,t),n=n*2.03+17,t=t*2.03+9,i*=.5;return s},he={value:0};function of(n,t=.12,e=!1){return n.onBeforeCompile=i=>{i.uniforms.uT=he,i.vertexShader=`uniform float uT;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float ph=ip.x*.13+ip.z*.17;
#else
 float ph=0.;
#endif
 float sw=${e?"smoothstep(1.,7.,position.y)":"position.y"};
 transformed.x+=sw*${t.toFixed(3)}*(sin(uT*1.7+ph+position.y*.3)+.4*sin(uT*4.1+ph*3.+position.x*2.));
 transformed.z+=sw*${(t*.7).toFixed(3)}*cos(uT*1.3+ph*1.4+position.x);`)},n.customProgramCacheKey=()=>"sway"+t+e,n}var Mn={paint:new jn({vertexColors:!0,roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}),matte:new me({vertexColors:!0,roughness:.78}),flat:new me({vertexColors:!0,roughness:.85,flatShading:!0}),metal:new me({vertexColors:!0,roughness:.2,metalness:1}),glow:new li({vertexColors:!0}),two:new me({vertexColors:!0,roughness:.7,side:be})},Po=new Vt,mt=class{constructor(){this.b={}}add(t,e,i="paint",s=[0,0,0],r=[0,0,0],a=[1,1,1],o=null){t.index?t=t.toNonIndexed():t=t.clone(),typeof a=="number"&&(a=[a,a,a]),this.skin&&this.skin[e]&&(e=this.skin[e],i="skin");let l=this.sub&&this.sub[e],f=new se().compose(new k(...s),r.isQuaternion?r:new Te().setFromEuler(new un(...r)),new k(...a));this.xf&&f.premultiply(this.xf),t.applyMatrix4(f);let h=t.attributes.position.count,p=new Float32Array(h*3);Po.set(e);let x=i==="glow"?2.2:1;for(let c=0;c<h;c++){let d=x;o&&(d*=o(t.attributes.position.getX(c),t.attributes.position.getY(c),t.attributes.position.getZ(c),t.attributes.normal.getY(c))),l&&l(t.attributes.position.getX(c),t.attributes.position.getY(c),t.attributes.position.getZ(c),Po),p[c*3]=Po.r*d,p[c*3+1]=Po.g*d,p[c*3+2]=Po.b*d}t.setAttribute("color",new Je(p,3));for(let c of Object.keys(t.attributes))["position","normal","color"].includes(c)||t.deleteAttribute(c);return(this.b[i]=this.b[i]||[]).push(t),this}geos(){let t={};for(let e in this.b)t[e]=sf(this.b[e]);return t}mesh(t=!0){let e=new en,i=this.geos();for(let s in i){let r=new Zt(i[s],Mn[s]||this.sm);r.castShadow=t&&s!=="glow",r.receiveShadow=s!=="glow",e.add(r)}return e}},F0={},F=(n=18)=>F0[n]||(F0[n]=new pn(1,n,Math.round(n*.7))),Et=(n,t,e,i=.08,s=3)=>new rf(n,t,e,s,Math.min(i,n/2.01,t/2.01,e/2.01)),st=(n,t,e,i=18,s=!1)=>new Gs(n,t,e,i,1,s),ee=(n,t,e=16)=>new Es(n,t,e),It=(n,t,e=20,i=pt)=>new ss(n,t,10,e,i),qe=(n,t,e=12)=>new si(n,t,5,e),mn=(n,t=24)=>new ho(n.map(e=>new vt(e[0],e[1])),t),Ft=(n,t,e=14,i=8)=>new uo(new is(n.map(s=>new k(...s))),e,t,i);function Ps(n,t=2){let e=new fo(1,t),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=i.getZ(s),l=.72+.55*Ae(r*1.3+n*7+5,o*1.3+a*1.7+n*3+5,3);i.setXYZ(s,r*l,a*l*.8,o*l)}return e.computeVertexNormals(),e}function bn(n,t,e,i={}){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new Ka(s);return r.wrapS=r.wrapT=yr,r.anisotropy=8,i.data||(r.colorSpace=Gn),r}function yy(n=256,t=8,e=5){let i=new Uint8Array(n*n*4),s=(r,a,o)=>{let l=Math.floor(r),f=Math.floor(a),h=r-l,p=a-f,x=h*h*(3-2*h),c=p*p*(3-2*p),d=(m,u)=>Io((m%o+o)%o,(u%o+o)%o+o*3);return Jt(Jt(d(l,f),d(l+1,f),x),Jt(d(l,f+1),d(l+1,f+1),x),c)};for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=.5,l=0,f=t;for(let x=0;x<e;x++)l+=o*s(a/n*f,r/n*f,f),f*=2,o*=.55;let h=pe(l/1.05*255,0,255),p=(r*n+a)*4;i[p]=i[p+1]=i[p+2]=h,i[p+3]=255}return i}function af(n,t){let e=new Ss(n,t,t);return e.wrapS=e.wrapT=yr,e.magFilter=Nn,e.minFilter=Ri,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e}function My(n,t,e){let i=new Uint8Array(t*t*4),s=(r,a)=>n[((a+t)%t*t+(r+t)%t)*4]/255;for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=(s(a-1,r)-s(a+1,r))*e,l=(s(a,r-1)-s(a,r+1))*e,f=Math.hypot(o,l,1),h=(r*t+a)*4;i[h]=(o/f*.5+.5)*255,i[h+1]=(l/f*.5+.5)*255,i[h+2]=(1/f*.5+.5)*255,i[h+3]=255}return i}var mh,Lo=()=>{if(!mh){let n=yy(256,8,5);mh={noise:af(n,256),normal:af(My(n,256,5),256)}}return mh},Vi=(n,t,e)=>new Te().setFromUnitVectors(new k(0,1,0),new k(n,t,e).normalize());var lf=class{constructor(t){this.def=t,this.hw=t.hw;let e=new is(t.pts.map(p=>new k(p[0],p[2],p[1])),!0,"centripetal"),i=6e3,s=[];for(let p=0;p<=i;p++)s.push(e.getPoint(p/i));let r=[0];for(let p=1;p<=i;p++)r.push(r[p-1]+Math.hypot(s[p].x-s[p-1].x,s[p].z-s[p-1].z));this.L=r[i];let a=this.n=Math.round(this.L/2);this.ds=this.L/a;let o=()=>new Float32Array(a);Object.assign(this,{px:o(),py:o(),pz:o(),tx:o(),tz:o(),k:o(),ks:o(),bridge:new Uint8Array(a)});let l=0;for(let p=0;p<a;p++){let x=p*this.ds;for(;r[l+1]<x;)l++;let c=(x-r[l])/(r[l+1]-r[l]);this.px[p]=Jt(s[l].x,s[l+1].x,c),this.py[p]=Jt(s[l].y,s[l+1].y,c),this.pz[p]=Jt(s[l].z,s[l+1].z,c)}let f=(p,x)=>{let c=p.slice();for(let d=0;d<a;d++){let m=0;for(let u=-x;u<=x;u++)m+=c[(d+u+a)%a];p[d]=m/(2*x+1)}};f(this.px,3),f(this.pz,3),f(this.py,5);for(let p=0;p<a;p++){let x=(p+1)%a,c=(p-1+a)%a,d=this.px[x]-this.px[c],m=this.pz[x]-this.pz[c],u=Math.hypot(d,m);this.tx[p]=d/u,this.tz[p]=m/u}for(let p=0;p<a;p++){let x=(p+1)%a,c=(p-1+a)%a;this.k[p]=((this.tx[x]-this.tx[c])*-this.tz[p]+(this.tz[x]-this.tz[c])*this.tx[p])/(2*this.ds)}f(this.k,3),this.ks.set(this.k),f(this.ks,8);let h=this.ov=new Uint8Array(a);for(let p=0;p<a;p++){let x=p/a;h[p]=t.over&&x>t.over[0]&&x<t.over[1]?1:0,this.bridge[p]=h[p]||t.water&&t.water(this.px[p],this.pz[p])>.25?1:0}this.ramps=t.ramps.map(([p,x])=>({s:p*this.L,d:x,w:3.4,len:9,h:1.7})),this.terrain()}wrap(t){return(t%this.L+this.L)%this.L}at(t,e){let i=this.wrap(e)/this.ds,s=Math.floor(i)%this.n,r=i-Math.floor(i);return Jt(t[s],t[(s+1)%this.n],r)}pos(t,e,i={}){let s=this.at(this.tx,t),r=this.at(this.tz,t);return i.x=this.at(this.px,t)-r*e,i.z=this.at(this.pz,t)+s*e,i.tx=s,i.tz=r,i}lim(t){let e=this.wrap(t)/this.L;return this.def.narrow&&e>this.def.log[0]&&e<this.def.log[1]?this.hw+1.8:this.bridge[Math.floor(this.wrap(t)/this.ds)%this.n]?this.hw-.4:this.hw+5.5}ramp(t,e){for(let i of this.ramps){let s=this.wrap(t-i.s);if(s<i.len&&Math.abs(e-i.d)<i.w)return Math.pow(s/i.len,1.35)*i.h}return 0}ground(t,e){let i=this.at(this.py,t),s=Math.abs(e)-this.hw;if(s<.9)return i+(s>0?.08:0)+this.ramp(t,e);let r=this.pos(t,e);return Math.min(i+.05,Jt(i,this.height(r.x,r.z),pe((s-.9)/.8,0,1)))}near(t,e){let i=1e9,s=0;for(let r=0;r<this.n;r+=3){let a=(this.px[r]-t)**2+(this.pz[r]-e)**2;a<i&&(i=a,s=r)}return[Math.sqrt(i),s]}inside(t,e){let i=!1;for(let s=0,r=this.n-4;s<this.n;r=s,s+=4){let a=this.pz[s],o=this.pz[r];a>e!=o>e&&t<(this.px[r]-this.px[s])*(e-a)/(o-a)+this.px[s]&&(i=!i)}return i}terrain(){let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let c=0;c<this.n;c++)t=Math.min(t,this.px[c]),e=Math.max(e,this.px[c]),i=Math.min(i,this.pz[c]),s=Math.max(s,this.pz[c]);this.cx=(t+e)/2,this.cz=(i+s)/2;let r=this.size=Math.max(e-t,s-i)+320,a=this.G=Math.round(r/3.1);this.cell=r/a,this.ox=this.cx-r/2,this.oz=this.cz-r/2;let o=a+1;this.h=new Float32Array(o*o),this.dist=new Float32Array(o*o);let l=this.hw,f=this.n,{px:h,py:p,pz:x}=this;for(let c=0;c<o;c++)for(let d=0;d<o;d++){let m=this.ox+d*this.cell,u=this.oz+c*this.cell,g=1e9,y=0,S=0;for(let _=0;_<f;_+=3){let w=(h[_]-m)**2+(x[_]-u)**2;if(w<g&&(g=w),this.ov[_])continue;let T=1/((w+4)*(w+4)*(w+4));y+=T,S+=T*p[_]}let b=Math.sqrt(g),E=b<170&&this.inside(m,u),M=this.def.base(m,u,b,E),v=Jt(S/y-.42,M,ie(l+7,l+34,b));if(this.def.water){let _=this.def.water(m,u);_>0&&(v=Jt(v,Math.min(v,this.def.deep??-3.2),ie(0,1,_)))}this.h[c*o+d]=v,this.dist[c*o+d]=E?-b:b}}height(t,e){let i=pe((t-this.ox)/this.cell,0,this.G-.001),s=pe((e-this.oz)/this.cell,0,this.G-.001),r=i|0,a=s|0,o=i-r,l=s-a,f=this.G+1,h=this.h[a*f+r],p=this.h[a*f+r+1],x=this.h[a*f+f+r],c=this.h[a*f+f+r+1];return o+l<1?h+(p-h)*o+(x-h)*l:c+(x-c)*(1-o)+(p-c)*(1-l)}dst(t,e){let i=pe(Math.round((t-this.ox)/this.cell),0,this.G),s=pe(Math.round((e-this.oz)/this.cell),0,this.G);return this.dist[s*(this.G+1)+i]}under(t,e){let i=1e9;for(let s=0;s<this.n;s++)this.ov[s]||(i=Math.min(i,(this.px[s]-t)**2+(this.pz[s]-e)**2));return Math.sqrt(i)}under2(t){if(!this.def.over)return 99;let e=this.pos(t,0),i=1e9,s=Math.floor(this.wrap(t)/this.ds);for(let r=0;r<this.n;r++)this.ov[r]!==this.ov[s]&&(i=Math.min(i,Math.hypot(this.px[r]-e.x,this.pz[r]-e.z)));return i}cross(){let t=[];if(this.def.over){for(let e=0;e<this.n;e++)if(this.ov[e])for(let i=0;i<this.n;i++)!this.ov[i]&&Math.hypot(this.px[e]-this.px[i],this.pz[e]-this.pz[i])<2&&t.push([(e/this.n).toFixed(3),(i/this.n).toFixed(3),(this.py[e]-this.py[i]).toFixed(1)].join("/"))}return t}check(){let t=1e9,e=1e9;for(let i=0;i<this.n;i++){t=Math.min(t,1/Math.abs(this.k[i]));for(let s=i+40;s<this.n;s+=2)this.n-(s-i)>40&&!this.ov[i]&&!this.ov[s]&&(e=Math.min(e,Math.hypot(this.px[i]-this.px[s],this.pz[i]-this.pz[s])))}return{L:this.L|0,minR:t|0,near:e|0,bridge:this.bridge.reduce((i,s)=>i+s,0)*this.ds|0}}},Qn=(n,t,e,i,s,r,a=.35)=>{let o=Math.hypot((n-e)/s,(t-i)/r);return pe((1-o)/a,0,1)},gh=[48,64],vh={id:"jungle",cliff:[70,232],frogs:[[.2,1],[.25,-1],[.44,-1],[.488,1],[.985,-1],[.985,1]],name:"Junglebaan",hw:6.8,temple:gh,fall:[142,239,13,35],pts:[[0,70,5],[0,-10,5],[12,-90,7],[60,-138,12],[128,-134,18],[168,-84,20],[142,-28,14],[98,8,10],[114,62,7],[176,84,5.4],[198,142,4],[148,184,3.6],[76,172,4],[22,142,5]],base:(n,t,e,i)=>{let s=i?4.5+Ae(n*.02+3,t*.02+8)*7:5+Ae(n*.016+13,t*.016+2)*12+ie(46,150,e)*(10+Ae(n*.02+5,t*.02)*44),r=Math.hypot(n-gh[0],t-gh[1]);s=Jt(5.5,s,ie(26,38,r));let a=ie(0,1,pe((n-58)/26,0,1))*ie(0,1,pe((262-n)/40,0,1));return Jt(s,35+Ae(n*.05,t*.05)*7,ie(233,243,t+Ae(n*.07,3)*9-4)*a)},water:(n,t)=>Math.max(Qn(n,t,132,208,76,48)*(t<241?1:0),Qn(n,t,44,9,23,17)),ramps:[[.262,0],[.415,1.5]],pads:[[.055,-2.2],[.345,2.5],[.6,0],[.905,2]],boxes:[.15,.385,.64,.93],log:[.105,.14],arches:[.215,.235,.452,.472]},by=[[46,20,20],[-62,-62,24],[-112,62,17],[62,110,26],[-40,112,18],[-215,-120,24],[-100,-205,26],[95,-60,30],[-230,70,28],[-120,148,15],[-20,-190,22],[-235,230,26],[40,215,30],[-112,2,9]],O0=(n,t,e=by)=>{let i=0;for(let[s,r,a]of e){let o=Math.hypot(n-s,t-r)/a;o<1.7&&(i+=o<1?(o*o-1)*a*.24+a*.085:a*.085*Math.pow(1-(o-1)/.7,2))}return i},z0={id:"ruimte",kloof:[-112,224],hw:7,grav:13.5,deep:-30,narrow:!0,pts:[[0,70,9],[0,-20,9],[-14,-95,11],[-64,-148,16],[-138,-146,23],[-176,-88,22],[-150,-28,15],[-84,8,10],[-76,62,8],[-128,98,11],[-190,122,16],[-206,178,18],[-152,226,16],[-76,216,12],[-16,164,9]],base:(n,t,e)=>6+Ae(n*.018+4,t*.018+9)*7+O0(n,t)+ie(40,90,e)*Ae(n*.03,t*.03+3)*18-ie(95,165,e)*70,water:(n,t)=>Qn(n,t,-112,224,46,46,.28),ramps:[[.085,0],[.455,-1.5],[.9,0]],pads:[[.14,2.2],[.4,-2],[.66,0],[.965,-2]],boxes:[.115,.345,.6,.86],log:[.225,.295]},B0={id:"snoep",hw:6.8,narrow:!0,pts:[[0,60,5],[0,-25,5],[24,-92,9],[84,-122,16],[142,-92,20],[138,-34,15],[104,14,9],[138,58,7],[204,62,6],[250,104,5],[236,162,4.6],[170,190,4.6],[112,172,6],[80,134,9],[44,146,8],[12,118,6]],base:(n,t,e)=>{let i=5+3.2*Math.sin(n*.045+1)*Math.cos(t*.04)+Ae(n*.02,t*.02)*5,s=ie(34,100,e);return i+s*(9+11*Math.sin(n*.05)*Math.sin(t*.045+2)+Ae(n*.02+7,t*.02)*20)},water:(n,t)=>Math.max(Qn(n,t,207,182,50,34),Qn(n,t,52,-22,26,30)),ramps:[[.49,0],[.77,1.2]],pads:[[.06,2.2],[.4,-2.2],[.7,0],[.93,-1.5]],boxes:[.14,.375,.55,.84],log:[.175,.235]},k0={id:"zee",kloof:[-56,232],hw:7,grav:16,deep:-24,narrow:!0,pts:[[0,66,6],[0,-24,6],[-26,-88,5],[-86,-112,8],[-134,-76,13],[-176,-42,18],[-224,-10,18],[-228,52,13],[-178,88,9],[-122,66,7],[-82,88,5],[-92,148,6],[-84,206,8],[-28,228,9],[18,186,8],[14,126,6]],base:(n,t,e)=>4+Ae(n*.022+2,t*.022)*6+Math.sin(n*.09+Ae(n*.03,t*.03)*6)*.5+ie(34,110,e)*(3+Math.pow(Ae(n*.032+9,t*.032),1.6)*58),water:(n,t)=>Qn(n,t,-56,232,42,36,.3),ramps:[[.33,0],[.55,1.5]],pads:[[.07,-2.2],[.44,2],[.68,-1],[.94,1.5]],boxes:[.15,.4,.6,.9],log:[.235,.31]},xh=[62,-18],H0={id:"mist",auto:1,hw:6.8,temple:xh,fall:[-112,243,13,35],cliff:[-186,-38],frogs:[[.985,-1],[.985,1],[.3,1],[.55,-1]],pts:[[0,70,5],[0,-10,5],[-14,-84,8],[-58,-132,14],[-120,-128,20],[-146,-76,23],[-112,-26,17],[-62,12,11],[-72,64,7],[-126,76,6],[-184,104,5],[-184,164,4],[-122,196,3.6],[-52,188,4],[-10,140,5]],base:(n,t,e,i)=>{let s=i?4+Ae(n*.021+6,t*.021+1)*8:5+Ae(n*.016+33,t*.016+7)*13+ie(46,150,e)*(8+Ae(n*.02+1,t*.02+9)*46);s=Jt(5.5,s,ie(26,38,Math.hypot(n-xh[0],t-xh[1])));let r=ie(0,1,pe((n+206)/30,0,1))*ie(0,1,pe((-18-n)/30,0,1));return Jt(s,35+Ae(n*.05+4,t*.05)*7,ie(233,243,t+Ae(n*.07+9,3)*9-4)*r)},water:(n,t)=>Math.max(Qn(n,t,-114,212,72,46)*(t<241?1:0),Qn(n,t,-34,92,18,16)),ramps:[[.335,0],[.5,-1.5]],pads:[[.05,2.2],[.42,-2.2],[.63,0],[.915,2]],boxes:[.13,.36,.6,.9],log:[.155,.2],arches:[.27,.285,.455,.47]},Sy=[[46,10,20],[70,110,28],[-60,-60,20],[-210,-110,26],[-60,-190,24],[-290,20,30],[-190,55,14],[-200,190,30],[60,210,26],[95,-90,30],[-110,40,11],[-280,140,22]],G0={id:"ijs",haz:[[.15,.75],[.44,-.9],[.73,.8]],auto:1,hw:7,grav:13.5,deep:-30,narrow:!0,kloof:[-62,92],pts:[[0,70,9],[0,-24,9],[-20,-94,10],[-78,-136,13],[-136,-110,12],[-150,-50,9],[-150,20,8],[-160,88,9],[-206,118,12],[-250,76,16],[-238,10,20],[-186,-22,22],[-118,-16,21],[-74,24,17],[-64,88,13],[-66,150,10],[-54,188,9],[-26,200,9],[-5,172,9],[0,122,9]],base:(n,t,e)=>6+Ae(n*.018+14,t*.018+2)*8+O0(n,t,Sy)+ie(40,90,e)*Math.pow(Ae(n*.03+8,t*.03),1.5)*34-ie(95,165,e)*70,water:(n,t)=>Qn(n,t,-62,92,42,36,.28),ramps:[[.1,0],[.42,1.5]],pads:[[.055,2.2],[.33,-2],[.56,0],[.9,2]],boxes:[.125,.345,.53,.82],log:[.185,.245],over:[.617,.692]},V0={id:"feest",auto:1,hw:6.8,narrow:!0,pts:[[0,62,5],[0,-26,5],[16,-96,8],[66,-138,13],[128,-132,13],[160,-82,9],[162,-16,7],[166,52,7],[206,96,8],[252,70,11],[254,6,15],[206,-26,18],[140,-24,19],[86,0,15],[72,58,10],[104,112,7],[94,170,6],[40,182,6],[6,132,6]],base:(n,t,e)=>{let i=5+3.2*Math.sin(n*.045+2)*Math.cos(t*.04+1)+Ae(n*.02+5,t*.02)*5,s=ie(34,100,e);return i+s*(9+11*Math.sin(n*.05+2)*Math.sin(t*.045)+Ae(n*.02+1,t*.02+7)*20)},water:(n,t)=>Math.max(Qn(n,t,100,110,34,24),Qn(n,t,-44,-60,26,30)),ramps:[[.3,0],[.87,-1.2]],pads:[[.06,-2.2],[.33,2.2],[.645,0],[.94,1.5]],boxes:[.14,.345,.62,.85],log:[.125,.175],over:[.597,.668]},W0={id:"diep",auto:1,hw:7,grav:16,deep:-24,narrow:!0,kloof:[168,12],pts:[[0,70,6],[0,-26,6],[-18,-92,7],[-4,-150,10],[50,-180,14],[108,-156,18],[118,-100,17],[86,-50,12],[96,0,7],[150,16,6],[206,4,6],[252,44,8],[244,108,13],[186,134,16],[126,100,13],[78,120,9],[64,176,7],[22,182,6],[2,130,6]],base:(n,t,e)=>4+Ae(n*.022+12,t*.022+4)*6+Math.sin(n*.09+Ae(n*.03+4,t*.03)*6)*.5+ie(34,110,e)*(4+Math.pow(Ae(n*.032+2,t*.032+8),1.5)*62),water:(n,t)=>Qn(n,t,168,12,42,40,.3),ramps:[[.25,0],[.685,-1.5]],pads:[[.07,2.2],[.455,-2],[.66,1],[.935,-1.5]],boxes:[.14,.4,.63,.88],log:[.255,.325]},q0=(n,t,e,i)=>Jt(5.2+2.4*Math.sin(n*.05+i)*Math.cos(t*.043+i*2)+Ae(n*.02+i,t*.02)*4+ie(30,70,e)*(3+9*Ae(n*.022+3,t*.022+i)),-1.6,ie(92,122,e)),X0={id:"speel",auto:1,hw:7,narrow:!0,haz:[[.155,.75],[.435,-.85],[.74,.8]],deep:-2.4,pts:[[0,70,6],[0,-26,6],[18,-92,8],[72,-136,12],[140,-142,17],[192,-106,19],[188,-46,16],[134,-20,12],[88,10,8],[96,62,6],[150,78,6],[206,100,7],[214,158,8],[166,198,8],[108,184,6],[60,196,6],[12,182,6],[0,134,6]],base:(n,t,e)=>q0(n,t,e,1),water:(n,t)=>Math.max(Qn(n,t,196,128,44,30),Qn(n,t,106,-138,24,30)),ramps:[[.3,0],[.615,1.5]],pads:[[.06,2.2],[.345,-2],[.53,0],[.93,2]],boxes:[.13,.38,.57,.85],log:[.395,.445]},Y0={id:"pyjama",auto:1,hw:7,narrow:!0,haz:[[.14,-.75],[.47,.85],[.79,-.8]],deep:-2.4,pts:[[0,70,6],[0,-26,6],[-16,-96,8],[-70,-142,10],[-132,-124,10],[-150,-62,8],[-120,-10,6],[-126,46,6],[-178,80,8],[-234,54,12],[-240,-8,16],[-196,-46,18.5],[-88,-44,18],[-56,8,13],[-70,70,9],[-104,124,7],[-82,182,6],[-28,188,6],[0,134,6]],base:(n,t,e)=>q0(n,t,e,4),water:(n,t)=>Math.max(Qn(n,t,-104,140,34,24),Qn(n,t,-96,-136,24,28)),ramps:[[.335,0],[.745,1.2]],pads:[[.055,-2.2],[.3,2],[.685,0],[.94,-2]],boxes:[.12,.385,.7,.87],log:[.405,.455],over:[.572,.655]};var nn=n=>new Vt(n),_h={dag:{name:"Ochtend",top:"#1f86d8",mid:"#6cc4ee",hor:"#d3eddb",sun:"#fff1cc",sunI:3.9,dir:[-.78,.6,-.2],hemiS:"#bfe6ff",hemiG:"#5f7a35",hemiI:.75,env:.75,fog:"#bfe3d4",fogD:.0031,cloud:"#ffffff",cloudD:"#a9c9dc",cov:.5,water:"#0f8f8c",deep:"#05484f",exp:1,bloom:.35,rays:.5,sat:1.14},avond:{name:"Zonsondergang",top:"#37407f",mid:"#e07a5f",hor:"#ffcf8f",sun:"#ffdcb0",sunI:4,dir:[-.72,.34,-.6],hemiS:"#ffe0cc",hemiG:"#6a6a3a",hemiI:1,env:.95,fog:"#f2bf92",fogD:.0034,cloud:"#ffd0a0",cloudD:"#a8567a",cov:.56,water:"#3a7f86",deep:"#16303f",exp:1.1,bloom:.55,rays:.6,sat:1},nacht:{name:"Vuurvliegnacht",top:"#050d2c",mid:"#12315f",hor:"#2b6a7c",sun:"#9cc4ff",sunI:3,dir:[-.5,.55,-.66],hemiS:"#4f7fc0",hemiG:"#16303a",hemiI:1.5,env:1.3,fog:"#1b4a5c",fogD:.0042,cloud:"#3f6790",cloudD:"#0d1f40",cov:.42,water:"#0b4a5e",deep:"#041a2c",exp:1.45,bloom:.9,rays:0,sat:1.12,night:1},ruimte:{name:"Ruimte",space:1,planet:[.34,.3,-.86],top:"#7a3bd0",mid:"#d03a8a",hor:"#060818",sun:"#fff3e0",sunI:3.6,dir:[.62,.55,.56],hemiS:"#8fa0ff",hemiG:"#6a4a90",hemiI:1.15,env:1,fog:"#1a1440",fogD:.0011,cov:0,exp:1.15,bloom:.75,rays:0,sat:1.12},snoep:{name:"Snoepwereld",top:"#5aa8f0",mid:"#a9dcff",hor:"#ffe3ee",sun:"#fff0d8",sunI:3.5,dir:[-.6,.66,.44],hemiS:"#dff0ff",hemiG:"#f0a8b8",hemiI:.75,env:.7,fog:"#ffdcea",fogD:.003,cloud:"#ffffff",cloudD:"#ffb6d6",cov:.55,exp:.88,bloom:.28,rays:0,sat:1.12},mist:{name:"Mistvallei",mist:1,top:"#7fb2c4",mid:"#c6dccb",hor:"#fbe9bf",sun:"#ffeeb8",sunI:3.7,dir:[.7,.5,-.52],hemiS:"#e0f0e6",hemiG:"#6a7a3a",hemiI:1,env:.85,fog:"#dbe6cb",fogD:.0066,cloud:"#fffbe8",cloudD:"#b4ccc4",cov:.62,water:"#2f8f80",deep:"#0c4a4a",exp:1.02,bloom:.45,rays:.75,sat:1.12},ijs:{name:"IJsmaan",space:1,planet:[-.5,.34,-.8],top:"#1f9ad0",mid:"#2a6ae0",hor:"#04101c",sun:"#e4f4ff",sunI:3.3,dir:[-.55,.58,.6],hemiS:"#a8dcff",hemiG:"#6a9ac0",hemiI:1.5,env:1.15,fog:"#123a58",fogD:.0022,cov:0,exp:1.05,bloom:.7,rays:0,sat:1.12},speel:{name:"Speelkamer",top:"#fff3d8",mid:"#e8f0e8",hor:"#cfe6ee",sun:"#ffecc4",sunI:3.9,dir:[-.66,.66,.36],hemiS:"#eaf4ff",hemiG:"#d8a878",hemiI:.85,env:.6,fog:"#bcdcea",fogD:.0013,cov:0,cloud:"#ffffff",cloudD:"#ffffff",exp:.86,bloom:.22,rays:0,sat:1.13},pyjama:{name:"Pyjamanacht",night:1,top:"#223066",mid:"#2e4488",hor:"#44589c",sun:"#b0c8ff",sunI:2,dir:[-.62,.62,.48],hemiS:"#7f90e0",hemiG:"#8a6a90",hemiI:1.35,env:.95,fog:"#26366e",fogD:.0021,cov:0,cloud:"#3f5790",cloudD:"#26366e",exp:1.25,bloom:.85,rays:0,sat:1.14},feest:{name:"Taartenfeest",top:"#2a2070",mid:"#a04aa8",hor:"#ffa08a",sun:"#ffdcc8",sunI:2.9,dir:[-.5,.5,.7],hemiS:"#c4b8ff",hemiG:"#c08a98",hemiI:1.15,env:.7,fog:"#a4609c",fogD:.003,cloud:"#ff9ac0",cloudD:"#4a2f90",cov:.44,exp:1.12,bloom:.75,rays:0,sat:1.04},diep:{name:"Diepzee",sea:1,top:"#2a7fb0",mid:"#0f3f80",hor:"#0a2050",sun:"#9fd8ff",sunI:2.3,dir:[-.34,.9,.28],hemiS:"#6fa8e0",hemiG:"#6a5ab0",hemiI:2.1,env:.8,fog:"#0c2c62",fogD:.01,cov:0,exp:1.3,bloom:.8,rays:.28,sat:1.16},zee:{name:"Onderwater",sea:1,top:"#8ff0ea",mid:"#1f9fc4",hor:"#0f6fa0",sun:"#fff6e6",sunI:3.3,dir:[-.34,.9,.28],hemiS:"#d4e8f0",hemiG:"#8a7a80",hemiI:1.25,env:.5,fog:"#1380ae",fogD:.0095,cov:0,exp:1.1,bloom:.5,rays:.5,sat:1.14}},wy=`float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.07+3.1;a*=.5;}return s;}`;function yh(n,t,e){let i=new k(...t.dir).normalize(),s=new Zt(new pn(50,48,32),new Ue({side:Wn,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:nn(t.top)},b:{value:nn(t.mid)},c:{value:nn(t.hor)},s:{value:nn(t.sun)},d:{value:i},w:{value:nn(t.cloud)},e:{value:nn(t.cloudD)},cov:{value:t.cov},nt:{value:t.night?1:0},gr:{value:nn(t.hemiG).multiplyScalar(.5)},disc:{value:e?1:.25},md:{value:t.space?1:t.sea?2:0},pd:{value:new k(...t.planet||[0,1,0]).normalize()}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b,c,s,d,w,e,gr;uniform float cov,nt,disc,md;uniform vec3 pd;${wy}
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
  col=mix(col,gr,smoothstep(0.,-.12,y));gl_FragColor=vec4(col,1.);}`})),r=new es;r.add(s);let a=new Pr(e?1024:128,{type:kn,generateMipmaps:!0,minFilter:Ri});return new Xs(.1,100,a).update(n,r),s.geometry.dispose(),s.material.dispose(),a}function Ey(){let t=document.createElement("canvas");t.width=512*4,t.height=512*2;let e=t.getContext("2d"),i=He(5),s=(h,p,x,c,d,m,u,g=1)=>{e.save(),e.translate(h,p),e.rotate(d);let y=e.createLinearGradient(0,-c,0,c);if(y.addColorStop(0,m),y.addColorStop(.5,u),y.addColorStop(.52,m),y.addColorStop(1,u),e.fillStyle=y,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(x*.25,-c*1.25,x*.75,-c,x,0),e.bezierCurveTo(x*.75,c,x*.25,c*1.25,0,0),e.fill(),g){e.strokeStyle="rgba(255,255,235,.35)",e.lineWidth=Math.max(1,c*.07),e.beginPath(),e.moveTo(0,0),e.lineTo(x*.95,0);for(let S=1;S<7;S++){let b=S/7.5*x,E=c*.62*Math.sin(S/7.5*Math.PI);e.moveTo(b,0),e.lineTo(b+x*.1,-E),e.moveTo(b,0),e.lineTo(b+x*.1,E)}e.stroke()}e.restore()},r=h=>`hsl(0,0%,${h}%)`,a=(h,p)=>{e.save(),e.translate(h%4*512,(h>>2)*512),e.beginPath(),e.rect(2,2,508,508),e.clip(),p(),e.restore()};a(0,()=>{for(let h=0;h<64;h++){let p=1-h/64,x=i()*pt,c=p*512*.34,d=60+34*(1-p)+i()*8-8;s(512/2+Math.cos(x)*c*.9,512/2+Math.sin(x)*c*.9,512*(.15+i()*.05),512*.042,x+(i()-.5)*1.1,r(d),r(d-15),0)}}),a(1,()=>{e.strokeStyle=r(55),e.lineWidth=9,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.95,512/2),e.stroke();for(let h=0;h<27;h++){let p=h/27,x=512*(.05+p*.9),c=512*.45*Math.pow(Math.sin(Math.PI*(.12+p*.86)),.7)*(1-p*.25);for(let d of[-1,1])s(x,512/2,c,512*.02,d*(1.2-p*.5),r(92-i()*12),r(74),0)}}),a(2,()=>{s(0,512/2,512*.99,512*.36,0,r(93),r(76))}),a(3,()=>{for(let h=0;h<34;h++){let p=512*(.2+i()*.6),x=p+(p-512/2)*(.5+i()*.6),c=512*(.45+i()*.5),d=e.createLinearGradient(0,512,0,512-c);d.addColorStop(0,r(42)),d.addColorStop(1,r(96)),e.fillStyle=d,e.beginPath(),e.moveTo(p-9,512),e.quadraticCurveTo(p-3,512-c*.6,x,512-c),e.quadraticCurveTo(p+9,512-c*.5,p+10,512),e.fill()}}),a(4,()=>{e.fillStyle=r(86),e.beginPath(),e.moveTo(6,512/2),e.bezierCurveTo(512*.02,512*.02,512*.55,-512*.02,512*.97,512/2),e.bezierCurveTo(512*.55,512*1.02,512*.02,512*.98,6,512/2),e.fill(),e.globalCompositeOperation="destination-out";for(let h of[-1,1])for(let p=0;p<6;p++){let x=512*(.16+p*.125);e.beginPath(),e.moveTo(x+512*.03,512/2+h*512*.1),e.quadraticCurveTo(x+512*.11,512/2+h*512*.3,x+512*.2,512/2+h*512*.55),e.lineTo(x+512*.25,512/2+h*512*.55),e.quadraticCurveTo(x+512*.13,512/2+h*512*.28,x+512*.03,512/2+h*512*.1),e.fill()}e.globalCompositeOperation="source-over",e.strokeStyle="rgba(255,255,240,.5)",e.lineWidth=8,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.9,512/2),e.stroke(),e.lineWidth=3,e.beginPath();for(let h of[-1,1])for(let p=0;p<6;p++){let x=512*(.1+p*.125);e.moveTo(x,512/2),e.quadraticCurveTo(x+512*.06,512/2+h*512*.2,x+512*.13,512/2+h*512*.34)}e.stroke()}),a(5,()=>{for(let h=0;h<2;h++)for(let p=0;p<5;p++)s(512/2,512/2,512*(.46-h*.14),512*(.15-h*.04),p/5*pt+h*.6-.3,r(97),r(80+h*8));e.fillStyle="#ffd23c",e.beginPath(),e.arc(512/2,512/2,512*.075,0,pt),e.fill()}),a(6,()=>{e.strokeStyle=r(45),e.lineWidth=10,e.beginPath(),e.moveTo(0,512/2);for(let h=0;h<=20;h++)e.lineTo(h*512/20,512/2+Math.sin(h*1.1)*10);e.stroke();for(let h=0;h<26;h++)s(h/26*512,512/2,512*.14,512*.045,(h%2?1:-1)*(.8+i()*.6),r(90-i()*14),r(68),0)}),a(7,()=>{e.strokeStyle=r(80),e.lineWidth=12,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.97,512/2),e.stroke();for(let h=0;h<46;h++){let p=h/46,x=512*(.03+p*.94),c=512*.5*Math.pow(Math.sin(Math.PI*(.16+p*.8)),.6);for(let d of[-1,1])s(x,512/2,c,512*.013,d*(1.15-p*.6)+(i()-.5)*.08,r(95-i()*14),r(72),0)}});let o=e.getImageData(0,0,t.width,t.height),l=o.data;for(let h=0;h<l.length;h+=4)l[h+3]<8&&(l[h]=l[h+1]=l[h+2]=190,l[h+3]=0);let f=new Ss(new Uint8Array(l.buffer),t.width,t.height);return f.colorSpace=Gn,f.magFilter=Nn,f.minFilter=Ri,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var Wi=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}strip(t,e,i,s,r={}){let a=this.p.length/3,o=i%4/4,l=(i>>2)/2,f=nn(s),h=t.length,p=.004;return t.forEach((x,c)=>{let d=c/(h-1),m=r.side,u=r.nor?r.nor(x,d):[0,1,0];for(let g of[-1,1]){let y=e*(r.wf?r.wf(d):1)/2,S=(r.fold||0)*y,b=x[0]+m[0]*g*y,E=x[1]+m[1]*g*y-S,M=x[2]+m[2]*g*y;this.p.push(b,E,M),this.n.push(...u),this.u.push(o+p+d*(.25-2*p),l+2*p+(g*.5+.5)*(.5-4*p));let v=r.sh?r.sh(d,E):1;this.c.push(f.r*v,f.g*v,f.b*v)}c&&this.i.push(a+c*2-2,a+c*2-1,a+c*2,a+c*2-1,a+c*2+1,a+c*2)}),this}geo(){let t=new ve,e=(i,s,r)=>t.setAttribute(i,new qt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("uv",this.u,2),e("color",this.c,3),t.setIndex(this.i),t}};function Do(n,t,e,i,s,r,a,o,l,f){let h=nn(l);for(let p=0;p<a;p++){let x=1-2*(p+.5)/a*.86,c=p*2.39996+o(),d=Math.sqrt(Math.max(0,1-x*x)),m=[Math.cos(c)*d,x,Math.sin(c)*d],u=.74+o()*.26,g=[t+m[0]*s*u,e+m[1]*r*u,i+m[2]*s*u],y=new k(...m).addScaledVector(new k(o()-.5,o()-.5,o()-.5),1.1).normalize(),S=new k(o()-.5,o()-.5,o()-.5).cross(y).normalize(),b=y.clone().cross(S),E=f*(.8+o()*.5),M=.42+.58*ie(-1,.9,x)+(o()-.5)*.16,v=h.clone().offsetHSL((o()-.5)*.035,0,(o()-.5)*.03),_=new k(m[0],m[1]+.45,m[2]).normalize().toArray();n.strip([[g[0]-S.x*E/2,g[1]-S.y*E/2,g[2]-S.z*E/2],[g[0]+S.x*E/2,g[1]+S.y*E/2,g[2]+S.z*E/2]],E,0,v,{side:b.toArray(),nor:()=>_,sh:()=>M})}}var cf=(n,t,e,i,s=0,r=5,a=0)=>{let o=[];for(let l=0;l<=r;l++){let f=l/r;o.push([Math.cos(n)*(a+t*f*(1-.18*f)),s+e*Math.sin(f*1.7)-i*f*f,Math.sin(n)*(a+t*f*(1-.18*f))])}return o},ff=n=>(t,e)=>{let i=[Math.cos(n)*(.2+e*.5),1,Math.sin(n)*(.2+e*.5)],s=Math.hypot(...i);return i.map(r=>r/s)};function Ty(){let n=He(11),t={},e=(s,r,a,o=0)=>{let l=new mt,f=He(a);l.add(Ft([[0,-1,0],[o*.1,s*.35,.2],[o*.5,s*.7,-.2],[o,s,0]],r,10,9),"#8a7156","bark",[0,0,0],[0,0,0],1,(h,p)=>.55+.5*ie(0,s,p));for(let h=0;h<6;h++){let p=h/6*pt+f();l.add(Ft([[Math.cos(p)*r*.5,2.7,Math.sin(p)*r*.5],[Math.cos(p)*r*1.5,.9,Math.sin(p)*r*1.5],[Math.cos(p)*r*3.1,-.5,Math.sin(p)*r*3.1]],r*.42,6,6),"#7c654c","bark",[0,0,0],[0,0,0],1,(x,c)=>.5+.3*ie(0,3,c))}for(let h=0;h<4;h++){let p=h/4*pt+f()*1.5,x=s*(.66+f()*.2);l.add(Ft([[o*.5,x,0],[o*.6+Math.cos(p)*1.9,x+1.7,Math.sin(p)*1.9],[o+Math.cos(p)*3.4,x+2.5,Math.sin(p)*3.4]],r*.34,5,6),"#7c654c","bark")}return l.geos().bark};for(let s=0;s<3;s++){let r=[12,15.5,10][s],a=[1,-1.2,.6][s],o=new Wi,l=["#4f9a34","#3b8a3f","#6fae37"][s];Do(o,a,r+1,0,4.1,2.7,44,n,l,3);for(let f=0;f<5;f++){let h=f/5*pt+s;Do(o,a+Math.cos(h)*3.6,r-.7+n()*1.6,Math.sin(h)*3.6,2.7,1.9,19,n,l,2.6)}for(let f=0;f<7;f++){let h=n()*pt,p=2+n()*3.6,x=a+Math.cos(h)*p,c=Math.sin(h)*p,d=3+n()*5;o.strip([0,1,2,3].map(m=>[x+Math.sin(m)*.15,r-.5-d*m/3,c]),.75,6,"#5f9b3c",{side:[Math.cos(h+1.5),0,Math.sin(h+1.5)],nor:()=>[Math.cos(h)*.8,.6,Math.sin(h)*.8],sh:()=>.75})}t["boom"+s]=[["bark",e(r,[.62,.8,.5][s],s+3,a)],["leaf",o.geo()]]}for(let s=0;s<2;s++){let r=[8.5,11][s],a=new mt,o=new Wi,l=[1.6,-1.9][s];a.add(Ft([[0,-.6,0],[l*.15,r*.4,0],[l*.55,r*.75,0],[l,r,0]],.27,12,8),"#a58a66","bark",[0,0,0],[0,0,0],1,(f,h)=>(.7+.3*ie(0,r,h))*(Math.sin(h*9)>.5?.72:1));for(let f=0;f<4;f++)a.add(F(8),"#8a5a2c","bark",[l+Math.cos(f*1.6)*.36,r-.35,Math.sin(f*1.6)*.36],[0,0,0],.26);for(let f=0;f<13;f++){let h=f/13*pt+f%2*.1,p=f%2;o.strip(cf(h,4.6+n(),p?2.3:1.1,p?3.1:4.1,r,6).map(x=>[x[0]+l,x[1],x[2]]),2.5,7,f%3?"#63a83a":"#83bd46",{side:[-Math.sin(h),0,Math.cos(h)],nor:ff(h),fold:.25,sh:x=>.62+x*.45})}t["palm"+s]=[["bark",a.geos().bark],["leaf",o.geo()]]}let i=new Wi;for(let s=0;s<11;s++){let r=s/11*pt+n()*.3;i.strip(cf(r,1.9+n()*.6,1.5,.9,0,5),.95,1,s%2?"#5aa83c":"#3f9138",{side:[-Math.sin(r),0,Math.cos(r)],nor:ff(r),fold:.18,sh:a=>.4+a*.7})}t.varen=[["leaf",i.geo()]],i=new Wi;for(let s=0;s<9;s++){let r=s/9*pt+n()*.4;i.strip(cf(r,2.2+n()*.9,2.7+n()*.6,1.1,0,6),1.05,2,s%3?"#55ad3f":"#8cc63f",{side:[-Math.sin(r),0,Math.cos(r)],nor:ff(r),fold:.3,sh:a=>.38+a*.7})}t.blad=[["leaf",i.geo()]],i=new Wi;for(let s=0;s<8;s++){let r=s/8*pt+n()*.5,a=.7+n()*1.1,o=cf(r,1.5,a,.35,0,3,.3);i.strip([o[1],o[2],o[3]].map((l,f)=>[l[0]*(1+f*.25),l[1],l[2]*(1+f*.25)]),1.5,4,s%2?"#2f9a55":"#46ab4c",{side:[-Math.sin(r),0,Math.cos(r)],nor:ff(r),fold:.12,sh:l=>.55+l*.5})}t.gaten=[["leaf",i.geo()]],i=new Wi,Do(i,0,.8,0,1.5,1.1,26,n,"#4c9a3a",1.5),t.struik=[["leaf",i.geo()]],i=new Wi,Do(i,0,.7,0,1.3,1,20,n,"#3f8f3a",1.35);for(let s=0;s<11;s++){let r=s*2.4,a=.35+.65*(s*.37%1),o=Math.sqrt(1-a*a*.7),l=Math.cos(r)*1.5*o,f=Math.sin(r)*1.5*o,h=.7+a*1.15,p=.34;i.strip([[l-Math.sin(r)*p,h,f+Math.cos(r)*p],[l+Math.sin(r)*p,h,f-Math.cos(r)*p]],p*2,5,"#ffffff",{side:[-Math.cos(r)*.6,.8,-Math.sin(r)*.6],nor:()=>[Math.cos(r)*.6,.7,Math.sin(r)*.6],sh:()=>1.15})}t.bloem=[["leaf",i.geo()]],i=new Wi;for(let s=0;s<3;s++){let r=s/3*Math.PI,a=.55,o=i.p.length/3;for(let[l,f]of[[-a,0],[a,0],[-a,.72],[a,.72]]){i.p.push(Math.cos(r)*l,f-.04,Math.sin(r)*l),i.n.push(0,1,0);let h=nn("#6bb040"),p=f?1.1:.45;i.c.push(h.r*p,h.g*p,h.b*p),i.u.push(.75+.004+(l/a*.5+.5)*.242,f?.01:.49)}i.i.push(o,o+1,o+2,o+1,o+3,o+2)}return t.gras=[["leaf",i.geo()]],i=new Wi,Do(i,0,0,0,6.5,4.6,40,n,"#3f8a37",6.2),t.ver=[["leaf",i.geo()]],t}function Mh(n,t,e){let i=new en,s=t,r=He(s.mist?78:77),a=Lo(),o=[],l=[],f=new k(...s.dir).normalize(),h=R=>{R.vertexShader=`varying vec3 vW;varying vec3 vWN;
`+R.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vW=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);`),R.fragmentShader=`varying vec3 vW;varying vec3 vWN;uniform sampler2D uN;
`+R.fragmentShader,R.uniforms.uN={value:a.noise}},p=Ey(),x=of(new me({map:p,vertexColors:!0,side:be,alphaTest:.42,roughness:.62,envMapIntensity:.8}),.035,!1);x.alphaToCoverage=!0;let c=x.onBeforeCompile;x.onBeforeCompile=R=>{c(R),R.uniforms.uSun={value:f},R.uniforms.uSC={value:nn(s.sun).multiplyScalar(s.sunI*.075)},R.fragmentShader=`uniform vec3 uSun,uSC;
`+R.fragmentShader.replace("#include <normal_fragment_begin>",ye.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - 1\.0/,"1.0")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  {vec3 vs=normalize((viewMatrix*vec4(uSun,0.)).xyz);float bk=pow(max(dot(normalize(vViewPosition),-vs),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*uSC*(.35+bk*3.2);}`)},x.customProgramCacheKey=()=>"leaf";let d=new me({vertexColors:!0,roughness:.95});d.onBeforeCompile=R=>{h(R),R.fragmentShader=R.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float bn=texture2D(uN,vec2((vW.x+vW.z)*.42,vW.y*.07)).r;float ms=smoothstep(.42,.62,texture2D(uN,vW.xz*.05+vW.y*.06).r+max(vWN.y,0.)*.35);diffuseColor.rgb*=.5+bn*.95;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.19,.035)*(.5+bn),ms*.75);`)},d.customProgramCacheKey=()=>"bark";let m=new me({vertexColors:!0,roughness:.9});m.onBeforeCompile=R=>{h(R),R.fragmentShader=R.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec3 an=abs(vWN);vec2 su=an.y>.7?vW.xz:(an.x>an.z?vW.zy:vW.xy);vec2 gq=su/vec2(2.3,1.15);gq.x+=step(1.,mod(gq.y,2.))*.5;vec2 gf=abs(fract(gq)-.5);float jt=smoothstep(.5,.455,gf.x)*smoothstep(.5,.42,gf.y);
  float n1=texture2D(uN,su*.11).r,n2=texture2D(uN,su*.5).r,id=fract(sin(dot(floor(gq),vec2(12.9,78.2)))*437.5);diffuseColor.rgb*=(.62+.5*n2)*(.84+id*.3)*mix(.42,1.,jt);
  float ms=smoothstep(.40,.66,n1*.9+max(vWN.y,0.)*.34+(1.-jt)*.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.20,.035)*(.55+n2*.9),ms*.85);`)},m.customProgramCacheKey=()=>"stone";let u={leaf:x,bark:d,stone:m,matte:Mn.matte,glow:Mn.glow,paint:Mn.paint,metal:Mn.metal,flat:Mn.flat},g={},y=(R,U,D,O,z=1,H=0,V=null,Y=1)=>(g[R]=g[R]||[]).push([U,D,O,z,H,V,Y]),S=(R,U,D={})=>{let O={},z=D.cell||95;for(let G of g[R]||[]){let Z=Math.floor(G[0]/z)+"_"+Math.floor(G[2]/z);(O[Z]=O[Z]||[]).push(G)}let H=new se,V=new Te,Y=new k(0,1,0),X=new Vt;for(let G of Object.values(O))for(let[Z,J]of U){let W=new _n(J,u[Z],G.length);G.forEach(($,rt)=>{H.compose(new k($[0],$[1],$[2]),V.setFromAxisAngle(Y,$[4]),new k($[3],$[3]*$[6],$[3])),W.setMatrixAt(rt,H),(Z!=="bark"||D.tint)&&W.setColorAt(rt,X.set($[5]||"#fff"))}),W.castShadow=D.cast!==!1,W.receiveShadow=D.recv!==!1,W.computeBoundingSphere(),i.add(W)}},b=(R,U)=>{let D=n.pos(R,U);return D.y=n.height(D.x,D.z),D};{let R=n.G+1,U=new Float32Array(R*R*3),D=new Float32Array(R*R*3),O=[],z=nn("#4f8a2c"),H=nn("#7fae3c"),V=nn("#8b5f38"),Y=nn("#2f6128"),X=nn("#8f8a78"),G=nn("#d8bf86"),Z=new Vt,J=(lt,it)=>n.h[pe(it,0,R-1)*R+pe(lt,0,R-1)];for(let lt=0;lt<R;lt++)for(let it=0;it<R;it++){let bt=lt*R+it,Ht=n.ox+it*n.cell,et=n.oz+lt*n.cell,xt=n.h[bt];U[bt*3]=Ht,U[bt*3+1]=xt,U[bt*3+2]=et;let gt=Math.abs(n.dist[bt]),Ot=Math.hypot(J(it+1,lt)-J(it-1,lt),J(it,lt+1)-J(it,lt-1))/(2*n.cell);Z.copy(z).lerp(H,Ae(Ht*.05,et*.05,3)*1.1),Z.lerp(Y,ie(20,60,gt)*.55),Z.lerp(V,.85*(1-ie(n.hw+.5,n.hw+3.6+Js(Ht*.2,et*.2)*3,gt))),Z.lerp(X,ie(.75,1.35,Ot)),Z.lerp(G,1-ie(.5,1.9,xt)),xt<0&&Z.multiplyScalar(Jt(1,.35,ie(0,-3,xt))),D[bt*3]=Z.r,D[bt*3+1]=Z.g,D[bt*3+2]=Z.b,it<R-1&&lt<R-1&&O.push(bt,bt+R,bt+1,bt+1,bt+R,bt+R+1)}let W=new ve;W.setAttribute("position",new Je(U,3)),W.setAttribute("color",new Je(D,3)),W.setIndex(O),W.computeVertexNormals();let $=new me({vertexColors:!0,roughness:.97,envMapIntensity:.7});$.onBeforeCompile=lt=>{h(lt),lt.fragmentShader=lt.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float st=smoothstep(.75,.5,vWN.y);float la=texture2D(uN,vec2((vW.x+vW.z)*.004,vW.y*.075)).r;float vi=smoothstep(.5,.62,texture2D(uN,vec2((vW.x+vW.z)*.05,vW.y*.012)).r)*st;vec2 cu=vec2(vW.x*.7+vW.z*.7,vW.y);float na=texture2D(uN,vW.xz*.021).r,nb=mix(texture2D(uN,vW.xz*.17).r,texture2D(uN,cu*vec2(.05,.11)).r,st),nc=mix(texture2D(uN,vW.xz*.9).r,texture2D(uN,cu*.35).r,st);
   diffuseColor.rgb*=(.55+nb*.8)*(.62+nc*.72)*(.8+na*.42);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,1.08,.6),smoothstep(.5,.75,na)*(1.-st)*.6);diffuseColor.rgb*=mix(1.,.45+la*1.05,st);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.17,.03)*(.5+nc),vi*.9);`)};let rt=new Zt(W,$);rt.receiveShadow=!0,i.add(rt)}{let R=bn(1024,1024,(W,$,rt)=>{let lt=He(3);W.fillStyle="#b67a4c",W.fillRect(0,0,$,rt);for(let Ht=0;Ht<5200;Ht++){let et=lt()*$,xt=lt()*rt,gt=1+lt()*lt()*16;W.fillStyle=`rgba(${lt()>.5?"90,48,24":"226,172,118"},${.05+lt()*.1})`;for(let Ot of[-rt,0,rt])W.beginPath(),W.ellipse(et,xt+Ot,gt*.8,gt*1.6,0,0,pt),W.fill()}for(let Ht of[.31,.43,.57,.69]){let et=W.createLinearGradient((Ht-.045)*$,0,(Ht+.045)*$,0);et.addColorStop(0,"rgba(84,44,24,0)"),et.addColorStop(.5,"rgba(84,44,24,.34)"),et.addColorStop(1,"rgba(84,44,24,0)"),W.fillStyle=et,W.fillRect((Ht-.045)*$,0,.09*$,rt)}for(let Ht=0;Ht<420;Ht++){let et=lt()*$,xt=lt()*rt,gt=1.5+lt()*3.5;W.fillStyle=`rgba(${lt()>.4?"235,205,165":"110,74,48"},.55)`,W.beginPath(),W.arc(et,xt,gt,0,pt),W.fill(),W.fillStyle="rgba(50,24,12,.25)",W.beginPath(),W.arc(et+1.5,xt+2,gt,0,pt),W.fill(),W.fillStyle="rgba(236,208,170,.6)",W.beginPath(),W.arc(et,xt,gt*.8,0,pt),W.fill()}let it=$*.068,bt=16;for(let Ht of[0,1])for(let et=0;et<bt;et++){let xt=et*rt/bt,gt=Ht?$-it:0;W.fillStyle="#5a3a22",W.fillRect(gt,xt,it,rt/bt),W.fillStyle=et%2?"#f6ead0":"#12a391",W.beginPath(),W.roundRect(gt+4,xt+4,it-8,rt/bt-8,12),W.fill(),W.fillStyle="rgba(255,255,255,.28)",W.beginPath(),W.roundRect(gt+8,xt+7,it-20,9,5),W.fill(),W.fillStyle="rgba(0,0,0,.16)",W.beginPath(),W.roundRect(gt+6,xt+rt/bt-15,it-12,9,5),W.fill()}for(let Ht of[0,1]){let et=W.createLinearGradient(Ht?$-it:it,0,Ht?$-it*1.9:it*1.9,0);et.addColorStop(0,"rgba(50,26,12,.5)"),et.addColorStop(1,"rgba(50,26,12,0)"),W.fillStyle=et,W.fillRect(Ht?$-it*1.9:it,0,it*.9,rt)}}),U=[[-2,-1.3,0],[-1.05,0,0],[-.9,.17,.01],[-.12,.15,.066],[0,.02,.072],[2.6,.045,.25],[null,.06,.5]],D=[];for(let[W,$,rt]of U)D.push(W===null?[0,$,.5]:[-n.hw+W,$,rt]);for(let W=U.length-2;W>=0;W--)D.push([-D[W][0],D[W][1],1-D[W][2]]);let O=[],z=[],H=[],V=n.n,Y=D.length,X=Math.round(n.L/15);for(let W=0;W<=V;W++){let $=n.pos(W*n.ds,0),rt=n.py[W%V];for(let[lt,it,bt]of D)O.push($.x-$.tz*lt,rt+it,$.z+$.tx*lt),z.push(bt,W/V*X);if(W<V&&!n.bridge[W])for(let lt=0;lt<Y-1;lt++){let it=W*Y+lt;H.push(it,it+1,it+Y,it+1,it+Y+1,it+Y)}}let G=new ve;G.setAttribute("position",new qt(O,3)),G.setAttribute("uv",new qt(z,2)),G.setIndex(H),G.computeVertexNormals();let Z=a.normal.clone();Z.repeat.set(4,X*4),Z.needsUpdate=!0;let J=new Zt(G,new me({map:R,normalMap:Z,normalScale:new vt(.7,.7),roughness:.86,side:be}));J.receiveShadow=!0,i.add(J)}{let R=new mt,U=new mt,D=[],O=He(9),z=["#a8774a","#96683f","#b58553","#8b5f3a"];for(let V=0;V<n.n;V++)if(n.bridge[V]){D.push(V);for(let Y=0;Y<2;Y++){let X=(V+Y*.5)*n.ds,G=n.pos(X,0),Z=n.at(n.py,X),J=Math.atan2(G.tx,G.tz);U.add(Et(n.hw*2+1.3,.2,.92,.04,1),z[O()*4|0],"matte",[G.x,Z-.06+O()*.03,G.z],[0,J+(O()-.5)*.025,0],1,(W,$,rt,lt)=>.75+lt*.25)}}let H=[];for(let V of D){if(V%3)continue;let Y=V*n.ds,X=n.py[V],G=n.pos(Y,0),Z=Math.atan2(G.tx,G.tz);R.add(st(.2,.24,n.hw*2+1.4,8),"#6e4a2c","matte",[G.x,X-.32,G.z],[0,Z,Math.PI/2]);for(let J of[-1,1]){let W=n.pos(Y,J*(n.hw+.45)),$=Math.min(n.height(W.x,W.z),X)-1,rt=X+1.25-$;R.add(st(.17,.22,rt,8),"#7b5433","matte",[W.x,$+rt/2,W.z]),R.add(ee(.3,.28,8),"#12a391","matte",[W.x,X+1.38,W.z]),H.push([J,V,W.x,X,W.z]),V%9===0&&(R.add(Et(.36,.44,.36,.06,1),s.night?"#ffb648":"#ffd98a",s.night?"glow":"paint",[W.x,X+1.75,W.z]),R.add(ee(.36,.26,6),"#5a3a22","matte",[W.x,X+2.1,W.z]))}}for(let V of[-1,1]){let Y=H.filter(X=>X[0]===V);for(let X=0;X<Y.length-1;X++){if(Y[X+1][1]-Y[X][1]>4)continue;let G=Y[X],Z=Y[X+1];for(let J of[1.05,.55])R.add(Ft([0,.25,.5,.75,1].map(W=>[Jt(G[2],Z[2],W),Jt(G[3],Z[3],W)+J-Math.sin(W*Math.PI)*.22,Jt(G[4],Z[4],W)]),.055,6,5),"#e0c184","matte")}}i.add(R.mesh(),U.mesh())}{let R=n.G+1,U=new Uint8Array(R*R*4);for(let V=0;V<R*R;V++)U[V*4]=pe(-n.h[V]/5*255,0,255),U[V*4+3]=255;let D=af(U,R);D.wrapS=D.wrapT=ni,i.userData.tx=[D];let O=new me({color:"#fff",roughness:.07,metalness:0,transparent:!0,envMapIntensity:1.5,normalMap:a.normal,normalScale:new vt(.35,.35)}),z=n.def.fall;O.onBeforeCompile=V=>{V.uniforms.uT=he,V.uniforms.uD={value:D},V.uniforms.uO={value:new We(n.ox,n.oz,n.size,0)},V.uniforms.uA={value:nn(s.water)},V.uniforms.uB={value:nn(s.deep)},V.uniforms.uF={value:new k(...z.slice(0,3))},V.uniforms.uN={value:a.noise},V.vertexShader=`varying vec3 vW;
`+V.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),V.fragmentShader=`varying vec3 vW;uniform float uT;uniform sampler2D uD,uN;uniform vec4 uO;uniform vec3 uA,uB,uF;
`+V.fragmentShader.replace("#include <normal_fragment_maps>","vec3 w1=texture2D(normalMap,vW.xz*.045+uT*vec2(.012,.018)).xyz*2.-1.,w2=texture2D(normalMap,vW.zx*.11+uT*vec2(-.02,.013)).xyz*2.-1.;vec3 wv=normalize(vec3((w1.xy+w2.xy)*.2,1.)).xzy;normal=normalize((viewMatrix*vec4(wv,0.)).xyz);").replace("#include <color_fragment>",`float dp=texture2D(uD,(vW.xz-uO.xy)/uO.z).r*5.;vec2 wb=(texture2D(uN,vW.xz*.05+uT*.015).rg-.5);float fn=texture2D(uN,vW.xz*.16+wb*.5+uT*vec2(.02,-.015)).r;
    float cau=pow(1.-abs(texture2D(uN,vW.xz*.09+wb+uT*.02).r-.5)*2.,9.);diffuseColor.rgb=mix(uA*1.5+vec3(.05,.07,.04),uB,smoothstep(.2,3.4,dp));diffuseColor.rgb+=cau*.16*(1.-smoothstep(.3,3.,dp));
    float sh=smoothstep(.55+.25*sin(uT*.9+vW.x*.2),.0,dp-fn*.35);float fd=length((vW.xz-uF.xy)*vec2(.62,1.));float ff=smoothstep(17.,2.,fd+fn*13.-3.)+smoothstep(.55,.9,sin(fd*.9-uT*3.2)*.5+.5)*smoothstep(30.,8.,fd)*smoothstep(.35,.6,fn)*.6;
    float fo=clamp(sh*.85+ff,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),fo);diffuseColor.a=mix(smoothstep(-.02,.9,dp)*.5+.44,1.,max(fo,smoothstep(.8,2.6,dp)));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.8,fo);")};let H=new Zt(new Oe(n.size*.98,n.size*.98).rotateX(-Math.PI/2),O);H.position.set(n.cx,0,n.cz),H.receiveShadow=!0,H.renderOrder=1,i.add(H)}{let[R,U,D,O]=n.def.fall,z=new Oe(D*2,1,24,30),H=z.attributes.position,V=z.attributes.uv;for(let $=0;$<H.count;$++){let rt=1-V.getY($),lt=H.getX($),it=Math.sqrt(rt);H.setXYZ($,lt*(1+rt*.12)+Math.sin(lt*.9)*.3,Jt(O+2.2,-.4,Math.max(0,rt*1.1-.1)),rt<.1?Jt(9,1,rt/.1):-it*6-Math.cos(lt*.55)*1.1+1.5)}z.computeVertexNormals();let Y=new Ue({transparent:!0,side:be,depthWrite:!1,fog:!1,uniforms:{uT:he,uN:{value:a.noise},a:{value:nn(s.water).lerp(nn("#dff6f5"),s.night?.25:.45)},l:{value:s.night?.42:1},su:{value:nn(s.sun)}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uT,l;uniform sampler2D uN;uniform vec3 a,su;void main(){float t=1.-v.y;float y=sqrt(t+.02)*2.2-uT*.62;float n=texture2D(uN,vec2(v.x*2.6,y*.34)).r,k=texture2D(uN,vec2(v.x*6.,y*.55+.3)).r,q=texture2D(uN,vec2(v.x*1.1,y*.12)).r;
   float f=smoothstep(.34,.72,n*.55+k*.5+t*.16);vec3 c=mix(a*.62,mix(vec3(1.),su,.18),f);float e=smoothstep(0.,.09,v.x+n*.07-.04)*smoothstep(0.,.09,1.-v.x+k*.07-.04);gl_FragColor=vec4(c*l,e*(.72+.28*f)*smoothstep(0.,.05,t+.02)*(.82+.3*q));}`}),X=new Zt(z,Y);X.position.set(R,0,U-1.5),X.renderOrder=2,i.add(X);let G=26,Z=new Oe(1,1),J=new _n(Z,new Ue({transparent:!0,depthWrite:!1,uniforms:{uT:he,l:{value:s.night?.3:.95}},vertexShader:"uniform float uT;varying vec2 v;varying float al;void main(){v=uv-.5;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);float ph=fract(uT*.16+o.x*.37+o.z*.71);al=sin(ph*3.1416);o.y+=ph*9.;o.z-=ph*5.;vec4 q=modelViewMatrix*o;q.xy+=position.xy*(7.+ph*13.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float al;uniform float l;void main(){float d=smoothstep(.5,.0,length(v));gl_FragColor=vec4(vec3(l),d*d*al*.3);}"}),G),W=new se;for(let $=0;$<G;$++)J.setMatrixAt($,W.makeTranslation(R+($/G-.5)*D*2.3,0,U-8-r()*4));J.frustumCulled=!1,J.renderOrder=3,i.add(J);for(let $=0;$<58;$++){let rt=$<30,lt=rt?R+(r()<.5?-1:1)*(D+1+r()*9):Jt(...n.def.cliff,r()),it=rt?U-6+r()*6:U-3+r()*4,bt=rt?-1+r()*O*.9:n.height(lt,it)-2;y("rots"+$%3,lt,bt,it,2.3+r()*3.6,r()*6,js(r,["#9a927e","#857f70","#aaa08a"]),1.2)}for(let $=0;$<12;$++)y("rots"+$%3,R+(r()-.5)*D*2.4,-.6,U-9-r()*9,1.1+r()*1.9,r()*6,"#7f7a6c")}let E=(R,U,D)=>n.dst(R,U)>=0?!0:Math.hypot(R-n.def.temple[0],U-n.def.temple[1])>D,M=(R,U,D)=>n.height(R,U)>.9&&Math.hypot(R-n.def.temple[0],U-n.def.temple[1])>D&&!(Math.abs(R-n.def.fall[0])<20&&U>n.def.fall[1]-14)&&Math.hypot(R-15,U-36)>0,v=R=>{let U=n.wrap(R)/n.L;return U>n.def.log[0]-.006&&U<n.def.log[1]+.006},_=R=>n.wrap(R+45)<75,w=["#ffffff","#e6ffd0","#d2f0c8","#fff3c4","#c8e8d8"],T=["#ff4f86","#ff8a2b","#ffd23c","#c65bff","#ff5d4a"];{let R=Ty(),U=0,D=0,O=[];for(;D<330&&U++<9e3;){let z=r()*n.L,H=r()<.5?-1:1,V=H*(n.hw+9+Math.pow(r(),1.5)*48),Y=b(z,V),X=Math.abs(n.dst(Y.x,Y.z));if(X<n.hw+8||!M(Y.x,Y.z,37)||_(z)&&X<n.hw+15||O.some(Z=>(Z[0]-Y.x)**2+(Z[1]-Y.z)**2<30))continue;O.push([Y.x,Y.z]);let G=r()<.25;y(G?"palm"+(r()*2|0):"boom"+(r()*3|0),Y.x,Y.y-.3,Y.z,.8+r()*.55,r()*6.3,js(r,w),.9+r()*.3),D++}for(let z=0;z<1500;z++){let H=r()*pt,V=60+r()*260,Y=n.cx+Math.cos(H)*V,X=n.cz+Math.sin(H)*V;n.dst(Y,X)<44||!M(Y,X,20)||Math.abs(Y-n.cx)>n.size/2-8||Math.abs(X-n.cz)>n.size/2-8||y("ver",Y,n.height(Y,X)+3.6+r()*2.5,X,.8+r()*.65,r()*6,js(r,w))}for(let z=0;z<2300;z++){let H=r()*n.L,V=r()<.5?-1:1,Y=r()<.62,X=V*(n.hw+(Y?6.3+r()*3:7+r()*26)),G=b(H,X),Z=Math.abs(n.dst(G.x,G.z));if(Z<n.hw+5.9||!M(G.x,G.z,25)||v(H)&&Z<16||_(H)&&Z<n.hw+12)continue;let J=r(),W=J<.34?"varen":J<.56?"blad":J<.72?"gaten":J<.86?"struik":"bloem";y(W,G.x,G.y-.12,G.z,.75+r()*.7,r()*6.3,W==="bloem"?js(r,T):js(r,w))}for(let z=0;z<5200;z++){let H=r()*n.L,V=r()<.5?-1:1,Y=V*(n.hw+1.5+Math.pow(r(),1.4)*13),X=b(H,Y);Math.abs(n.dst(X.x,X.z))<n.hw+.9||!M(X.x,X.z,23)||y("gras",X.x,X.y-.05,X.z,.6+r()*.8,r()*3,js(r,w))}for(let z in R)S(z,R[z],{cast:z!=="gras"&&z!=="ver",cell:z==="ver"?160:95});for(let z=0;z<90;z++){let H=r()*n.L,V=r()<.5?-1:1,Y=b(H,V*(n.hw+6.5+r()*9));!M(Y.x,Y.z,26)||Math.abs(n.dst(Y.x,Y.z))<n.hw+6||_(H)||y("rots"+z%3,Y.x,Y.y,Y.z,.6+r()*1.3,r()*6,js(r,["#9a927e","#857f70","#aaa08a"]))}}for(let R=0;R<3;R++){let U=new mt;U.add(Ps(R+1,2),"#fff","bark",[0,0,0],[0,0,0],1,(D,O)=>.7+.3*ie(-.6,.7,O)),S("rots"+R,[["bark",U.geos().bark]],{tint:!0})}if(s.mist){let R=[["#f0483a","#fff3da"],["#ff8a3c","#fff3da"],["#8f6bff","#d8f0ff"],["#22b8a0","#f0ffd8"]],U=[];for(let H=0;H<4;H++){let V=new mt,Y=He(H+50),[X,G]=R[H],Z=[5,6.4,4.2,7.4][H],J=[3.2,2.7,3.6,2.9][H],W=H%2?.5:-.45,$=it=>[W*Math.sin(it*2.4),Z*it,0];V.add(Ft([0,.25,.5,.75,1].map($),.52,14,12),"#f3e6cc","matte",[0,0,0],[0,0,0],1,(it,bt)=>.62+.38*ie(0,Z*.6,bt)),V.add(F(12),"#e6d4b0","matte",[0,.1,0],[0,0,0],[.95,.6,.95]);let[rt,lt]=$(1);V.add(new pn(1,30,12,0,pt,0,1.62),X,"paint",[rt,lt-.3,0],[0,0,W*-.2],[J,J*.72,J]),V.add(ee(J*.97,1,30),"#ffe9c8","matte",[rt,lt-.55,0],[0,0,0],[1,.55,1],(it,bt,Ht)=>.72+.28*Math.abs(Math.sin(Math.atan2(Ht,it)*14))),V.add(It(.72,.16,18),"#fff3da","matte",[$(.72)[0],$(.72)[1],0],[Math.PI/2,0,0]);for(let it=0;it<13;it++){let bt=it*2.4,Ht=.25+Math.sqrt(it/13)*1.05,et=[Math.cos(bt)*Math.sin(Ht),Math.cos(Ht),Math.sin(bt)*Math.sin(Ht)];V.add(F(10),G,H>1?"glow":"paint",[rt+et[0]*J*.985,lt-.3+et[1]*J*.72*.985,et[2]*J*.985],Vi(et[0],et[1]*1.35,et[2]),[J*(.1+Y()*.07),.09,J*(.1+Y()*.07)])}U.push(Object.entries(V.geos()))}let D=[],O=0,z=0;for(;O<120&&z++<4e3;){let H=r()*n.L,V=r()<.5?-1:1,Y=O<46,X=b(H,V*(n.hw+(Y?9+r()*18:6.6+r()*9))),G=Math.abs(n.dst(X.x,X.z));G<n.hw+(Y?8.5:6.2)||!M(X.x,X.z,30)||_(H)&&G<n.hw+17||v(H)&&G<20||D.some(Z=>(Z[0]-X.x)**2+(Z[1]-X.z)**2<(Y?90:14))||(D.push([X.x,X.z]),y("zw"+(r()*4|0),X.x,X.y-.3,X.z,Y?1.1+r()*1.15:.16+r()*.3,r()*6.3),O++)}U.forEach((H,V)=>S("zw"+V,H))}let A=(R,...U)=>R.add(U[0],U[1],"stone",U[2],U[3],U[4]),I=R=>{let U=R.geos(),D=new en;for(let O in U){let z=new Zt(U[O],u[O]);z.castShadow=O!=="glow",z.receiveShadow=O!=="glow",D.add(z)}return D};{let R=new mt,[U,D]=n.def.temple,O=5,z="#cdbb96";for(let V=0;V<7;V++){let Y=42-V*5;A(R,Et(Y,3.3,Y,.18,1),z,[U,O+V*3.15+.4,D]),A(R,Et(Y+.9,.55,Y+.9,.12,1),"#dccaa4",[U,O+V*3.15+2,D])}for(let V=0;V<4;V++){let Y=V*Math.PI/2,X=Math.cos(Y),G=Math.sin(Y);for(let Z=0;Z<30;Z++){let J=Z/29,W=Jt(23.2,6.4,J);A(R,Et(X?1.1:6.4,.95,X?6.4:1.1,.05,1),"#d8c69f",[U+X*W,O-.7+J*22.3,D+G*W])}for(let Z of[-1,1])A(R,Et(18.6*Math.SQRT2*1,1.2,1.1,.1,1),"#e2d0a8",[U+X*14.6-G*Z*3.8,O+11.2,D+G*14.6+X*Z*3.8],[0,-Y,-.925],1)}let H=O+22.1;for(let[V,Y]of[[-4,-4],[4,-4],[-4,4],[4,4]])A(R,Et(2.6,5,2.6,.1,1),"#d8c69f",[U+V,H+2.4,D+Y]);A(R,Et(12,1.6,12,.15,1),"#dccaa4",[U,H+5.6,D]),A(R,Et(8.5,1.6,8.5,.15,1),"#cdbb96",[U,H+7.1,D]),R.add(F(20),s.night?"#39ffd0":"#ffcf3c",s.night?"glow":"paint",[U,H+3.1,D],[0,0,0],1.9),Z0(R,U,H+7.9,D,2.1,-Math.PI/2,s),i.add(I(R))}{let R=new mt;for(let Y of n.def.arches){let X=Y*n.L,G=n.pos(X,0),Z=n.at(n.py,X),J=Math.atan2(G.tx,G.tz),W=($,rt,lt=0)=>{let it=n.pos(X+lt,$);return[it.x,Z+rt,it.z]};for(let $ of[-1,1]){let rt=$*(n.hw+2.4);for(let lt=0;lt<5;lt++)A(R,Et(3.2-lt%2*.25,2.1,3-lt%2*.25,.14,1),lt%2?"#c9b78f":"#d8c69f",W(rt,-.9+lt*2.05),[0,J+(lt%2?.03:-.02),0])}A(R,Et(n.hw*2+10.5,1.9,3.4,.18,1),"#dccaa4",W(0,10.3),[0,J,0]),A(R,Et(n.hw*2+6,1.3,2.8,.15,1),"#cdbb96",W(0,11.8),[0,J,0]),A(R,Et(5.2,3.4,3.9,.2,1),"#dccaa4",W(0,10.9),[0,J,0]);for(let $ of[-1,1]){let rt=n.pos(X-2.05,$*1.15);R.add(F(14),"#12a391","paint",[rt.x,Z+11.5,rt.z],[0,0,0],.62);let lt=n.pos(X-2.55,$*1.15);R.add(F(10),s.night?"#eaffff":"#fff3c4",s.night?"glow":"paint",[lt.x,Z+11.5,lt.z],[0,0,0],.3)}}for(let[Y,X]of n.def.frogs){let G=Y*n.L,Z=b(G,X*(n.hw+8.6)),J=n.pos(G,0);A(R,Et(5,2,5,.15,1),"#cdbb96",[Z.x,Z.y+.5,Z.z],[0,.2,0]),Z0(R,Z.x,Z.y+1.5,Z.z,1.75,Math.atan2(J.x-Z.x,J.z-Z.z),s)}i.add(I(R));let[U,D]=n.def.log.map(Y=>Y*n.L),O=26,z=Math.round((D-U)/2),H=(Y,X)=>{let G=[],Z=[],J=[];for(let $=0;$<=z;$++){let rt=Jt(U,D,$/z),lt=n.at(n.py,rt);for(let it=0;it<=O;it++){let bt=Jt(-.42,Math.PI+.42,it/O),Ht=$===0||$===z?Ae(it*.9+$,3)*2.6-1.3:0,et=Y*(1+.1*(Ae(it*.55,$*.12+(X?9:0))-.5)+(X?0:.05*Math.sin(it*2.1))),xt=n.pos(rt+Ht,Math.cos(bt)*et);G.push(xt.x,lt+Math.sin(bt)*et*.94,xt.z);let gt=nn(X?"#6b4426":"#8a6a48"),Ot=X?.5+.25*Js(it,$*.3):.95;if(Z.push(gt.r*Ot,gt.g*Ot,gt.b*Ot),$<z&&it<O){let At=$*(O+1)+it;J.push(At,At+O+1,At+1,At+1,At+O+1,At+O+2)}}}let W=new ve;return W.setAttribute("position",new qt(G,3)),W.setAttribute("color",new qt(Z,3)),W.setIndex(J),W.computeVertexNormals(),W},V=d.clone();V.side=be,V.onBeforeCompile=d.onBeforeCompile,V.customProgramCacheKey=()=>"bark2";for(let[Y,X]of[[10.2,1],[11.7,0]]){let G=new Zt(H(Y,X),V);G.castShadow=G.receiveShadow=!0,i.add(G)}{let Y=new mt;for(let G of[U,D])for(let Z=0;Z<22;Z++){let J=Jt(-.3,Math.PI+.3,Z/21),W=n.pos(G,Math.cos(J)*10.95);Y.add(F(8),"#a98258","bark",[W.x,n.at(n.py,G)+Math.sin(J)*10.95*.94,W.z],[0,0,0],[1.1,1.1,1.1])}let X=He(4);for(let G=0;G<34;G++){let Z=Jt(U+2,D-2,X()),J=X()<.5?-1:1,W=.05+X()*.75,$=9.5,rt=J*Math.cos(W)*$,lt=n.pos(Z,rt),it=n.at(n.py,Z)+Math.sin(W)*$*.94,bt=.35+X()*.5,Ht=js(X,["#36f0d0","#ff7ad0","#ffd34a"]);Y.add(new pn(1,14,8,0,pt,0,1.5),Ht,"glow",[lt.x,it,lt.z],[0,0,0],[bt,bt*.7,bt],(et,xt,gt,Ot)=>.5+.5*Ot),Y.add(st(bt*.22,bt*.3,bt*1.1,8),"#fff0d8","bark",[lt.x,it-bt*.4,lt.z])}i.add(I(Y))}}{let R=new mt,U=n.py[0],D=n.pos(0,0),O=Math.atan2(D.tx,D.tz);for(let J of[-1,1]){let W=n.pos(0,J*(n.hw+2.1));for(let rt=0;rt<4;rt++){let lt=[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]][rt];R.add(st(.26,.28,11.5,10),rt%2?"#d9b75a":"#c8a347","paint",[W.x+lt[0],U+4.9,W.z+lt[1]],[0,0,0],1,(it,bt)=>Math.abs(((bt-U)%1.5+1.5)%1.5)<.1?.55:1)}for(let rt of[1.5,5,8.4])R.add(It(.95,.13,16),"#e9d6a0","matte",[W.x,U+rt,W.z],[Math.PI/2,0,0]);let $=n.pos(0,J*(n.hw+2.1));R.add(ee(2.1,2,9),"#4f9a34","matte",[$.x,U+11.5,$.z]),R.add(ee(1.5,1.6,9),"#7fbf45","matte",[$.x,U+12.6,$.z])}for(let J of[7.1,9.7])R.add(st(.22,.22,n.hw*2+5,10),"#d9b75a","paint",[D.x,U+J,D.z],[0,O,Math.PI/2]);let z=[];for(let J of[-1,1])for(let W=0;W<2;W++){for(let $=0;$<3;$++){let rt=-24+W*-0+(W?44:0),lt=n.pos(rt,J*(n.hw+8+$*1.9)),it=n.at(n.py,rt)-.4,bt=Math.atan2(n.at(n.tx,rt),n.at(n.tz,rt));R.add(Et(1.9,1+$*.9,17,.08,1),$%2?"#a8774a":"#bb8855","matte",[lt.x,it+(1+$*.9)/2,lt.z],[0,bt,0]);for(let Ht=0;Ht<9;Ht++){if(r()<.14)continue;let et=n.pos(rt-7.4+Ht*1.85,J*(n.hw+8+$*1.9));z.push([et.x,it+1+$*.9,et.z,Math.atan2(-J*-et.tz*-1,-J*et.tx),r()])}}for(let $ of[-8.3,8.3]){let rt=-24+(W?44:0),lt=n.pos(rt+$,J*(n.hw+12.9));R.add(st(.2,.2,8,8),"#d9b75a","paint",[lt.x,U+3.8,lt.z]);let it=n.pos(rt+$,J*(n.hw+7));R.add(st(.2,.2,6.4,8),"#d9b75a","paint",[it.x,U+3,it.z])}{let $=-24+(W?44:0);for(let rt=0;rt<9;rt++){let lt=n.pos($-8+rt*2,J*(n.hw+10)),it=Math.atan2(n.at(n.tx,$),n.at(n.tz,$));R.add(Et(7.4,.16,2.02,.05,1),rt%2?"#fff3da":["#ff6a4d","#12a391"][W],"matte",[lt.x,U+7,lt.z],[0,it,J*-.24])}}}i.add(R.mesh());let H=bn(2048,360,(J,W,$)=>{let rt=J.createLinearGradient(0,0,0,$);rt.addColorStop(0,"#ff7d4d"),rt.addColorStop(1,"#e8432f"),J.fillStyle=rt,J.fillRect(0,0,W,$),J.fillStyle="#fff3da";for(let lt=0;lt<32;lt++)for(let it=0;it<2;it++)(lt+it)%2&&(J.fillRect(lt*W/32,it*22,W/32,22),J.fillRect(lt*W/32,$-44+it*22,W/32,22));J.font="700 232px Fredoka,sans-serif",J.textAlign="center",J.textBaseline="middle",J.lineJoin="round",J.lineWidth=34,J.strokeStyle="#5a1f2a",J.strokeText("TOETERTOER",W/2,$/2+8),J.fillStyle="#ffe15a",J.fillText("TOETERTOER",W/2,$/2+8)});H.wrapS=H.wrapT=ni;for(let J of[0,1]){let W=new Zt(new Oe(n.hw*2+3,2.6,20,1),new me({map:H,roughness:.8})),$=W.geometry.attributes.position;for(let lt=0;lt<$.count;lt++)$.setZ(lt,Math.cos($.getX(lt)*1.3)*.1);let rt=n.pos(J?.32:-.32,0);W.position.set(rt.x,U+8.4,rt.z),W.rotation.y=O+(J?0:Math.PI),W.castShadow=!J,i.add(W)}{let J=bn(512,64,($,rt,lt)=>{for(let it=0;it<16;it++)for(let bt=0;bt<2;bt++)$.fillStyle=(it+bt)%2?"#2a1c18":"#fff6e4",$.fillRect(it*32,bt*32,32,32)}),W=new Zt(new Oe(n.hw*2,1.9).rotateX(-Math.PI/2),new me({map:J,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));W.position.set(D.x,U+.085,D.z),W.rotation.y=O,W.receiveShadow=!0,i.add(W)}let V=new mt;V.add(new si(.42,.5,3,9),"#ffffff","matte",[0,.62,0]),V.add(F(7),"#fffdf5","matte",[0,.72,.24],[0,0,0],[.3,.38,.24]);for(let J of[-1,1])V.add(F(7),"#ffffff","matte",[J*.17,1.16,.3],[0,0,0],.14),V.add(F(6),"#1c1420","matte",[J*.17,1.17,.41],[0,0,0],.075),V.add(F(6),"#ffffff","matte",[J*.33,1.45,0],[0,0,0],.16),V.add(new si(.1,.4,2,5),"#ffffff","matte",[J*.5,1,0],[0,0,J*-.7]);V.add(F(6),"#1c1420","matte",[0,1,.42],[0,0,0],[.09,.05,.05]);let Y=new me({vertexColors:!0,roughness:.7});Y.onBeforeCompile=J=>{J.uniforms.uT=he,J.vertexShader=`uniform float uT;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cp=instanceMatrix[3].x*2.7+instanceMatrix[3].z*1.9;float cj=abs(sin(uT*4.6+cp));transformed.y=transformed.y*(.92+.1*cj)+cj*.34;`)};let X=new _n(V.geos().matte,Y,z.length),G=new se,Z=["#ff8f4d","#ffcb3d","#57c26a","#4fb5e8","#b27be0","#ff7ba6","#a87950"];z.forEach((J,W)=>{G.makeRotationY(Math.atan2(D.x-J[0],0)+0).setPosition(J[0],J[1],J[2]),X.setMatrixAt(W,G),X.setColorAt(W,nn(Z[J[4]*99%7|0]))}),X.castShadow=!0,X.computeBoundingSphere(),i.add(X)}{let R=[],U=[],D=new mt,O=["#ff6a4d","#ffd23c","#12a391","#fff3da","#4fa3e8"].map(nn),z=(Z,J)=>{let W=n.pos(Z,-(n.hw+2.4)),$=n.pos(Z,n.hw+2.4),rt=n.at(n.py,Z)+J,lt=[];for(let it=0;it<=14;it++){let bt=it/14;lt.push([Jt(W.x,$.x,bt),rt-Math.sin(bt*Math.PI)*1.5,Jt(W.z,$.z,bt)])}D.add(Ft(lt,.035,20,4),"#f2e2bd","matte");for(let it=0;it<14;it++){let bt=lt[it],Ht=lt[it+1],et=O[it%5];R.push(...bt,...Ht,(bt[0]+Ht[0])/2,(bt[1]+Ht[1])/2-.95,(bt[2]+Ht[2])/2);for(let xt=0;xt<3;xt++)U.push(et.r,et.g,et.b)}for(let it of[W,$])D.add(st(.14,.18,J+1.5,8),"#d9b75a","paint",[it.x,rt-J/2-.5,it.z])};for(let Z of[-50,-36,14,34,48])z(Z,7.6);let H=new ve;H.setAttribute("position",new qt(R,3)),H.setAttribute("color",new qt(U,3)),H.computeVertexNormals(),i.add(new Zt(H,Mn.two));let V=bn(256,256,(Z,J)=>{Z.fillStyle="#fff3da",Z.fillRect(0,0,J,J),Z.fillStyle="#e8432f";for(let W=0;W<2;W++){Z.beginPath();let $=30+W*100;Z.moveTo($,24),Z.lineTo($+50,24),Z.lineTo($+110,128),Z.lineTo($+50,232),Z.lineTo($,232),Z.lineTo($+60,128),Z.fill()}}),Y=new me({map:V,roughness:.7}),X=-99;for(let Z=0;Z<n.n;Z++){let J=Z*n.ds;if(Math.abs(n.ks[Z])<.021||n.bridge[Z]||J-X<9||v(J)||n.def.arches.some(it=>Math.abs(it*n.L-J)<7))continue;X=J;let W=-Math.sign(n.ks[Z]),$=b(J,W*(n.hw+6.1)),rt=n.pos(J-16,0),lt=new Zt(Ay(),Y);lt.position.set($.x,$.y+1.75,$.z),lt.lookAt(rt.x,$.y+1.75,rt.z),W>0&&(lt.scale.x=-1),lt.castShadow=!0,i.add(lt),D.add(st(.13,.15,2.6,8),"#6e4a2c","matte",[$.x,$.y+.6,$.z]),D.add(st(.13,.15,2.6,8),"#6e4a2c","matte",[$.x,$.y+.6,$.z])}let G=[];for(let Z=20;Z<n.L-10;Z+=s.night?21:34){if(n.bridge[Math.floor(Z/n.ds)]||v(Z))continue;let J=(Z/21|0)%2?1:-1,W=b(Z,J*(n.hw+5.9));D.add(st(.1,.14,3.2,8),"#6e4a2c","matte",[W.x,W.y+1.3,W.z]),D.add(st(.42,.2,.5,9),"#3c2a20","matte",[W.x,W.y+3,W.z]),(s.night||s.name==="Zonsondergang")&&G.push([W.x,W.y+3.25,W.z])}if(G.length){let Z=new Oe(1,1),J=new _n(Z,new Ue({transparent:!0,depthWrite:!1,blending:yn,uniforms:{uT:he,uN:{value:a.noise}},vertexShader:"varying vec2 v;varying float ph;void main(){v=uv;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);ph=o.x;vec4 q=modelViewMatrix*o;q.xy+=vec2(position.x*2.6,(position.y+.32)*3.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph;uniform float uT;uniform sampler2D uN;void main(){vec2 p=v-vec2(.5,.18);float n=texture2D(uN,vec2(v.x*.35+ph,v.y*.3-uT*.75)).r-.5;p.x+=n*p.y*.7;float w=.17*(1.-smoothstep(0.,.62,p.y));float f=smoothstep(w,w*.2,abs(p.x))*smoothstep(-.1,.05,p.y)*smoothstep(.62,.1,p.y);float g=exp(-length(p-vec2(0.,.08))*6.5)*.42*smoothstep(.5,.3,length(v-.5));vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.82,.35),f);gl_FragColor=vec4(c*(f*3.+g),1.);}"}),G.length),W=new se;G.forEach(($,rt)=>J.setMatrixAt(rt,W.makeTranslation(...$))),J.computeBoundingSphere(),J.boundingSphere.radius+=4,J.renderOrder=4,i.add(J)}if(G.length){let Z=new Oe(1,1).rotateX(-Math.PI/2),J=new Ue({transparent:!0,depthWrite:!1,blending:yn,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{uT:he,k:{value:s.night?.5:.16}},vertexShader:"varying vec2 v;varying float ph;void main(){v=uv-.5;ph=instanceMatrix[3].x;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying float ph;uniform float uT,k;void main(){float d=smoothstep(.5,0.,length(v));gl_FragColor=vec4(vec3(1.,.5,.16)*d*d*k*(.85+.15*sin(uT*9.+ph)),1.);}"}),W=new _n(Z,J,G.length),$=new se;G.forEach((rt,lt)=>{W.setMatrixAt(lt,$.makeScale(17,1,17).setPosition(rt[0],rt[1]-2.75,rt[2]))}),W.computeBoundingSphere(),W.renderOrder=2,i.add(W)}i.add(D.mesh())}if(s.rays){let R=new Oe(1,1),U=new Ue({transparent:!0,depthWrite:!1,side:be,blending:yn,uniforms:{uT:he,c:{value:nn(s.sun).multiplyScalar(s.rays*.3)}},vertexShader:"varying vec2 v;varying float ph,ds;void main(){v=uv;ph=instanceMatrix[3].x;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);ds=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph,ds;uniform float uT;uniform vec3 c;void main(){float a=smoothstep(0.,.4,v.x)*smoothstep(1.,.6,v.x)*smoothstep(0.,.35,v.y)*smoothstep(1.,.55,v.y);a*=.55+.45*sin(uT*.6+ph);a*=smoothstep(5.,18.,ds)*smoothstep(130.,60.,ds);gl_FragColor=vec4(c*a,1.);}"}),D=[];for(let X=0;X<34;X++){let G=Jt(.05,.98,X/34)*n.L+r()*8,Z=b(G,(r()<.5?-1:1)*(r()*n.hw*1.6+1));n.bridge[Math.floor(n.wrap(G)/n.ds)]||v(G)||D.push(Z)}let O=new _n(R,U,D.length),z=new se,H=f.clone(),V=new k(1,0,0).cross(H).normalize(),Y=H.clone().cross(V).negate();D.forEach((X,G)=>{let Z=2.5+r()*3.5,J=r()*Math.PI,W=V.clone().applyAxisAngle(H,J),$=W.clone().cross(H);z.makeBasis(W.multiplyScalar(Z),H.clone().multiplyScalar(26),$).setPosition(X.x+H.x*10,X.y+H.y*10,X.z+H.z*10),O.setMatrixAt(G,z)}),O.frustumCulled=!1,O.renderOrder=5,i.add(O)}{let R=s.night?420:200,U=new ve,D=new Float32Array(R*3);for(let H=0;H<R*3;H++)D[H]=r();U.setAttribute("position",new Je(D,3));let O=new Ue({transparent:!0,depthWrite:!1,blending:yn,uniforms:{uT:he,cam:{value:new k},px:{value:1},c:{value:s.night?new Vt(1.5,2.6,.5):nn(s.sun).multiplyScalar(.5)},nt:{value:s.night?1:0}},vertexShader:"uniform float uT,px,nt;uniform vec3 cam;varying float al;void main(){vec3 b=vec3(70.,nt>.5?15.:24.,70.);vec3 p=position*b;p+=vec3(sin(uT*.5+position.y*40.)*2.,sin(uT*.7+position.x*50.)*1.2,cos(uT*.4+position.z*45.)*2.);p=mod(p-cam,b)-b*.5+cam;p.y=mod(position.y*b.y+sin(uT+position.x*30.),b.y)+cam.y-4.;vec4 q=viewMatrix*vec4(p,1.);al=(nt>.5?pow(sin(uT*1.6+position.x*80.)*.5+.5,2.):.5)*smoothstep(35.,20.,-q.z);gl_Position=projectionMatrix*q;gl_PointSize=px*(nt>.5?.34:.11)/-q.z;}",fragmentShader:"varying float al;uniform vec3 c;void main(){float d=smoothstep(.5,0.,length(gl_PointCoord-.5));gl_FragColor=vec4(c*(d*d)*al,1.);}"}),z=new Bi(U,O);z.frustumCulled=!1,z.renderOrder=6,i.add(z),o.push((H,V,Y)=>{O.uniforms.cam.value.copy(V.position),O.uniforms.px.value=Y/(2*Math.tan(V.fov*Math.PI/360))})}{let R=[];for(let D=0;D<3;D++)for(let O=0;O<5;O++){let z=["#ff4b3a","#2f9df0","#ffc62e"][(D+O)%3],H=["#2f7de0","#ffcf3c","#22a86b"][(D+O)%3],V=new mt;V.add(F(10),z,"matte",[0,0,0],[0,0,0],[.28,.26,.62]),V.add(F(10),z,"matte",[0,.14,.6],[0,0,0],.25),V.add(ee(.12,.3,8),"#2a2024","matte",[0,.1,.9],[1.9,0,0]),V.add(Et(.22,.05,1,.02,1),H,"matte",[0,0,-.95]);let Y=V.mesh(!1),X=[-1,1].map(G=>{let Z=new mt;Z.add(Et(1,.05,.5,.02,1),H,"matte",[G*.5,0,0]),Z.add(Et(.55,.05,.36,.02,1),z,"matte",[G*1.1,0,-.08]);let J=Z.mesh(!1);return Y.add(J),[J,G]});i.add(Y),R.push([Y,X,D,O])}let U=s.mist?[[-40,24,-60,34],[-120,28,150,44],[-100,36,-60,38]]:[[10,20,-40,34],[120,26,170,44],[120,34,-80,38]];o.push((D,O)=>{let z=he.value;for(let[H,V,Y,X]of R){let[G,Z,J,W]=U[Y],$=-z*.28+X*.17+Y*2,rt=W+X%2*3;H.position.set(G+Math.cos($)*rt,Z+Math.sin(z*.8+X)*1.2+X*.5,J+Math.sin($)*rt),H.rotation.set(0,-$+Math.PI,0),H.rotateZ(-.3);for(let[lt,it]of V)lt.rotation.z=it*Math.sin(z*9+X*1.3)*.75}})}let C=new As(s.sun,s.sunI);C.castShadow=!0,C.shadow.mapSize.set(2048,2048),Object.assign(C.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:260}),C.shadow.bias=-6e-4,C.shadow.normalBias=.07,C.shadow.radius=1.6,i.add(C,C.target,new Sr(s.hemiS,s.hemiG,s.hemiI));let N=new k;return o.push((R,U,D,O)=>{O&&(N.set(Math.round(O.x/2)*2,O.y,Math.round(O.z/2)*2),C.target.position.copy(N),C.position.copy(N).addScaledVector(f,130))}),{group:i,update:(R,U,D,O)=>{for(let z of o)z(R,U,D,O)},sun:C,mats:u}}var js=(n,t)=>t[n()*t.length|0],$0,Ay=()=>$0||($0=new ci(2.1,2.1,.16));function Z0(n,t,e,i,s,r,a){let o=Math.cos(r),l=Math.sin(r),f=(x,c,d)=>[t+(x*o+d*l)*s,e+c*s,i+(-x*l+d*o)*s],h="#c8b88f",p=(x,c,d,m=h,u="stone",g=[0,r,0])=>n.add(x,m,u,f(...c),g,(Array.isArray(d)?d:[d,d,d]).map(y=>y*s));p(F(18),[0,.95,-.1],[1.15,1,1]),p(F(18),[0,1.85,.35],[1.05,.62,.85]);for(let x of[-1,1])p(F(14),[x*.6,2.4,.35],.38),p(F(12),[x*.66,2.45,.62],.2,a.night?"#39ffd0":"#ffcf3c",a.night?"glow":"paint"),p(F(12),[x*1.05,.5,.25],[.5,.55,.75]),p(qe(.2,.7,8),[x*.72,.75,.85],1),p(F(10),[x*.78,.15,1.15],[.36,.16,.42]);n.add(ee(.5,1.1,16),"#e0a93a","metal",f(0,1.62,1.75),Vi(-l,-.25,-o),[s,s,s]),n.add(It(.5,.07,20),"#f0c050","metal",f(0,1.76,2.28),Vi(l,.25,o).multiply(new Te().setFromAxisAngle(new k(1,0,0),Math.PI/2)),[s,s,s])}var ls=n=>new Vt(n),Ge=(n,t)=>t[n()*t.length|0];function Ry(n){n.vertexShader=`varying vec3 vW;varying vec3 vWN;
`+n.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vW=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);`),n.fragmentShader=`varying vec3 vW;varying vec3 vWN;uniform sampler2D uN;uniform float uT;
`+n.fragmentShader,n.uniforms.uN={value:Lo().noise},n.uniforms.uT=he}var Cy=0;function ti(n,t="",e="",i=""){let s=new me(n),r="wm"+(i||Cy++);return s.onBeforeCompile=a=>{Ry(a),t&&(a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t)),e&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+e))},s.customProgramCacheKey=()=>r,s}var Ir="vec2 cq=vW.xz*.085+vW.y*.03;vec2 cw=(texture2D(uN,cq*.5+uT*.012).rg-.5)*.7;float c1=texture2D(uN,cq+cw+uT*vec2(.014,.01)).r,c2=texture2D(uN,cq*1.17-cw-uT*vec2(.011,.016)).r;float cau=pow(1.-abs(c1-c2)*2.2,11.)*clamp(vWN.y*1.2,0.,1.);",Ks=class{constructor(t,e,i){Object.assign(this,{T:t,m:e,W:new en,up:[],r:He(i),tx:Lo(),sunDir:new k(...e.dir).normalize(),inst:{},haz:[]}),this.mats={matte:Mn.matte,glow:Mn.glow,paint:Mn.paint,metal:Mn.metal,flat:Mn.flat,two:Mn.two}}add(...t){this.W.add(...t)}mesh(t,e=!0){let i=new en,s=t.geos();for(let r in s){let a=new Zt(s[r],this.mats[r]);a.castShadow=e&&r!=="glow",a.receiveShadow=r!=="glow",i.add(a)}return i}put(t,e,i,s,r=1,a=0,o=null,l=1){(this.inst[t]=this.inst[t]||[]).push([e,i,s,r,a,o,l])}flush(t,e,i={}){let s=e instanceof mt?Object.entries(e.geos()):e,r={},a=i.cell||95;for(let p of this.inst[t]||[]){let x=Math.floor(p[0]/a)+"_"+Math.floor(p[2]/a);(r[x]=r[x]||[]).push(p)}let o=new se,l=new Te,f=new k(0,1,0),h=new Vt;for(let p of Object.values(r))for(let[x,c]of s){let d=new _n(c,this.mats[x],p.length),m=!i.tint||i.tint.includes(x);p.forEach((u,g)=>{o.compose(new k(u[0],u[1],u[2]),l.setFromAxisAngle(f,u[4]),new k(u[3],u[3]*u[6],u[3])),d.setMatrixAt(g,o),d.setColorAt(g,h.set(m&&u[5]||"#fff"))}),d.castShadow=i.cast!==!1&&x!=="glow",d.receiveShadow=i.recv!==!1&&x!=="glow",d.computeBoundingSphere(),this.W.add(d)}}place(t,e){let i=this.T.pos(t,e);return i.y=this.T.height(i.x,i.z),i}start(t,e=45,i=32){return this.T.wrap(t+e)<e+i}bridge(t){return this.T.bridge[Math.floor(this.T.wrap(t)/this.T.ds)%this.T.n]}inLog(t,e=.006){let i=this.T.wrap(t)/this.T.L;return i>this.T.def.log[0]-e&&i<this.T.def.log[1]+e}scatter(t,e,i,s,r,a={}){let{T:o,r:l}=this,f=[],h=0,p=0;for(;h<t&&p++<t*14;){let x=l()*o.L,c=l()<.5?-1:1,d=this.place(x,c*(o.hw+e+Math.pow(l(),s)*i)),m=Math.abs(o.dst(d.x,d.z));if(!(m<o.hw+e-.4||this.start(x)&&m<o.hw+(a.start||15)||a.low!=null&&d.y<a.low||this.blocked(d.x,d.z,a.size||1))){if(a.gap){if(f.some(u=>(u[0]-d.x)**2+(u[1]-d.z)**2<a.gap*a.gap))continue;f.push([d.x,d.z])}r(d.x,d.y,d.z,m,x,c),h++}}return h}block(t,e,i){(this.bl=this.bl||[]).push([t,e,i])}blocked(t,e,i){return(this.bl||[]).some(s=>(s[0]-t)**2+(s[1]-e)**2<(s[2]+i)**2)}spot(t,e,i){this.T.def.auto&&([t,e]=this.free(t,e,i));let s=this.place(t*this.T.L,e),r=Math.abs(this.T.dst(s.x,s.z));r<this.T.hw+i&&console.warn("decor te dicht bij de baan",t,e,r|0),this.block(s.x,s.z,i),s.a=Math.atan2(-s.tz*-Math.sign(e)*-1,s.tx*-Math.sign(e));let a=this.T.pos(t*this.T.L,0);return s.a=Math.atan2(a.x-s.x,a.z-s.z),s}free(t,e,i){let{T:s}=this,r=null,a=1e9;for(let o=-14;o<=14;o++)for(let l of[1,-1])for(let f=0;f<5;f++){let h=(t+o*.007)*s.L,p=l*Math.sign(e)*(Math.max(Math.abs(e),s.hw+i+1)+f*7),x=this.place(h,p),c=Math.abs(o)+(l<0?5:0)+f*3;c<a&&Math.abs(s.dst(x.x,x.z))>=s.hw+i&&!this.blocked(x.x,x.z,i*.9)&&x.y>.5&&!this.start(h,55,62+i)&&(r=[h/s.L,p],a=c)}return r||[t,e]}rond(t,e,i,s=40){let{T:r}=this,a=[];for(let o=0;o<t;o++){let l=this.place((o+.35)/t*r.L,(o%2?1:-1)*18);a.push([l.x,Math.max(l.y,r.at(r.py,(o+.35)/t*r.L))+e+o*.37%1*(i-e),l.z,s+o%3*6])}return a}draad(t,e,i,s,r){let{T:a}=this,o=new mt;for(let l of t){let f=a.at(a.py,l)+e,h=a.pos(l,-(a.hw+2.2)),p=a.pos(l,a.hw+2.2),x=c=>[Jt(h.x,p.x,c),f-Math.sin(c*Math.PI)*1.3,Jt(h.z,p.z,c)];o.add(Ft([0,.2,.4,.6,.8,1].map(x),.04,18,4),s,"matte");for(let c of[h,p]){let d=this.T.height(c.x,c.z);o.add(st(.13,.2,f-d+.6,8),s,"matte",[c.x,(f+d)/2,c.z])}for(let c=0;c<i;c++)r(o,...x((c+.5)/i),c)}this.add(this.mesh(o,!1))}terrain(t,e){let{T:i}=this,s=i.G+1,r=new Float32Array(s*s*3),a=new Float32Array(s*s*3),o=[],l=new Vt,f=(x,c)=>i.h[pe(c,0,s-1)*s+pe(x,0,s-1)];for(let x=0;x<s;x++)for(let c=0;c<s;c++){let d=x*s+c,m=i.ox+c*i.cell,u=i.oz+x*i.cell,g=i.h[d];r[d*3]=m,r[d*3+1]=g,r[d*3+2]=u,t(l,m,u,g,Math.abs(i.dist[d]),Math.hypot(f(c+1,x)-f(c-1,x),f(c,x+1)-f(c,x-1))/(2*i.cell)),a[d*3]=l.r,a[d*3+1]=l.g,a[d*3+2]=l.b,c<s-1&&x<s-1&&o.push(d,d+s,d+1,d+1,d+s,d+s+1)}let h=new ve;h.setAttribute("position",new Je(r,3)),h.setAttribute("color",new Je(a,3)),h.setIndex(o),h.computeVertexNormals();let p=new Zt(h,e);p.receiveShadow=!0,this.add(p)}ribbon(t,e,i,s={}){let{T:r}=this,a=[];for(let[d,m,u]of t)a.push(d===null?[0,m,u]:[-r.hw+d,m,u]);if(!s.open)for(let d=t.length-2;d>=0;d--)a.push([-a[d][0],a[d][1],1-a[d][2]]);let o=[],l=[],f=[],h=r.n,p=a.length;for(let d=0;d<=h;d++){let m=r.pos(d*r.ds,0),u=r.py[d%h];for(let[g,y,S]of a)o.push(m.x-m.tz*g,u+y,m.z+m.tx*g),l.push(S,d/h*i);if(d<h&&(s.all||!r.bridge[d]))for(let g=0;g<p-1;g++){let y=d*p+g;f.push(y,y+1,y+p,y+1,y+p+1,y+p)}}let x=new ve;x.setAttribute("position",new qt(o,3)),x.setAttribute("uv",new qt(l,2)),x.setIndex(f),x.computeVertexNormals();let c=new Zt(x,e);return c.receiveShadow=!0,this.add(c),c}road(t,e={}){this.ribbon([[-2,-1.3,0],[-1.05,0,0],[-.9,.17,.01],[-.12,.15,.066],[0,.02,.072],[2.6,.045,.25],[null,.06,.5]],t,Math.round(this.T.L/(e.every||15)),e)}normal(t,e){let i=this.tx.normal.clone();return i.repeat.set(t,e),i.needsUpdate=!0,i}deck(t){let{T:e}=this,i=new mt,s=new mt,r=[],a=He(9);for(let l=0;l<e.n;l++)if(e.bridge[l]){r.push(l);for(let f=0;f<2;f++){let h=(l+f*.5)*e.ds,p=e.pos(h,0),x=e.at(e.py,h),c=Math.atan2(p.tx,p.tz);if(s.add(Et(e.hw*2+1.3,.26,t.gap||.94,t.round||.05,t.round?2:1),t.deck[(l*2+f)%t.deck.length],t.mat||"matte",[p.x,x-.09+a()*.02,p.z],[0,c,0],1,(d,m,u,g)=>.75+g*.25),t.edge)for(let d of[-1,1]){let m=e.pos(h,d*(e.hw+.3));s.add(Et(.3,.14,.8,.05,1),t.edge[(l*2+f)%t.edge.length],t.edgeMat||"paint",[m.x,x+.08,m.z],[0,c,0])}}}let o=[];for(let l of r){if(l%3)continue;let f=l*e.ds,h=e.py[l],p=e.pos(f,0),x=Math.atan2(p.tx,p.tz);i.add(st(.22,.26,e.hw*2+1.4,8),t.beam,t.mat||"matte",[p.x,h-.4,p.z],[0,x,Math.PI/2]);for(let c of[-1,1]){let d=e.pos(f,c*(e.hw+.45)),m=1.5;if(i.add(st(.15,.18,m,8),t.post,t.mat||"matte",[d.x,h+m/2-.3,d.z]),i.add(F(10),t.tip[(l/3|0)%t.tip.length],t.tipMat||"paint",[d.x,h+1.32,d.z],[0,0,0],.27),o.push([c,l,d.x,h,d.z]),l%12===0&&(!e.ov[l]||e.under(d.x,d.z)>e.hw+2)){let u=Math.max(1,h-e.height(d.x,d.z)+1);i.add(st(.34,.5,u,10),t.post,t.mat||"matte",[d.x,h-.4-u/2,d.z])}}}for(let l of[-1,1]){let f=o.filter(h=>h[0]===l);for(let h=0;h<f.length-1;h++){if(f[h+1][1]-f[h][1]>4)continue;let p=f[h],x=f[h+1];for(let c of[1.05,.55])i.add(Ft([0,.25,.5,.75,1].map(d=>[Jt(p[2],x[2],d),Jt(p[3],x[3],d)+c-Math.sin(d*Math.PI)*(t.sag??.2),Jt(p[4],x[4],d)]),.07,6,5),t.rail,t.railMat||"matte")}}this.add(this.mesh(i),this.mesh(s))}gate(t){let{T:e,r:i}=this,s=new mt,r=e.py[0],a=e.pos(0,0),o=Math.atan2(a.tx,a.tz);for(let d of[-1,1]){let m=e.pos(0,d*(e.hw+2.1));t.post(s,m.x,r,m.z,d)}for(let d of[7.1,9.7])s.add(st(.22,.22,e.hw*2+5,10),t.bar,t.barMat||"paint",[a.x,r+d,a.z],[0,o,Math.PI/2]);let l=[];for(let d of[-1,1])for(let m=0;m<2;m++){let u=-24+m*44,g=Math.atan2(e.at(e.tx,u),e.at(e.tz,u));for(let y=0;y<3;y++){let S=e.pos(u,d*(e.hw+8+y*1.9)),b=e.at(e.py,u)-.4;s.add(Et(1.9,1+y*.9,17,.12,2),t.seat[y%t.seat.length],t.seatMat||"matte",[S.x,b+(1+y*.9)/2,S.z],[0,g,0]),t.trim&&s.add(Et(.2,.16,17.1,.05,1),t.trim,t.trimMat||"glow",[S.x-Math.cos(g)*d*0,b+1+y*.9,S.z],[0,g,0]);for(let E=0;E<9;E++){if(i()<.14)continue;let M=e.pos(u-7.4+E*1.85,d*(e.hw+8+y*1.9));l.push([M.x,b+1+y*.9,M.z,i()])}}for(let y of[-8.3,8.3]){let S=e.pos(u+y,d*(e.hw+12.9));s.add(st(.2,.2,8,8),t.bar,"paint",[S.x,r+3.8,S.z]);let b=e.pos(u+y,d*(e.hw+7));s.add(st(.2,.2,6.4,8),t.bar,"paint",[b.x,r+3,b.z])}for(let y=0;y<9;y++){let S=e.pos(u-8+y*2,d*(e.hw+10));s.add(Et(7.4,t.roofH||.2,2.02,t.roofH?.3:.06,t.roofH?3:1),t.roof[y%t.roof.length],t.roofMat||"matte",[S.x,r+7,S.z],[0,g,d*-.24])}}this.add(this.mesh(s));let f=bn(1024,180,(d,m,u)=>{d.scale(.5,.5),m*=2,u*=2;let g=d.createLinearGradient(0,0,0,u);g.addColorStop(0,t.ban[0]),g.addColorStop(1,t.ban[1]),d.fillStyle=g,d.fillRect(0,0,m,u),t.deco&&t.deco(d,m,u),d.font="700 232px Fredoka,sans-serif",d.textAlign="center",d.textBaseline="middle",d.lineJoin="round",d.lineWidth=34,d.strokeStyle=t.ban[2],d.strokeText("TOETERTOER",m/2,u/2+8),d.fillStyle=t.ban[3],d.fillText("TOETERTOER",m/2,u/2+8)});f.wrapS=f.wrapT=ni;for(let d of[0,1]){let m=new Zt(new Oe(e.hw*2+3,2.6,20,1),new me({map:f,roughness:.8,emissive:"#ffffff",emissiveMap:f,emissiveIntensity:t.lit||0})),u=m.geometry.attributes.position;for(let y=0;y<u.count;y++)u.setZ(y,Math.cos(u.getX(y)*1.3)*.1);let g=e.pos(d?.32:-.32,0);m.position.set(g.x,r+8.4,g.z),m.rotation.y=o+(d?0:Math.PI),m.castShadow=!d,this.add(m)}{let d=bn(512,64,(u,g,y)=>{for(let S=0;S<16;S++)for(let b=0;b<2;b++)u.fillStyle=(S+b)%2?t.line[0]:t.line[1],u.fillRect(S*32,b*32,32,32)}),m=new Zt(new Oe(e.hw*2,1.9).rotateX(-Math.PI/2),new me({map:d,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));m.position.set(a.x,r+.085,a.z),m.rotation.y=o,m.receiveShadow=!0,this.add(m)}let h=new mt;h.add(new si(.42,.5,3,9),"#ffffff","matte",[0,.62,0]),h.add(F(7),"#fffdf5","matte",[0,.72,.24],[0,0,0],[.3,.38,.24]),t.fan(h);let p=new me({vertexColors:!0,roughness:.7});p.onBeforeCompile=d=>{d.uniforms.uT=he,d.vertexShader=`uniform float uT;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cp=instanceMatrix[3].x*2.7+instanceMatrix[3].z*1.9;float cj=abs(sin(uT*4.6+cp));transformed.y=transformed.y*(.92+.1*cj)+cj*.34;`)},p.customProgramCacheKey=()=>"fans";let x=new _n(h.geos().matte,p,l.length),c=new se;l.forEach((d,m)=>{c.makeRotationY(Math.atan2(a.x-d[0],0)).setPosition(d[0],d[1],d[2]),x.setMatrixAt(m,c),x.setColorAt(m,ls(t.fans[d[3]*99%t.fans.length|0]))}),x.castShadow=!0,x.computeBoundingSphere(),this.add(x)}flags(t,e,i,s="paint"){let{T:r}=this,a=[],o=[],l=new mt,f=t.map(ls);for(let p of i){let c=r.pos(p,-(r.hw+2.4)),d=r.pos(p,r.hw+2.4),m=r.at(r.py,p)+7.6,u=[];for(let g=0;g<=14;g++){let y=g/14;u.push([Jt(c.x,d.x,y),m-Math.sin(y*Math.PI)*1.5,Jt(c.z,d.z,y)])}l.add(Ft(u,.035,20,4),"#f2e2bd","matte");for(let g=0;g<14;g++){let y=u[g],S=u[g+1],b=f[g%f.length];a.push(...y,...S,(y[0]+S[0])/2,(y[1]+S[1])/2-.95,(y[2]+S[2])/2);for(let E=0;E<3;E++)o.push(b.r,b.g,b.b)}for(let g of[c,d])l.add(st(.14,.18,7.6+1.5,8),e,s,[g.x,m-7.6/2-.5,g.z])}let h=new ve;h.setAttribute("position",new qt(a,3)),h.setAttribute("color",new qt(o,3)),h.computeVertexNormals(),this.add(new Zt(h,Mn.two),this.mesh(l))}signs(t,e,i,s=0){let{T:r}=this,a=new mt,o=bn(256,256,(p,x)=>{p.fillStyle=t,p.fillRect(0,0,x,x),p.fillStyle=e;for(let c=0;c<2;c++){p.beginPath();let d=30+c*100;p.moveTo(d,24),p.lineTo(d+50,24),p.lineTo(d+110,128),p.lineTo(d+50,232),p.lineTo(d,232),p.lineTo(d+60,128),p.fill()}}),l=new me({map:o,roughness:.6,emissive:"#fff",emissiveMap:o,emissiveIntensity:s}),f=new ci(2.1,2.1,.16),h=-99;for(let p=0;p<r.n;p++){let x=p*r.ds;if(Math.abs(r.ks[p])<.021||r.bridge[p]||x-h<9||this.inLog(x))continue;h=x;let c=-Math.sign(r.ks[p]),d=this.place(x,c*(r.hw+6.1)),m=r.pos(x-16,0),u=new Zt(f,l);u.position.set(d.x,d.y+1.75,d.z),u.lookAt(m.x,d.y+1.75,m.z),c>0&&(u.scale.x=-1),u.castShadow=!0,this.add(u),a.add(st(.13,.15,2.6,8),i,"paint",[d.x,d.y+.6,d.z])}this.add(this.mesh(a))}motes(t){let{r:e,up:i}=this,s=t.n,r=new ve,a=new Float32Array(s*3);for(let f=0;f<s*3;f++)a[f]=e();r.setAttribute("position",new Je(a,3));let o=new Ue({transparent:!0,depthWrite:!1,blending:yn,uniforms:{uT:he,cam:{value:new k},px:{value:1},c:{value:ls(t.col).multiplyScalar(t.k||1)},sz:{value:t.size},rs:{value:t.rise||0},ring:{value:t.ring?1:0}},vertexShader:"uniform float uT,px,sz,rs;uniform vec3 cam;varying float al;varying float id;void main(){vec3 b=vec3(70.,26.,70.);vec3 p=position*b;p+=vec3(sin(uT*.5+position.y*40.)*1.6,uT*rs*(.6+position.x*.8),cos(uT*.4+position.z*45.)*1.6);p=mod(p-cam+vec3(0.,6.,0.),b)-vec3(b.x*.5,0.,b.z*.5)+cam-vec3(0.,6.,0.);vec4 q=viewMatrix*vec4(p,1.);al=smoothstep(35.,20.,-q.z)*smoothstep(.5,2.5,-q.z);id=fract(position.x*91.);gl_Position=projectionMatrix*q;gl_PointSize=min(px*sz*(.5+id)/-q.z,60.);}",fragmentShader:"varying float al,id;uniform vec3 c;uniform float ring;void main(){vec2 q=gl_PointCoord-.5;float l=length(q);float d=smoothstep(.5,0.,l);d*=d;if(ring>.5)d=smoothstep(.5,.44,l)*(.1+.9*smoothstep(.3,.47,l))+smoothstep(.12,.04,length(q+vec2(.16,.16)))*.9;gl_FragColor=vec4(c*d*al,1.);}"}),l=new Bi(r,o);l.frustumCulled=!1,l.renderOrder=6,this.add(l),i.push((f,h,p)=>{o.uniforms.cam.value.copy(h.position),o.uniforms.px.value=p/(2*Math.tan(h.fov*Math.PI/360))})}rays(t,e){let{T:i,r:s,sunDir:r}=this,a=new Oe(1,1),o=new Ue({transparent:!0,depthWrite:!1,side:be,blending:yn,uniforms:{uT:he,c:{value:ls(this.m.sun).multiplyScalar(t)}},vertexShader:"varying vec2 v;varying float ph,ds;void main(){v=uv;ph=instanceMatrix[3].x;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);ds=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph,ds;uniform float uT;uniform vec3 c;void main(){float a=smoothstep(0.,.4,v.x)*smoothstep(1.,.6,v.x)*smoothstep(0.,.35,v.y)*smoothstep(1.,.55,v.y);a*=.55+.45*sin(uT*.6+ph);a*=smoothstep(5.,18.,ds)*smoothstep(130.,60.,ds);gl_FragColor=vec4(c*a,1.);}"}),l=[];for(let c=0;c<e;c++)l.push(this.place(c/e*i.L+s()*8,(s()<.5?-1:1)*(s()*i.hw*2.6+1)));let f=new _n(a,o,l.length),h=new se,p=r.clone(),x=new k(1,0,0).cross(p).normalize();l.forEach((c,d)=>{let m=2.5+s()*4.5,u=x.clone().applyAxisAngle(p,s()*Math.PI),g=u.clone().cross(p);h.makeBasis(u.multiplyScalar(m),p.clone().multiplyScalar(34),g).setPosition(c.x+p.x*13,c.y+p.y*13,c.z+p.z*13),f.setMatrixAt(d,h)}),f.frustumCulled=!1,f.renderOrder=5,this.add(f)}hazard(t,e,i={}){let s=this.mesh(e);this.add(s),this.haz.push({s:t*this.T.L,g:s,amp:this.T.hw-1.5,w:i.w||.8,ph:t*40,hop:i.hop||0,spin:i.spin||0,say:i.say||"Oei!",face:i.face})}done(){let{m:t,W:e,up:i,sunDir:s}=this,r=new As(t.sun,t.sunI);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:260}),r.shadow.bias=-6e-4,r.shadow.normalBias=.07,r.shadow.radius=1.6,e.add(r,r.target,new Sr(t.hemiS,t.hemiG,t.hemiI));let a=new k;return i.push((o,l,f,h)=>{h&&(a.set(Math.round(h.x/2)*2,h.y,Math.round(h.z/2)*2),r.target.position.copy(a),r.position.copy(a).addScaledVector(s,130))}),{group:e,update:(o,l,f,h)=>{for(let p of i)p(o,l,f,h)},sun:r,mats:this.mats,haz:this.haz}}};var Is=(n=20,t=1.571)=>new pn(1,n,Math.round(n*.5),0,pt,0,t),Qs=(n,t,e)=>new Te().setFromEuler(new un(n,t,e));function df(n,t,e,i,s,r,a="paint",o=1){let l=new is(t.map(f=>new k(...f)));for(let f=0;f<i;f++){let h=[0,.5,1].map(p=>l.getPoint((f+p)/i).toArray());n.add(Ft(h,e,2,9),f%2?s:r,a)}for(let f of[0,1])n.add(F(9),f&&(i-1)%2?s:r,a,l.getPoint(f).toArray(),[0,0,0],e)}function bh(n,t){let e=n.def.id==="ijs",i=new Ks(n,t,e?111:101),{r:s,up:r,mats:a}=i,o=e?["#8fc4dc","#d8f2ff","#6fa4c8","#f2fbff"]:["#8d83bd","#a79ad2","#6f659f","#b9aede"],l=a.cry=new me({vertexColors:!0,roughness:.12,flatShading:!0,envMapIntensity:1.6});l.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*diffuseColor.rgb*1.15;`)},l.customProgramCacheKey=()=>"cry",a.moon=ti({vertexColors:!0,roughness:.95,flatShading:!0},"float n1=texture2D(uN,vW.xz*.09+vW.y*.07).r;diffuseColor.rgb*=.6+n1*.8;","","moonrock"),a.glass=new jn({color:"#bfe9ff",roughness:.03,transparent:!0,opacity:.24,envMapIntensity:3,clearcoat:1,depthWrite:!1,emissive:"#3fc8ff",emissiveIntensity:.16});{let[c,d,m,u,g]=(e?["#7fc0dc","#d4f0fc","#3f7ca6","#ffffff","#0e3f66"]:["#7d74ad","#a79bd0","#4f4680","#d7cdf0","#2a2258"]).map(ls);i.terrain((y,S,b,E,M,v)=>{y.copy(c).lerp(d,Ae(S*.03,b*.03,3)*1.3-.1),y.lerp(m,ie(.35,.9,v)*.8),y.lerp(u,ie(.55,.75,Ae(S*.07+3,b*.07,3))*.5),y.lerp(m,ie(60,120,M)*.4),y.lerp(g,ie(-3,-14,E))},ti({vertexColors:!0,roughness:.96,envMapIntensity:.5},`float na=texture2D(uN,vW.xz*.03).r,nb=texture2D(uN,vW.xz*.14).r,nc=texture2D(uN,vW.xz*.7).r;diffuseColor.rgb*=(.55+nb*.75)*(.62+nc*.72);
   vec2 g=vW.xz*.16;vec2 ci=floor(g),cf=fract(g);float hh=fract(sin(dot(ci,vec2(12.9,78.2)))*4375.5);vec2 cc=vec2(.5)+(vec2(fract(hh*7.3),fract(hh*13.7))-.5)*.4;float cr=.10+.18*fract(hh*3.1),cd=length(cf-cc)/cr;float on=step(.45,hh)*smoothstep(.5,.9,vWN.y);diffuseColor.rgb*=mix(1.,cd<1.?.62+.25*dot(normalize(cf-cc+.001),vec2(-.7,-.7)):1.+.35*smoothstep(1.35,1.,cd),on);`,`${e?"float gs=pow(texture2D(uN,vW.xz*1.7).r,7.)*smoothstep(.7,.95,vWN.y);totalEmissiveRadiance+=vec3(.6,.9,1.1)*gs*3.;":""}float dp=smoothstep(-9.,-27.,vW.y);float vn=texture2D(uN,vW.xz*.045+uT*.004).r;totalEmissiveRadiance+=vec3(.02,.85,.95)*dp*pow(smoothstep(.35,.65,vn),2.)*1.6+vec3(.5,.05,.9)*dp*.35;`,e?"ijsmaan":"maan"))}{let c=d=>bn(512,1024,(m,u,g)=>{let y=He(4);if(m.fillStyle=d?"#000":"#39405f",m.fillRect(0,0,u,g),!d){for(let S=0;S<8;S++)for(let b=0;b<4;b++){let E=u*.07+b*u*.215,M=S*g/8;m.fillStyle=["#3f4769","#454e72","#3a4262","#414a6c"][y()*4|0],m.fillRect(E+2,M+2,u*.215-4,g/8-4),m.fillStyle="rgba(190,210,255,.13)",m.fillRect(E+2,M+2,u*.215-4,3),m.fillStyle="rgba(0,0,10,.35)",m.fillRect(E+2,M+g/8-5,u*.215-4,3);for(let[v,_]of[[9,9],[u*.215-12,9],[9,g/8-13],[u*.215-12,g/8-13]])m.fillStyle="#232842",m.beginPath(),m.arc(E+v,M+_,3.4,0,pt),m.fill(),m.fillStyle="#8f9cc8",m.beginPath(),m.arc(E+v-1,M+_-1,1.6,0,pt),m.fill()}for(let S=0;S<260;S++){m.strokeStyle=`rgba(${y()>.5?"200,215,255":"10,12,30"},.10)`;let b=y()*u,E=y()*g;m.beginPath(),m.moveTo(b,E),m.lineTo(b+(y()-.5)*16,E+20+y()*70),m.stroke()}}for(let S of[0,1]){let b=S?u*.934:0,E=u*.066;d||(m.fillStyle="#e9edfb",m.fillRect(b,0,E,g));for(let M=0;M<16;M++){let v=M*g/16;m.fillStyle=d?M%2?"#ff3fa8":"#21d8ff":M%2?"#ff5db6":"#45dcff",m.beginPath(),m.roundRect(b+6,v+5,E-12,g/16-10,7),m.fill()}m.fillStyle=d?"#2bd9ff":"#7be9ff",m.fillRect(S?u*.915:u*.078,0,u*.007,g)}for(let S=0;S<4;S++){let b=S*g/4+30;m.fillStyle=d?"#31406a":"#9fb0e6",m.beginPath(),m.moveTo(u*.5-26,b+50),m.lineTo(u*.5,b+20),m.lineTo(u*.5+26,b+50),m.lineTo(u*.5+26,b+66),m.lineTo(u*.5,b+36),m.lineTo(u*.5-26,b+66),m.fill()}});i.road(new me({map:c(0),emissiveMap:c(1),emissive:"#ffffff",emissiveIntensity:1.15,normalMap:i.normal(4,140),normalScale:new vt(.16,.16),roughness:.66,metalness:.1,side:be}))}i.deck({deck:["#4a5378","#3e4668"],gap:.9,round:.08,mat:"matte",edge:["#21d8ff","#ff3fa8"],edgeMat:"glow",beam:"#9aa6d0",post:"#c8d0ee",tip:["#21d8ff","#ff5db6"],tipMat:"glow",rail:"#d6def8",railMat:"metal",sag:0}),i.gate({post:(c,d,m,u,g)=>{c.add(st(.55,.75,1.2,14),"#e9edfb","paint",[d,m+.2,u]),c.add(st(.34,.34,11,14),"#dfe5fa","paint",[d,m+5.5,u]);for(let y=0;y<5;y++)c.add(It(.42,.1,18),y%2?"#ff3fa8":"#21d8ff","glow",[d,m+1.6+y*2.1,u],[Math.PI/2,0,0]);c.add(mn([[0,0],[.8,.1],[1.1,.9],[.8,1.9],[0,3]],18),"#ff5a4a","paint",[d,m+10.8,u]),c.add(F(12),"#ffe15a","glow",[d,m+13.9,u],[0,0,0],.28),c.add(It(1.5,.07,26),"#ffe15a","metal",[d,m+11.9,u],[1.3,.3,0])},bar:"#c9d2f2",barMat:"metal",seat:["#5a63a0","#6d77b8"],seatMat:"paint",trim:"#21d8ff",roof:["#e9edfb","#7a5ad0"],roofMat:"paint",ban:["#3a2a8a","#1a1650","#0a0830","#7df0ff"],lit:.5,deco:(c,d,m)=>{let u=He(8);for(let g=0;g<120;g++)c.fillStyle=Ge(u,["#fff","#ffe15a","#ff8fd0"]),c.beginPath(),c.arc(u()*d,u()*m,1+u()*4,0,pt),c.fill()},line:["#10142c","#f2f6ff"],fans:["#8df05a","#4fd8e8","#ff8fd0","#ffcb3d","#b98cff","#ff9a4d"],fan:c=>{c.add(F(8),"#ffffff","matte",[0,1.2,.3],[0,0,0],.24),c.add(F(7),"#1c1420","matte",[0,1.22,.47],[0,0,0],.13);for(let d of[-1,1])c.add(st(.03,.03,.5,5),"#ffffff","matte",[d*.16,1.62,0],[0,0,d*-.3]),c.add(F(6),"#ffffff","matte",[d*.24,1.9,0],[0,0,0],.1),c.add(new si(.09,.4,2,5),"#ffffff","matte",[d*.5,1,0],[0,0,d*-.7]);c.add(Et(.3,.06,.06,.02,1),"#1c1420","matte",[0,.9,.42])}}),i.flags(["#21d8ff","#ff5db6","#ffe15a","#8df05a","#b98cff"],"#c9d2f2",[-50,-36,14,34,48],"metal"),i.signs("#16183a","#35e0ff","#9aa6d0",.9);{let c=new mt,[d,m]=n.def.log.map(w=>w*n.L),u=Math.round((m-d)/5),g=n.hw+3.3;for(let w=0;w<=u;w++){let T=Jt(d,m,w/u),A=n.pos(T,0),I=n.at(n.py,T),C=Math.atan2(A.tx,A.tz);c.add(It(g,.34,40),"#dfe5fa","paint",[A.x,I+.6,A.z],[0,C,0]),c.add(It(g-.36,.09,40),w%2?"#ff3fa8":"#21d8ff","glow",[A.x,I+.6,A.z],[0,C,0]),c.add(It(g+.2,.12,30),"#7a5ad0","metal",[A.x,I+.6,A.z],[0,C,0])}for(let w=0;w<7;w++){let T=Jt(.02,Math.PI-.02,w/6),A=[];for(let I=0;I<=u*2;I++){let C=Jt(d,m,I/u/2),N=n.pos(C,Math.cos(T)*(g+.1));A.push([N.x,n.at(n.py,C)+.6+Math.sin(T)*(g+.1),N.z])}c.add(Ft(A,w%2?.1:.2,u*4,7),w%2?"#9aa6d0":"#e9edfb","metal")}i.add(i.mesh(c));let y=[],S=[],b=Math.round((m-d)/3),E=16;for(let w=0;w<=b;w++){let T=Jt(d,m,w/b),A=n.at(n.py,T);for(let I=0;I<=E;I++){let C=Jt(.35,Math.PI-.35,I/E),N=n.pos(T,Math.cos(C)*g);if(y.push(N.x,A+.6+Math.sin(C)*g,N.z),w<b&&I<E){let R=w*(E+1)+I;S.push(R,R+E+1,R+1,R+1,R+E+1,R+E+2)}}}let M=new ve;M.setAttribute("position",new qt(y,3)),M.setIndex(S),M.computeVertexNormals();let v=a.glass.clone();v.side=be,v.opacity=.13;let _=new Zt(M,v);_.renderOrder=4,i.add(_)}let f=(c,d,m,u)=>{let g=new Zt(Is(32),a.glass);g.position.set(c,d,m),g.scale.setScalar(u),g.renderOrder=4,i.add(g)},h=(c,d,m,u)=>{let g=i.spot(c,d,10*m),y=new mt,S=(E,M,v)=>{let _=Math.cos(g.a),w=Math.sin(g.a);return[g.x+(E*_+v*w)*m,g.y-.4+M*m,g.z+(-E*w+v*_)*m]},b=E=>[E*m,E*m,E*m];if(y.add(st(6.2,6.6,1.6,32),"#dfe5fa","paint",S(0,.6,0),[0,0,0],b(1)),y.add(It(6.3,.18,40),"#21d8ff","glow",S(0,1.45,0),[Math.PI/2,0,0],b(1)),u===0){f(...S(0,1.3,0),5.9*m),y.add(st(5.6,5.6,.3,28),"#3fae5a","matte",S(0,1.4,0),[0,0,0],b(1));for(let E=0;E<9;E++){let M=E*2.4,v=1+E*.45;y.add(st(.14,.2,1.6,7),"#8a6a4a","matte",S(Math.cos(M)*v,2.2,Math.sin(M)*v),[0,0,0],b(1)),y.add(Ps(E,1),Ge(s,["#5fd13e","#8de05a","#ff9ad0"]),"flat",S(Math.cos(M)*v,3.5,Math.sin(M)*v),[0,E,0],b(.95))}}else{y.add(Is(28),"#f4f6ff","paint",S(0,1.3,0),[0,0,0],b(5.4));for(let E=0;E<7;E++){let M=E/7*pt;y.add(F(14),"#ffcf5a","glow",S(Math.cos(M)*4.72,3.6,Math.sin(M)*4.72),[0,0,0],[.75*m,.75*m,.75*m])}y.add(It(4.1,.28,34),"#ff5a4a","paint",S(0,4.8,0),[Math.PI/2,0,0],b(1)),y.add(st(.09,.09,4,6),"#c9d2f2","metal",S(0,8.2,0),[0,0,0],b(1)),y.add(F(10),"#ff3fa8","glow",S(0,10.3,0),[0,0,0],b(.3))}for(let E of[-1,1]){y.add(st(1.7,1.7,5.5,20),"#e9edfb","paint",S(E*8.2,1.2,0),[0,g.a,Math.PI/2],b(1));for(let M of[-1,1])y.add(It(1.75,.18,22),"#7a5ad0","metal",S(E*(8.2+M*1.5),1.2,0),[0,g.a+Math.PI/2,0],b(1));y.add(Is(20),"#f4f6ff","paint",S(E*11.6,.6,0),[0,0,0],b(2.9)),y.add(F(12),"#ffcf5a","glow",S(E*11.6,2,2.35),[0,0,0],b(.62))}y.add(st(.25,.5,4,10),"#9aa6d0","metal",S(-6,1.8,-7),[0,0,0],b(1)),y.add(mn([[0,0],[1.3,.25],[2.3,1],[2.4,1.05],[1.3,.4],[0,.15]],26),"#f4f6ff","paint",S(-6,4,-7),[.9,g.a,0],b(1)),y.add(st(.05,.05,2,5),"#ff5a4a","paint",S(-6,4.8,-6),[.9,g.a,0],b(1));for(let E=0;E<3;E++)y.add(st(.12,.12,2.4,6),"#9aa6d0","metal",S(6+E*3.4,.9,-7),[0,0,0],b(1)),y.add(Et(3,.12,2.1,.04,1),"#2338a8","paint",S(6+E*3.4,2.3,-7),[.7,g.a,0],b(1)),y.add(Et(3.15,.08,2.25,.04,1),"#dfe5fa","metal",S(6+E*3.4,2.25,-7),[.7,g.a,0],b(1));i.add(i.mesh(y))};e?(h(.14,-36,1.1,0),h(.27,34,1,1),h(.47,36,1,1),h(.72,40,1,0),h(.84,-36,1.1,1)):(h(.035,38,1,0),h(.165,-34,1.1,1),h(.52,-36,1,1),h(.575,36,1.15,0),h(.7,38,1,1),h(.93,36,.9,0));{let c=i.spot(.36,40,15),d=new mt,m=c.y-.5;d.add(st(8,9,1.6,8),"#9aa6d0","paint",[c.x,m+.6,c.z]),d.add(st(5,5,.2,28),"#2a3052","matte",[c.x,m+1.5,c.z]),d.add(It(5.2,.16,36),"#ffe15a","glow",[c.x,m+1.5,c.z],[Math.PI/2,0,0]);for(let S=0;S<9;S++)for(let[b,E]of[[-1,-1],[1,-1],[-1,1],[1,1]])d.add(Et(.28,2.8,.28,.03,1),"#ff5a4a","paint",[c.x-7.4+b,m+2.6+S*2.7,c.z+E]),b===E&&d.add(st(.09,.09,3.4,5),"#ffd0c8","metal",[c.x-7.4,m+2.6+S*2.7,c.z+E],[0,0,.63*(S%2?1:-1)]);for(let S of[9,19])d.add(Et(3.6,.3,1,.05,1),"#ffe15a","paint",[c.x-4.9,m+S,c.z]);i.add(i.mesh(d));let u=new mt;u.add(mn([[1.1,0],[1.9,2],[2.4,6],[2.5,11],[2.1,16],[1.2,20],[0,23.5]],30),"#f6f8ff","paint",[0,2.6,0]),u.add(mn([[2.14,0],[1.24,4.05],[0,7.6]],30),"#ff5a4a","paint",[0,18.6,0]);for(let S of[7,13.4])u.add(It(S>9?2.5:2.42,.16,34),"#21d8ff","glow",[0,S,0],[Math.PI/2,0,0]);for(let S=0;S<4;S++){let b=S/4*pt+.4,E=Math.cos(b),M=Math.sin(b);u.add(Et(2.4,4.4,.35,.14,2),"#ff5a4a","paint",[E*3,3.6,M*3],Qs(0,-b,0).multiply(Qs(0,0,.42))),u.add(F(16),"#ffcf5a","glow",[E*2.25,15.2,M*2.25],[0,0,0],.55),u.add(It(.62,.13,18),"#c9d2f2","metal",[E*2.28,15.2,M*2.28],[0,-b+Math.PI/2,0])}u.add(st(1.1,1.7,1.5,20,!0),"#5a6080","metal",[0,2.2,0]);let g=i.mesh(u);g.position.set(c.x,m+.2,c.z),i.add(g);let y=new Zt(new Es(1.5,9,16,5,!0).rotateX(Math.PI).translate(0,-4.5,0),new Ue({transparent:!0,depthWrite:!1,blending:yn,side:be,uniforms:{uT:he},vertexShader:"varying float y;uniform float uT;void main(){y=-position.y/9.;vec3 p=position;p.xz*=1.+.2*sin(uT*40.+p.y*3.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float y;void main(){vec3 c=mix(vec3(1.5,2.,4.),vec3(4.,1.2,.2),smoothstep(0.,.4,y));gl_FragColor=vec4(c*(1.-y),1.);}"}));y.position.y=2,g.add(y),r.push(()=>{let S=(he.value+9)%34,b=Math.max(0,S-10);y.visible=S>8.2,g.position.y=m+.2+b*b*3.2,g.visible=b<13,g.position.x=c.x+(S>8.2&&S<11?Math.sin(S*70)*.08:0),b>=13&&S<33&&(y.visible=!1)})}for(let c=0;c<3;c++){let d=new mt,m=He(c+40);for(let u=0;u<5+c;u++){let g=u*2.4+c,y=(u?1.1:2.6)+m()*1.5,S=u?.35+m()*.35:.06,b=.22+y*.12,E=Vi(Math.cos(g)*S,1,Math.sin(g)*S),M=new k(0,y*.5,0).applyQuaternion(E);d.add(st(b,b*.75,y,6),"#ffffff","cry",[Math.cos(g)*S*1.2+M.x,M.y-.2,Math.sin(g)*S*1.2+M.z],E);let v=new k(0,y+b*.6,0).applyQuaternion(E);d.add(ee(b,b*1.5,6),"#ffffff","cry",[Math.cos(g)*S*1.2+v.x,v.y-.2+b*.1,Math.sin(g)*S*1.2+v.z],E)}i["kr"+c]=d}let p=e?["#2fe0ff","#7df0ff","#5a9bff","#5affd0","#c8a0ff"]:["#2fe0ff","#ff4fc0","#8f6bff","#5affb0","#ffb03a"];i.scatter(190,7.4,40,1.6,(c,d,m,u,g)=>i.put("kr"+(s()*3|0),c,d,m,.7+s()*1.1,s()*6,p[(g/n.L*9+s()*1.4|0)%5],.9+s()*.5),{gap:5,low:2});for(let c=0,d=0;c<900&&d<70;c++){let m=n.def.kloof[0]+(s()-.5)*92,u=n.def.kloof[1]+(s()-.5)*92,g=n.height(m,u);g>-14||(d++,i.put("kr"+(s()*3|0),m,g-.3,u,2+s()*3.5,s()*6,Ge(s,["#2fe0ff","#5affb0","#8f6bff"]),1+s()*.7))}for(let c=0;c<3;c++){i.flush("kr"+c,i["kr"+c],{cast:!1});let d=new mt;d.add(Ps(c+60,2),"#ffffff","moon"),i["ro"+c]=d}i.scatter(420,7,52,1.3,(c,d,m,u)=>i.put("ro"+(s()*3|0),c,d-.1,m,.35+s()*s()*(u>22?4.2:1.3),s()*6,Ge(s,o),.6+s()*.6),{gap:2.5});for(let c=0;c<70;c++){let d=s()*pt,m=90+s()*190;i.put("as"+c%3,n.cx+Math.cos(d)*m,34+s()*70,n.cz+Math.sin(d)*m,1.5+s()*s()*8,s()*6,Ge(s,o),.8)}for(let c=0;c<3;c++)i.flush("ro"+c,i["ro"+c]),i.flush("as"+c,i["ro"+c],{cast:!1,cell:190});{let c=new mt;c.add(st(.11,.17,3,8),"#c9d2f2","metal",[0,1.4,0]),c.add(It(.5,.09,20),"#ffffff","glow",[0,3.4,0]),c.add(F(10),"#ffffff","glow",[0,3.4,0],[0,0,0],.2);for(let d=18,m=0;d<n.L-8;d+=22,m++){if(i.bridge(d)||i.inLog(d))continue;let u=m%2?1:-1,g=i.place(d,u*(n.hw+5.9));i.put("lamp",g.x,g.y,g.z,1,Math.atan2(g.tx,g.tz),p[m%5])}i.flush("lamp",c,{tint:["glow"]})}{let c=[];for(let m=0;m<4;m++){let u=new mt;u.add(mn([[0,-.5],[1.6,-.35],[3,.1],[1.7,.55],[0,.6]],32),Ge(s,["#c9d2f2","#b98cff","#8df0c0"]),"paint"),u.add(Is(22),"#9ff3ff","paint",[0,.5,0],[0,0,0],[1.25,1.1,1.25]),u.add(It(2.55,.1,30),"#5a63a0","metal",[0,.12,0],[Math.PI/2,0,0]);for(let y=0;y<9;y++){let S=y/9*pt;u.add(F(8),p[y%5],"glow",[Math.cos(S)*2.45,-.12,Math.sin(S)*2.45],[0,0,0],.2)}let g=i.mesh(u,!1);i.add(g),c.push(g)}let d=e?i.rond(4,20,32,42):[[40,26,-30,46],[-120,34,-60,50],[-130,30,170,48],[-20,38,210,52]];r.push(()=>{let m=he.value;c.forEach((u,g)=>{let[y,S,b,E]=d[g],M=m*.22+g*2;u.position.set(y+Math.cos(M)*E,S+Math.sin(m*.9+g)*3,b+Math.sin(M*1.3)*E),u.rotation.set(Math.sin(m+g)*.16,m*1.4,Math.cos(m*.8+g)*.16)})})}{let d=new Oe(1,1),m=new Ue({transparent:!0,depthWrite:!1,side:be,blending:yn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float a=pow(v.x,3.)*smoothstep(.5,0.,abs(v.y-.5));gl_FragColor=vec4(vec3(1.2,1.7,2.4)*a*2.,1.);}"}),u=[];for(let g=0;g<5;g++){let y=new Zt(d,m);y.scale.set(46,1.1,1),y.frustumCulled=!1,i.add(y),u.push(y)}r.push((g,y)=>{u.forEach((S,b)=>{let E=(he.value*.55+b*1.37)%5.5,M=Math.floor((he.value*.55+b*1.37)/5.5),v=M*2.4+b;S.visible=E<1,S.position.set(y.position.x+Math.cos(v)*220+E*120,130-E*60,y.position.z+Math.sin(v)*220),S.rotation.set(0,0,-.46)})})}let x=()=>{let c=new mt;c.add(st(1.15,1.25,.55,26),"#f4f6ff","paint",[0,.45,0]),c.add(It(1.2,.12,28),"#ff5a4a","paint",[0,.35,0],[Math.PI/2,0,0]),c.add(Is(18),"#2a3052","paint",[0,.7,0],[0,0,0],[.7,.5,.7]);for(let d of[-1,1]){c.add(F(10),"#35e0ff","glow",[d*.24,.98,.52],[0,0,0],.13),c.add(st(.5,.5,.08,14),"#ffe15a","matte",[d*.9,.12,.8]);for(let m=0;m<6;m++)c.add(Et(.9,.04,.07,.02,1),"#ffb03a","matte",[d*.9,.09,.8],[0,m*.52,0])}return c.add(st(.03,.03,.7,5),"#c9d2f2","metal",[0,1.4,-.2]),c.add(F(8),"#ff3fa8","glow",[0,1.8,-.2],[0,0,0],.13),c};for(let[c,d]of n.def.haz||[[.2,.75],[.505,-.9],[.685,.8]])i.hazard(c,x(),{w:d,spin:1,say:"Biep biep!"});if(e){let c=new ve,d=[],m=[],u=[],g=0;for(let _=0;_<4;_++)for(let w=0;w<=40;w++){let T=(w/40-.5)*2.5+_*1.55,A=330+_*26+Math.sin(w*.55+_)*26;for(let I of[0,1])d.push(Math.cos(T)*A,70+_*12+I*(120+40*Math.sin(w*.31+_)),Math.sin(T)*A),m.push(w/40,I);w<40&&u.push(g,g+1,g+2,g+1,g+3,g+2),g+=2}c.setAttribute("position",new qt(d,3)),c.setAttribute("uv",new qt(m,2)),c.setIndex(u);let y=new Zt(c,new Ue({transparent:!0,depthWrite:!1,side:be,blending:yn,fog:!1,uniforms:{uT:he,uN:{value:i.tx.noise}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uT;uniform sampler2D uN;void main(){float n=texture2D(uN,vec2(v.x*1.6+uT*.006,uT*.004)).r,k=texture2D(uN,vec2(v.x*9.+uT*.02,.3)).r;float y=v.y+(n-.5)*.35;float a=smoothstep(.02,.16,y)*pow(max(0.,1.-y),1.7)*(.35+1.1*k)*smoothstep(0.,.12,v.x)*smoothstep(1.,.88,v.x)*smoothstep(.25,.6,n);vec3 c=mix(vec3(.10,1.5,.75),vec3(.75,.25,1.6),smoothstep(.15,.75,y));gl_FragColor=vec4(c*a*1.15,1.);}"}));y.frustumCulled=!1,y.renderOrder=-1,i.add(y),r.push((_,w)=>y.position.set(w.position.x,0,w.position.z));let S=new Ue({transparent:!0,depthWrite:!1,uniforms:{uT:he},vertexShader:"uniform float uT;varying vec2 v;varying float al;void main(){v=uv-.5;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);float id=instanceMatrix[0].x,cy=fract(uT*.11+o.x*.013),on=smoothstep(.45,.5,cy)*smoothstep(1.,.85,cy),ph=fract(uT*.55+id);al=sin(ph*3.1416)*on;o.y+=ph*15.*(.6+.4*on);o.xz+=vec2(sin(id*40.),cos(id*33.))*ph*2.4;vec4 q=viewMatrix*o;q.xy+=position.xy*(1.6+ph*6.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float al;void main(){float d=smoothstep(.5,0.,length(v));gl_FragColor=vec4(vec3(.8,.95,1.),d*d*al*.5);}"}),b=14,E=9,M=new _n(new Oe(1,1),S,b*E),v=new se;for(let _=0;_<E;_++){let w=i.place((_+.5)/E*n.L,(_%2?1:-1)*(n.hw+9));for(let T=0;T<b;T++)M.setMatrixAt(_*b+T,v.makeScale((T+.5)/b,1,1).setPosition(w.x,w.y,w.z));i.put("ro1",w.x,w.y,w.z,1,0,"#e8f8ff",.35)}M.frustumCulled=!1,M.renderOrder=3,i.add(M)}return i.motes({n:160,col:"#9fc8ff",size:.1,k:.7}),i.done()}var Py="vec2 sq=vW.xz*SC;vec2 si=floor(sq),sf=fract(sq)-.5;float sh=fract(sin(dot(si,vec2(12.98,78.23)))*43758.5);float sa=sh*6.283;vec2 sd=vec2(cos(sa),sin(sa));sf+=(vec2(fract(sh*7.1),fract(sh*11.3))-.5)*.35;float sl=clamp(dot(sf,sd),-.2,.2);float sp=smoothstep(.085,.06,length(sf-sd*sl))*step(.42,fract(sh*5.7));vec3 sc2=.5+.5*cos(6.283*(fract(sh*9.3)+vec3(0.,.33,.67)));sc2=sc2*.75+.2;";function Sh(n,t){let e=n.def.id==="feest",i=new Ks(n,t,e?212:202),{r:s,up:r,mats:a}=i,o=["#ff5d8f","#ffcf3c","#57c9f0","#7fd858","#b98cff","#ff8f4d"];a.sugar=ti({vertexColors:!0,roughness:.55,envMapIntensity:1},"float g1=texture2D(uN,vW.xy*.9+vW.zz*.7).r,g2=fract(sin(dot(floor(vW*26.),vec3(12.9,78.2,37.7)))*437.5);diffuseColor.rgb=mix(diffuseColor.rgb*(.86+g1*.28),vec3(1.),step(.86,g2)*.55);","","suiker"),a.cake=ti({vertexColors:!0,roughness:.92},"float g1=texture2D(uN,vec2(vW.x+vW.z,vW.y*1.3)*.22).r,g2=texture2D(uN,vW.xz*.9+vW.y).r;diffuseColor.rgb*=.55+g1*.45+g2*.45;","","cake");{let[c,d,m,u,g,y]=(e?["#b98cff","#ff9cc4","#ffe0c0","#8fb8ff","#7a4528","#ff8fb8"]:["#ff9cc4","#a6e8b4","#ffeccb","#d7b8ff","#7a4528","#ff8fb8"]).map(ls);i.terrain((S,b,E,M,v,_)=>{let w=Ae(b*.018+2,E*.018+6,3);S.copy(d).lerp(c,ie(.38,.56,w)),S.lerp(u,ie(.56,.72,Ae(b*.022+20,E*.022,3))*.8),S.lerp(m,1-ie(n.hw+1,n.hw+4+Js(b*.2,E*.2)*3,v)),S.lerp(g,ie(.75,1.2,_)*.85),M<1.2&&S.lerp(y,ie(1.2,.2,M))},ti({vertexColors:!0,roughness:.6,envMapIntensity:.9},`float na=texture2D(uN,vW.xz*.02).r,nb=texture2D(uN,vW.xz*.11).r;diffuseColor.rgb*=.80+nb*.36;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.1,1.02,.95),na);${Py.replace("SC","1.05")}float flt=smoothstep(.75,.92,vWN.y)*smoothstep(95.,45.,-vViewPosition.z*-1.);diffuseColor.rgb=mix(diffuseColor.rgb,sc2,sp*flt);`,"","snoepgrond"))}{let c=bn(1024,1024,(d,m,u)=>{let g=He(6);d.fillStyle="#6f3f26",d.fillRect(0,0,m,u);let y=m*.075,S=m*.85,b=4,E=8;for(let v=0;v<E;v++)for(let _=0;_<b;_++){let w=y+_*S/b,T=v*u/E,A=S/b,I=u/E;d.fillStyle=["#74432a","#7a472c","#6f3f26","#7f4c30"][g()*4|0],d.fillRect(w,T,A,I),d.fillStyle="rgba(255,214,170,.20)",d.fillRect(w+6,T+6,A-12,7),d.fillRect(w+6,T+6,7,I-12),d.fillStyle="rgba(50,20,8,.38)",d.fillRect(w+6,T+I-13,A-12,7),d.fillRect(w+A-13,T+6,7,I-12),d.fillStyle="rgba(50,20,8,.5)",d.fillRect(w-2,T,4,I),d.fillRect(w,T-2,A,4)}for(let v=0;v<900;v++){let _=y+g()*S,w=g()*u;d.fillStyle=`rgba(255,240,220,${.1+g()*.25})`,d.beginPath(),d.arc(_,w,1+g()*2,0,pt),d.fill()}let M=m*.068;for(let v of[0,1]){let _=v?m-M:0;d.save(),d.beginPath(),d.rect(_,0,M,u),d.clip(),d.fillStyle="#fffaf2",d.fillRect(_,0,M,u),d.fillStyle="#f0395f";for(let T=-2;T<18;T++){let A=T*u/16;d.beginPath(),d.moveTo(_,A),d.lineTo(_+M,A-44*(v?-1:1)),d.lineTo(_+M,A-44*(v?-1:1)+32),d.lineTo(_,A+32),d.fill()}d.fillStyle="rgba(255,255,255,.45)",d.fillRect(_+M*.25,0,M*.14,u),d.fillStyle="rgba(120,20,40,.18)",d.fillRect(_+M*.8,0,M*.2,u),d.restore();let w=d.createLinearGradient(v?m-M:M,0,v?m-M*1.8:M*1.8,0);w.addColorStop(0,"rgba(50,20,8,.45)"),w.addColorStop(1,"rgba(50,20,8,0)"),d.fillStyle=w,d.fillRect(v?m-M*1.8:M,0,M*.8,u)}});i.road(new me({map:c,normalMap:i.normal(3,120),normalScale:new vt(.14,.14),roughness:.5,envMapIntensity:.55,side:be}))}i.deck({deck:["#e9b06a","#dd9f57","#eeba78"],gap:.97,round:.12,edge:["#fff4e0","#ff8fb8"],beam:"#c98a48",post:"#fff4f0",tip:o,rail:"#f0395f",railMat:"paint",sag:.15});{let c=new me({color:"#ffb3cf",roughness:.16,envMapIntensity:1.1,normalMap:i.tx.normal,normalScale:new vt(.3,.3)});c.onBeforeCompile=m=>{m.uniforms.uT=he,m.uniforms.uN={value:i.tx.noise},m.vertexShader=`varying vec3 vW;
`+m.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),m.fragmentShader=`varying vec3 vW;uniform float uT;uniform sampler2D uN;
`+m.fragmentShader.replace("#include <normal_fragment_maps>","vec3 w1=texture2D(normalMap,vW.xz*.03+uT*vec2(.01,.016)).xyz*2.-1.,w2=texture2D(normalMap,vW.zx*.07+uT*vec2(-.016,.01)).xyz*2.-1.;vec3 wv=normalize(vec3((w1.xy+w2.xy)*.16,1.)).xzy;normal=normalize((viewMatrix*vec4(wv,0.)).xyz);").replace("#include <color_fragment>","vec2 wq=vW.xz*.035+(texture2D(uN,vW.xz*.012+uT*.006).rg-.5)*1.6;float sw=sin(wq.x*9.+sin(wq.y*7.+uT*.3)*1.6);diffuseColor.rgb=mix(vec3(1.,.38,.58),vec3(1.,.80,.88),smoothstep(-.2,.7,sw));")},c.customProgramCacheKey=()=>"melk";let d=new Zt(new Oe(n.size*.98,n.size*.98).rotateX(-Math.PI/2),c);d.position.set(n.cx,0,n.cz),d.receiveShadow=!0,i.add(d)}i.gate({post:(c,d,m,u,g)=>{df(c,[[d,m-.6,u],[d,m+5.5,u],[d,m+11.6,u]],.5,15,"#f0395f","#fffaf2"),c.add(st(1.5,1.05,1.5,18),"#57c9f0","paint",[d,m+12,u]);for(let y=0;y<3;y++)c.add(F(18),"#fff0f6","sugar",[d,m+13.1+y*.75,u],[0,0,0],[1.5-y*.42,.66,1.5-y*.42]);c.add(F(14),"#f0234a","paint",[d,m+15.2,u],[0,0,0],.5)},bar:"#fffaf2",seat:["#f6c489","#ffd9a8"],seatMat:"cake",trim:"#fff0f6",trimMat:"paint",roof:["#ff8fb8","#fffaf2","#8fd8f5","#fffaf2"],roofMat:"paint",roofH:.5,ban:["#ff8fc0","#f0498f","#7a1f4a","#fff6c8"],deco:(c,d,m)=>{let u=He(3);for(let g=0;g<160;g++)c.save(),c.translate(u()*d,u()*m),c.rotate(u()*6),c.fillStyle=Ge(u,o),c.beginPath(),c.roundRect(-16,-5,32,10,5),c.fill(),c.restore()},line:["#5a2f1c","#fff6e4"],fans:["#ff6a5a","#ffcb3d","#6ad85a","#57b9f0","#b98cff","#ff8fc8"],fan:c=>{for(let d of[-1,1])c.add(F(7),"#ffffff","matte",[d*.2,1.4,0],[0,0,0],.17),c.add(F(6),"#1c1420","matte",[d*.16,1.08,.37],[0,0,0],.07),c.add(new si(.12,.3,2,5),"#ffffff","matte",[d*.5,.9,0],[0,0,d*-.8]);c.add(F(6),"#1c1420","matte",[0,.95,.42],[0,0,0],[.1,.04,.05])}}),i.flags(["#ff5d8f","#fffaf2","#57c9f0","#ffcf3c","#7fd858"],"#fffaf2",[-50,-36,14,34,48]),i.signs("#fffaf2","#f0395f","#8a5232");{let[c,d]=n.def.log.map(g=>g*n.L),m=Math.round((d-c)/8.5),u=n.hw+5.6;for(let g=0;g<=m;g++){let y=new mt,S=Jt(c,d,g/m),b=n.pos(S,0),E=n.at(n.py,S)+1.2,M=Math.atan2(b.tx,b.tz),v=["#ff7fb0","#7a4528","#fff0f6","#8fd8f5","#c8a0ff"][g%5],_=He(g+5);y.add(It(u,2.35,44),"#e0a056","cake",[0,0,0]),y.add(new ss(u,2.42,12,60),v,"paint",[0,0,-.28],[0,0,0],[1,1,.94]);for(let T=0;T<90;T++){let A=_()*Math.PI*1.25-.4,I=Math.PI*(1+_()),C=u+Math.cos(I)*2.45,N=Math.sin(I)*2.32-.28;y.add(qe(.1,.36,5),Ge(_,v==="#fff0f6"?o:[...o,"#ffffff"]),"paint",[Math.cos(A)*C,Math.sin(A)*C,N],[_()*6,_()*6,_()*6])}let w=i.mesh(y);w.position.set(b.x,E,b.z),w.rotation.y=M,i.add(w)}}let l=(c,d,m,u,g)=>{let y=i.spot(c,d,6*m),S=new mt;for(let v=0;v<22;v++){let _=v/22*pt;S.add(st(.62,.44,5,6),v%2?"#fffaf2":u,"paint",[Math.cos(_)*4.1,2.3,Math.sin(_)*4.1],Qs(0,-_,0).multiply(Qs(0,0,-.16)))}S.add(st(4.5,3.6,4.9,26),"#c98a48","cake",[0,2.3,0]);let b=["#ff9cc8","#fff3dc","#b4f0d0","#c8a8ff"][g%4];for(let v=0;v<5;v++)S.add(It(4.1-v*.95,1.15-v*.08,34),b,"sugar",[0,5.3+v*1.28,0],[Math.PI/2+.05*(v%2?1:-1),0,v]);S.add(F(16),b,"sugar",[0,10.3,0],[0,0,0],[1.5,1.5,1.5]),S.add(F(18),"#f0234a","paint",[0,12.3,0],[0,0,0],1.1),S.add(Ft([[0,13.2,0],[.3,14.4,0],[1.1,15.1,0]],.08,6,5),"#3f8a3a","matte");let E=He(g);for(let v=0;v<46;v++){let _=E()*pt,w=E()*.9,T=Jt(5.1,1.6,w);S.add(qe(.13,.5,5),Ge(E,o),"paint",[Math.cos(_)*T,5.5+w*5.2,Math.sin(_)*T],[E()*6,E()*6,E()*6])}let M=i.mesh(S);M.position.set(y.x,y.y-.5,y.z),M.scale.setScalar(m),i.add(M)},f=(c,d,m,u)=>{let g=i.spot(c,d,5*m),y=new mt;y.add(ee(3.2,10,26),"#e8ab60","cake",[0,4.4,0],[Math.PI,0,0]);for(let E=0;E<12;E++)for(let M of[-1,1]){let v=[];for(let _=0;_<=6;_++){let w=_/6,T=E/12*pt+M*w*1.4,A=3.25*(1-w*.97);v.push([Math.cos(T)*A,9.3-w*9.6,Math.sin(T)*A])}y.add(Ft(v,.09,10,4),"#b8783a","matte")}u.forEach((E,M)=>{let v=10.6+M*3.6,_=3.5-M*.45;y.add(F(24),E,"sugar",[0,v,0],[0,0,0],[_,_*.95,_]);for(let w=0;w<12;w++){let T=w/12*pt+M;y.add(F(10),E,"sugar",[Math.cos(T)*_*.86,v-_*.5-w%3*.18,Math.sin(T)*_*.86],[0,0,0],.85)}});let S=10.6+(u.length-1)*3.6+3;y.add(st(.45,.45,6,14),"#d89a54","cake",[1.5,S,.3],[0,0,-.35]),y.add(F(14),"#f0234a","paint",[-.4,S+.5,0],[0,0,0],.85);let b=i.mesh(y);b.position.set(g.x,g.y+.2,g.z),b.scale.setScalar(m),b.rotation.y=s()*6,i.add(b)},h=(c,d,m)=>{let u=i.spot(c,d,10*m),g=new mt;[[9,5,"#ffb3d1"],[6.6,4.4,"#fff3dc"],[4.2,3.8,"#a8e8f5"]].reduce((S,[b,E,M],v)=>{g.add(st(b,b,E,44),"#d99c5c","cake",[0,S+E/2,0]),g.add(st(b+.12,b+.12,E*.34,44),"#fff6ea","paint",[0,S+E*.42,0]),g.add(st(b+.22,b+.16,.9,44),M,"paint",[0,S+E-.2,0]);for(let _=0;_<Math.round(b*3.2);_++){let w=_/Math.round(b*3.2)*pt,T=.7+_*7%5*.34;g.add(qe(.5,T,7),M,"paint",[Math.cos(w)*(b+.06),S+E-.4-T/2,Math.sin(w)*(b+.06)]),_%2&&g.add(F(10),"#fffaf2","sugar",[Math.cos(w)*(b-.5),S+E+.5,Math.sin(w)*(b-.5)],[0,0,0],.62)}return S+E},0);for(let S=0;S<6;S++){let b=S/6*pt;df(g,[[Math.cos(b)*2.4,13,Math.sin(b)*2.4],[Math.cos(b)*2.4,14.2,Math.sin(b)*2.4],[Math.cos(b)*2.4,15.6,Math.sin(b)*2.4]],.22,7,o[S],"#fffaf2"),g.add(F(10),"#ffb03a","glow",[Math.cos(b)*2.4,16.2,Math.sin(b)*2.4],[0,0,0],[.2,.42,.2])}let y=i.mesh(g);y.position.set(u.x,u.y-.8,u.z),y.scale.setScalar(m),i.add(y)};e?(h(.045,42,1.15),h(.44,40,1.2),h(.74,-40,1),l(.1,-28,1,"#57c9f0",0),l(.27,28,.9,"#ff5d8f",1),l(.52,28,1,"#7fd858",2),l(.7,27,1.1,"#b98cff",3),l(.95,-27,.9,"#ffcf3c",0),f(.19,27,1,["#ffb3d1","#fff3dc","#8a5232"]),f(.38,26,1.1,["#a8e8c8","#ffb3d1"]),f(.56,-26,1,["#8fd8f5","#fff3dc","#ff9cc8"]),f(.89,26,1,["#ffcf3c","#ff8f6a","#ffb3d1"])):(h(.325,44,1.05),h(.8,-38,.85),l(.06,30,1,"#57c9f0",0),l(.115,-27,.85,"#ff5d8f",1),l(.28,28,.9,"#7fd858",2),l(.6,27,1.1,"#b98cff",3),l(.93,-26,.9,"#ffcf3c",0),f(.145,26,1,["#ffb3d1","#fff3dc","#8a5232"]),f(.43,26,1.15,["#a8e8c8","#ffb3d1"]),f(.455,-25,.9,["#8fd8f5","#fff3dc","#ff9cc8"]),f(.635,26,1.1,["#ffcf3c","#ff8f6a","#ffb3d1"]),f(.875,-27,1,["#c8a8ff","#fff3dc"]));for(let c=0;c<3;c++){let d=new mt,m=[["#ff5d8f","#fffaf2"],["#57c9f0","#ffe98a"],["#7fd858","#fffaf2"]][c],u=[5.2,6.6,4.4][c],g=[1.7,2,1.45][c];d.add(st(.13,.13,u,8),"#fffdf6","paint",[0,u/2-.4,0]),d.add(st(g,g,.42,34),m[0],"paint",[0,u+g*.7,0],[Math.PI/2,0,0]);for(let y of[-1,1]){let S=[];for(let b=0;b<=34;b++){let E=b/34,M=E*pt*2.6;S.push([Math.cos(M)*g*(.06+.84*E),u+g*.7+Math.sin(M)*g*(.06+.84*E),y*.2])}d.add(Ft(S,g*.1,44,5),m[1],"paint")}d.add(It(g,.2,36),m[0],"paint",[0,u+g*.7,0]);for(let y of[-1,1])d.add(ee(.34,.7,8),"#ff5d8f","paint",[y*.36,u-.75,.12],[0,0,y*1.57]);i["lo"+c]=d}for(let c=0;c<2;c++){let d=new mt,m=[6,4.6][c];df(d,[[0,-.5,0],[0,m*.5,0],[0,m,0],[.5,m+1.1,0],[1.5,m+1.3,0],[2.1,m+.5,0],[2.1,m-.2,0]],.34,22,["#f0395f","#37b86a"][c],"#fffaf2"),i["zk"+c]=d}for(let c=0;c<3;c++){let d=new mt,m=He(c+30),u=[4,5.4,3.2][c];df(d,[[0,-.5,0],[.15,u*.5,0],[0,u+1,0]],.34,10,["#57c9f0","#ffcf3c","#b98cff"][c],"#fffaf2");let g=[[0,u+1.9,0,2.2]];for(let y=0;y<11;y++){let S=y*2.4,b=(y/10-.45)*2.6;g.push([Math.cos(S)*1.7*(1-Math.abs(b)*.18),u+2+b,Math.sin(S)*1.7*(1-Math.abs(b)*.18),1.05+m()*.5])}for(let[y,S,b,E]of g)d.add(F(10),"#ffffff","matte",[y,S,b],[0,0,0],E,(M,v)=>.74+.3*ie(u,u+4,v));i["sp"+c]=d}{let c=new mt;c.add(mn([[0,0],[1,0],[1.02,.2],[.82,1],[.5,1.35],[0,1.45]],20),"#ffffff","sugar"),i.wg=c;let d=new mt;d.add(st(1.5,1.5,.36,26),"#d99c5c","cake",[0,1.3,0],[1.35,0,0]);let m=He(2);for(let g=0;g<11;g++){let y=g*2.4,S=Math.sqrt(g/11)*1.3;d.add(F(8),g%3?"#5a2f1c":o[g%6],"paint",[Math.cos(y)*S,1.3+Math.sin(y)*S*.97,.2+Math.sin(y)*S*.2],[0,0,0],[.2,.2,.14])}i.ko=d;let u=new mt;for(let g of[0,1])u.add(Is(22),"#ffffff","matte",[0,.5+g*.55,0],[g?0:Math.PI,0,0],[1.3,.5,1.3]);u.add(st(1.2,1.2,.5,22),"#fff6ea","sugar",[0,.78,0]),i.ma=u}let p=["lo0","lo1","lo2","zk0","zk1","sp0","sp1","sp2","sp0","sp1","sp2"];i.scatter(300,7.2,50,1.5,(c,d,m,u,g,y)=>{let S=Ge(s,p);i.put(S,c,d-.1,m,(.8+s()*.6)*(u>30?1.35:1),S[0]==="s"?s()*6:Math.atan2(n.at(n.tx,g),n.at(n.tz,g))+(s()-.5)*.8,S[0]==="s"?Ge(s,["#ffb0d4","#ffd0e6","#b8e0ff","#ffe9a8","#d8c0ff"]):"#fff")},{gap:5.2,low:1.4}),i.scatter(620,6.3,30,1.5,(c,d,m)=>{let u=s();i.put(u<.72?"wg":u<.86?"ko":"ma",c,d-.05,m,.5+s()*s()*1.1,s()*6,Ge(s,o))},{gap:1.8,low:1.2,start:12});for(let c of["lo0","lo1","lo2","zk0","zk1","sp0","sp1","sp2"])i.flush(c,i[c],{tint:["matte"]});i.flush("wg",i.wg,{cast:!1}),i.flush("ko",i.ko,{tint:[],cast:!1}),i.flush("ma",i.ma,{tint:["matte"],cast:!1});{let c=new mt;c.add(F(16),"#ffffff","sugar",[0,0,0],[0,0,0],[10,9,10]);for(let d=0;d<13;d++){let m=d/13*pt;c.add(F(7),"#ffffff","sugar",[Math.cos(m)*9.2,-3.4-d%3*.5,Math.sin(m)*9.2],[0,0,0],2.6)}for(let d=0;d<220;d++){let m=s()*pt,u=70+s()*230,g=n.cx+Math.cos(m)*u,y=n.cz+Math.sin(m)*u;n.dst(g,y)<70||Math.abs(g-n.cx)>n.size/2-10||Math.abs(y-n.cz)>n.size/2-10||i.put("berg",g,n.height(g,y)+3,y,.8+s()*1.1,s()*6,Ge(s,["#ffb3d1","#fff3dc","#b4f0d0","#c8b0ff","#a8dcf5","#9a6040"]),.9+s()*.5)}i.flush("berg",c,{cast:!1})}{let c=[];for(let m=0;m<6;m++){let u=new mt,g=o[m],y=o[(m+2)%6];for(let b=0;b<12;b++)u.add(new pn(1,4,14,b/12*pt,pt/12),b%2?g:"#fffaf2","paint",[0,0,0],[0,0,0],[4,4.6,4]);u.add(ee(2,2.2,16),g,"paint",[0,-4.6,0],[Math.PI,0,0]),u.add(Et(1.7,1.3,1.7,.25,2),"#d99c5c","cake",[0,-7.8,0]);for(let[b,E]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])u.add(st(.04,.04,2.4,4),"#fffaf2","matte",[b,-6.2,E]);let S=i.mesh(u,!1);i.add(S),c.push(S)}let d=e?i.rond(6,32,42):[[40,40,-150],[70,46,60],[180,42,-60],[-60,44,20],[170,50,120],[10,42,200]];r.push(()=>c.forEach((m,u)=>{let g=he.value*.05+u*2;m.position.set(d[u][0]+Math.cos(g)*22,d[u][1]+Math.sin(g*5)*2,d[u][2]+Math.sin(g)*22),m.rotation.y=g*2}))}let x=c=>{let d=new mt;d.add(st(1.35,1.45,.14,24),"#fffaf2","paint",[0,.1,0]),d.add(mn([[0,0],[1.2,0],[1.15,.35],[.95,1.1],[.75,1.5],[.3,1.62],[0,1.62]],26),c,"paint",[0,.16,0]);for(let m=0;m<8;m++){let u=m/8*pt;d.add(F(8),c,"paint",[Math.cos(u)*1.1,.42,Math.sin(u)*1.1],[0,0,0],[.28,.3,.28])}for(let m of[-1,1])d.add(F(12),"#ffffff","paint",[m*.34,1.05,.86],[0,0,0],.24),d.add(F(10),"#1b1320","paint",[m*.34,1.05,1.03],[0,0,0],.13);return d.add(Ft([[-.22,.72,1.03],[0,.62,1.1],[.22,.72,1.03]],.04,6,5),"#7a1f4a","matte"),d.add(F(12),"#fffaf2","sugar",[0,1.85,0],[0,0,0],[.5,.3,.5]),d.add(F(10),"#f0234a","paint",[0,2.15,0],[0,0,0],.24),d};for(let[c,d,m]of e?[[.09,.75,"#ff8a3c"],[.36,-.85,"#7fd858"],[.77,.8,"#ff5d8f"]]:[[.085,.75,"#ff8a3c"],[.355,-.85,"#7fd858"],[.63,.8,"#ff5d8f"]])i.hazard(c,x(m),{w:d,hop:.9,say:"Blubber!"});if(e){let c=[];for(let M=70;M<n.L-62;M+=46)!i.bridge(M)&&!i.inLog(M,.02)&&!n.ov[Math.floor(M/n.ds)]&&n.under2(M)>20&&c.push(M);i.draad(c,7.4,7,"#fff0e0",(M,v,_,w,T)=>{M.add(F(12),o[T%6],"glow",[v,_-.75,w],[0,0,0],[.62,.72,.62]),M.add(st(.28,.28,.14,10),"#fff6e4","paint",[v,_-.08,w]),M.add(st(.28,.28,.14,10),"#fff6e4","paint",[v,_-1.42,w])});let d=new mt;d.add(st(.1,.14,2.4,8),"#fffaf2","paint",[0,1,0]),d.add(mn([[0,0],[.5,.05],[.62,.5],[.42,.95],[0,1.05]],14),"#ffffff","glow",[0,2.1,0]);for(let M=16,v=0;M<n.L-8;M+=17,v++){if(i.bridge(M)||i.inLog(M))continue;let _=i.place(M,(v%2?1:-1)*(n.hw+5.9));i.put("lp",_.x,_.y,_.z,1,0,o[v%6])}i.flush("lp",d,{tint:["glow"]});let m=8,u=130,g=new ve,y=new Float32Array(m*u*3),S=new Float32Array(m*u*4);for(let M=0;M<m;M++)for(let v=0;v<u;v++){let _=M*u+v,w=s()*2-1,T=s()*pt,A=Math.sqrt(1-w*w),I=M%2?1:.75+s()*.35;y.set([Math.cos(T)*A*I,w*I,Math.sin(T)*A*I],_*3),S.set([M,s(),M/m,M%3],_*4)}g.setAttribute("position",new Je(y,3)),g.setAttribute("o",new Je(S,4));let b=new Ue({transparent:!0,depthWrite:!1,blending:yn,uniforms:{uT:he,cam:{value:new k},px:{value:1}},vertexShader:"attribute vec4 o;uniform float uT,px;uniform vec3 cam;varying vec3 c;void main(){float q=uT*.24+o.z,n=floor(q),t=fract(q)*3.2,h=fract(sin(n*12.9+o.x*78.2)*437.5),h2=fract(h*91.7);float a=n*2.4+o.x*.785;vec3 ce=vec3(cam.x+cos(a)*(150.+h*60.),44.+h2*34.,cam.z+sin(a)*(150.+h*60.));vec3 p=ce+position*(30.+h*16.)*(1.-exp(-t*2.6));p.y-=t*t*3.2;float al=smoothstep(0.,.05,t)*pow(max(0.,1.-t/2.6),1.6)*(t>1.2?.5+.5*sin(uT*30.+o.y*60.):1.);c=(.55+.5*cos(6.283*(h*1.7+o.y*.12+vec3(0.,.33,.67))))*al*3.;vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=px*1.5/-v.z;}",fragmentShader:"varying vec3 c;void main(){float d=smoothstep(.5,.05,length(gl_PointCoord-.5));gl_FragColor=vec4(c*d,1.);}"}),E=new Bi(g,b);E.frustumCulled=!1,i.add(E),r.push((M,v,_)=>{b.uniforms.cam.value.copy(v.position),b.uniforms.px.value=_/(2*Math.tan(v.fov*Math.PI/360))})}return i.motes({n:170,col:"#fff0f8",size:.16,k:.5,rise:-1.1}),i.done()}function wh(n,t){let e=n.def.id==="diep",i=new Ks(n,t,e?313:303),{r:s,up:r,mats:a}=i,o=e?["#ff4fc0","#39e8ff","#8f7bff","#4affb0","#ff8a5a","#57a8ff"]:["#ff6a7a","#ff9a3c","#ffd23c","#c86bff","#ff7ac8","#39d8b8"];a.sway=of(new me({vertexColors:!0,roughness:.7,side:be,...e?{emissive:"#2a5a8a",emissiveIntensity:.5}:{}}),.07),a.coral=ti({vertexColors:!0,roughness:.75},"float g1=fract(sin(dot(floor(vW*7.),vec3(12.9,78.2,37.7)))*437.5);diffuseColor.rgb*=.82+.3*g1;"+Ir,`totalEmissiveRadiance+=diffuseColor.rgb*(cau*.8+${e?".62+.25*sin(uT*1.3+vW.x*.3+vW.z*.2)":".05"});`,e?"koraal2":"koraal"),a.reef=ti({vertexColors:!0,roughness:.92,flatShading:!1},"float g1=texture2D(uN,vW.xz*.16+vW.y*.11).r,g2=texture2D(uN,vW.xz*.6+vW.y*.5).r;diffuseColor.rgb*=.5+g1*.6+g2*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.18,.42)*(.5+g2),smoothstep(.52,.68,g1)*.6);"+Ir,"totalEmissiveRadiance+=diffuseColor.rgb*cau*1.1;","rif"),a.bone=ti({vertexColors:!0,roughness:.7},"float g1=texture2D(uN,vW.xz*.2+vW.y*.16).r;diffuseColor.rgb*=.78+g1*.4;"+Ir,"totalEmissiveRadiance+=diffuseColor.rgb*(cau*.7+.16);","bot"),a.wood=ti({vertexColors:!0,roughness:.9,side:be},"float g1=texture2D(uN,vec2((vW.x+vW.z)*.3,vW.y*.06)).r,g2=texture2D(uN,vW.xz*.1+vW.y*.1).r;diffuseColor.rgb*=.5+g1*.9;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.30,.20),smoothstep(.48,.66,g2)*.7);"+Ir,"totalEmissiveRadiance+=diffuseColor.rgb*cau*.8;","wrak");{let[c,d,m,u,g,y]=(e?["#9fb0d0","#7f8fc0","#4a5080","#2a4878","#0a2a5a","#6a4ab0"]:["#f2dcb4","#e0b890","#6a6f8a","#3f6a88","#123a5a","#a85a90"]).map(ls);i.terrain((S,b,E,M,v,_)=>{S.copy(c).lerp(d,Ae(b*.04,E*.04,3)*1.2-.1),S.lerp(u,ie(30,90,v)*.55),S.lerp(m,ie(.5,1,_)),S.lerp(y,ie(.55,.7,Ae(b*.05+9,E*.05,3))*ie(14,26,v)*.5),S.lerp(g,ie(0,-10,M))},ti({vertexColors:!0,roughness:.95,envMapIntensity:.6},"float nb=texture2D(uN,vW.xz*.12).r,nc=texture2D(uN,vW.xz*.8).r;float rp=sin(vW.x*1.5+vW.z*.9+texture2D(uN,vW.xz*.035).r*16.)*.5+.5;float fl=smoothstep(.8,.95,vWN.y);diffuseColor.rgb*=(.66+nb*.5)*(.72+nc*.5)*mix(1.,.80+rp*.3,fl);"+Ir,`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.8,.95,1.)*cau*1.15;float dp=smoothstep(-6.,-22.,vW.y);totalEmissiveRadiance+=vec3(.05,.5,.9)*dp*${e?".7":".25"};`,e?"zeebodem2":"zeebodem"))}{let c=bn(1024,1024,(m,u,g)=>{let y=He(7);m.fillStyle="#c9805a",m.fillRect(0,0,u,g);for(let E=0;E<4200;E++){let M=y()*u,v=y()*g,_=1+y()*y()*12;m.fillStyle=`rgba(${y()>.5?"140,96,52":"255,236,196"},${.05+y()*.1})`;for(let w of[-g,0,g])m.beginPath(),m.ellipse(M,v+w,_*1.5,_*.7,0,0,pt),m.fill()}for(let E of[.32,.44,.56,.68]){let M=m.createLinearGradient((E-.04)*u,0,(E+.04)*u,0);M.addColorStop(0,"rgba(130,86,46,0)"),M.addColorStop(.5,"rgba(130,86,46,.30)"),M.addColorStop(1,"rgba(130,86,46,0)"),m.fillStyle=M,m.fillRect((E-.04)*u,0,.08*u,g)}for(let E=0;E<46;E++){let M=u*(.12+y()*.76),v=40+y()*(g-80),_=9+y()*9;if(m.save(),m.translate(M,v),m.rotate(y()*6),m.fillStyle=Ge(y,["#fff4e0","#ffc8b0","#f6a8a0","#c8e8e0"]),m.strokeStyle="rgba(110,60,40,.45)",m.lineWidth=2,E%3){m.beginPath();for(let w=0;w<=10;w++){let T=Math.PI*(1+w/10);m.lineTo(Math.cos(T)*_,Math.sin(T)*_*(w%2?1:.9))}m.lineTo(0,_*.5),m.closePath(),m.fill(),m.stroke();for(let w=1;w<5;w++){let T=Math.PI*(1+w/5);m.beginPath(),m.moveTo(0,_*.4),m.lineTo(Math.cos(T)*_*.9,Math.sin(T)*_*.85),m.stroke()}}else{m.fillStyle="#ff8a5a",m.beginPath();for(let w=0;w<10;w++){let T=w/10*pt,A=w%2?_*.45:_*1.15;m.lineTo(Math.cos(T)*A,Math.sin(T)*A)}m.closePath(),m.fill(),m.stroke()}m.restore()}let S=u*.068,b=14;for(let E of[0,1])for(let M=0;M<b;M++){let v=M*g/b,_=E?u-S:0,w=g/b;m.fillStyle="#8a6a58",m.fillRect(_,v,S,w),m.fillStyle=M%2?"#fff4e6":"#ff7a6a",m.beginPath(),m.ellipse(_+S/2,v+w/2,S*.46,w*.45,0,0,pt),m.fill(),m.strokeStyle="rgba(120,60,50,.35)",m.lineWidth=3;for(let T=-2;T<=2;T++)m.beginPath(),m.moveTo(_+S/2,v+w*.9),m.lineTo(_+S/2+T*S*.17,v+w*.12),m.stroke();m.fillStyle="rgba(255,255,255,.35)",m.beginPath(),m.ellipse(_+S*.38,v+w*.3,S*.13,w*.1,0,0,pt),m.fill()}}),d=ti({...e?{color:"#9fb4f0"}:{},map:c,normalMap:i.normal(4,260),normalScale:new vt(.6,.6),roughness:.9,side:be},Ir,e?"totalEmissiveRadiance+=vec3(.10,.42,.60)*cau;":"totalEmissiveRadiance+=diffuseColor.rgb*cau*.9;",e?"zeeweg2":"zeeweg");i.road(d)}i.deck({deck:["#9a7450","#8a6644","#a98058"],gap:.86,mat:"wood",beam:"#6a4a30",post:"#8a6644",tip:["#fff6ee","#ffd0d8"],rail:"#e0c890",sag:.25}),i.gate({post:(c,d,m,u,g)=>{for(let y=0;y<7;y++){let S=1.25-y*.1;c.add(st(S*.62,S*.78,1.7,12),y%2?"#ff8a7a":"#fff0e0","coral",[d,m+y*1.62+.4,u])}c.add(F(20),"#fff6f8","paint",[d,m+12.4,u],[0,0,0],1);for(let y of[-1,1])for(let S=-3;S<=3;S++)c.add(F(10),"#ff9ab0","coral",[d+S*.44,m+12.1+Math.cos(S*.42)*.9,u+y*.95],Qs(y*.5,0,-S*.22),[.26,1.25,.14])},bar:"#e0b060",seat:["#c88a70","#e0a080"],seatMat:"coral",roof:["#ff8a7a","#fff0e0"],roofMat:"coral",ban:["#19c0c0","#0a7f9a","#083a50","#fff0b0"],lit:.12,deco:(c,d,m)=>{for(let u=0;u<70;u++)c.strokeStyle="rgba(255,255,255,.35)",c.lineWidth=4,c.beginPath(),c.arc(u*137%d,u*71%m,6+u%5*5,0,pt),c.stroke()},line:["#123a4a","#f4fff8"],fans:["#ff8f4d","#ffcb3d","#57d89a","#4fc5f8","#c27be8","#ff7ba6"],fan:c=>{for(let d of[-1,1])c.add(F(7),"#ffffff","matte",[d*.2,1.34,.18],[0,0,0],.16),c.add(F(6),"#1c1420","matte",[d*.2,1.36,.31],[0,0,0],.085),c.add(ee(.2,.5,6),"#ffffff","matte",[d*.52,.8,0],[0,0,d*1.9]);c.add(ee(.16,.55,6),"#ffffff","matte",[0,1.62,-.1],[-.3,0,0]),c.add(F(6),"#ff8fa0","matte",[0,1.02,.44],[0,0,0],[.14,.08,.07])}}),i.flags(["#ff8a7a","#ffe08a","#39d8b8","#fff6ee","#c86bff"],"#d8a878",[-50,-36,14,34,48]),i.signs("#fff4e0","#ff6a5a","#8a6644");{let[c,d]=n.def.log.map(y=>y*n.L),m=new mt,u=Math.round((d-c)/5.4),g=[];for(let y=0;y<=u;y++){let S=Jt(c,d,y/u),b=n.at(n.py,S),E=.82+.26*Math.sin(y/u*Math.PI),M=n.hw+3.6,v=11.5*E;for(let w of[-1,1]){let T=[];for(let A=0;A<=8;A++){let I=A/8,C=-.12+I*1.69,N=n.pos(S+Math.sin(I*3)*1.1,w*Math.cos(C)*M*(1+.16*Math.sin(I*3.1)));T.push([N.x,b-.9+Math.sin(C)*v,N.z])}for(let A=0;A<4;A++)m.add(Ft(T.slice(A*2,A*2+3),.62-A*.07,5,9),"#f6ecd4","bone");m.add(F(10),"#f6ecd4","bone",T[0],[0,0,0],.8)}let _=n.pos(S,0);g.push([_.x,b-.7+v,_.z]),m.add(F(14),"#fff6e2","bone",[_.x,b-.5+v,_.z],[0,Math.atan2(_.tx,_.tz),0],[1.5,.8,1.25]),m.add(ee(.5,1.7,8),"#fff6e2","bone",[_.x,b+.8+v,_.z])}m.add(Ft(g,.6,u*3,9),"#efe2c4","bone"),i.add(i.mesh(m))}let l=(c,d,m,u)=>{let g=i.spot(c,d,13*m),y=new en,S=new mt,b=A=>{let I=3.9*Math.pow(Math.sin(Math.PI*pe(.1+A*.86,0,1)),.55),C=Math.pow(Math.abs(A-.45)*2,2.4);return[I,C*2.6]},E=18;for(let A=0;A<E;A++){let I=A/E,C=(I-.5)*25;for(let N of[-1,1])for(let R=0;R<7;R++){if(N>0&&A>6&&A<10&&R>1&&R<6||(A*7+R*5+(N>0?3:0))%19===0)continue;let U=R/7*1.5,D=(R+1)/7*1.5,[O,z]=b(I),[H,V]=b((A+1)/E),Y=(U+D)/2,X=(O+H)/2*Math.sin(Y)*N,G=(z+V)/2+5.2*(1-Math.cos(Y)),Z=Math.cos(Y)*N,J=Math.sin(Y);S.add(Et(1.28,.2,1.5,.04,1),["#8a6040","#7a5236","#96694a"][(A+R)%3],"wood",[X,G,C],Qs(0,-(H-O)/1.4*N*.9,0).multiply(Qs(0,0,N*Y)))}if(A%3===0)for(let N of[-1,1]){let[R,U]=b(I);S.add(Ft([0,.35,.7,1.05,1.4,1.55].map(D=>[R*.97*Math.sin(D)*N,U+5.2*(1-Math.cos(D))+(D>1.5?1:0),C]),.2,10,6),"#5d3e28","wood")}}for(let A=0;A<7;A++)S.add(Et(6.6,.16,1.3,.03,1),"#9a7450","wood",[0,4.3,-9+A*1.45]);S.add(st(.34,.46,13,10),"#6a4a30","wood",[0,9.6,-2],[.16,0,.1]),S.add(st(.16,.2,8.5,8),"#6a4a30","wood",[.6,12,-1.2],[0,.3,1.45]),S.add(It(.9,.14,20),"#d8a848","metal",[2.9,3.6,11],[0,.7,0]),S.add(Et(5.6,3,4,.2,2),"#8a6040","wood",[0,6.2,-10.4]);for(let A of[-1,1])S.add(F(12),"#ffd060","glow",[A*1.4,6.6,-12.42],[0,0,0],[.6,.6,.12]),S.add(It(.7,.12,18),"#d8a848","metal",[A*1.4,6.6,-12.45]);y.add(i.mesh(S));let M=new Oe(7.6,5.6,12,10),v=M.attributes.position;for(let A=0;A<v.count;A++){let I=v.getX(A),C=v.getY(A);v.setZ(A,Math.cos(I*.4)*1.1*Math.cos(C*.3)+Js(I,C)*.4),Js(I*1.3+5,C*1.3)>.78&&C<1&&v.setXYZ(A,I*.9,C+.5,v.getZ(A))}M.computeVertexNormals();let _=new Zt(M,new me({color:"#f0e2c4",side:be,roughness:.9}));_.position.set(.5,9,-1),_.rotation.set(0,.2,-.1),_.castShadow=!0,y.add(_),y.position.set(g.x,g.y-1,g.z),y.rotation.set(-.1,u??g.a+1.2,.26),y.scale.setScalar(m),i.add(y);let w=new mt,T=i.place(c*n.L,d-Math.sign(d)*12);w.add(Et(1.9,.95,1.2,.1,2),"#8a5232","paint",[T.x,T.y+.45,T.z],[0,.5,0]),w.add(st(.6,.6,1.9,18),"#96603c","paint",[T.x-.2,T.y+1.35,T.z-.55],[0,.5,Math.PI/2]);for(let A=0;A<16;A++)w.add(F(8),A%4?"#ffd23c":f(A),A%4?"metal":"glow",[T.x+(s()-.5)*1.5,T.y+1+s()*.3,T.z+(s()-.5)*.8+.1],[0,0,0],.2);i.add(i.mesh(w))},f=c=>["#ff4f80","#39e8c8","#57a8ff"][c%3];e?(l(.1,-33,1.1),l(.6,33,1.1,2.2)):(l(.185,32,1.15),l(.66,-31,1,2.2));let h=(c,d,m,u,g,y,S,b,E,M,v,_)=>{let w=[d+g*b,m+y*b,u+S*b];if(c.add(st(E*.72,E,b*1.06,5,!0),"#ffffff",_,[(d+w[0])/2,(m+w[1])/2,(u+w[2])/2],Vi(g,y,S)),!M){c.add(F(6),"#fff6f0",_,w,[0,0,0],E*1.05);return}for(let T=0;T<(M>1?3:2);T++){let A=v()*pt,I=.55+v()*.35,C=new k(g+Math.cos(A)*I,y*.9+.25,S+Math.sin(A)*I).normalize();h(c,...w,C.x,C.y,C.z,b*(.68+v()*.2),E*.74,M-1,v,_)}};for(let c=0;c<2;c++){let d=new mt,m=He(c+70);for(let u=0;u<3+c;u++){let g=u/(3+c)*pt;h(d,Math.cos(g)*.15,-.2,Math.sin(g)*.15,Math.cos(g)*.45,1,Math.sin(g)*.45,.95,.2,2,m,"coral")}i["ta"+c]=d}{let c=new mt;for(let u=0;u<7;u++){let g=u*2.4,y=u?.55+u%2*.3:0,S=1.1+u*5%4*.45;c.add(mn([[.22,0],[.3,S*.6],[.42,S],[.34,S],[.2,S*.55],[0,S*.5]],12),"#ffffff","coral",[Math.cos(g)*y,-.1,Math.sin(g)*y],[Math.sin(g)*.22,0,-Math.cos(g)*.22])}i.buis=c,c=new mt;let d=Ps(9,2),m=d.attributes.position;for(let u=0;u<m.count;u++){let g=m.getX(u),y=m.getY(u),S=m.getZ(u),b=1+.07*Math.sin(g*13+Math.sin(S*9)*2)*Math.sin(y*12+Math.cos(g*8)*2);m.setXYZ(u,g*b*1.2,y*b,S*b*1.2)}d.computeVertexNormals(),c.add(d,"#ffffff","coral",[0,.3,0]),i.brein=c,c=new mt;for(let u=0;u<3;u++){let g=new eo(1.5,22,.25,Math.PI-.5),y=g.attributes.position;for(let S=0;S<y.count;S++){let b=Math.atan2(y.getY(S),y.getX(S)),E=Math.hypot(y.getX(S),y.getY(S))*(1+.09*Math.sin(b*16));y.setXYZ(S,Math.cos(b)*E,Math.sin(b)*E,Math.sin(b*5)*.14*E)}g.computeVertexNormals(),c.add(g,"#ffffff","sway",[0,0,u*.25-.25],[0,u*.9,0],[1-.16*u,1-.16*u,1]);for(let S=0;S<7;S++){let b=.45+S*.38;c.add(st(.025,.06,1.4,4),"#fff0f0","sway",[Math.cos(b)*.7*(1-.16*u),Math.sin(b)*.7*(1-.16*u),u*.25-.22],[0,0,b-Math.PI/2])}}i.waaier=c,c=new mt,c.add(st(.7,.85,.7,16),"#ffe8e0","coral",[0,.2,0]);for(let u=0;u<17;u++){let g=Math.sqrt(u/17)*.72,y=u*2.4,S=.9+u%3*.12;c.add(Ft([[Math.cos(y)*g,.5,Math.sin(y)*g],[Math.cos(y)*g*1.25,.5+S*.5,Math.sin(y)*g*1.25],[Math.cos(y)*g*1.7,.5+S,Math.sin(y)*g*1.7]],.075,4,5),"#ffffff","sway"),c.add(F(6),"#fff8d0","sway",[Math.cos(y)*g*1.7,.5+S,Math.sin(y)*g*1.7],[0,0,0],.12)}i.anem=c;for(let u=0;u<2;u++){let g=[],y=[],S=[],b=He(u+3);for(let M=0;M<7;M++){let v=b()*pt,_=b()*.9,w=(u?8:4)*(.6+b()*.6),T=.24+b()*.12,A=Math.cos(v)*_,I=Math.sin(v)*_,C=b()*3,N=9,R=(U,D)=>{let O=U/N,z=T*(1-O*.75)*(1+.3*Math.sin(U*1.9));return[A+Math.cos(C+O*2)*z*D+Math.sin(O*5+C)*.25,O*w-.3,I+Math.sin(C+O*2)*z*D]};for(let U=0;U<N;U++){let D=R(U,-1),O=R(U,1),z=R(U+1,-1),H=R(U+1,1);g.push(...D,...O,...z,...O,...H,...z);for(let V of[U,U,U+1,U,U+1,U+1]){let Y=.4+.75*V/N;S.push(Y,Y,Y),y.push(Math.cos(C)*.3,.9,Math.sin(C)*.3)}}}let E=new ve;E.setAttribute("position",new qt(g,3)),E.setAttribute("normal",new qt(y,3)),E.setAttribute("color",new qt(S,3)),i["wier"+u]=[["sway",E]]}c=new mt,c.add(Ps(21,2),"#ffffff","reef"),i.st0=c,c=new mt,c.add(Ps(23,2),"#ffffff","reef"),c.add(Ps(24,2),"#ffffff","reef",[.9,.3,.3],[0,1,0],.7),i.st1=c}let p=["ta0","ta1","buis","brein","waaier","anem"];i.scatter(620,6.4,34,1.5,(c,d,m)=>{let u=Ge(s,p);i.put(u,c,d-.05,m,.7+s()*.85,s()*6,Ge(s,o),.85+s()*.4)},{gap:1.9,low:-.5,start:12}),i.scatter(70,11,26,1.2,(c,d,m)=>{let u=Ge(s,["ta0","ta1","waaier","buis"]);i.put(u,c,d-.2,m,2.4+s()*2.2,s()*6,Ge(s,o))},{gap:9,low:0,size:3}),i.scatter(420,6.8,44,1.4,(c,d,m,u)=>i.put(u>18&&s()<.7?"wier1":"wier0",c,d,m,.8+s()*.7,s()*6,Ge(s,["#3fae5a","#2f9a6a","#7fc04a","#a8c84a"])),{gap:2.2,low:-1}),i.scatter(230,8.5,50,1.1,(c,d,m,u)=>i.put("st"+(s()*2|0),c,d-.2,m,.5+s()*s()*(u>24?6.5:1.6),s()*6,Ge(s,["#8a90a8","#a89a90","#7a88a0"]),.7+s()*.9),{gap:3});for(let c=0,d=0;c<700&&d<46;c++){let m=n.def.kloof[0]+(s()-.5)*80,u=n.def.kloof[1]+(s()-.5)*70,g=n.height(m,u);g>-12||(d++,i.put(Ge(s,["ta0","ta1","anem"]),m,g,u,2.5+s()*3,s()*6,Ge(s,["#39e8c8","#57a8ff","#c86bff"])))}for(let c of p)i.flush(c,i[c],{cast:c[0]==="t"||c==="buis"});for(let c of["wier0","wier1"])i.flush(c,i[c],{cast:!1});for(let c of["st0","st1"])i.flush(c,i[c]);{let c=new mt;c.add(Is(18),"#ffb0b8","coral",[0,.45,0],[Math.PI,0,0],[.75,.5,.75]),c.add(F(14),"#fff6e0","glow",[0,.6,0],[0,0,0],.26);for(let d=-3;d<=3;d++)c.add(F(8),"#ffc8cc","coral",[d*.2,1,-.5],Qs(-.35,0,-d*.2),[.15,.62,.08]);for(let d=16,m=0;d<n.L-8;d+=24,m++){if(i.bridge(d)||i.inLog(d))continue;let u=i.place(d,(m%2?1:-1)*(n.hw+5.8));i.put("parel",u.x,u.y,u.z,1.25,Math.atan2(-u.tx,-u.tz))}i.flush("parel",c)}{let c=new mt;c.add(F(9),"#ffffff","matte",[0,0,0],[0,0,0],[.16,.3,.5]),c.add(ee(.26,.42,4),"#ffffff","matte",[0,0,-.62],[Math.PI/2,0,0],[.3,1,1]),c.add(ee(.16,.3,4),"#ffffff","matte",[0,.3,-.05],[-.5,0,0],[.3,1,1]);for(let E of[-1,1])c.add(F(5),"#1b1320","matte",[E*.14,.06,.3],[0,0,0],.06);let d=c.geos().matte,m=[];(e?i.rond(7,5,10,22).map((E,M)=>[...E,o[M%6]]):[[-10,12,-60,26,"#ffb03a"],[-130,24,-60,30,"#ff6a7a"],[-215,24,30,28,"#ffe15a"],[-110,14,90,24,"#57e0ff"],[-60,16,215,34,"#ff8fd0"],[10,15,150,24,"#8dff9a"],[8,13,40,22,"#ffb03a"]]).forEach(([E,M,v,_,w],T)=>{let I=new _n(d,Mn.matte,26),C=[];for(let N=0;N<26;N++)C.push([s()*.9,(s()-.5)*4,(s()-.5)*7,.9+s()*.7]),I.setColorAt(N,ls(w).offsetHSL((s()-.5)*.06,0,(s()-.5)*.1));I.frustumCulled=!1,i.add(I),m.push([I,E,M,v,_,C,T])});let u=new se,g=new Te,y=new k(0,1,0),S=new k,b=new k;r.push((E,M)=>{let v=he.value;for(let[_,w,T,A,I,C,N]of m){let R=Math.hypot(M.position.x-w,M.position.z-A)<I+110;_.visible=R,R&&(C.forEach((U,D)=>{let O=v*.33*(N%2?1:-1)+U[0]+N,z=I+U[2];S.set(w+Math.cos(O)*z,T+U[1]+Math.sin(v*.8+D)*.4,A+Math.sin(O)*z),g.setFromAxisAngle(y,(N%2?-O:-O+Math.PI)+Math.sin(v*9+D*2)*.16),_.setMatrixAt(D,u.compose(S,g,b.setScalar(U[3])))}),_.instanceMatrix.needsUpdate=!0)}})}{let c=new me({vertexColors:!0,roughness:.25,transparent:!0,opacity:.72,side:be,depthWrite:!1,envMapIntensity:1.4});c.onBeforeCompile=b=>{b.uniforms.uT=he,b.vertexShader=`uniform float uT;varying float vy;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float jp=instanceMatrix[3].x;float pu=sin(uT*2.2+jp);transformed.xz*=position.y>-.1?1.+.14*pu*(1.-position.y):1.+.25*sin(uT*2.+position.y*1.4+jp);transformed.x+=position.y<0.?sin(uT*1.5+position.y*1.3+jp)*.28:0.;vy=position.y;`),b.fragmentShader=`varying float vy;
`+b.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(.55+.5*smoothstep(-.2,.1,vy)*smoothstep(.5,0.,vy));`)},c.customProgramCacheKey=()=>"kwal",a.kwal=c;let d=new mt;d.add(Is(22,1.75),"#ffffff","kwal",[0,0,0],[0,0,0],[1,.85,1]),d.add(F(12),"#ffffff","kwal",[0,.2,0],[0,0,0],[.45,.35,.45]);for(let b=0;b<9;b++){let E=b/9*pt,M=b%2?.72:.4;d.add(Ft([0,1,2,3].map(v=>[Math.cos(E)*M*(1-v*.1),-.1-v*(b%2?.55:.85),Math.sin(E)*M*(1-v*.1)]),b%2?.03:.075,8,4),"#ffffff","kwal")}let m=d.geos().kwal,u=30,g=new _n(m,c,u),y=[],S=new se;for(let b=0;b<u;b++){let E=i.place(b/u*n.L+s()*20,(s()<.5?-1:1)*(s()*26+3));y.push([E.x,Math.max(E.y,n.py[0]*0)+9+s()*9,E.z,.9+s()*1.5]),g.setColorAt(b,ls(Ge(s,["#ff8fe0","#8fd0ff","#c8a0ff","#8ff5d8","#ffb89a"])))}g.frustumCulled=!1,g.renderOrder=4,i.add(g),r.push(()=>{let b=he.value;y.forEach((E,M)=>{S.makeScale(E[3],E[3],E[3]).setPosition(E[0],E[1]+Math.sin(b*.6+M)*1.3,E[2]),g.setMatrixAt(M,S)}),g.instanceMatrix.needsUpdate=!0})}{let c=new mt,d="#3f78b0",m="#e6f2f8";c.add(F(36),d,"paint",[0,0,0],[0,0,0],[3.4,3,8.4]),c.add(F(30),m,"matte",[0,-.9,1.4],[0,0,0],[3.05,2.5,7]);for(let v of[-1,1])c.add(F(14),"#ffffff","paint",[v*2.85,.1,5],[0,0,0],.42),c.add(F(12),"#1b1320","paint",[v*3.12,.12,5.16],[0,0,0],.27),c.add(F(16),d,"paint",[v*4.1,-1.3,2],[0,v*.5,v*-.45],[2.4,.28,1]);c.add(Ft([[-2.6,-.5,6],[0,-1.1,8.35],[2.6,-.5,6]],.09,12,5),"#2a4a70","matte");let u=i.mesh(c,!1),g=new mt;g.add(ee(2.1,7,16),d,"paint",[0,0,-2.2],[-Math.PI/2,0,0],[1,1,.85]);for(let v of[-1,1])g.add(F(16),d,"paint",[v*1.9,0,-5.7],[0,v*-.5,0],[2.2,.24,1.1]);let y=i.mesh(g,!1);y.position.z=-5.6,u.add(y),i.add(u);let S=[];for(let v=0;v<4;v++){let _=new mt;_.add(Is(20),"#5a9a4a","paint",[0,0,0],[0,0,0],[1.2,.75,1.45]);for(let A=0;A<7;A++){let I=A/6*pt;_.add(st(.34,.4,.1,6),"#8ac85a","paint",A?[Math.cos(I)*.7,.55,Math.sin(I)*.85]:[0,.76,0],A?[Math.sin(I)*.5,0,-Math.cos(I)*.5]:[0,0,0])}_.add(F(16),"#f0dca0","matte",[0,-.05,0],[0,0,0],[1.1,.25,1.35]),_.add(F(14),"#a8d878","matte",[0,.12,1.75],[0,0,0],[.42,.38,.5]);for(let A of[-1,1])_.add(F(8),"#1b1320","paint",[A*.3,.22,2],[0,0,0],.1),_.add(F(10),"#a8d878","matte",[A*.85,-.1,-1.2],[0,A*.6,0],[.5,.1,.3]);let w=i.mesh(_,!1),T=[-1,1].map(A=>{let I=new mt;I.add(F(12),"#a8d878","matte",[A*.9,0,0],[0,A*-.45,0],[1,.1,.38]);let C=I.mesh(!1);return C.position.set(A*.85,0,.8),w.add(C),[C,A]});i.add(w),S.push([w,T])}let b=e?i.rond(4,11,16,34):[[0,17,-20,32],[-150,27,-10,46],[-95,19,140,38],[-10,20,190,34]],E=e?n.cx:-105,M=e?n.cz:60;r.push(()=>{let v=he.value,_=v*.07;u.position.set(E+Math.cos(_)*105,40+Math.sin(v*.3)*3,M+Math.sin(_)*120),u.rotation.set(Math.sin(v*.3)*.06,-_+0,0),u.rotation.y=Math.atan2(-Math.sin(_)*105,Math.cos(_)*120),y.rotation.x=Math.sin(v*1.1)*.3,S.forEach(([w,T],A)=>{let[I,C,N,R]=b[A],U=v*.16+A*2;w.position.set(I+Math.cos(U)*R,C+Math.sin(v*.5+A)*1.5,N+Math.sin(U)*R),w.rotation.set(0,-U,0),w.rotateZ(-.2);for(let[D,O]of T)D.rotation.z=O*Math.sin(v*2.4+A)*.5})})}let x=()=>{let c=new mt,d="#ff5a3c";c.add(F(22),d,"paint",[0,.75,0],[0,0,0],[1.15,.6,.85]),c.add(F(18),"#ffb89a","matte",[0,.6,.15],[0,0,0],[.95,.45,.76]);for(let m of[-1,1]){c.add(st(.06,.06,.5,6),d,"paint",[m*.32,1.45,.4]),c.add(F(12),"#ffffff","paint",[m*.32,1.75,.42],[0,0,0],.22),c.add(F(10),"#1b1320","paint",[m*.32,1.77,.58],[0,0,0],.12),c.add(Ft([[m*1,.8,.4],[m*1.6,1.1,.7],[m*1.6,1.6,.9]],.13,8,6),d,"paint"),c.add(F(14),d,"paint",[m*1.55,1.95,.95],[0,0,m*.3],[.36,.48,.26]),c.add(ee(.16,.5,8),"#ffd0c0","paint",[m*1.35,2.4,.98],[0,0,m*.3]);for(let u=0;u<3;u++)c.add(Ft([[m*.9,.65,-.3+u*.25],[m*1.5,.7,-.5+u*.35],[m*1.7,.05,-.6+u*.4]],.08,8,5),d,"paint")}return c.add(Ft([[-.2,.68,.9],[0,.6,.95],[.2,.68,.9]],.035,6,5),"#7a2018","matte"),c};if(e){let c=[];for(let d=0;d<7;d++){let m=new mt,u=["#5a4a9a","#3f6a9a","#7a3f7a"][d%3];m.add(F(22),u,"paint",[0,0,0],[0,0,0],[1.5,1.35,1.9]),m.add(F(16),"#c8b8f0","matte",[0,-.45,.5],[0,0,0],[1.2,.8,1.45]),m.add(ee(1,1.6,10),u,"paint",[0,0,-2.3],[-Math.PI/2,0,0],[.35,1,1.2]),m.add(Ft([[0,1.2,.6],[0,2.3,1.2],[0,2.5,2.2],[0,2,2.8]],.07,12,6),u,"paint"),m.add(F(14),o[d%6],"glow",[0,1.8,2.85],[0,0,0],.38);for(let b of[-1,1])m.add(F(14),"#ffffff","paint",[b*.72,.55,1.35],[0,0,0],.44),m.add(F(12),"#1b1320","paint",[b*.78,.57,1.7],[0,0,0],.2),m.add(F(10),u,"paint",[b*1.6,-.2,0],[0,b*.5,b*-.4],[.8,.14,.5]);m.add(Ft([[-.8,-.35,1.65],[0,-.62,1.95],[.8,-.35,1.65]],.07,10,5),"#2a1a3a","matte");for(let b=-2;b<=2;b++)m.add(ee(.11,.3,5),"#ffffff","paint",[b*.3,-.42+Math.abs(b)*.06,1.86-Math.abs(b)*.06],[Math.PI,0,0]);let g=i.mesh(m,!1),y=(d+.6)/7*n.L,S=d%2?1:-1;i.add(g),c.push([g,y,S])}r.push(()=>{let d=he.value;c.forEach(([m,u,g],y)=>{let S=u+Math.sin(d*.22+y)*26,b=n.pos(S,g*(n.hw+5+Math.sin(d*.5+y*2)*1.4)),E=Math.sign(Math.cos(d*.22+y));m.position.set(b.x,n.at(n.py,S)+3.2+Math.sin(d*.9+y)*.5,b.z),m.rotation.y=Math.atan2(b.tx*E,b.tz*E)+Math.sin(d*3+y)*.08})})}for(let[c,d]of e?[[.19,.9],[.44,-.8],[.8,.95]]:[[.1,.9],[.455,-.8],[.715,.95]])i.hazard(c,x(),{w:d,hop:.12,face:1,say:"Knip knap!"});return i.rays(t.rays*.34,46),i.motes({n:210,col:"#cff6ff",size:.34,k:.9,rise:2.1,ring:1}),i.done()}var Eh=(n=20,t=1.571)=>new pn(1,n,Math.round(n*.5),0,pt,0,t),_i=["#f0483a","#ffc22e","#2f9be8","#4fc04a","#ff7fb4","#8f6be8"],Sn=Math.PI/2;function Th(n,t){let e=!!t.night,i=new Ks(n,t,e?505:404),{r:s,up:r,mats:a}=i;a.fur=ti({vertexColors:!0,roughness:.95},"float f1=texture2D(uN,vec2(vW.x+vW.z,vW.y)*.55).r,f2=texture2D(uN,vW.xz*.35+vW.y*.3).r;diffuseColor.rgb*=.62+f1*.45+f2*.3;float ri=pow(1.-max(dot(normalize(cameraPosition-vW),vWN),0.),3.);diffuseColor.rgb+=diffuseColor.rgb*ri*.7;","","pluche"),a.wood=ti({vertexColors:!0,roughness:.5,envMapIntensity:.9},"float w1=texture2D(uN,vec2(vW.x*.9+vW.z*.9,vW.y*.12)).r;diffuseColor.rgb*=.80+w1*.38;","","blokhout"),i.terrain((_,w,T,A,I,C)=>{_.setRGB(1,1,1);let N=1-ie(n.hw+1,n.hw+5,I);_.r=1-N*.15,_.g=1,_.b=1-ie(.5,1.1,C)*.2},ti({vertexColors:!0,roughness:.93,envMapIntensity:.6},`float nb=texture2D(uN,vW.xz*.09).r,nc=texture2D(uN,vW.xz*.9).r;
   vec2 g=vW.xz/23.;vec2 ci=floor(g),cf=fract(g);float hh=fract(sin(dot(ci,vec2(12.9898,78.233)))*43758.5),h2=fract(hh*17.31),h3=fract(hh*53.7);
   vec3 A,B2;if(hh<.17){A=vec3(.36,.68,.38);B2=vec3(.80,.90,.62);}else if(hh<.34){A=vec3(.30,.58,.78);B2=vec3(.78,.90,.95);}else if(hh<.5){A=vec3(.93,.72,.34);B2=vec3(1.,.93,.72);}else if(hh<.66){A=vec3(.88,.45,.44);B2=vec3(1.,.84,.80);}else if(hh<.83){A=vec3(.62,.50,.80);B2=vec3(.90,.85,.97);}else{A=vec3(.93,.90,.82);B2=vec3(.55,.76,.70);}
   A=pow(A,vec3(2.2));B2=pow(B2,vec3(2.2));float pt=0.;vec2 pc=cf*7.;
   if(h2<.28){vec2 o=fract(pc+vec2(.5*mod(floor(pc.y),2.),0.))-.5;pt=smoothstep(.25,.21,length(o));}else if(h2<.5)pt=smoothstep(.46,.5,abs(fract((h3<.5?pc.x:pc.x+pc.y)*.5)-.5)*2.);else if(h2<.72)pt=(step(.5,fract(pc.x*.5))+step(.5,fract(pc.y*.5)))*.5;else if(h2<.86){vec2 o=cf-.5;float a=atan(o.y,o.x),R=length(o);pt=smoothstep(.02,-.02,R-.27-.09*cos(a*5.));}
   vec3 qc=mix(A*.92,mix(A,B2,.6),pt);vec2 e2=min(cf,1.-cf);float ed=min(e2.x,e2.y);qc*=.62+.38*smoothstep(0.,.11,ed);
   float al=e2.x<e2.y?vW.z:vW.x;float st=smoothstep(.006,.003,abs(ed-.035))*step(.42,fract(al*.9));qc=mix(qc,vec3(.95,.92,.84),st*.85);qc*=.72+nc*.5;
   vec2 pq=vec2(vW.x/6.5,vW.z/46.+floor(vW.x/6.5)*.37);float ph=fract(sin(dot(floor(pq),vec2(3.1,17.7)))*915.3);vec3 fl=mix(vec3(.36,.17,.07),vec3(.56,.30,.13),ph);fl*=.68+.6*texture2D(uN,vec2(vW.x*.16,vW.z*.018)+ph).r;vec2 pe=abs(fract(pq)-.5);fl*=1.-.55*smoothstep(.487,.495,pe.x)-.4*smoothstep(.4965,.499,pe.y);
   diffuseColor.rgb*=mix(fl,qc,smoothstep(.5,1.5,vW.y+(nb-.5)*.3));`,e?"vec2 sg=vW.xz*.11;vec2 si=floor(sg),sf=fract(sg)-.5;float sh=fract(sin(dot(si,vec2(41.3,289.1)))*43758.5);sf+=(vec2(fract(sh*7.),fract(sh*13.))-.5)*.5;float sa=atan(sf.y,sf.x)+sh*6.;float sd=smoothstep(.02,-.01,length(sf)-.07-.03*cos(sa*5.))*step(.7,sh)*smoothstep(2.,3.,vW.y);totalEmissiveRadiance+=vec3(.55,1.,.45)*sd*(.55+.25*sin(uT*1.3+sh*40.));":"",e?"dekennacht":"deken"));{let _=bn(1024,1024,(w,T,A)=>{let I=He(6);w.fillStyle="#d9a566",w.fillRect(0,0,T,A);for(let N=0;N<7;N++){let R=T*.07+N*T*.86/7;w.fillStyle=["#dcaa6c","#d4a05f","#e2b378","#d8a768"][N%4],w.fillRect(R,0,T*.86/7,A)}for(let N=0;N<620;N++){let R=I()*T,U=I()*A,D=60+I()*260;w.strokeStyle=`rgba(${I()<.5?"120,70,25":"255,225,170"},${.06+I()*.13})`,w.lineWidth=1+I()*2;for(let O of[0,-A])w.beginPath(),w.moveTo(R,U+O),w.bezierCurveTo(R+4,U+D*.3+O,R-4,U+D*.6+O,R,U+D+O),w.stroke()}for(let N=1;N<7;N++){let R=T*.07+N*T*.86/7;w.fillStyle="rgba(95,52,18,.45)",w.fillRect(R-2,0,4,A),w.fillStyle="rgba(255,235,190,.35)",w.fillRect(R+2,0,2,A)}for(let N of[.27,.73]){let R=N*T;w.fillStyle="#9a6630",w.fillRect(R-15,0,30,A),w.fillStyle="rgba(60,30,8,.45)",w.fillRect(R-15,0,8,A),w.fillStyle="rgba(255,230,180,.5)",w.fillRect(R+13,0,4,A)}for(let N=0;N<4;N++){let R=N*A/4+40;w.fillStyle=(N%2,"rgba(255,255,255,.92)"),w.beginPath(),w.roundRect(T*.5-9,R,18,150,9),w.fill()}let C=T*.068;for(let N of[0,1]){let R=N?T-C:0;for(let D=0;D<8;D++){let O=D*A/8,z=A/8;w.fillStyle=_i[(D+N*2)%4],w.fillRect(R,O,C,z),w.fillStyle="rgba(255,255,255,.35)",w.fillRect(R,O+3,C,10),w.fillStyle="rgba(0,0,0,.22)",w.fillRect(R,O+z-10,C,7),w.fillStyle="rgba(50,20,0,.6)",w.fillRect(R,O-2,C,4)}let U=w.createLinearGradient(N?T-C:C,0,N?T-C*1.7:C*1.7,0);U.addColorStop(0,"rgba(60,30,8,.5)"),U.addColorStop(1,"rgba(60,30,8,0)"),w.fillStyle=U,w.fillRect(N?T-C*1.7:C,0,C*.7,A)}});i.road(new me({map:_,normalMap:i.normal(3,110),normalScale:new vt(.07,.07),roughness:.46,envMapIntensity:.6,side:be}))}i.deck({deck:["#f0483a","#ff8a2e","#ffc22e","#4fc04a","#2fb5d8","#3f78e0","#8f6be8","#ff7fb4"],gap:.88,round:.1,mat:"paint",edge:["#fff8ec","#dfe6ee"],edgeMat:"paint",beam:"#e2b378",post:"#ffc22e",tip:_i,rail:"#fff3dc",railMat:"paint",sag:.15});let o="TOERABCKML\u2605\u2665\u263E?5!",l=bn(1024,1024,(_,w)=>{let T=w/4;for(let A=0;A<16;A++){let I=A%4*T,C=(A/4|0)*T,N=_i[(A*5+(A/4|0))%6];_.fillStyle=N,_.fillRect(I,C,T,T),_.fillStyle="#f8e4bd",_.beginPath(),_.roundRect(I+26,C+26,T-52,T-52,26),_.fill(),_.strokeStyle="rgba(120,70,20,.35)",_.lineWidth=5,_.stroke(),_.fillStyle=N,_.font="700 176px Fredoka,sans-serif",_.textAlign="center",_.textBaseline="middle",_.fillText(o[A],I+T/2,C+T/2+10)}});a.abc=new me({map:l,roughness:.42,envMapIntensity:.9});let f=Et(1,1,1,.07,2).toNonIndexed(),h={},p=(_,w,T,A,I,C,N=0)=>{let R=f.clone(),U=R.attributes.uv,D=o.indexOf(C),O=U.count;for(let H=0;H<O;H++){let V=(D+Math.floor(H/(O/6))*5)%16,Y=H>=O/6*4||H<O/3?D:V;U.setXY(H,(Y%4+pe(U.getX(H),.01,.99))/4,1-((Y/4|0)+1-pe(U.getY(H),.01,.99))/4)}R.applyMatrix4(new se().compose(new k(_,w+A/2,T),new Te().setFromEuler(new un(N,I,0)),new k(A,A,A)));let z=Math.floor(_/130)+"_"+Math.floor(T/130);(h[z]=h[z]||[]).push(R)},x=()=>Ge(s,[..."OEAB\u2605\u2665\u263E?5!"]);i.gate({post:(_,w,T,A,I)=>{for(let C=0;C<4;C++)p(w,T-.3+C*2.7,A,2.7,(C%2?.12:-.1)*I,"TEOT"[C]);_.add(ee(1.75,2.6,4),"#f0483a","paint",[w,T+11.8,A],[0,Math.PI/4,0]),_.add(F(14),"#ffc22e","paint",[w,T+13.3,A],[0,0,0],.55)},bar:"#ffc22e",seat:["#e2b378","#d9a566"],seatMat:"wood",trim:"#f0483a",trimMat:"paint",roof:["#2f9be8","#fff8ec","#f0483a","#fff8ec"],roofMat:"paint",roofH:.35,ban:["#2f9be8","#1f6fd0","#0f3a78","#fff3c0"],lit:e?.5:0,deco:(_,w,T)=>{let A=He(3);for(let I=0;I<70;I++)_.save(),_.translate(A()*w,A()*T),_.rotate(A()*6),_.fillStyle=Ge(A,_i),_.fillRect(-16,-16,32,32),_.restore()},line:["#2a2030","#fff8ec"],fans:["#c98a52","#f4d8b0","#ff9cb8","#8fc8f0","#b8a0e8","#ffd25a"],fan:_=>{for(let w of[-1,1])_.add(F(7),"#ffffff","matte",[w*.3,1.42,0],[0,0,0],.17),_.add(F(6),"#1c1420","matte",[w*.15,1.12,.38],[0,0,0],.065),_.add(new si(.12,.3,2,5),"#ffffff","matte",[w*.5,.9,0],[0,0,w*-.8]);_.add(F(7),"#fff6e6","matte",[0,.96,.38],[0,0,0],[.17,.13,.1]),_.add(F(6),"#1c1420","matte",[0,1,.48],[0,0,0],.055)}}),i.flags(_i,"#fff8ec",[-50,-36,14,34,48]),i.signs("#fff8ec","#2f78d8","#ffc22e",e?.5:0);{let[_,w]=n.def.log.map(R=>R*n.L),T=n.hw+3.2,A=Math.round((w-_)/2.3),I=new mt,C=30,N=["#f0483a","#ff8a2e","#ffc22e","#4fc04a","#2f9be8","#8f6be8","#ff7fb4"];for(let R=0;R<A;R++){let U=[];for(let D=0;D<=C;D++){let O=(R+D/C)/A,z=Jt(_,w,O),H=D/C*pt-Sn,V=n.pos(z,Math.cos(H)*T);U.push([V.x,n.at(n.py,z)+.8+Math.sin(H)*T,V.z])}I.add(Ft(U,.27,C,7),N[R%7],"paint")}i.add(i.mesh(I))}let c=(_,w,T=1,A=_.a,I=-.3)=>{let C=w instanceof mt?i.mesh(w):w;return C.position.set(_.x,_.y+I,_.z),C.rotation.y=A,C.scale.setScalar(T),i.add(C),C},d=(_,w,T,A,I,C,N)=>{let R=i.spot(_,w,7*T),U=new mt,D=F(26),O=F(14);U.add(D,A,"fur",[0,5.2,0],[0,0,0],[4.6,5.2,4.1]),U.add(D,I,"fur",[0,4.8,1.5],[0,0,0],[3.3,3.9,3]),U.add(D,A,"fur",[0,11.8,.3],[0,0,0],[3.9,3.5,3.5]),U.add(D,I,"fur",[0,10.9,3],[0,0,0],[1.75,1.3,1.35]),U.add(O,"#3a2420","paint",[0,11.5,4.25],[0,0,0],[.62,.42,.4]),U.add(Ft([[-.7,10.5,4.1],[0,10.25,4.35],[.7,10.5,4.1]],.09,8,5),"#3a2420","matte");for(let z of[-1,1])U.add(O,"#241a20","paint",[z*1.45,12.5,3.25],[0,0,0],.5),U.add(O,"#ffffff","paint",[z*1.45+.16,12.72,3.66],[0,0,0],.15),N?(U.add(qe(.95,4.2,14),A,"fur",[z*1.5,17.4,-.2],[-.1,0,z*-.14]),U.add(qe(.5,3.4,10),I,"fur",[z*1.52,17.4,.55],[-.1,0,z*-.14])):(U.add(D,A,"fur",[z*3,14.6,0],[0,0,0],[1.45,1.45,.8]),U.add(O,I,"fur",[z*3,14.5,.55],[0,0,0],[.85,.85,.5])),U.add(qe(1.35,2.9,14),A,"fur",[z*4.7,6.5,1.3],[-.5,0,z*.75]),U.add(qe(1.6,2.8,14),A,"fur",[z*2.9,1.6,4.2],[1.45,0,z*.28]),U.add(D,I,"fur",[z*3.35,1.9,7],[0,0,0],[1.45,1.5,.6]),U.add(ee(1.15,1.9,10),C,"paint",[z*1.1,8.55,3.3],[0,0,z*Sn]),U.add(F(12),C,"paint",[z*1.95,8.55,3.3],[0,0,0],[.35,1.05,.5]);U.add(O,C,"paint",[0,8.55,3.5],[0,0,0],.52);for(let z of[3.2,4.9])U.add(O,"#ffffff","paint",[0,z,4.5],[0,0,0],.28);return c(R,U,T)},m=(_,w,T)=>{let A=i.spot(_,w,5*T),I=new mt;I.add(st(4.6,5,.9,32),"#fff3dc","wood",[0,.5,0]),I.add(st(.7,.8,12,16),"#e2b378","wood",[0,6.5,0]),["#f0483a","#ff8a2e","#ffc22e","#4fc04a","#2f9be8","#8f6be8"].forEach((C,N)=>{let R=3.3-N*.38;I.add(It(R,1.05,36),C,"paint",[N%2*.2,2+N*1.85,0],[Sn+.05*(N%2?1:-1),0,0])}),I.add(F(22),"#f0483a","paint",[0,13.6,0],[0,0,0],1.5),c(A,I,T)},u=(_,w,T)=>{let A=i.spot(_,w,5*T),I=new mt;I.add(st(3.6,3.1,7,32,!0),"#2f9be8","paint",[0,3.4,0]),I.add(st(3.4,3,.4,30),"#1f6fd0","paint",[0,1.2,0]),I.add(It(3.6,.25,36),"#ffffff","paint",[0,6.9,0],[Sn,0,0]);for(let C=0;C<6;C++)I.add(F(12),"#ffffff","paint",[Math.cos(C*1.05)*3.3,3.6,Math.sin(C*1.05)*3.3],[0,0,0],[.7,.7,.4]);for(let C=0;C<7;C++){let N=C*.9,R=new Te().setFromUnitVectors(new k(0,1,0),new k(Math.cos(N)*.2,1,Math.sin(N)*.2).normalize()),U=_i[C%6],D=(z,H)=>{let V=new k(0,z,0).applyQuaternion(R);return[Math.cos(N)*1.5+V.x,1+V.y,Math.sin(N)*1.5+V.z]},O=10+C*.9%3;I.add(st(.62,.62,O,6),U,"paint",D(O/2),R),I.add(ee(.62,1.7,6),"#f4d8a8","wood",D(O+.85),R),I.add(ee(.24,.68,6),U,"paint",D(O+1.4),R)}c(A,I,T)},g=(_,w,T)=>{let A=i.spot(_,w,9),I=3.8;T.forEach((C,N)=>[...C].forEach((R,U)=>{let D=(U-(C.length-1)/2)*(I+.25),O=A.a,z=A.y-.4+N*I;R!==" "&&p(A.x+Math.cos(O)*D,z,A.z-Math.sin(O)*D,I,O+(s()-.5)*.18,R)}))},y=(_,w,T)=>{let A=i.spot(_,w,12*T),I=new mt,C=(N,R,U,D,O,z,H)=>I.add(Et(D,O,z,.16,2),H,"wood",[N,R+O/2,U]);for(let[N,R]of[[-7,-5],[7,-5],[-7,5],[7,5]])I.add(st(2.3,2.3,9,24),"#e2b378","wood",[N,4.5,R]),I.add(st(2.6,2.6,1.2,24),"#2f9be8","wood",[N,9.6,R]),I.add(ee(2.9,4.6,24),"#f0483a","wood",[N,12.5,R]),I.add(st(.09,.09,2.4,5),"#fff8ec","paint",[N,15.6,R]),I.add(Et(1.5,.9,.08,.03,1),Ge(s,_i),"paint",[N+.8,16.3,R]);for(let N of[-5,5])for(let R=-1;R<=1;R++)N>0&&!R||C(R*3.2,0,N,3.1,5.6,1.7,R?"#4fc04a":"#ffc22e");C(0,5.6,5,9.6,1.5,1.8,"#ffc22e");for(let N of[-7,7])for(let R=-1;R<=1;R+=2)C(N,0,R*1.35,1.7,5.6,2.6,"#8f6be8");for(let N=-2;N<=2;N++)C(N*2,7.1,5,1.1,1.1,1.5,"#f0483a"),C(N*2,5.6,-5,1.1,1.1,1.5,"#f0483a");C(0,0,-.5,5.5,10.5,5,"#ffe0a8"),I.add(ee(4.6,5,4),"#2f9be8","wood",[0,13,-.5],[0,Math.PI/4,0]);for(let N of[-1.4,1.4])I.add(Et(1.1,1.7,.3,.3,2),e?"#ffcf5a":"#5a4030",e?"glow":"paint",[N,7.6,2.05]);c(A,I,T)},S=(_,w,T,A,I)=>{let C=i.spot(_,w,6*T),N=new mt;for(let O of[-1,1])N.add(Et(2.4,1.5,3.8,.4,2),"#5a6478","paint",[O*1.9,.8,.5]),N.add(st(.75,.75,3,14),"#b8c4d4","metal",[O*1.9,2.6,0]),N.add(qe(.7,3,12),"#b8c4d4","metal",[O*4.1,7,1],[-.7,0,O*.25]),N.add(F(14),I,"paint",[O*4.3,5.5,2.5],[0,0,0],1.05),N.add(F(18),"#ffffff","paint",[O*1.3,12.6,2.2],[0,0,0],1.05),N.add(F(12),e?"#35e0ff":"#241a30",e?"glow":"paint",[O*1.3,12.6,3],[0,0,0],.5),N.add(st(.7,.7,.8,14),I,"paint",[O*3.3,12.4,0],[0,0,Sn]);N.add(Et(6.4,6,4.6,.7,3),A,"paint",[0,6.8,0]),N.add(Et(4.2,2.8,.3,.2,2),"#fff8ec","paint",[0,7.5,2.35]);for(let O=0;O<3;O++)N.add(F(12),_i[O],e?"glow":"paint",[-1.2+O*1.2,7.8,2.5],[0,0,0],.38);N.add(Et(2.8,.35,.2,.1,1),"#5a6478","paint",[0,6.7,2.5]),N.add(Et(5.8,4.4,4.4,.9,3),A,"paint",[0,12.4,0]),N.add(Et(2.4,.5,.2,.15,2),"#5a6478","paint",[0,11,2.25]),N.add(st(.12,.12,1.8,6),"#b8c4d4","metal",[0,15.4,0]),N.add(F(12),"#f0483a","glow",[0,16.5,0],[0,0,0],.45);let R=c(C,N,T),U=new mt;U.add(st(.28,.28,1.6,8),"#ffc22e","metal",[0,0,-.6],[Sn,0,0]);for(let O of[-1,1])U.add(It(.85,.27,18),"#ffc22e","metal",[O*.85,0,-1.6]);let D=i.mesh(U);D.position.set(0,8,-2.3),R.add(D),r.push(()=>{D.rotation.z=he.value*2,R.rotation.z=Math.sin(he.value*2.6)*.035})},b=(_,w,T)=>{let A=i.spot(_,w,5*T),I=new mt;I.add(mn([[0,0],[.3,.4],[1.1,1.4],[3.7,4],[4.3,5],[3.7,5.9],[1.3,6.7],[.5,7],[.45,9.4],[.9,9.8],[.9,10.4],[0,10.7]],36),"#f0483a","paint");for(let[N,R,U]of[[4.2,3.95,"#ffc22e"],[5,4.3,"#2f9be8"],[5.75,3.95,"#4fc04a"]])I.add(It(R,.3,40),U,"paint",[0,N,0],[Sn,0,0]);for(let N=0;N<8;N++){let R=N/8*pt;I.add(F(10),"#fff8ec","paint",[Math.cos(R)*2.6,6.25,Math.sin(R)*2.6],[0,0,0],[.6,.3,.6])}let C=c(A,I,T);r.push(()=>{let N=he.value;C.rotation.set(Math.sin(N*1.7)*.14,N*9,Math.cos(N*1.7)*.14,"ZXY")})},E=(_,w,T,A)=>{let I=i.spot(_,w,4.4*T),C=new mt;for(let R=0;R<6;R++)C.add(new pn(4,8,20,R/6*pt,pt/6),["#f0483a","#fff8ec","#ffc22e","#fff8ec","#2f9be8","#fff8ec"][R],"paint");for(let R of[-1,1])C.add(F(14),"#4fc04a","paint",[0,R*3.86,0],[0,0,0],[1,.25,1]);let N=c(I,C,T,s()*6,3.8*T);N.rotation.set(.5,s()*6,.4),A&&r.push(()=>{let R=Math.abs(Math.sin(he.value*1.9+_*30));N.position.y=I.y+3.9*T+R*6,N.rotation.y=he.value*.7})},M=(_,w,T)=>{let A=10*T,I=i.spot(_,w,A+3),C=new mt,N=I.y+.2,R=I.y;for(let H=0;H<24;H++)R=Math.max(R,n.height(I.x+Math.cos(H/24*pt)*A,I.z+Math.sin(H/24*pt)*A));let U=R+.5;C.add(new Ts(A-1.9,A+1.9,64).rotateX(-Sn),"#e2b378","wood",[0,.02,0]),C.add(st(A+1.9,A+1.9,1.1,64,!0),"#c98f4e","wood",[0,-.5,0]),C.add(st(A-1.9,A-1.9,1.1,64,!0),"#c98f4e","wood",[0,-.5,0]);for(let H of[-.85,.85])C.add(It(A+H,.16,72),"#8f5f2c","wood",[0,.02,0],[Sn,0,0]);for(let H=0;H<10;H++){let V=H/10*pt;C.add(st(.5,.6,7,10),_i[H%6],"paint",[Math.cos(V)*A,-4.4,Math.sin(V)*A])}let D=i.mesh(C);D.position.set(I.x,U,I.z),i.add(D);let O=[];for(let H=0;H<4;H++){let V=new mt,Y=["#f0483a","#2f9be8","#4fc04a","#ffc22e"][H];if(V.add(Et(2,.5,3.3,.15,2),"#5a4030","wood",[0,.95,0]),!H)V.add(st(.85,.85,2.1,18),Y,"paint",[0,1.95,.5],[Sn,0,0]),V.add(Et(2,2.3,1.2,.2,2),"#2f6fd0","paint",[0,2.2,-.95]),V.add(Et(2.4,.3,1.7,.12,2),"#ffc22e","paint",[0,3.4,-.95]),V.add(st(.42,.28,1.2,12),"#ffc22e","paint",[0,3.2,1.1]),V.add(F(10),"#fff3c0","glow",[0,2,1.6],[0,0,0],.3);else{V.add(Et(2,1.4,3,.2,2),Y,"paint",[0,1.8,0]);for(let G=0;G<5;G++)V.add(F(10),_i[(G+H)%6],"paint",[(G%2-.5)*.9,2.7+G%3*.1,-1+G*.5],[0,0,0],.55)}for(let G of[-1,1])for(let Z of[-1,1])V.add(st(.55,.55,.3,16),"#ffe0a8","wood",[G*1.05,.6,Z],[0,0,Sn]);let X=i.mesh(V);D.add(X),O.push(X)}let z=[];for(let H=0;H<5;H++){let V=new Zt(F(10),a.matte0=a.matte0||new me({color:"#ffffff",roughness:1}));D.add(V),z.push(V)}return r.push(()=>{let H=he.value*.5;O.forEach((V,Y)=>{let X=-H+Y*3.75/A;V.position.set(Math.cos(X)*A,0,Math.sin(X)*A),V.rotation.y=Math.atan2(Math.sin(X),-Math.cos(X))}),z.forEach((V,Y)=>{let X=(he.value*.55+Y/5)%1,G=-H+X*.9;V.position.set(Math.cos(G)*(A+.2),4+X*5,Math.sin(G)*(A+.2)),V.scale.setScalar(.25+Math.sin(X*Math.PI)*.75)})}),I};e?(d(.1,-34,1.15,"#b98aa8","#f4dce8","#ffc22e",1),M(.27,36,1),S(.4,30,1,"#4fc04a","#ffc22e"),d(.52,36,1,"#8a6244","#f0d8b0","#2f9be8"),y(.72,-38,1),m(.6,-26,1),g(.2,-28,["BOEK","\u263E\u263E"]),b(.8,26,.9),E(.9,-26,1),u(.94,27,1),g(.985,-46,["TOET","\u2605\u2605"])):(d(.085,-34,1.2,"#b87a44","#f4dcb0","#f0483a"),M(.2,38,1.1),y(.36,38,1.1),S(.28,-27,1,"#f0483a","#ffc22e"),g(.14,28,["ABC","TO","\u2605"]),m(.47,27,1.1),d(.58,-36,1.1,"#f0a8c0","#fff0f4","#8f6be8",1),u(.66,27,1.15),b(.53,-26,1),E(.75,27,1.1,1),S(.82,-28,.95,"#2f9be8","#f0483a"),g(.9,27,["KRAB","ROB","5"]),E(.42,-25,1),d(.965,-50,1,"#8a6244","#f0d8b0","#4fc04a"));{let _=new mt;_.add(Et(2.2,4.2,.7,.16,2),"#fff8ec","paint",[0,2.1,0]),_.add(Et(1.8,.1,.76,.02,1),"#2a2030","paint",[0,2.1,0]);for(let[T,A]of[[0,1.1],[-.5,2.7],[.5,2.7],[0,3.15],[-.5,3.6],[.5,3.6],[-.5,.6],[.5,1.6]])for(let I of[-1,1])_.add(F(8),"#2a2030","paint",[T,A,I*.35],[0,0,0],[.24,.24,.06]);let w=_.geos().paint;for(let T of e?[.335,.655]:[.235,.7]){let I=new _n(w,a.paint,26),C=[];for(let Y=0;Y<26;Y++){let X=T*n.L+Y*2.3,G=1,Z=i.place(X,G*(n.hw+7+Math.sin(Y*.3)*1.4));C.push(Z),i.block(Z.x,Z.z,2)}I.castShadow=I.receiveShadow=!0,I.frustumCulled=!1,i.add(I);let N=new se,R=new Te,U=new Te,D=new k,O=new k(1,1,1),z=new k(1,0,0),H=new k(0,1,0);C.forEach((Y,X)=>{let G=C[Math.min(X+1,25)],Z=C[Math.max(0,X-1)];Y.r=Math.atan2(G.x-Z.x,G.z-Z.z)});let V=-1;r.push(()=>{let Y=(he.value+T*40)%15;C.forEach((X,G)=>{let Z=pe((Y-1-G*.13)*3.2,0,1),J=pe((Y-9-G*.05)*1.6,0,1),W=Z*Z*(1-J*J*(3-2*J))*(G===25?1.5:1.13);N.compose(D.set(X.x,X.y-.1,X.z),R.setFromAxisAngle(H,X.r).multiply(U.setFromAxisAngle(z,W)),O),I.setMatrixAt(G,N)}),I.instanceMatrix.needsUpdate=!0})}}{let _=new mt;_.add(Et(1.5,1.5,1.5,.14,2),"#ffffff","wood",[0,.75,0]);let w=new mt;w.add(st(.75,.75,2.4,18),"#ffffff","wood",[0,1.2,0]);let T=new mt;T.add(new Gs(1.25,1.25,1.3,3,1),"#ffffff","wood",[0,.62,0],[Sn,0,0]);let A=new mt;A.add(st(.34,.34,3.4,12),"#ffffff","matte",[0,.34,0],[0,0,Sn]),A.add(ee(.3,.7,12),"#ffffff","matte",[2.05,.34,0],[0,0,-Sn]),A.add(st(.36,.36,1.9,12),"#f4ece0","matte",[0,.34,0],[0,0,Sn]);let I=new mt;I.add(st(1,1,.3,22),"#ffffff","paint",[0,.25,0]),I.add(It(.9,.16,24),"#ffffff","paint",[0,.38,0],[Sn,0,0]);for(let[C,N]of[[-.28,-.28],[.28,-.28],[-.28,.28],[.28,.28]])I.add(st(.13,.13,.1,8),"#3a2a30","matte",[C,.4,N]);[_,w,T,A,I].forEach((C,N)=>i["l"+N]=C),i.scatter(360,5.6,46,1.5,(C,N,R,U)=>{let D=s()*5|0,O=(D===4?.6:.7)+s()*(U>20?1.1:.45);i.put("l"+D,C,N-.05,R,O,s()*6,Ge(s,_i))},{gap:3.4,size:1.5});for(let C=0;C<5;C++)i.flush("l"+C,i["l"+C],{cell:120});i.scatter(34,9,44,1.3,(C,N,R)=>{let U=2+s()*1.6,D=s()*6;p(C,N-.15,R,U,D,x()),s()<.4&&p(C+.2,N-.15+U,R-.2,U*.8,D+.5,x())},{gap:11,size:3})}for(let _ in h){let w=new Zt(sf(h[_]),a.abc);w.castShadow=w.receiveShadow=!0,i.add(w)}a.knik=new jn({roughness:.03,clearcoat:1,envMapIntensity:2,emissive:"#ffffff",emissiveIntensity:e?.5:.16}),a.knik.onBeforeCompile=_=>{_.vertexShader=`varying vec3 oP;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),_.fragmentShader=`varying vec3 oP;
`+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float kw=sin(atan(oP.z,oP.x)*3.+oP.y*7.);vec3 kb=diffuseColor.rgb;diffuseColor.rgb=mix(kb*.55+.1,vec3(1.,.97,.9),smoothstep(.55,.8,kw));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=diffuseColor.rgb;`)},a.knik.customProgramCacheKey=()=>"knikker",i.scatter(90,5,36,1.6,(_,w,T)=>{let A=.5+s()*s()*1.9;i.put("kn",_,w+A*.85,T,A,s()*6,Ge(s,["#2fb5e8","#4fd07a","#ff6a8a","#ffb03a","#9a7bff"]))},{gap:4,size:1.5}),i.flush("kn",[["knik",F(20)]],{cell:160});let v=()=>{let _=new mt;_.add(Eh(22),"#9aa8bc","paint",[0,.25,0],[0,0,0],[1.1,1.25,1.6]),_.add(st(1.1,1.1,.22,22),"#5a6478","paint",[0,.2,0],[0,0,0],[1,1,1.45]);for(let w of[-1,1])_.add(st(.55,.55,.14,18),"#ffb0c8","paint",[w*.72,1.45,.55],[Sn-.2,0,0]),_.add(F(10),"#241a20","paint",[w*.36,.85,1.36],[0,0,0],.15),_.add(st(.42,.42,.22,14),"#3a2a30","matte",[w*1.05,.3,-.6],[0,0,Sn]);_.add(F(10),"#ff6a8a","paint",[0,.5,1.68],[0,0,0],.2),_.add(Ft([[0,.4,-1.5],[.3,.5,-2.3],[-.3,.8,-3]],.09,10,5),"#ffb0c8","matte"),_.add(st(.1,.1,.7,6),"#ffc22e","metal",[0,1.8,-.3]);for(let w of[-1,1])_.add(It(.3,.1,12),"#ffc22e","metal",[w*.3,2.3,-.3]);return _};for(let[_,w]of n.def.haz)i.hazard(_,v(),{w,say:"Piep piep!"});{let _=new ve,w=[[0,0,2.6],[-1.7,.35,-1.6],[-.2,.15,-1.6],[.2,.15,-1.6],[1.7,.35,-1.6],[0,-.75,-1.5]],T=[0,1,2,0,2,5,0,5,3,0,3,4];_.setAttribute("position",new qt(T.flatMap(C=>w[C]),3)),_.computeVertexNormals();let A=[];for(let C=0;C<5;C++){let N=new Zt(_,new me({color:["#ffffff","#ffe08a","#a8dcff","#ffb8cc","#c8f0b8"][C],roughness:.8,side:be}));N.scale.setScalar(1.5),N.castShadow=!0,i.add(N),A.push(N)}let I=i.rond(5,14,24,26);r.push(()=>{let C=he.value;A.forEach((N,R)=>{let[U,D,O,z]=I[R],H=C*.42+R*2;N.position.set(U+Math.cos(H)*z,D+Math.sin(C*.8+R)*4,O+Math.sin(H)*z),N.rotation.set(-Math.cos(C*.8+R)*.25,-H,-.45)})})}{let _=n.size*.49,w=190,T=n.cx,A=n.cz,I=new mt,C=bn(512,512,(D,O,z)=>{D.fillStyle=e?"#4a62a8":"#a8d8ec",D.fillRect(0,0,O,z);for(let V=0;V<4;V++)D.fillStyle=e?"#425aa0":"#b8e2f2",D.fillRect(V*128,0,64,z);let H=(V,Y,X)=>{D.beginPath();for(let G=0;G<10;G++){let Z=G/10*pt-Sn,J=G%2?X*.5:X;D.lineTo(V+Math.cos(Z)*J,Y+Math.sin(Z)*J)}D.fill()};D.fillStyle=e?"#8fa0dc":"#ffffff",H(96,110,30),H(352,110,30),H(224,366,30),H(480,366,30),D.fillStyle=e?"#6a80c4":"#ffe9a8";for(let[V,Y]of[[224,110],[480,110],[96,366],[352,366]])D.beginPath(),D.arc(V,Y,13,0,pt),D.fill()}),N=new me({map:C,roughness:.95,emissive:e?"#26347a":"#4a6a78",emissiveMap:C,emissiveIntensity:e?.35:.55});C.repeat.set(_*2/56,w/56);for(let D=0;D<4;D++){let O=D*Sn,z=new Zt(new Oe(_*2,w),N);z.position.set(T-Math.sin(O)*_,w/2-2,A-Math.cos(O)*_),z.rotation.y=O,i.add(z);let H=(V,Y,X,G,Z,J,W="paint")=>{I.add(Et(X,G,Z,.5,2),J,W,[T-Math.sin(O)*(_-Z/2)+Math.cos(O)*V,Y,A-Math.cos(O)*(_-Z/2)-Math.sin(O)*V],[0,O,0])};if(H(0,8,_*2,18,3,"#fff8ec"),H(0,18,_*2,2.4,4,"#fffdf6"),D===1){let V=bn(256,256,(X,G,Z)=>{let J=X.createLinearGradient(0,0,0,Z);if(J.addColorStop(0,e?"#0c1a4a":"#4aa8f0"),J.addColorStop(1,e?"#3a5aa8":"#d8f2ff"),X.fillStyle=J,X.fillRect(0,0,G,Z),e){X.fillStyle="#fff6c8",X.beginPath(),X.arc(170,76,34,0,pt),X.fill();for(let W=0;W<40;W++)X.fillRect(s()*G,s()*Z*.8,2,2)}else{X.fillStyle="#fff";for(let[W,$]of[[60,70],[90,62],[120,76],[170,140],[200,134],[40,170],[66,162]])X.beginPath(),X.arc(W,$,22,0,pt),X.fill();X.fillStyle="#6ab85a",X.beginPath(),X.ellipse(70,262,120,44,0,0,pt),X.ellipse(220,262,90,56,0,0,pt),X.fill()}}),Y=new Zt(new Oe(120,92),new li({map:V,color:new Vt().setScalar(e?1:1.7)}));Y.position.set(T-Math.sin(O)*(_-1),104,A-Math.cos(O)*(_-1)),Y.rotation.y=O,i.add(Y);for(let X of[-60,0,60])H(X,104,X?6:3.4,98,5,"#fffdf6");for(let X of[57,104,151])H(0,X,126,X===104?3.4:6,5,"#fffdf6");for(let X of[-1,1])for(let G=0;G<5;G++)H(X*(66+G*6.5),98,7,128,6+G%2*3,e?"#8a4a78":"#ff9cb0","matte");H(0,163,210,3,9,"#e2b378","wood")}if(D===3){H(0,62,170,124,2,"#c98f4e","wood");for(let V of[-85,85])H(V,62,5,126,24,"#e2b378","wood");for(let V of[2,42,82,124])H(0,V,172,5,25,"#e2b378","wood");for(let V=0;V<3;V++){let Y=-80;for(;Y<74;){let X=5+s()*7,G=20+s()*12;s()<.88?H(Y+X/2,5+V*40+G/2,X*.94,G,16,Ge(s,_i.concat("#fff3dc","#3a7f86"))):Y+=8,Y+=X}}}if(D===0){let V=new mt;V.add(Et(150,14,92,2,2),"#e2b378","wood",[0,30,0]),V.add(Et(146,18,88,7,4),"#fff8f0","matte",[0,44,0]),V.add(Et(112,20,94,9,4),e?"#3f5fc0":"#4fb0e0","matte",[18,46,0]),V.add(Et(22,21,95,9,4),"#fff3c8","matte",[-40,47,0]),V.add(Et(28,16,60,8,5),"#ffffff","matte",[-58,60,0],[0,0,.15]);for(let X of[-76,76])V.add(Et(7,X<0?92:60,96,3,3),"#c98f4e","wood",[X,X<0?46:30,0]);let Y=i.mesh(V,!1);Y.position.set(T-40,0,A-_+52),i.add(Y)}if(D===2){H(-70,24,90,46,50,"#f0483a","wood"),H(-70,50,96,8,54,"#ffc22e","wood");for(let X of[-100,-40])H(X,24,8,47,51,"#2f9be8","wood");let V=T+70,Y=A+_-34;I.add(st(16,18,4,30),"#fff8ec","paint",[V,2,Y]),I.add(st(2,2,120,12),"#ffc22e","paint",[V,62,Y]),I.add(st(20,32,34,34,!0),e?"#ffdf9a":"#ffe9a8",e?"glow":"matte",[V,128,Y])}}let R=new Zt(new Oe(_*2,_*2).rotateX(Sn),new me({color:e?"#3a4a86":"#fff6e4",roughness:1,emissive:e?"#1a2450":"#c8b890",emissiveIntensity:.5}));R.position.set(T,w-2,A),i.add(R);for(let D=0;D<9;D++){let O=T+Math.cos(D*2.4)*(50+D*17),z=A+Math.sin(D*2.4)*(50+D*17),H=70+D*29%50;if(I.add(st(.18,.18,w-H,4),"#ffffff","matte",[O,(w+H)/2,z]),D%3===0)I.add(F(22),_i[D%6],"paint",[O,H,z],[0,0,0],6.5),I.add(It(10,.9,40),"#ffe9a8","paint",[O,H,z],[1.25,.3,0]);else{let V=new ri;for(let X=0;X<10;X++){let G=X/10*pt+Sn,Z=X%2?3.8:7.6;V[X?"lineTo":"moveTo"](Math.cos(G)*Z,Math.sin(G)*Z)}let Y=new fi(V,{depth:1.6,bevelEnabled:!0,bevelSize:.7,bevelThickness:.7,bevelSegments:2});I.add(Y,"#ffd25a",e?"glow":"paint",[O,H,z],[0,D,0],e?[.9,.9,.9]:[1,1,1])}}let U=i.mesh(I,!1);i.add(U)}if(e){let _=new mt;_.add(st(.12,.17,4,8),"#fff3dc","paint",[0,1.9,0]),_.add(Eh(16),"#ffffff","glow",[0,3.9,0],[0,0,0],[1.1,.85,1.1]),_.add(st(.42,.5,.7,12),"#fff3dc","paint",[0,3.7,0]);let w=["#ffb03a","#ff6a8a","#5ad0ff","#8de05a","#b08cff"];for(let T=18,A=0;T<n.L-8;T+=20,A++){if(i.bridge(T)||i.inLog(T))continue;let I=A%2?1:-1,C=i.place(T,I*(n.hw+4.6));i.put("pad",C.x,C.y,C.z,1,0,w[A%5])}i.flush("pad",_,{tint:["glow"]});for(let[T,A]of[[.16,30],[.45,-28],[.66,32]]){let I=i.spot(T,A,6),C=new mt;C.add(st(3,3.4,1.2,26),"#fff8ec","paint",[0,.6,0]),C.add(st(1.5,2,5,20),"#fff3d0","paint",[0,3.5,0]),C.add(Eh(30),"#ff8a5a","glow",[0,5.6,0],[0,0,0],[5,3.9,5]);for(let N=0;N<9;N++){let R=N*2.4,U=.35+N%3*.3;C.add(F(12),"#fff6d8","glow",[Math.cos(R)*5*Math.cos(U),5.6+3.9*Math.sin(U),Math.sin(R)*5*Math.cos(U)],[0,0,0],.62)}c(I,C,1)}i.motes({n:170,col:"#ffe9a0",size:.13,k:.8})}else i.motes({n:110,col:"#fff3d0",size:.07,k:.45});return i.done()}var No=(n,t)=>new Ue({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+n}),hf=class{constructor(t){let e=this.r=new tf({canvas:t,antialias:!1,alpha:!!globalThis.ALPHA,powerPreference:"high-performance",stencil:!1});e.shadowMap.enabled=!0,e.shadowMap.type=Er,e.toneMapping=Ai,e.info.autoReset=!1,this.q=new Zt(new Oe(2,2)),this.q.frustumCulled=!1,this.qs=new es,this.qs.add(this.q),this.qc=new wr,this.scale=1,this.boost=0;let i=()=>({t:{value:null},p:{value:new vt}});this.pre=No("uniform sampler2D t;uniform vec2 p;vec3 g(vec2 o){vec3 c=min(texture2D(t,v+o*p).rgb,vec3(12.));return c/(1.+max(c.r,max(c.g,c.b))*.25);}void main(){vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.5,l),1.);}",i()),this.dn=No("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+vec2(-1.,-1.)*p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+p).rgb;gl_FragColor=vec4(c/8.,1.);}",i()),this.upm=No("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v+vec2(-2.,0.)*p).rgb+texture2D(t,v+vec2(2.,0.)*p).rgb+texture2D(t,v+vec2(0.,2.)*p).rgb+texture2D(t,v+vec2(0.,-2.)*p).rgb+2.*(texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v-p).rgb);gl_FragColor=vec4(c/12.,1.);}",i()),this.upm.blending=yn,this.upm.transparent=!0,this.fin=No(`uniform sampler2D t,b;uniform float ex,bl,bo,sat,asp,fade;
  vec3 aces(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 d=v-vec2(.5,.45);vec3 c=texture2D(t,v).rgb;float r=dot(d,d);if(bo>.01){float w=smoothstep(.03,.3,r)*bo;vec3 s=c;for(int i=1;i<7;i++)s+=texture2D(t,v-d*w*.012*float(i)).rgb;c=s/7.;}
  c+=texture2D(b,v).rgb*bl;c=aces(c*ex);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,sat),0.);c*=1.-smoothstep(.16,.62,r)*.34;c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c*fade,1.);}`,{t:{value:null},b:{value:null},ex:{value:1},bl:{value:.4},bo:{value:0},sat:{value:1.1},asp:{value:1},fade:{value:1}})}size(t,e,i){this.w=t,this.h=e,this.dpr=i,this.r.setPixelRatio(1),this.r.setSize(Math.round(t*i),Math.round(e*i),!1),this.alloc()}alloc(){let t=Math.max(2,Math.round(this.w*this.dpr*this.scale)),e=Math.max(2,Math.round(this.h*this.dpr*this.scale));this.rt&&this.rt.dispose(),(this.mips||[]).forEach(r=>r.dispose()),this.rt=new Cn(t,e,{type:kn,samples:this.scale<.6?2:4}),this.mips=[];let i=t,s=e;for(let r=0;r<5;r++)i=Math.max(2,i>>1),s=Math.max(2,s>>1),this.mips.push(new Cn(i,s,{type:kn,depthBuffer:!1}))}setScale(t){this.scale=t,this.alloc()}pass(t,e,i,s=!0){t.uniforms.p&&(t.uniforms.t.value=e.texture,t.uniforms.p.value.set(1/e.width,1/e.height)),this.q.material=t,this.r.setRenderTarget(i);let r=this.r.autoClear;this.r.autoClear=s,this.r.render(this.qs,this.qc),this.r.autoClear=r}render(t,e){let i=this.r,s=this.mips;i.info.reset(),i.setRenderTarget(this.rt),i.render(t,e),this.stats={calls:i.info.render.calls,tris:i.info.render.triangles},this.post(this.rt)}post(t){let e=this.r,i=this.mips;this.pass(this.pre,t,i[0]);for(let r=1;r<5;r++)this.pass(this.dn,i[r-1],i[r]);for(let r=4;r>0;r--)this.pass(this.upm,i[r],i[r-1],!1);let s=this.fin.uniforms;s.t.value=t.texture,s.b.value=i[0].texture,s.bo.value=this.boost,this.q.material=this.fin,e.setRenderTarget(null),e.render(this.qs,this.qc)}duo(t,e){let i=this.r,s=this.rt.width,r=this.rt.height,a=Math.ceil(s/2);(!this.hf||this.hf.width!==a||this.hf.height!==r||this.fl.width!==s)&&(this.geen(),this.hf=new Cn(a,r,{type:kn,samples:this.rt.samples}),this.fl=new Cn(s,r,{type:kn,depthBuffer:!1}),this.cp=this.cp||No("uniform sampler2D t;uniform vec2 p;void main(){gl_FragColor=texture2D(t,v);}",{t:{value:null},p:{value:new vt}})),i.info.reset(),e.forEach((o,l)=>{o.pre(),i.setRenderTarget(this.hf),i.render(t,o.cam),this.fl.viewport.set(l?s-a:0,0,a,r),this.pass(this.cp,this.hf,this.fl,!1)}),this.fl.viewport.set(0,0,s,r),this.stats={calls:i.info.render.calls,tris:i.info.render.triangles},this.post(this.fl)}geen(){this.hf?.dispose(),this.fl?.dispose(),this.hf=this.fl=null}mood(t){let e=this.fin.uniforms;e.ex.value=t.exp,e.bl.value=t.bloom*.5,e.sat.value=t.sat}};var qi=[{k:"f",n:"Vacht",o:[["","Gewoon",0],["honing","Honing",0,"#f2b23c"],["hemel","Hemels\xADblauw",0,"#4fb4ee"],["roze","Roze",0,"#ff8fbd"],["mint","Mint",2,"#6fdcb0"],["paars","Paars",4,"#a06be8"],["vuur","Vuurrood",7,"#f2553a"],["sneeuw","Sneeuw\xADwit",10,"#f3f5fb"],["nacht","Nacht\xADblauw",14,"#3a4a94"],["rb","Regenboog",24,"rb"]]},{k:"h",n:"Hoed",o:[["","Niets",0],["feest","Feestmuts",0],["strik","Strik",0],["pompom","Pompom\xADmuts",1],["krans","Bloemen\xADkrans",3],["antenne","Sterren\xADantennes",5],["kok","Koksmuts",6],["ijs","IJs\xADhoorntje",8],["prop","Propeller\xADpet",11],["tover","Tovenaars\xADhoed",15],["kroon","Kroon",18],["ananas","Ananas",22]]},{k:"b",n:"Bril",o:[["","Niets",0],["zon","Zonnebril",0],["rond","Ronde bril",2],["hart","Hartjes\xADbril",6],["ster","Sterren\xADbril",9],["duik","Duikbril",13]]},{k:"n",n:"Hals",o:[["","Gewoon",0],["strikje","Strikje",0],["slinger","Bloemen\xADslinger",3],["cape","Cape",7],["medaille","Medaille",12],["parels","Parel\xADketting",17]]},{k:"c",n:"Kleur",o:[["","Gewoon",0],["rood","Rood",0,"#ec3f38"],["blauw","Blauw",0,"#2f74ea"],["groen","Groen",0,"#45b944"],["geel","Geel",0,"#ffcc2e"],["roze","Roze",2,"#ff7fb4"],["paars","Paars",4,"#8d55dc"],["wit","Wit",8,"#f7f8fc"],["zwart","Zwart",10,"#2c2936"],["goud","Goud",16,"#ffb92e"],["zilver","Zilver",20,"#dfe4ee"],["rb","Regenboog",28,"rb"]]},{k:"p",n:"Patroon",o:[["","Effen",0],["streep","Strepen",0],["stip","Stippen",0],["golf","Golven",3],["ruit","Ruitjes",5],["flits","Bliksem",8],["hart","Hartjes",10],["ster","Sterren",13],["vlam","Vlammen",17]]}],Iy=qi[5].o.map(n=>n[0]),cs=(n,t)=>{let e=qi.find(i=>i.k===n).o;return e.find(i=>i[0]===t)||e[0]},Lr=n=>n?qi.map(t=>n[t.k]||"").join("|").replace(/^\|+$/,""):"",Ly=new Vt,Dy=(n,t,e,i)=>i.copy(Ly.setHSL(((e*.35+t*.55)%1+1)%1,.85,.6));function Ny(n,t,e,i){let s=n.c||"",r=s==="goud"||s==="zilver",a=new jn({vertexColors:!0,roughness:r?.24:.32,metalness:s==="zilver"?.7:r?1:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}),o=new Vt(i),l=o.r*.3+o.g*.6+o.b*.1,f=new Vt(n.p==="vlam"&&s!=="geel"&&s!=="goud"?"#ffc22e":s==="rb"?"#ffffff":l>.5?s==="geel"||s==="goud"?"#d8332e":"#3f6fe0":s==="zwart"?"#ffc22e":"#fff6df");return a.onBeforeCompile=h=>{Object.assign(h.uniforms,{uPt:{value:Math.max(0,Iy.indexOf(n.p||""))},uAx:{value:t},uCy:{value:e},uRb:{value:s==="rb"?1:0},uC2:{value:f}}),h.vertexShader=`varying vec3 oP;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),h.fragmentShader=`varying vec3 oP;uniform float uPt,uAx,uCy,uRb;uniform vec3 uC2;
float aa(float d){float w=min(fwidth(d),.1)+1e-4;return smoothstep(-w,w,d);}
vec2 cel(vec2 q){q.x+=.5*mod(floor(q.y),2.);return fract(q)-.5;}
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
 diffuseColor.rgb=mix(diffuseColor.rgb,uC2,m);}`)},a.customProgramCacheKey=()=>"skin1",a}var gn="paint",Xe="matte",J0={feest(n){n.add(ee(.27,.6,24),"#2fb5e0",gn,[0,.28,0]);for(let t=0;t<14;t++){let e=.06+t%4*.115,i=t*2.4,s=.27*(1-e/.6)+.012;n.add(F(8),["#ffd23c","#ff5d8f","#ffffff"][t%3],gn,[Math.cos(i)*s,e,Math.sin(i)*s],[0,0,0],.036)}n.add(It(.265,.045,26),"#ffd23c",Xe,[0,0,0],[Math.PI/2,0,0]);for(let t=0;t<9;t++)n.add(F(8),"#ff5d8f",Xe,[Math.cos(t*2.4)*.06,.6+Math.sin(t*1.7)*.05,Math.sin(t*2.4)*.06],[0,0,0],.062)},strik(n){for(let t of[-1,1])n.add(F(18),"#ff4f8b",gn,[t*.23,.12,0],[0,0,t*.35],[.23,.17,.1]),n.add(F(12),"#d92f6c",gn,[t*.17,.11,.05],[0,0,t*.35],[.1,.05,.07]);n.add(F(14),"#ffd23c",gn,[0,.11,.03],[0,0,0],[.09,.11,.1])},pompom(n){n.add(new pn(1,22,12,0,pt,0,1.6),"#12a391",Xe,[0,.02,0],[0,0,0],[.35,.4,.35]);for(let t of[.14,.26])n.add(It(Math.sqrt(1-Math.pow((t-.02)/.4,2))*.35,.026,26),"#fff3da",Xe,[0,t,0],[Math.PI/2,0,0]);n.add(It(.33,.075,26),"#0d7f72",Xe,[0,.02,0],[Math.PI/2,0,0]);for(let t=0;t<14;t++){let e=t*2.4,i=1-t/6.5,s=Math.sqrt(Math.max(0,1-i*i));n.add(F(8),"#fff3da",Xe,[Math.cos(e)*s*.085,.5+i*.085,Math.sin(e)*s*.085],[0,0,0],.06)}},krans(n){n.add(It(.33,.035,28),"#4f9a34",Xe,[0,.03,0],[Math.PI/2,0,0]);for(let t=0;t<9;t++){let e=t/9*pt,i=Math.cos(e)*.34,s=Math.sin(e)*.34,r=["#ff5d8f","#fff6df","#ffb02e"][t%3];for(let a=0;a<5;a++){let o=a/5*pt;n.add(F(8),r,Xe,[i+Math.cos(o)*.055,.07,s+Math.sin(o)*.055],[0,0,0],[.045,.03,.045])}n.add(F(8),t%3===2?"#8a3d12":"#ffd23c",Xe,[i,.09,s],[0,0,0],.033),n.add(F(8),"#6dbb45",Xe,[Math.cos(e+.35)*.35,.03,Math.sin(e+.35)*.35],[0,-e,.4],[.07,.02,.04])}},antenne(n){n.add(It(.3,.035,24,Math.PI),"#8d55dc",gn,[0,-.12,0],[0,0,0]);for(let t of[-1,1]){let e=[];for(let s=0;s<=30;s++){let r=s*1.25;e.push([t*(.14+s*.006)+Math.cos(r)*.03,.13+s*.0125,Math.sin(r)*.03])}n.add(Ft(e,.014,60,6),"#e9ecf2","metal");let i=new ri;for(let s=0;s<10;s++){let r=s/10*pt,a=s%2?.065:.14;i[s?"lineTo":"moveTo"](Math.sin(r)*a,Math.cos(r)*a)}n.add(new fi(i,{depth:.05,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2}),"#ffcb2e",gn,[t*.33,.62,-.025],[0,0,-t*.2])}},kok(n){n.add(st(.27,.25,.26,24),"#ffffff",Xe,[0,.12,0],[0,0,0],1,(t,e,i)=>.9+.1*Math.abs(Math.sin(Math.atan2(i,t)*9)));for(let t=0;t<7;t++){let e=t/7*pt;n.add(F(14),"#ffffff",Xe,[Math.cos(e)*.2,.36,Math.sin(e)*.2],[0,0,0],[.19,.16,.19])}n.add(F(16),"#ffffff",Xe,[0,.45,0],[0,0,0],[.25,.17,.25]),n.add(It(.262,.022,26),"#ff6a3a",gn,[0,.05,0],[Math.PI/2,0,0])},ijs(n){for(let[t,e,i,s,r]of[[0,.13,0,.29,"#ffb3cf"],[0,.12,0,.27,"#ff9ac0"]])n.add(F(20),r,Xe,[t,e,i],[0,0,0],[s,s*.8,s]);for(let t=0;t<9;t++){let e=t/9*pt;n.add(F(10),"#ffb3cf",Xe,[Math.cos(e)*.25,.02+t%3*.02,Math.sin(e)*.25],[0,0,0],[.09,.07+t%2*.04,.09])}n.add(ee(.23,.56,20),"#e0a04e",Xe,[0,.56,0],[0,0,0],1,(t,e,i)=>{let s=Math.atan2(i,t)*3;return .8+.3*Math.abs(Math.sin(s+e*12))});for(let t=0;t<10;t++)n.add(qe(.014,.05,6),["#2fb5e0","#ffd23c","#ffffff","#5fd13e"][t%4],gn,[Math.cos(t*2.4)*.26,.16+t%3*.03,Math.sin(t*2.4)*.26],[t,t*2,0])},prop(n){let t=["#ffcc2e","#2f74ea","#45b944","#ff7fb4"];for(let e=0;e<8;e++)n.add(new pn(1,5,12,e/8*pt,pt/8,0,1.58),t[e%4],gn,[0,0,0],[0,0,0],[.34,.34,.34]);n.add(F(16),"#2f74ea",gn,[0,.02,.3],[.12,0,0],[.25,.025,.2]),n.add(st(.02,.02,.16,8),"#c9ccd6","metal",[0,.4,0]);for(let e of[-1,1])n.add(F(12),e>0?"#ffcc2e":"#ec3f38",gn,[e*.17,.48,0],[e*.5,0,0],[.18,.02,.065]);n.add(F(10),"#ffffff",gn,[0,.48,0],[0,0,0],.045)},tover(n){n.add(st(.5,.5,.035,30),"#4a35a8",Xe,[0,0,0]),n.add(It(.5,.022,30),"#ffcf3c","metal",[0,0,0],[Math.PI/2,0,0]);for(let[t,e,i,s,r,a]of[[.14,.27,.21,0,0,0],[.36,.215,.13,.01,-.02,-.08],[.55,.135,.06,.03,-.05,-.22]])n.add(st(i,e,.25,20),"#5a42c8",Xe,[s,t,r],[a,0,0]);n.add(ee(.062,.24,12),"#5a42c8",Xe,[.05,.74,-.12],[-.75,0,0]),n.add(It(.275,.035,26),"#ffcf3c","metal",[0,.06,0],[Math.PI/2,0,0]);for(let[t,e,i]of[[1.2,.2,.255],[2.4,.3,.215],[.2,.34,.2],[4,.22,.25],[5.2,.36,.19],[1.7,.48,.155]])n.add(F(8),"#ffe15a","glow",[Math.cos(t)*i,e,Math.sin(t)*i],[0,0,0],.022)},kroon(n){n.add(st(.29,.27,.16,26,!0),"#ffc02e","metal",[0,.06,0]),n.add(st(.27,.25,.16,26,!0).scale(-1,1,1),"#e09a1c",gn,[0,.06,0]);for(let t=0;t<8;t++){let e=t/8*pt;n.add(ee(.085,.24,4),"#ffc02e","metal",[Math.cos(e)*.28,.23,Math.sin(e)*.28],[0,-e+Math.PI/4,0],[1,1,1]),n.add(F(10),"#ffe9b0","metal",[Math.cos(e)*.28,.37,Math.sin(e)*.28],[0,0,0],.036),n.add(F(10),["#ec2f5a","#2f8bea","#3cc06a"][t%3],gn,[Math.cos(e+.39)*.292,.06,Math.sin(e+.39)*.292],[0,0,0],.045)}n.add(It(.285,.03,28),"#ffd86a","metal",[0,-.02,0],[Math.PI/2,0,0]),n.add(F(16),"#b02a5c",Xe,[0,.06,0],[0,0,0],[.25,.16,.25])},ananas(n){n.add(F(22),"#ffb52e",Xe,[0,.27,0],[0,0,0],[.27,.34,.27]);for(let t=0;t<5;t++)for(let e=0;e<9;e++){let i=-.7+t*.34,s=Math.sqrt(1-i*i),r=(e+t%2*.5)/9*pt;n.add(F(6),"#d9831c",Xe,[Math.cos(r)*s*.272,.27+i*.342,Math.sin(r)*s*.272],[0,0,0],.034)}for(let t=0;t<13;t++){let e=t*2.4,i=.34-t*.012,s=.95-t*.07;n.add(ee(.05,i,6),t%2?"#4fa83a":"#3b8a34",Xe,[Math.cos(e)*Math.sin(s)*i*.5,.58+Math.cos(s)*i*.5,Math.sin(e)*Math.sin(s)*i*.5],new Te().setFromUnitVectors(new k(0,1,0),new k(Math.cos(e)*Math.sin(s),Math.cos(s),Math.sin(e)*Math.sin(s))),[1,1,1])}}},Uy={plons:[.77,-.04,1],sloom:[.79,-.06,1.02],kwebbel:[.78,-.06,.98],klieder:[.69,-.08,.86],boing:[.72,-.1,.82],vlek:[.77,-.05,.9],tuut:[.8,-.05,.95],prik:[.84,-.06,1],glij:[.8,-.06,.96],glinster:[.83,-.06,.86]},j0=(n,t,e)=>new se().compose(new k(...n),new Te().setFromEuler(new un(...t)),new k(e,e,e));function Fy(n,t,e,i){if(!J0[e])return;let s=Uy[t];n.xf=i?j0([0,1.12,t==="kwebbel"?.22:.03],[-.03,0,-.07],.95):j0([0,s[0],s[1]],[-.08,0,-.09],s[2]),J0[e](n),n.xf=null}var K0={plons:[.2,.47,.35,.125,0],sloom:[.18,.39,.43,.115,0],kwebbel:[.29,.48,.3,.125,.42],klieder:[.37,.53,.27,.165,.36],boing:[.335,.61,.175,.185,.2],vlek:[.2,.46,.37,.125,0],tuut:[.2,.5,.35,.12,0],prik:[.17,.42,.38,.115,0],glij:[.19,.47,.38,.12,0],glinster:[.24,.49,.32,.13,.15]},Oy=(n,t)=>{let e=new ri;if(t==="hart"){let s=n*1.28;e.moveTo(0,-s*1.15),e.bezierCurveTo(-s*1.6,-s*.1,-s*1.05,s*1.25,0,s*.55),e.bezierCurveTo(s*1.05,s*1.25,s*1.6,-s*.1,0,-s*1.15)}else if(t==="ster")for(let s=0;s<10;s++){let r=s/10*pt,a=s%2?n*1.16:n*1.3+Math.min(n*.75,.1);e[s?"lineTo":"moveTo"](Math.sin(r)*a,Math.cos(r)*a)}else e.absarc(0,0,n*1.25,0,pt);let i=new Mr;return i.absarc(0,0,n*.88,0,pt,!0),e.holes.push(i),new fi(e,{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:14})};function zy(n,t,e){let i=K0[t]||K0.plons;if(!e)return;let[s,r,a,o,l]=i,f={zon:"#1b1320",rond:"#e8b53a",hart:"#ff3f7f",ster:"#ffc02e",duik:"#ff8a2e"}[e],h=o*1.12,p=o+.045,x=e==="rond"?"metal":gn;for(let m of[-1,1]){let u=[m*s+Math.sin(m*l)*p,r+.01,a+Math.cos(l)*p],g=[0,m*l,0];if(e==="zon"){let S=(b,E)=>{let M=new ri,v=h*b*1.25,_=h*b;return M.moveTo(-v,_*.75),M.quadraticCurveTo(-v,_*.95,-v*.7,_*.95),M.lineTo(v*.7,_*.95),M.quadraticCurveTo(v,_*.95,v,_*.75),M.quadraticCurveTo(v*.95,-_,0,-_),M.quadraticCurveTo(-v*.95,-_,-v,_*.75),new fi(M,{depth:E,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:2})};n.add(S(1.02,.03),f,gn,[u[0],u[1],u[2]-.02],g),n.add(S(.8,.01),"#3c4f86",gn,[u[0]+Math.sin(m*l)*.015,u[1],u[2]+.015],g)}else e==="rond"?n.add(It(h*1.15,.028,30),f,x,u,g):e==="duik"?(n.add(It(h*1.2,.065,26),f,Xe,u,g),n.add(It(h*1.05,.03,26),"#3fd0e8",gn,[u[0],u[1],u[2]+.04],g)):n.add(Oy(h,e),f,gn,[u[0],u[1]-(e==="hart"?.01:0),u[2]-.02],g);let y=m*(Math.abs(u[0])+h*1.15*Math.cos(l));n.add(Ft([[y,r+.01,u[2]-Math.sin(l)*h],[m*Math.max(.47,Math.abs(y)*.98),r+.03,a*.45],[m*.46,r+.02,-.1]],e==="duik"?.03:.018,10,6),e==="duik"?"#26222a":f,x)}let c=s+Math.sin(l)*p-h*1.1,d=a+Math.cos(l)*p;n.add(Ft([[-c,r+.02,d+Math.sin(l)*h],[0,r+.05,d+Math.sin(l)*h*1.4+.01],[c,r+.02,d+Math.sin(l)*h]],e==="duik"?.035:.02,8,6),f,x)}function By(n,t){if(t==="strikje"){n.add(It(.3,.035,24),"#8c1f33",Xe,[0,.63,0],[Math.PI/2,0,0]);for(let e of[-1,1])n.add(ee(.15,.24,14),"#e8324f",gn,[e*.13,.6,.35],[0,0,e*Math.PI/2],[1,1,.5]);n.add(F(12),"#ffd23c",gn,[0,.6,.37],[0,0,0],.065)}else if(t==="slinger")for(let e=0;e<13;e++){let i=e/13*pt,s=Math.sin(i)*.37,r=Math.cos(i)*.35+.03,a=.55-Math.cos(i)*.1,o=["#ff5d8f","#ffd23c","#8d55dc","#fff6df"][e%4];for(let l=0;l<5;l++)n.add(F(7),o,Xe,[s+Math.cos(l*1.257)*.06,a+Math.sin(l*1.257)*.06,r],[0,0,0],[.05,.05,.035]);n.add(F(7),e%4===1?"#ff8a2e":"#ffd23c",Xe,[s*1.1,a,r*1.1],[0,0,0],.035)}else if(t==="cape"){let e=new Oe(1,1,14,12),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s)*2,a=.5-i.getY(s);i.setXYZ(s,r*(.24+.42*a),.67+.3*Math.sin(a*2.1)-.12*a*a+Math.cos(r*8)*.045*a,-.16-1.15*a+Math.abs(r)*.16*(1-a))}e.computeVertexNormals(),n.add(e,"#e02f4c","two"),n.add(It(.29,.055,24),"#e02f4c",Xe,[0,.64,0],[Math.PI/2,0,0]),n.add(F(12),"#ffc02e","metal",[0,.61,.33],[0,0,0],.075)}else if(t==="medaille"){for(let e of[-1,1])n.add(Ft([[e*.24,.66,-.1],[e*.25,.58,.2],[e*.12,.42,.37],[0,.3,.41]],.035,12,6),e>0?"#2f74ea":"#ec3f38",Xe);n.add(st(.14,.14,.05,26),"#ffc02e","metal",[0,.2,.43],[Math.PI/2-.1,0,0]),n.add(It(.14,.025,26),"#ffe08a","metal",[0,.2,.44],[-.1,0,0]),n.add(F(10),"#fff2b8","metal",[0,.2,.455],[0,0,0],[.06,.06,.03])}else if(t==="parels")for(let e=0;e<20;e++){let i=e/20*pt,s=e===0;n.add(F(12),s?"#ff9ac0":"#fdf6ee",gn,[Math.sin(i)*.34,.56-Math.cos(i)*.1-(s?.03:0),Math.cos(i)*.33+.04],[0,0,0],s?.085:.056)}}var Q0={plons:{"#8a5a3a":1,"#6e4429":.74,"#5d3822":.62},sloom:{"#a98f6c":1,"#5b4331":.55},kwebbel:{"#26222e":1},klieder:{"#4cc76a":1,"#35a653":.78,"#62d67c":1.12,"#2a7a40":.5,"#23663a":.45},boing:{"#5fd13e":1,"#2c7a2a":.5,"#23662a":.45},vlek:{"#f5a63a":1},tuut:{"#8fa6cc":1,"#7389b0":.8},prik:{"#5a4030":1},glij:{"#2c3a66":1},glinster:{"#fbf6ff":1}};function tm(n,t,e,i,s){let r=t&&cs("f",t.f),a=r&&r[3];if(a){let o={};for(let l in Q0[n]){let f=Q0[n][l];if(a==="rb")o[l]=(h,p,x,c)=>Dy(h,p,x,c).multiplyScalar(f);else{let h=new Vt(a).multiplyScalar(f);o[l]=(p,x,c,d)=>d.copy(h)}}e.sub=i.sub=o}e.neck=t&&cs("n",t.n)[0],i.hat=t&&cs("h",t.h)[0]}function em(n,t,e,i,s){e.sub=i.sub=null,t&&(By(e,cs("n",t.n)[0]),zy(i,n,cs("b",t.b)[0]),Fy(i,n,cs("h",t.h)[0],s))}var ky={plons:["#fdfdff"],sloom:["#8a5f3a"],kwebbel:["#d79a4a","#b97a34"],klieder:["#b45be0"],boing:["#ff5d8f","#ff85ab"],vlek:["#d8432f"],tuut:["#8f4a2c"],prik:["#35b8ae"],glij:["#8fd4f8","#b8e6ff"],glinster:["#fdf7ff","#ffdff0"]};function nm(n,t,e,i,s){let r=e&&cs("c",e.c)[3],a=e&&cs("p",e.p)[0];if(!r&&!a)return t;let o=s?[t]:ky[n],l=r==="rb"?"#ffffff":r||o[0];i.skin={},o.forEach((h,p)=>{let x=new Vt(r?l:h);r&&p&&x.multiplyScalar(.82),i.skin[h]="#"+x.getHexString()});let f=s||n==="sloom";return i.sm=Ny({c:r?e.c:"",p:a},f?0:1,s==="duik"?.78:s?.72:.66,l),r&&r!=="rb"?l:t}var Ye=[{id:"plons",name:"Plons",what:"de rivierotter",kart:"de Badkuip",col:"#2fb5e0"},{id:"sloom",name:"Sloom",what:"de luiaard met haast",kart:"de Boomstam",col:"#8ac63f"},{id:"kwebbel",name:"Kwebbel",what:"de toekan",kart:"de Fruitmand",col:"#ffb02e"},{id:"klieder",name:"Klieder",what:"de kameleon",kart:"de Verfpot",col:"#b45be0"},{id:"boing",name:"Boing",what:"de boomkikker",kart:"de Bloemkelk",col:"#ff5d8f"},{id:"vlek",name:"Vlek",what:"de jaguar",kart:"de Trommel",col:"#ff6a3a"},{id:"tuut",name:"Tuut",what:"het olifantje",kart:"de Grammofoon",col:"#6f9be8",z:6},{id:"prik",name:"Prik",what:"de egel",kart:"de Theepot",col:"#2fc0b0",z:14},{id:"glij",name:"Glij",what:"de pingu\xEFn",kart:"het IJsblok",col:"#7fc8f8",z:22},{id:"glinster",name:"Glinster",what:"de eenhoorn",kart:"de Wolk",col:"#d07af0",z:32}],Nr="#1b1320";function fs(n,t,e,i,s,r,a=[0,0,1]){n.add(F(16),"#ffffff","paint",[t,e,i],[0,0,0],s);let o=Math.hypot(...a),l=a.map(h=>h/o),f=(h,p,x,c=[0,0])=>n.add(F(14),x,"paint",[t+l[0]*s*h+c[0]*s,e+l[1]*s*h+c[1]*s,i+l[2]*s*h],[0,0,0],s*p);f(.42,.68,r),f(.66,.47,Nr),n.add(F(8),"#ffffff","glow",[t+l[0]*s*1.05+s*.2,e+l[1]*s*1.02+s*.28,i+l[2]*s*1.02],[0,0,0],s*.15)}var tr=(n,t,e,i=.3)=>{n.neck||n.add(It(i,.085,20),e,"matte",[0,t,0],[Math.PI/2,0,0])},Dr=(n,t,e,i=.38,s=.34)=>{for(let r of[-1,1])n.add(Ft([[r*s,i,0],[r*(s+.13),i-.16,.28],[r*.2,i-.1,.55]],.095,8,8),t,"matte"),n.add(F(12),e,"matte",[r*.2,i-.09,.57],[0,0,0],.125)},Hy=(n,t,e,i,s=.5,r=.2)=>{n.add(It(s,.05,28),"#3a2a24","matte",[0,t,0],[Math.PI/2-.12,0,0]);for(let a of[-1,1])n.add(st(.16,.17,.12,18),i,"metal",[a*r,t+.06,e],[Math.PI/2-.3,0,0]),n.add(F(14),"#8fe6ff","paint",[a*r,t+.08,e+.05],[-.3,0,0],[.13,.13,.05])},Gy={plons(n,t){let e="#8a5a3a",i="#e9cfa6";n.add(qe(.33,.4,16),e,"matte",[0,.28,0]),n.add(F(16),i,"matte",[0,.28,.12],[0,0,0],[.26,.36,.25]),Dr(n,e,"#6e4429"),tr(n,.64,"#ffcf3c"),n.add(Ft([[0,.1,-.25],[.08,.35,-.48],[.25,.8,-.55]],.1,8,8),e,"matte"),t.add(F(24),e,"matte",[0,.36,0],[0,0,0],[.5,.44,.46]),t.add(F(18),i,"matte",[0,.24,.22],[0,0,0],[.36,.27,.3]);for(let s of[-1,1]){t.add(F(14),i,"matte",[s*.13,.25,.44],[0,0,0],[.17,.13,.13]),t.add(F(12),e,"matte",[s*.42,.68,-.05],[0,0,0],.13),t.add(F(10),"#5d3822","matte",[s*.43,.69,.04],[0,0,0],.08),fs(t,s*.2,.47,.35,.125,"#5b3a1e");for(let r of[-1,0,1])t.add(st(.008,.004,.34,4),"#fff6e6","matte",[s*.4,.24+r*.05,.45],[0,0,Math.PI/2+s*r*.2])}t.add(F(12),Nr,"paint",[0,.33,.55],[0,0,0],[.09,.065,.06]),t.add(Ft([[-.1,.17,.5],[0,.13,.53],[.1,.17,.5]],.014,6,5),"#5d2b20","matte"),t.hat||Hy(t,.7,.42,"#ffb52e",.415,.17)},sloom(n,t){let e="#a98f6c",i="#f3e2bf",s="#5b4331";n.add(qe(.35,.36,16),e,"matte",[0,.28,0]),n.add(F(16),i,"matte",[0,.28,.13],[0,0,0],[.26,.34,.26]),Dr(n,e,s,.4,.36);for(let r of[-1,1])for(let a of[-1,0,1])n.add(ee(.03,.16,6),"#fff3da","paint",[r*.2+a*.05,.3,.7],[Math.PI/2+.5,0,0]);tr(n,.63,"#ff6a4d"),t.add(F(24),e,"matte",[0,.36,-.02],[0,0,0],[.52,.47,.46]),t.add(F(20),i,"matte",[0,.33,.16],[0,0,0],[.42,.36,.34]);for(let r of[-1,1])t.add(F(14),s,"matte",[r*.23,.35,.38],[0,0,r*.55],[.19,.115,.12]),fs(t,r*.18,.39,.43,.105,"#4a2f1c"),t.add(Ft([[r*.28,.52,.44],[r*.18,.55,.47],[r*.09,.53,.47]],.02,6,5),s,"matte");if(t.add(F(12),Nr,"paint",[0,.27,.5],[0,0,0],[.1,.07,.06]),t.add(Ft([[-.17,.17,.45],[0,.09,.49],[.17,.17,.45]],.018,8,5),"#5d2b20","matte"),!t.hat)for(let r=0;r<7;r++)t.add(ee(.07,.3,6),r%2?"#8fbf4a":e,"matte",[(r-3)*.07,.82,-.05-Math.abs(r-3)*.02],[-.3,0,-(r-3)*.22]);t.add(It(.5,.06,28),"#e8432f","matte",[0,.6,-.02],[Math.PI/2-.18,0,0]),t.add(F(8),"#e8432f","matte",[-.5,.55,-.12],[0,0,0],.1)},kwebbel(n,t){let e="#26222e",i="#fff7e6";n.add(qe(.34,.36,16),e,"paint",[0,.28,0]),n.add(F(16),i,"matte",[0,.4,.13],[0,0,0],[.25,.3,.25]);for(let r of[-1,1])n.add(F(14),e,"matte",[r*.36,.3,.18],[-.7,0,r*.25],[.1,.34,.18]),n.add(F(10),"#2f7de0","matte",[r*.33,.24,.45],[0,0,0],.12);for(let r of[-1,0,1])n.add(Et(.12,.04,.55,.02,1),r?e:"#e8432f","matte",[r*.12,.1,-.5],[.45,r*.2,0]);t.add(F(24),e,"paint",[0,.38,-.02],[0,0,0],[.44,.44,.43]),t.add(F(18),i,"matte",[0,.26,.13],[0,0,0],[.34,.28,.32]);let s=(r,a,o)=>t.add(F(20),a,"paint",r,[o[3]||0,0,0],o.slice(0,3));s([0,.4,.62],"#ffb02e",[.17,.2,.42,.12]),s([0,.44,.86],"#ff7a2e",[.13,.155,.24,.35]),s([0,.37,1.02],"#26222e",[.075,.09,.12,.6]),s([0,.29,.58],"#ff8f3a",[.13,.08,.33,.16]),s([0,.55,.6],"#8fd44a",[.05,.06,.3,.16]);for(let r of[-1,1])t.add(F(16),"#39c2e8","matte",[r*.25,.46,.24],[0,0,0],[.17,.19,.16]),fs(t,r*.29,.48,.3,.125,"#2b6b30",[r*.5,.05,1]);if(!t.hat)for(let r of[-1,0,1])t.add(F(8),r?"#e8432f":"#ffcf3c","matte",[r*.05,.85,-.1-Math.abs(r)*.04],[-.5,0,-r*.45],[.05,.2,.06])},klieder(n,t){let e="#4cc76a",i="#d9f2a0",s="#ffd23c";n.add(qe(.32,.38,16),e,"paint",[0,.28,0]),n.add(F(16),i,"matte",[0,.28,.11],[0,0,0],[.24,.35,.25]),Dr(n,e,"#35a653");let r=[];for(let a=0;a<26;a++){let o=a/26*pt*1.7,l=.36*(1-a/30);r.push([0,.45+Math.sin(o-1.2)*l,-.62-Math.cos(o-1.2)*l+0])}if(n.add(Ft([[0,.05,-.2],[0,.02,-.45],...r],.07,50,8),e,"paint"),tr(n,.62,"#b45be0"),t.add(F(24),e,"paint",[0,.34,0],[0,0,0],[.44,.38,.5]),t.add(F(18),e,"paint",[0,.25,.34],[0,0,0],[.31,.22,.3]),t.add(F(16),i,"matte",[0,.14,.26],[0,0,0],[.28,.14,.33]),t.hat||t.add(new pn(1,18,10),"#ff8a3c","paint",[0,.6,-.2],[-.55,0,0],[.07,.3,.34]),!t.hat)for(let a=0;a<4;a++)t.add(F(8),s,"paint",[0,.98-a*.17,-.38-a*.09+(a===0?.06:0)],[0,0,0],.07);for(let a of[-1,1])t.add(F(18),"#62d67c","paint",[a*.31,.5,.17],[0,0,0],.215),t.add(It(.15,.05,18),s,"paint",[a*.4,.53,.3],[0,a*.4,0],1),fs(t,a*.37,.53,.27,.155,"#8a3fd0",[a*.45,.1,1]),t.add(F(8),s,"paint",[a*.38,.25,.2],[0,0,0],[.05,.08,.1]),t.add(F(6),"#2a7a40","matte",[a*.08,.33,.62],[0,0,0],.022);t.add(Ft([[-.27,.2,.45],[0,.13,.64],[.27,.2,.45]],.017,10,5),"#23663a","matte")},boing(n,t){let e="#5fd13e",i="#fff3c9",s="#2c7fe0",r="#ff7a2e";n.add(F(18),e,"paint",[0,.3,0],[0,0,0],[.37,.42,.33]),n.add(F(16),i,"paint",[0,.28,.1],[0,0,0],[.28,.34,.27]);for(let a of[-1,1]){n.add(F(12),s,"paint",[a*.34,.2,.02],[0,0,0],[.08,.26,.2]),n.add(Ft([[a*.3,.42,.05],[a*.46,.25,.3],[a*.2,.28,.55]],.07,8,8),e,"paint");for(let o of[-1,0,1])n.add(F(8),r,"paint",[a*.2+o*.08,.3,.62],[0,0,0],.055)}t.add(F(24),e,"paint",[0,.3,.02],[0,0,0],[.54,.37,.44]),t.add(F(20),i,"paint",[0,.2,.1],[0,0,0],[.48,.24,.39]);for(let a of[-1,1])t.add(F(18),e,"paint",[a*.32,.58,.1],[0,0,0],.225),fs(t,a*.335,.61,.175,.185,"#ff3b2e",[a*.25,.05,1]),t.add(F(10),"#ff9db5","matte",[a*.41,.27,.33],[0,0,0],[.07,.05,.04]),t.add(F(6),"#2c7a2a","matte",[a*.06,.4,.46],[0,0,0],.02);if(t.add(Ft([[-.37,.3,.3],[-.2,.2,.45],[0,.17,.5],[.2,.2,.45],[.37,.3,.3]],.018,14,5),"#23662a","matte"),t.hat||t.add(F(16),"#ff5d8f","matte",[0,.72,-.12],[0,0,0],[.2,.11,.2]),!t.hat)for(let a=0;a<5;a++)t.add(F(10),"#ff7fa8","matte",[Math.cos(a*1.257)*.17,.74,-.12+Math.sin(a*1.257)*.17],[0,0,0],[.11,.05,.11]);t.hat||t.add(F(10),"#ffd23c","matte",[0,.82,-.12],[0,0,0],.07)},vlek(n,t){let e="#f5a63a",i="#fff3dc",s="#4a2a1c";n.add(qe(.34,.38,16),e,"matte",[0,.28,0]),n.add(F(16),i,"matte",[0,.28,.12],[0,0,0],[.25,.35,.26]),Dr(n,e,i),tr(n,.63,"#2fb5a0"),n.add(Ft([[0,.1,-.25],[.1,.1,-.6],[.3,.4,-.8],[.25,.75,-.75]],.08,12,8),e,"matte"),n.add(F(10),s,"matte",[.25,.78,-.75],[0,0,0],.11),t.add(F(24),e,"matte",[0,.36,0],[0,0,0],[.52,.45,.46]),t.add(F(14),i,"matte",[0,.15,.3],[0,0,0],[.24,.14,.2]);let r=(a,o,l,f)=>{let h=new k(a/.52,(o-.36)/.45,l/.46).normalize();t.add(F(8),s,"matte",[h.x*.52,.36+h.y*.45,h.z*.46],Vi(h.x,h.y,h.z),[f,.014,f])};for(let a of[-1,1]){t.add(F(14),i,"matte",[a*.12,.23,.42],[0,0,0],[.16,.13,.12]),t.add(F(14),e,"matte",[a*.38,.72,-.04],[0,0,0],[.17,.19,.1]),t.add(F(12),"#ff9db5","matte",[a*.38,.71,.03],[0,0,0],[.1,.12,.06]),t.add(F(12),i,"matte",[a*.2,.5,.34],[0,0,0],[.16,.17,.1]),fs(t,a*.2,.46,.37,.125,"#2f9a3c"),r(a*.45,.5,.15,.075),r(a*.48,.3,.1,.06),r(a*.3,.78,.15,.06),r(a*.42,.4,-.2,.09),r(a*.25,.65,-.35,.09);for(let o of[-1,0,1])t.add(st(.008,.004,.32,4),"#ffffff","matte",[a*.4,.22+o*.05,.43],[0,0,Math.PI/2+a*o*.2])}r(0,.9,.12,.06),r(0,.7,-.45,.09),t.add(F(12),"#e8577a","paint",[0,.31,.53],[0,0,0],[.085,.06,.055]),t.add(Ft([[-.14,.16,.47],[-.06,.13,.51],[0,.18,.53],[.06,.13,.51],[.14,.16,.47]],.015,12,5),"#5d2b20","matte")},tuut(n,t){let e="#8fa6cc",i="#7389b0",s="#ffb3c4";n.add(qe(.35,.36,16),e,"matte",[0,.28,0]),n.add(F(16),"#b9c9e4","matte",[0,.27,.12],[0,0,0],[.27,.35,.26]),Dr(n,e,i,.38,.35);for(let a of[-1,1])for(let o of[-1,0,1])n.add(F(7),"#fff3e6","paint",[a*.2+o*.055,.27,.68],[0,0,0],.032);tr(n,.63,"#ff7a3c"),n.add(Ft([[0,.1,-.3],[.05,.05,-.5],[.12,.2,-.62]],.035,8,6),e,"matte"),n.add(F(8),i,"matte",[.13,.22,-.63],[0,0,0],[.05,.08,.05]),t.add(F(24),e,"matte",[0,.38,-.01],[0,0,0],[.47,.46,.45]),t.add(F(18),e,"matte",[0,.26,.26],[0,0,0],[.27,.25,.25]);for(let a of[-1,1])t.add(F(20),e,"matte",[a*.58,.42,-.1],[0,a*-.45,a*.12],[.33,.39,.07]),t.add(F(18),s,"matte",[a*.58,.41,-.055],[0,a*-.45,a*.12],[.24,.3,.06]),fs(t,a*.2,.5,.35,.12,"#3a62b0"),t.add(ee(.045,.2,10),"#fff8ea","paint",[a*.17,.14,.48],[2.2,0,a*-.2]),t.add(F(10),s,"matte",[a*.33,.3,.34],[0,0,0],[.08,.05,.04]);let r=[[0,.3,.42],[0,.16,.6],[0,.07,.76],[0,.1,.93],[0,.26,1],[0,.4,.96]];for(let a=0;a<5;a++)t.add(Ft([r[a],r[a].map((o,l)=>(o+r[a+1][l])/2),r[a+1]],.125-a*.013,5,10),e,"matte");for(let a=1;a<5;a++)t.add(It(.12-a*.013,.014,14),i,"matte",r[a],[a<3?.9-a*.45:-.7-a*.2,0,0]);if(t.add(It(.06,.025,14),s,"matte",r[5],[1.2,0,0]),!t.hat)for(let a=0;a<5;a++)t.add(ee(.03,.22,6),i,"matte",[(a-2)*.05,.88,-.04],[-.2,0,-(a-2)*.25])},prik(n,t){let e="#5a4030",i="#f6dfb8",s="#e8c490";n.add(qe(.35,.34,16),i,"matte",[0,.27,.02]),Dr(n,i,s,.38,.34),tr(n,.63,"#7f6bff");let r=(a,o,l,f,h,p,x,c)=>{a.add(ee(.062,c,6),e,"matte",[o+h*c*.5,l+p*c*.5,f+x*c*.5],Vi(h,p,x),[1,1,1],(m,u,g)=>.75+.9*pe(Math.hypot(m-o,u-l,g-f)/c,0,1))};n.add(F(18),e,"matte",[0,.32,-.1],[0,0,0],[.39,.42,.33]);for(let a=0;a<46;a++){let o=1-2*(a+.5)/46,l=Math.sqrt(1-o*o),f=a*2.4,h=l*Math.cos(f),p=l*Math.sin(f);p>.1||r(n,h*.37,.32+o*.4,-.1+p*.31,h,o+.15,p,.2)}t.add(F(22),i,"matte",[0,.32,.06],[0,0,0],[.44,.4,.41]),t.add(F(22),e,"matte",[0,.42,-.08],[0,0,0],[.49,.46,.42]),t.add(ee(.2,.36,16),i,"matte",[0,.25,.56],[Math.PI/2,0,0]),t.add(F(12),Nr,"paint",[0,.27,.75],[0,0,0],[.075,.065,.06]);for(let a=0;a<110;a++){let o=1-2*(a+.5)/110,l=Math.sqrt(1-o*o),f=a*2.4,h=l*Math.cos(f),p=l*Math.sin(f);p>.52-Math.max(0,.3-o)*1.5||o<-.75||t.hat&&o>.72||r(t,h*.47,.42+o*.44,-.08+p*.4,h,o+.12,p-.18,.21)}for(let a of[-1,1])t.add(F(14),s,"matte",[a*.36,.64,.2],[0,a*.4,0],[.11,.12,.05]),t.add(F(10),"#ffb3a0","matte",[a*.36,.64,.24],[0,a*.4,0],[.065,.075,.03]),fs(t,a*.17,.42,.38,.115,"#5b3a1e"),t.add(F(10),"#ff9d90","matte",[a*.28,.25,.36],[0,0,0],[.08,.05,.05]);t.add(Ft([[-.11,.12,.5],[0,.08,.55],[.11,.12,.5]],.015,8,5),"#5d2b20","matte")},glij(n,t){let e="#2c3a66",i="#ffffff",s="#ff9a2e";n.add(qe(.36,.36,16),e,"paint",[0,.28,0]),n.add(F(18),i,"matte",[0,.27,.1],[0,0,0],[.3,.4,.3]);for(let r of[-1,1])n.add(F(14),e,"paint",[r*.43,.3,.14],[-.8,0,r*.35],[.07,.33,.15]),n.add(F(12),s,"paint",[r*.2,-.02,.5],[-.3,r*.2,0],[.13,.05,.19]);tr(n,.63,"#ff4f6a"),n.neck||n.add(qe(.075,.3,10),"#ff4f6a","matte",[.3,.48,-.26],[.7,0,-.5]),t.add(F(24),e,"paint",[0,.38,-.02],[0,0,0],[.47,.46,.45]);for(let r of[-1,1])t.add(F(18),i,"matte",[r*.17,.4,.16],[0,0,0],[.24,.29,.29]),fs(t,r*.19,.47,.38,.12,"#2f6fd8"),t.add(F(10),"#ffb3c8","matte",[r*.3,.28,.34],[0,0,0],[.085,.055,.05]);if(t.add(F(16),i,"matte",[0,.22,.2],[0,0,0],[.27,.18,.24]),t.add(F(16),s,"paint",[0,.32,.5],[.12,0,0],[.13,.065,.2]),t.add(F(14),"#e87a1e","paint",[0,.27,.47],[.25,0,0],[.1,.045,.15]),!t.hat)for(let r=0;r<3;r++)t.add(ee(.05,.28,7),e,"paint",[(r-1)*.06,.88,-.08-Math.abs(r-1)*.02],[-.55,0,-(r-1)*.4])},glinster(n,t){let e="#fbf6ff",i="#ffd3e6",s=["#ff8fc0","#ffc46b","#fff08a","#8fe8b0","#8fc8ff","#c79bff"];n.add(qe(.33,.38,16),e,"matte",[0,.28,0]),Dr(n,e,"#c9a0f0"),tr(n,.63,"#c07af0");let r=[[0,.1,-.28],[.05,.3,-.55],[.14,.1,-.75],[.2,-.02,-.95]];for(let a=0;a<6;a++)n.add(Ft(r.map(([o,l,f])=>[o+(a-2.5)*.055,l+Math.abs(a-2.5)*-.02,f]),.055,10,7),s[a],"matte");t.add(F(24),e,"matte",[0,.42,-.02],[0,0,0],[.44,.44,.43]),t.add(F(20),i,"matte",[0,.24,.34],[0,0,0],[.27,.2,.25]),t.add(F(16),e,"matte",[0,.36,.22],[0,0,0],[.33,.28,.28]);for(let a of[-1,1]){t.add(ee(.12,.3,12),e,"matte",[a*.28,.88,-.08],[0,0,a*-.28],[1,1,.6]),t.add(ee(.07,.2,10),i,"matte",[a*.28,.87,-.045],[0,0,a*-.28],[1,1,.5]),fs(t,a*.24,.49,.32,.13,"#8a4fe0",[a*.15,0,1]);for(let o of[0,1,2])t.add(qe(.012,.07,5),Nr,"paint",[a*(.33+o*.03),.6-o*.045,.37-o*.02],[0,0,a*(-.5-o*.35)]);t.add(F(8),"#e58fb4","matte",[a*.09,.27,.57],[0,0,0],[.03,.04,.02]),t.add(F(10),"#ff9fc8","matte",[a*.33,.3,.3],[0,0,0],[.075,.05,.05])}if(t.add(Ft([[-.11,.13,.52],[0,.09,.56],[.11,.13,.52]],.015,8,5),"#a04a78","matte"),!t.hat){t.add(ee(.085,.44,14),"#ffd65a","metal",[0,.96,.36],[.5,0,0]);for(let a=0;a<5;a++)t.add(It(.074-a*.014,.014,14),"#fff0b0","metal",[0,.82+a*.072,.285+a*.039],[Math.PI/2+.5,0,0])}for(let a=0;a<11;a++){let o=-.15+a*.27,l=.47;t.add(F(12),s[a%6],"matte",[Math.sin(a*1.9)*.07,.42+Math.cos(o)*l,-.02-Math.sin(o)*l],[o,0,0],[.15,.11,.15])}if(!t.hat)for(let[a,o,l,f]of[[.1,.86,.26,0],[-.06,.88,.25,3],[.2,.78,.3,4]])t.add(F(12),s[f],"matte",[a,o,l],[.5,0,a*-2],[.1,.09,.1])}},Vy=(n,t)=>{n.add(Et(1,.16,2.1,.07),"#3a3440","metal",[0,.3,0]);for(let e of[.82,-.78])n.add(st(.06,.06,1.5,10),"#c9ccd6","metal",[0,.36,e],[0,0,Math.PI/2]);n.add(Ft([[-.62,.34,1.1],[-.35,.34,1.36],[.35,.34,1.36],[.62,.34,1.1]],.075,14,8),"#e9ecf2","metal"),n.add(Ft([[-.6,.36,-1.08],[-.35,.36,-1.22],[.35,.36,-1.22],[.6,.36,-1.08]],.065,14,8),"#e9ecf2","metal");for(let e of[-1,1])n.add(Ft([[e*.34,.5,-.75],[e*.42,.62,-1.05],[e*.42,.72,-1.36]],.085,10,10),"#d7dae3","metal"),n.add(st(.12,.1,.12,12),"#8f93a0","metal",[e*.42,.735,-1.4],[-1.25,0,0]),n.add(Et(.2,.1,.75,.05),t,"paint",[e*.72,.34,0]);n.add(Ft([[.72,.45,.1],[.86,.62,.15],[.86,.72,.3],[.86,.74,.5]],.035,10,8),"#e8b53a","metal"),n.add(ee(.16,.34,18),"#e8b53a","metal",[.86,.75,.62],[-Math.PI/2,0,0]),n.add(It(.16,.022,20),"#f6cf66","metal",[.86,.75,.79]),n.add(F(14),"#2a2230","paint",[.86,.72,.16],[0,0,0],[.1,.1,.14]),n.add(st(.035,.035,.5,8),"#8f93a0","metal",[0,.72,.55],[-.95,0,0])},Wy={plons(n){n.add(mn([[0,0],[.5,.02],[.66,.2],[.72,.48],[.8,.55],[.78,.6],[.68,.56],[.6,.3],[.4,.14],[0,.12]],30),"#fdfdff","paint",[0,.38,0],[0,0,0],[.92,1,1.48]),n.add(It(.75,.055,34),"#2fb5e0","paint",[0,.955,0],[Math.PI/2,0,0],[.92,1.48,1]);for(let[e,i]of[[.5,.75],[-.5,.75],[.5,-.75],[-.5,-.75]])n.add(F(12),"#e8b53a","metal",[e,.34,i],[0,0,0],[.11,.16,.13]);n.add(Ft([[0,.9,1],[0,1.3,1],[0,1.36,.84],[0,1.24,.74]],.055,14,10),"#e8b53a","metal");for(let e of[-1,1])n.add(st(.03,.03,.24,8),"#e8b53a","metal",[e*.16,1.05,1],[0,0,Math.PI/2]),n.add(F(10),e>0?"#ff5040":"#3a8fff","paint",[e*.28,1.05,1],[0,0,0],.07);for(let[e,i,s,r]of[[.45,1.02,-.7,.17],[.2,1.08,-.85,.2],[-.1,1.06,-.9,.22],[-.38,1.03,-.78,.18],[.55,.98,-.45,.12],[-.56,.98,-.5,.13],[.05,1.22,-.88,.14]])n.add(F(14),"#ffffff","paint",[e,i,s],[0,0,0],r);n.add(F(14),"#ffd23c","paint",[.5,1.03,.72],[0,0,0],[.15,.11,.19]),n.add(F(12),"#ffd23c","paint",[.5,1.18,.83],[0,0,0],.1),n.add(ee(.05,.1,8),"#ff7a2e","paint",[.5,1.17,.95],[1.57,0,0])},sloom(n){n.add(st(.6,.64,2,22),"#8a5f3a","matte",[0,.66,0],[Math.PI/2,0,0],1,(t,e,i)=>.75+.35*Math.abs(Math.sin(Math.atan2(e-.66,t)*9)));for(let t of[1.005,-1.005])for(let e=0;e<4;e++)n.add(st(.56-e*.14,.56-e*.14,.02+e*.012,22),e%2?"#c99559":"#eac88f","matte",[0,.66,t],[Math.PI/2,0,0]);n.add(Et(.86,.3,.95,.14),"#5a3d26","matte",[0,1.16,-.15]),n.add(Et(.9,.5,.16,.07),"#8ac63f","paint",[0,1.36,-.62],[-.15,0,0]);for(let[t,e,i]of[[.5,1.05,.6],[-.48,1.1,.3],[.55,.9,-.6],[-.5,1,-.75]])n.add(F(12),"#7fbf45","matte",[t,e,i],[0,0,0],[.2,.09,.24]);for(let[t,e,i]of[[.36,.75,.14],[.2,.88,.1],[-.4,-.85,.13]])n.add(st(.04*i*8,.05*i*8,.2,8),"#fff3da","matte",[t,1.2,e]),n.add(new pn(1,16,8,0,pt,0,1.6),"#ff5040","paint",[t,1.28,e],[0,0,0],[i,i*.8,i]),n.add(F(6),"#fff","paint",[t+i*.4,1.28+i*.6,e+i*.3],[0,0,0],i*.18);n.add(Ft([[-.5,.95,.75],[-.75,1.2,.85],[-.72,1.45,.95]],.06,8,7),"#7b5433","matte"),n.add(F(10),"#8ac63f","matte",[-.72,1.55,.97],[.4,0,.3],[.14,.05,.24])},kwebbel(n){let t="#d79a4a";for(let i=0;i<5;i++)for(let s=0;s<22;s++){let r=s/22*pt,a=(s+i)%2*.05;n.add(Et(.235,.13,.1,.04,1),(s+i)%2?t:"#b97a34","matte",[Math.cos(r)*(.66+i*.03+a),.46+i*.115,Math.sin(r)*(.98+i*.035+a)],[0,-r+Math.PI/2,0])}n.add(It(.83,.07,30),"#e6b15f","matte",[0,1,0],[Math.PI/2,0,0],[.97,1.4,1]),n.add(st(.6,.55,.1,20),"#8a5a2c","matte",[0,.45,0],[0,0,0],[1,1,1.5]);let e=[["#ff4b3a",.3,1.06,.95,.2],["#ffb02e",-.05,1.1,1,.22],["#8fd44a",-.38,1.05,.88,.19],["#8a3fd0",.5,1.02,.7,.13],["#8a3fd0",.56,1.1,.6,.12],["#ff4b3a",-.3,1.08,-.95,.2],["#ffb02e",.08,1.12,-1.02,.22],["#8fd44a",.42,1.06,-.9,.19]];for(let[i,s,r,a,o]of e)n.add(F(16),i,"paint",[s,r,a],[0,0,0],o),n.add(st(.012,.016,.1,5),"#5a3a22","matte",[s,r+o,a]),n.add(F(8),"#4f9a34","matte",[s+.06,r+o+.03,a],[0,0,.4],[.07,.015,.035]);n.add(Ft([[-.8,1,-.3],[-.78,1.5,-.5],[0,1.95,-.62],[.78,1.5,-.5],[.8,1,-.3]],.05,24,8),"#e6b15f","matte")},klieder(n){n.add(st(.68,.68,.78,30),"#e9ecf4","metal",[0,.74,-.05],[0,0,0],[1,1,1.25]),n.add(st(.69,.69,.46,30),"#b45be0","paint",[0,.72,-.05],[0,0,0],[1,1,1.25]);for(let e of[.38,1.13])n.add(It(.69,.045,30),"#cfd3de","metal",[0,e,-.05],[Math.PI/2,0,0],[1,1.25,1]);let t=["#ff4b3a","#ffd23c","#2fb5e0","#5fd13e","#ff7ab8"];for(let e=0;e<15;e++){let i=e/15*pt+.2,s=.14+e*7%5*.08,r=Math.cos(i)*.7,a=Math.sin(i)*.875-.05;n.add(qe(.065,s,8),t[e%5],"paint",[r,1.1-s/2,a]),n.add(F(10),t[e%5],"paint",[r,1.13,a],[0,0,0],[.1,.07,.1])}n.add(st(.5,.5,.07,30),"#e9ecf4","metal",[0,.66,.93],[.42,0,0]),n.add(It(.5,.04,30),"#cfd3de","metal",[0,.67,.93],[Math.PI/2+.42,0,0]),n.add(F(20),"#ffd23c","paint",[0,.69,.94],[.42,0,0],[.4,.07,.4]);for(let[e,i]of[[-.2,.2],[.02,.3],[.22,.16]])n.add(qe(.06,i,8),"#ffd23c","paint",[e,.5-i/2,1.36]);for(let e of[-1,1])n.add(st(.035,.045,.8,8),"#e0a45a","paint",[e*.42,1.35,-.95],[-.5,0,-e*.15]),n.add(st(.08,.07,.16,10),"#d7dae3","metal",[e*.48,1.72,-1.15],[-.5,0,-e*.15]),n.add(ee(.09,.28,10),e>0?"#ff4b3a":"#2fb5e0","matte",[e*.51,1.92,-1.26],[-.5,0,-e*.15])},boing(n){let t="#ff5d8f";n.add(mn([[0,0],[.45,.03],[.62,.22],[.66,.5],[.6,.5],[.5,.25],[0,.15]],26),"#58b947","paint",[0,.36,0],[0,0,0],[1,1,1.4]);for(let e=0;e<9;e++){let i=e/9*pt+.35;if(Math.abs(Math.sin(i)-.95)<.02)continue;let s=Math.cos(i),r=Math.sin(i);n.add(F(16),e%2?t:"#ff85ab","paint",[s*.7,.88,r*1],new Te().setFromEuler(new un(0,-i,0)).multiply(new Te().setFromEuler(new un(0,0,-.5))),[.07,.42,.36],(a,o)=>.72+.35*pe((o-.5)/.7,0,1))}for(let e of[-1,1])n.add(F(14),"#7fd05a","paint",[e*.78,.5,-.35],[0,e*.3,e*.5],[.3,.05,.55]),n.add(Ft([[e*.15,.8,1.05],[e*.25,1.25,1.3],[e*.3,1.35,1.5]],.028,10,6),"#ffd23c","paint"),n.add(F(10),"#ffb02e","paint",[e*.3,1.37,1.53],[0,0,0],.085);for(let e=0;e<6;e++)n.add(F(10),"#bff2ff","paint",[Math.cos(e*2.1)*.72,.72+e%3*.13,Math.sin(e*2.1)*1.12],[0,0,0],.05)},vlek(n){n.add(st(.66,.56,.62,28),"#d8432f","paint",[0,.7,0],[0,0,0],[1,1,1.42]);for(let t of[.42,.99])n.add(It(t>.6?.67:.58,.06,30),"#ffcf3c","metal",[0,t,0],[Math.PI/2,0,0],[1,1.42,1]);for(let t=0;t<14;t++){let e=t/14*pt,i=(t+.5)/14*pt;for(let[s,r]of[[e,i],[i,e+pt/14]])n.add(Ft([[Math.cos(s)*.685,s===e?.97:.45,Math.sin(s)*.97],[Math.cos(r)*.66,s===e?.45:.97,Math.sin(r)*.94]].map((a,o)=>{let l=a[1]<.6;return[a[0]*(l?.9:1),a[1],a[2]*(l?.9:1)]}),.022,2,5),"#fff3da","matte")}n.add(F(20),"#2fb5a0","paint",[0,.6,1.02],[.3,0,0],[.5,.14,.34]);for(let t of[-1,0,1])n.add(F(12),t?"#fff3da":"#ffcf3c","paint",[t*.24,.72,1.06+(t?0:.06)],[.3,0,0],[.09,.04,.09]);for(let t of[-1,1])n.add(st(.2,.17,.3,18),"#2fb5a0","paint",[t*.58,1.12,-.72]),n.add(st(.205,.205,.04,18),"#fff3da","matte",[t*.58,1.28,-.72]),n.add(st(.035,.035,.75,8),"#e0a45a","paint",[t*.3,1.35,-1],[-.5,0,t*.5]),n.add(F(10),"#fff3da","paint",[t*.13,1.65,-1.18],[0,0,0],.1)},tuut(n){let t="#8f4a2c",e="#ffc23c";n.add(Et(1.36,.5,2,.1),t,"paint",[0,.66,0]);for(let s of[.43,.9])n.add(Et(1.44,.07,2.08,.035),e,"metal",[0,s,0]);for(let s of[-1,1]){for(let r of[-.6,0,.6])n.add(Et(.03,.24,.42,.012,1),"#b5683e","paint",[s*.69,.66,r]);n.add(F(12),e,"metal",[s*.66,.38,.95],[0,0,0],.1),n.add(F(12),e,"metal",[s*.66,.38,-.95],[0,0,0],.1)}n.add(st(.46,.46,.05,34),"#26222e","paint",[0,.97,.56],[.12,0,0]);for(let s of[.4,.34,.28])n.add(It(s,.008,34),"#5a5468","paint",[0,1,.555],[Math.PI/2+.12,0,0]);n.add(st(.17,.17,.06,24),"#ff6a4d","paint",[0,.985,.56],[.12,0,0]),n.add(F(8),e,"metal",[0,1.03,.56],[0,0,0],.035),n.add(Ft([[.56,.98,.2],[.5,1.16,.3],[.3,1.06,.52]],.03,10,7),e,"metal"),n.add(Ft([[.34,.9,-.78],[.34,1.3,-.95],[.2,1.62,-1],[0,1.8,-.86]],.075,16,10),e,"metal");let i=new Te().setFromEuler(new un(1.05,0,0));n.add(mn([[.06,0],[.1,.16],[.2,.34],[.4,.5],[.56,.56]],28),e,"metal",[0,1.78,-.92],i),n.add(mn([[.05,.02],[.09,.17],[.19,.35],[.39,.51],[.55,.565]].reverse(),28),"#ff8a5a","paint",[0,1.785,-.915],i),n.add(It(.56,.035,30),"#fff0b8","metal",[0,1.78+.56*Math.cos(1.05),-.92+.56*Math.sin(1.05)],[1.05+Math.PI/2,0,0]),n.add(Ft([[-.7,.66,-.3],[-.88,.66,-.3],[-.9,.84,-.3]],.03,8,6),e,"metal"),n.add(F(10),"#ff6a4d","paint",[-.9,.88,-.3],[0,0,0],.07)},prik(n){let t="#35b8ae",e="#fff6e4",i="#ffc23c";n.add(mn([[0,0],[.45,0],[.62,.14],[.72,.36],[.66,.6],[.52,.72],[.46,.72],[.5,.5],[0,.3]],32),t,"paint",[0,.38,-.02],[0,0,0],[1,1,1.36]),n.add(It(.5,.05,32),i,"metal",[0,1.11,-.02],[Math.PI/2,0,0],[1,1.36,1]),n.add(It(.5,.04,30),i,"metal",[0,.4,-.02],[Math.PI/2,0,0],[1,1.36,1]),n.add(Ft([[0,.62,.85],[0,.68,1.15],[0,.9,1.32],[0,1.16,1.44]],.13,14,12),t,"paint"),n.add(It(.13,.035,18),i,"metal",[0,1.19,1.46],[1.1,0,0]),n.add(Ft([[0,1,-.82],[0,1.3,-1.15],[0,1.05,-1.5],[0,.6,-1.35],[0,.5,-.92]],.075,22,10),i,"metal");for(let s=0;s<10;s++){let r=s/10*pt+.3;if(Math.abs(Math.sin(r))>.93)continue;let a=Math.cos(r)*.725,o=Math.sin(r)*.98-.02,l=.74+s%2*.08;for(let f=0;f<5;f++){let h=f*pt/5;n.add(F(8),s%2?e:"#ffd0dc","paint",[a-Math.sin(r)*Math.cos(h)*.07,l+Math.sin(h)*.07,o+Math.cos(r)*Math.cos(h)*.07],[0,0,0],[.05,.05,.05])}n.add(F(8),i,"paint",[a*1.03,l,o*1.03],[0,0,0],.04)}n.add(st(.34,.2,.3,20),e,"paint",[.42,1.22,-.72],[.1,0,-.12],[.62,.62,.62]),n.add(st(.18,.18,.02,18),"#a8632e","paint",[.43,1.305,-.72],[.1,0,-.12]),n.add(It(.08,.02,14),e,"paint",[.62,1.2,-.72]);for(let s of[-1,1])n.add(Et(.16,.16,.16,.03),"#ffffff","matte",[-.42,1.14+(s>0?.15:0),-.72+s*.05],[0,s*.4,0])},glij(n){let t="#8fd4f8",e="#ffffff";n.add(Et(1.32,.62,2.02,.14,3),t,"paint",[0,.7,0]),n.add(Et(1.1,.4,.5,.1,2),"#b8e6ff","paint",[0,.66,.86],[.1,0,0]);for(let[s,r,a]of[[.55,.8,.22],[.25,.98,.2],[-.12,1,.24],[-.5,.84,.22],[.6,.3,.15],[-.62,.35,.16],[.62,-.3,.16],[-.6,-.35,.15],[.55,-.85,.24],[.15,-.98,.24],[-.3,-.96,.22],[-.58,-.75,.18]])n.add(F(14),e,"matte",[s,1.02,r],[0,0,0],[a,a*.6,a]);for(let s=0;s<16;s++){let r=s%2?1:-1,a=-.85+Math.floor(s/2)*.245,o=.16+s*5%4*.06;n.add(ee(.05,o,8),"#dff5ff","paint",[r*.69,.98-o/2,a],[Math.PI,0,0])}for(let[s,r]of[[.3,.95],[0,1.1],[-.28,1]])n.add(ee(.05,.24,8),"#dff5ff","paint",[s,.82,r+.1],[Math.PI,0,0]);n.add(F(16),"#ff8a5a","paint",[-.35,.66,1.05],[0,0,.2],[.19,.11,.07]),n.add(ee(.1,.16,4),"#ff8a5a","paint",[-.58,.62,1.05],[0,0,-1.35],[1,1,.5]),n.add(F(8),Nr,"paint",[-.24,.7,1.12],[0,0,0],.022),n.add(st(.03,.03,1.1,8),"#e0a45a","paint",[.5,1.5,-.9],[-.12,0,0]);let i=new ri;i.moveTo(0,0),i.lineTo(.6,.16),i.lineTo(0,.34),n.add(new fi(i,{depth:.025,bevelEnabled:!1}),"#ff4f6a","paint",[.5,1.68,-.96],[0,Math.PI,0]);for(let[s,r,a]of[[-.48,1.2,.15],[-.48,1.4,.115]])n.add(F(14),e,"matte",[s,r,-.85],[0,0,0],a);n.add(ee(.03,.12,8),"#ff8a2e","paint",[-.48,1.4,-.69],[1.57,0,0]);for(let s of[-1,1])n.add(F(6),Nr,"paint",[-.48+s*.045,1.44,-.75],[0,0,0],.017)},glinster(n){let t="#fdf7ff",e="#ffdff0";[[0,.62,.95,.42],[.42,.6,.72,.38],[-.42,.6,.74,.38],[.58,.66,.15,.36],[-.58,.66,.18,.36],[.56,.64,-.45,.38],[-.56,.64,-.42,.38],[.3,.66,-.9,.42],[-.3,.66,-.92,.42],[0,.5,0,.55],[.3,.88,.55,.26],[-.28,.9,.58,.27],[0,.92,.82,.25],[.6,.92,-.15,.22],[-.6,.9,-.1,.23],[.5,.94,-.7,.25],[-.5,.94,-.72,.25],[0,.95,-1.02,.27]].forEach(([r,a,o,l],f)=>n.add(F(18),f%3===2?e:t,"paint",[r,a,o],[0,0,0],l)),["#ff6f9f","#ffb04f","#ffe96a","#7fdc8a","#6fb8ff","#b585f5"].forEach((r,a)=>n.add(It(.8-a*.055,.03,34,Math.PI),r,"paint",[0,.8,-1]));let s=(r,a)=>{let o=new ri;for(let l=0;l<10;l++){let f=l/10*pt,h=l%2?r*.5:r;o[l?"lineTo":"moveTo"](Math.sin(f)*h,Math.cos(f)*h)}return new fi(o,{depth:.05,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:2})};n.add(s(.2),"#ffcb3c","metal",[0,.82,1.28],[-.25,0,0]);for(let r of[-1,1])n.add(s(.11),"#ffcb3c","metal",[r*.55,.72,1.02],[0,r*.5,.3]),n.add(s(.12),"#ffcb3c","metal",[r*.81,.76,-.98],[0,0,r*.2]),n.add(s(.1),"#ffe08a","metal",[r*.94,.66,.1],[0,r*Math.PI/2,0])}},qy={plons:.5,sloom:1.02,kwebbel:.62,klieder:.85,boing:.62,vlek:.82,tuut:.84,prik:.72,glij:.84,glinster:.66},im={plons:"#fdfdff",sloom:"#f3e2bf",kwebbel:"#26222e",klieder:"#ffd23c",boing:"#5fd13e",vlek:"#ffcf3c",tuut:"#ffc23c",prik:"#fff6e4",glij:"#ffffff",glinster:"#ffe08a"},Xy={tuut:["#ffc23c","#26222e"],prik:["#ffd0dc","#ffc23c"],glij:["#ffffff","#ff8a5a"],glinster:["#ff8fc0","#fff08a"]};function sm(n,t,e,i){let s=(a,o,l,f,h=F(10),p="paint")=>{let x=i(o);n.add(h,f,p,[Math.cos(a)*x,e+Math.sin(a)*x*.9,o],Vi(Math.cos(a),Math.sin(a),0),[l,l*.35,l])},r=[-.5,-.05,.4,.85];for(let a of[0,Math.PI])r.forEach((o,l)=>{let f=a?Math.PI-.1-l%2*.35:.1+l%2*.35;if(t==="plons")s(f,o,.13,"#bdf0ff");else if(t==="sloom")s(f,o,.17,"#7fbf45"),s(f+.2,o+.14,.09,"#5f9b3c");else if(t==="kwebbel")s(f,o,.15,["#ff4b3a","#ffb02e","#8fd44a","#8a3fd0"][l]);else if(t==="klieder")s(f,o,.16,["#ff4b3a","#2fb5e0","#5fd13e","#ff7ab8"][l]),s(f-.25,o+.1,.07,["#ff4b3a","#2fb5e0","#5fd13e","#ff7ab8"][l]);else if(t==="boing"){for(let h=0;h<5;h++){let p=h*pt/5;s(f+Math.sin(p)*.17,o+Math.cos(p)*.11,.07,"#fff3da")}s(f,o,.07,"#ffd23c")}else{let h=Xy[t]||["#4a2a1c","#f5a63a"];s(f,o,.15,h[0]),s(f,o+.01,.08,h[1])}})}var Yy={raket(n,t,e){let i=im[t],s=a=>a<-.5?.56+.16*(a+1.3)/.8:a<.2?.72:.72-.5*Math.pow((a-.2)/1.7,1.6),r=[];for(let a=0;a<=16;a++){let o=-1.3+a/16*3.2;r.push([Math.max(.001,s(o)),o])}n.add(mn(r,30),e,"paint",[0,.72,0],[Math.PI/2,0,0],[1,1,.9]),n.add(mn([[.5,1.12],[.43,1.36],[.3,1.64],[.14,1.86],[0,1.98]].map(([a,o])=>[a*1.02,o]),26),i,"paint",[0,.72,0],[Math.PI/2,0,0],[1,1,.92]),n.add(F(12),"#ffcf3c","metal",[0,.72,2],[0,0,0],.1);for(let a of[-.95,1.08])n.add(It(s(a)+.015,.05,30),"#e9ecf2","metal",[0,.72,a],[0,0,0],[1,.92,1]);n.add(It(.5,.1,28),"#e9ecf2","metal",[0,1.3,-.2],[Math.PI/2,0,0],[1,1.15,1]),n.add(st(.5,.42,.3,22),"#3a2a44","matte",[0,1.22,-.2],[0,0,0],[1,1,1.15]),n.add(Et(.72,.62,.14,.07),i,"matte",[0,1.55,-.74],[-.22,0,0]);for(let a of[-1,1])n.add(Et(.9,.1,.95,.05),i,"paint",[a*1,.6,-.72],[0,a*.5,a*-.18]),n.add(qe(.2,.75,12),"#f4f6ff","paint",[a*1.36,.58,-.78],[Math.PI/2,0,0]),n.add(F(12),e,"paint",[a*1.36,.58,-.34],[0,0,0],[.2,.2,.34]),n.add(st(.15,.22,.22,14,!0),"#8f93a0","metal",[a*1.36,.58,-1.36],[-Math.PI/2,0,0]),n.add(Ft([[a*.5,.34,.75],[a*.62,.12,.5],[a*.62,.12,-.6],[a*.5,.34,-.85]],.05,12,7),"#c9ccd6","metal"),n.add(F(10),"#8ff0ff","glow",[a*.36,.86,1.3],[0,0,0],[.11,.09,.1]);n.add(Et(.1,1,.8,.05),i,"paint",[0,1.5,-1.12],[-.5,0,0]),n.add(st(.36,.52,.34,20,!0),"#8f93a0","metal",[0,.72,-1.42],[Math.PI/2*-1,0,0]),n.add(st(.3,.3,.04,18),"#ffb648","glow",[0,.72,-1.34],[Math.PI/2,0,0]),n.add(st(.035,.035,.5,8),"#8f93a0","metal",[0,1.3,.42],[-.95,0,0]),sm(n,t,.72,s)},duik(n,t,e){let i=im[t],s=r=>.86*Math.sqrt(Math.max(0,1-Math.pow((r-.1)/1.65,2)));n.add(F(34),e,"paint",[0,.78,.1],[0,0,0],[.86,.74,1.65]),n.add(It(.865,.055,36),i,"paint",[0,.78,.1],[Math.PI/2,0,0],[1,1.91,1]),n.add(F(22),"#9fe9ff","paint",[0,.82,1.28],[0,0,0],[.5,.4,.46]),n.add(It(.5,.075,28),"#e8b53a","metal",[0,.82,1.42],[0,0,0],[1,.82,1]);for(let r=0;r<10;r++){let a=r/10*pt;n.add(F(7),"#f6cf66","metal",[Math.cos(a)*.5,.82+Math.sin(a)*.41,1.49],[0,0,0],.045)}n.add(It(.52,.11,28),"#e8b53a","metal",[0,1.42,-.2],[Math.PI/2,0,0],[1,1.15,1]),n.add(st(.52,.44,.34,22),"#3a2a44","matte",[0,1.3,-.2],[0,0,0],[1,1,1.15]),n.add(Et(.72,.62,.14,.07),i,"matte",[0,1.62,-.74],[-.22,0,0]);for(let r of[-1,1])n.add(F(16),i,"paint",[r*.98,.62,-.15],[0,r*.4,r*-.25],[.42,.07,.38]),n.add(F(16),i,"paint",[r*.55,.82,-1.38],[0,r*-.35,0],[.42,.06,.24]),n.add(st(.13,.16,.2,14),"#e9ecf2","metal",[r*.62,1.16,.82],[Math.PI/2-.1,0,0]),n.add(F(10),"#fff2b0","glow",[r*.62,1.17,.92],[0,0,0],[.11,.11,.05]),n.add(It(.24,.05,20),"#e8b53a","metal",[r*.83,.84,.3],[0,Math.PI/2,0]),n.add(F(14),"#9fe9ff","paint",[r*.8,.84,.3],[0,0,0],[.07,.22,.22]),n.add(Ft([[r*.45,.2,.7],[r*.5,.06,.5],[r*.5,.06,-.5],[r*.45,.2,-.7]],.05,12,7),"#c9ccd6","metal");n.add(F(14),i,"paint",[0,1.28,-1.3],[-.35,0,0],[.06,.42,.3]),n.add(Ft([[.62,1.1,-.5],[.66,1.9,-.5],[.66,2.02,-.4],[.66,2.04,-.2]],.06,12,8),"#e9ecf2","metal"),n.add(F(10),"#8ff0ff","glow",[.66,2.04,-.16],[0,0,0],[.07,.07,.03]),n.add(It(.4,.05,26),"#e9ecf2","metal",[0,.78,-1.72]),n.add(st(.035,.035,.5,8),"#8f93a0","metal",[0,1.42,.42],[-.95,0,0]),sm(n,t,.76,r=>s(r)*.98)}},Ah=null,Rh=null,Ch=null,uf=null;function $y(){if(Rh)return Rh;let n=new mt;n.add(It(.27,.125,26),"#26222a","matte",[0,0,0],[0,Math.PI/2,0],[1,1,1.25]);for(let t=0;t<14;t++){let e=t/14*pt;n.add(new ci(.26,.07,.07),"#1b181f","matte",[0,Math.sin(e)*.385,Math.cos(e)*.385],[-e,0,0])}n.add(st(.2,.2,.2,20),"#f6ead0","paint",[0,0,0],[0,0,Math.PI/2]);for(let t of[-1,1]){n.add(It(.19,.03,20),"#ffcf3c","metal",[t*.1,0,0],[0,Math.PI/2,0]),n.add(F(12),"#ffcf3c","metal",[t*.1,0,0],[0,0,0],[.06,.07,.07]);for(let e=0;e<5;e++){let i=e/5*pt;n.add(F(8),"#12a391","paint",[t*.1,Math.sin(i)*.125,Math.cos(i)*.125],[0,0,0],[.02,.035,.035])}}return Rh=n}function Uo(n,t,e){let i=Ye[n],s=new en,r=new en,a=new mt,o=t?.9+(t==="duik"?.1:0):qy[i.id],l=nm(i.id,i.col,e,a,t);if(t)Yy[t](a,i.id,i.col);else{let M=a.skin;a.skin=null,Vy(a,l),a.skin=M,Wy[i.id](a)}r.add(a.mesh());let f=new en,h=new mt,p=new mt;tm(i.id,e,h,p,t),Gy[i.id](h,p),em(i.id,e,h,p,t);let x=p.mesh();x.position.set(0,.62,.02);let c=h.mesh();f.add(c,x),f.position.set(0,o,-.2),r.add(f);let d=new mt;d.add(It(.19,.035,20),"#3a2a24","matte"),d.add(F(10),i.col,"paint",[0,0,0],[0,0,0],[.06,.06,.03]);for(let M=0;M<3;M++)d.add(st(.015,.015,.19,6),"#c9ccd6","metal",[Math.sin(M*2.09)*.09,Math.cos(M*2.09)*.09,0],[0,0,-M*2.09]);let m=d.mesh(!1);m.position.set(0,o+(t?.5:.27),.42),m.rotation.x=-.55,r.add(m);let u=[];if(t){Ah||(Ah=new jn({color:"#dff8ff",roughness:.02,transparent:!0,opacity:.2,envMapIntensity:3,clearcoat:1,depthWrite:!1}));let M=new Zt(F(28),Ah),v=i.id==="kwebbel"||i.id==="tuut"||i.id==="prik";M.scale.set(i.id==="tuut"?.9:.74,i.id==="glinster"?.9:.78,v?.98:.74),M.position.set(0,.42,v?.3:.06),M.renderOrder=5,x.add(M);let _=new Zt(new mt().add(It(.44,.06,24),"#e9ecf2","metal",[0,0,0],[Math.PI/2,0,0]).geos().metal,Mn.metal);_.position.y=-.14,x.add(_)}let g=null;if(t==="duik"){let M=new mt;for(let v=0;v<4;v++)M.add(F(10),"#f6cf66","metal",[Math.cos(v*1.571)*.19,Math.sin(v*1.571)*.19,0],new Te().setFromEuler(new un(0,0,v*1.571)).multiply(new Te().setFromEuler(new un(.6,0,0))),[.19,.09,.03]);M.add(F(10),"#e8b53a","metal",[0,0,0],[0,0,0],.09),g=M.mesh(!1),g.position.set(0,.78,-1.72),r.add(g)}if(!t)for(let[M,v]of[[-.78,.82],[.78,.82],[-.8,-.78],[.8,-.78]]){let _=new en,w=$y().mesh(),T=v<0?1.06:.92;w.scale.setScalar(T),_.position.set(M,.385*T+.03,v),_.add(w),s.add(_),u.push([_,w])}uf||(uf=new Ue({transparent:!0,depthWrite:!1,blending:yn,uniforms:{uT:{value:0}},vertexShader:"varying float y;uniform float uT;void main(){y=position.y;vec3 p=position;p.xz*=1.+.18*sin(uT*50.+p.y*9.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float y;void main(){float t=clamp(y,0.,1.);vec3 c=mix(vec3(1.2,1.5,3.),vec3(3.2,1.1,.18),smoothstep(0.,.45,t));gl_FragColor=vec4(c*(1.-t)*1.3,1.);}"}));let y=(t==="raket"?[-1,1,0]:[-1,1]).map(M=>{let v=new Zt(new Es(.17,1,12,4,!0).translate(0,.5,0),uf);return t==="raket"?(v.position.set(M*1.36,M?.58:.72,-1.42),v.rotation.x=-1.571,v.scale.x=v.scale.z=M?.9:1.9,v.userData.main=!M):(v.position.set(M*.42,.75,-1.42),v.rotation.x=-1.38),v.visible=!1,r.add(v),v});Ch||(Ch=bn(64,64,M=>{let v=M.createRadialGradient(32,32,4,32,32,32);v.addColorStop(0,"rgba(0,0,0,.62)"),v.addColorStop(.55,"rgba(0,0,0,.4)"),v.addColorStop(1,"rgba(0,0,0,0)"),M.fillStyle=v,M.fillRect(0,0,64,64)}));let S=new Zt(new Oe(2.5,3.6).rotateX(-Math.PI/2),new li({map:Ch,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));S.renderOrder=1;let b=new Zt(F(32),new jn({color:"#dff8ff",roughness:.02,transparent:!0,opacity:.15,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessMinimum:150,iridescenceThicknessMaximum:600,envMapIntensity:2.6,clearcoat:1,depthWrite:!1,emissive:"#4fc4ff",emissiveIntensity:.12}));b.scale.setScalar(1.9),b.position.y=1.05,b.visible=!1,b.renderOrder=7,s.add(b),s.add(r);let E={roll:0,pitch:0,spin:0,hr:0};return t&&S.scale.setScalar(1),{root:s,blob:S,seat:o,skin:a.sm,drop(){let M=new Set([b.material,S.material,a.sm].filter(Boolean));for(let v of[s,S])v.traverse(_=>{_.isMesh&&_.geometry!==F(32)&&_.geometry!==F(28)&&_.geometry.dispose(),M.has(_.material)&&_.material.dispose()})},ch:i,i:n,bub:b,veh:t,anim(M,v){E.roll=Pn(E.roll,v.steer*.1+v.slip*.16,9,M),E.pitch=Pn(E.pitch,v.boost?-.11:v.air?-.09:0,8,M),r.rotation.set(E.pitch,0,E.roll),r.position.y=t?.2+Math.sin(v.t*2.6+n*1.7)*.07:(v.air?0:Math.sin(v.t*38+n)*.011*pe(v.v/15,0,1))+(v.v<.5?Math.sin(v.t*26)*.008:0),t&&(r.rotation.z+=v.steer*.14+v.slip*.1),g&&(g.rotation.z+=(4+v.v*1.2+(v.boost?20:0))*M);for(let _=0;_<u.length;_++){let[w,T]=u[_];T.rotation.x+=v.v*M/.4,_<2&&(w.rotation.y=Pn(w.rotation.y,-v.steer*.45+v.slip*.35,12,M))}m.rotation.z=Pn(m.rotation.z,v.steer*.9,12,M),E.hr=Pn(E.hr,-v.steer*.42-v.slip*.25,8,M),x.rotation.set(v.spin?0:Math.sin(v.t*9+n)*.02,E.hr+(v.look||0),v.steer*.13+(v.spin?Math.sin(v.t*22)*.35:0)),f.rotation.z=Pn(f.rotation.z,-v.steer*.12,8,M),f.position.y=o+(v.happy?Math.abs(Math.sin(v.t*7+n))*.22:0),x.scale.y=1+Math.sin(v.t*17+n*2)*.012,uf.uniforms.uT.value=v.t;for(let _ of y)if(t==="raket"){let w=_.userData.main,T=(w?1.9:.9)*(v.boost?1.25:1);_.visible=!0,_.scale.set(T,(v.boost?2.3:w?.4+v.v*.02:.2+v.v*.012)+Math.random()*.22,T)}else _.visible=!!v.boost,_.scale.set(1,1.1+Math.random()*.5,1);b.visible=!!v.shield,v.shield&&b.scale.setScalar(1.86+Math.sin(v.t*6)*.05)}}}var pf=class{constructor(t=700){this.n=t,this.i=0,this.d=[];for(let s=0;s<t;s++)this.d.push({l:0});let e=this.g=new ve;this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t);let i=(s,r,a)=>{let o=new Je(r,a);o.setUsage(Wd),e.setAttribute(s,o)};i("position",this.p,3),i("c",this.c,4),i("s",this.s,1),this.m=new Ue({transparent:!0,depthWrite:!1,blending:lc,blendSrc:cc,blendDst:vo,uniforms:{px:{value:500}},vertexShader:"attribute vec4 c;attribute float s;uniform float px;varying vec4 q;void main(){q=c;vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;gl_PointSize=min(s*px/-e.z,300.);}",fragmentShader:"varying vec4 q;void main(){float d=smoothstep(.5,.12,length(gl_PointCoord-.5));gl_FragColor=q*d;}"}),this.o=new Bi(e,this.m),this.o.frustumCulled=!1,this.o.renderOrder=8}add(t,e,i,s,r,a,o,l,f,h,p=1,x=!1,c=0,d=0){let m=this.d[this.i=(this.i+1)%this.n];Object.assign(m,{x:t,y:e,z:i,vx:s,vy:r,vz:a,l:o,L:o,s0:l,s1:f,r:h[0],gg:h[1],b:h[2],a:p,add:x,gr:c,drag:d})}burst(t,e,i,s,r,a,o={}){for(let l=0;l<s;l++){let f=Math.random()*pt,h=Math.random()*1.4-.2,p=r*(.4+Math.random()*.8);this.add(t,e,i,Math.cos(f)*p*Math.cos(h),Math.sin(h)*p+(o.up||2),Math.sin(f)*p*Math.cos(h),(o.life||.9)*(.6+Math.random()*.7),o.s||.2,o.s1??.08,a[l%a.length],o.a??1,o.add,o.gr??-9,o.drag||0)}}step(t,e){this.m.uniforms.px.value=e;for(let i=0;i<this.n;i++){let s=this.d[i];if(s.l<=0){this.s[i]=0;continue}s.l-=t,s.vy+=s.gr*t;let r=1-s.drag*t;s.vx*=r,s.vz*=r,s.vy*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let a=Math.max(0,s.l/s.L),o=s.a*Math.min(1,a*2);this.p[i*3]=s.x,this.p[i*3+1]=s.y,this.p[i*3+2]=s.z,this.c[i*4]=s.r*o,this.c[i*4+1]=s.gg*o,this.c[i*4+2]=s.b*o,this.c[i*4+3]=s.add?0:o,this.s[i]=s.s1+(s.s0-s.s1)*a}for(let i of["position","c","s"])this.g.attributes[i].needsUpdate=!0}},Xi=n=>{let t=new Vt(n);return[t.r,t.g,t.b]},Zy={jungle:[["#b98450","#a87340","#c59160","#9c6a3b"],"#ffd23c","#12a391","#7b5433"],ruimte:[["#4a5378","#444d72","#515b84","#3e4668"],"#2fe0ff","#ff5db6","#c9d2f2"],snoep:[["#e9b06a","#dd9f57","#eeba78","#d99850"],"#ff5d8f","#57c9f0","#fffaf2"],zee:[["#9a7450","#8a6644","#a98058","#7f5c3c"],"#39d8b8","#ff8a7a","#8a6644"],speel:[["#e2b378","#d9a566","#e8bd84","#cf9a58"],"#ffc22e","#2f9be8","#c98f4e"]};function rm(n,t){let e=Zy[{mist:"jungle",ijs:"ruimte",feest:"snoep",diep:"zee",pyjama:"speel"}[n.def.id]||n.def.id],i=new en,s=He(21),r=[],a=[],o=["#ff5d8f","#ffb02e","#2fb5e0","#8a5be0"];for(let M of n.def.boxes)[-4.6,-1.55,1.55,4.6].forEach((v,_)=>{let w=M*n.L,T=n.pos(w,v),A=new mt,I=o[_];A.add(Et(1.25,1.15,1.25,.16,3),I,"paint"),A.add(Et(1.32,.3,.34,.06,2),"#fff3da","paint",[0,.5,0]),A.add(Et(.34,.3,1.32,.06,2),"#fff3da","paint",[0,.5,0]);for(let N of[[.33,0],[0,.33]])A.add(Et(N[0]?.34:1.31,1.18,N[0]?1.31:.34,.05,2),"#fff3da","paint");for(let N of[-1,1])A.add(It(.22,.075,16),"#ffe15a","paint",[N*.24,.82,0],[.2,0,N*.5]);A.add(F(10),"#ffe15a","paint",[0,.72,0],[0,0,0],.12);let C=A.mesh();C.position.set(T.x,n.at(n.py,w)+1.15,T.z),i.add(C),a.push({s:w,d:v,g:C,t:0,y:C.position.y})});let l=[],f=["#39d0ff","#ff6ab0","#8fe85a","#ffb13a"];for(let[M,v,_]of[[.045,0,2],[.17,-3,0],[.2,3,0],[.31,0,3],[.375,-3.5,0],[.43,2,0],[.5,0,-3],[.56,3,0],[.675,-3,0],[.72,0,3],[.78,2,0],[.86,-2,3],[.965,0,-2]])for(let w=0;w<6;w++){let T=M*n.L+w*3.1,A=v+Math.sin(w/5*Math.PI)*_;l.push({s:T,d:A,t:0,c:w%4})}let h=new mt;h.add(F(20),"#ffffff","paint",[0,0,0],[0,0,0],.42);let p=new jn({vertexColors:!0,roughness:.04,clearcoat:1,envMapIntensity:1.9,emissiveIntensity:t?.9:.35,emissive:"#ffffff"});p.onBeforeCompile=M=>{M.uniforms.uT=he,M.vertexShader=`varying vec3 oP;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),M.fragmentShader=`varying vec3 oP;uniform float uT;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float sw=sin(atan(oP.z,oP.x)*2.+oP.y*13.);float sm=smoothstep(.25,.5,sw);vec3 bc=diffuseColor.rgb;diffuseColor.rgb=mix(bc,vec3(1.),sm*.85);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=mix(bc,vec3(1.),sm*.5)*.6;")};let x=new _n(h.geos().paint,p,l.length),c=new se,d=new Te,m=new k(.2,1,.1).normalize(),u=new k,g=new k;l.forEach((M,v)=>{let _=n.pos(M.s,M.d);M.x=_.x,M.z=_.z,M.y=n.ground(M.s,M.d)+.75,x.setColorAt(v,new Vt(f[M.c]))}),x.castShadow=!0,x.frustumCulled=!1,i.add(x),r.push((M,v)=>{for(let _ of a)_.t>0?(_.t-=M,_.g.visible=_.t<=0,_.pop=0):(_.pop=Math.min(1,(_.pop??1)+M*3),_.g.scale.setScalar(.25+.75*_.pop),_.g.rotation.set(Math.sin(v*1.3+_.d)*.14,v*1.1+_.d,0),_.g.position.y=_.y+Math.sin(v*2.4+_.d)*.15);l.forEach((_,w)=>{_.t>0&&(_.t-=M);let T=_.t>0?1e-4:1;x.setMatrixAt(w,c.compose(u.set(_.x,_.y+Math.sin(v*3+w)*.09,_.z),d.setFromAxisAngle(m,v*2.2+w*.5),g.set(T,T,T)))}),x.instanceMatrix.needsUpdate=!0});let y=new Ue({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{uT:he},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uT;void main(){vec2 p=v;float y=fract(p.y*3.-abs(p.x-.5)*1.5-uT*1.9);float a=smoothstep(.02,.1,y)*smoothstep(.62,.5,y);float e=smoothstep(0.,.05,p.x)*smoothstep(1.,.95,p.x)*smoothstep(0.,.04,p.y)*smoothstep(1.,.96,p.y);float br=1.-smoothstep(.0,.045,min(p.x,1.-p.x))*1.;vec3 c=mix(vec3(.02,.20,.17),vec3(1.9,1.35,.12),a);c=mix(c,vec3(.15,1.5,1.2),br);gl_FragColor=vec4(c,(.82+.18*a)*max(e,br));}"}),S=n.def.pads.map(([M,v])=>({s:M*n.L,d:v,w:1.9,len:7})),b=(M,v,_,w,T,A=8)=>{let I=[],C=[],N=[];for(let U=0;U<=A;U++){let D=M+v*U/A;for(let O of[-1,0,1]){let z=n.pos(D,_+O*w);I.push(z.x,T(D,_+O*w),z.z),C.push((O+1)/2,U/A)}if(U<A)for(let O=0;O<2;O++){let z=U*3+O;N.push(z,z+1,z+3,z+1,z+4,z+3)}}let R=new ve;return R.setAttribute("position",new qt(I,3)),R.setAttribute("uv",new qt(C,2)),R.setIndex(N),R.computeVertexNormals(),R};y.side=be;for(let M of S){let v=new Zt(b(M.s,M.len,M.d,M.w,(_,w)=>n.at(n.py,_)+.1),y);v.renderOrder=1,i.add(v)}let E=bn(512,512,(M,v)=>{for(let _=0;_<8;_++){M.fillStyle=e[0][_%4],M.fillRect(0,_*64,v,64),M.fillStyle="rgba(40,20,8,.5)",M.fillRect(0,_*64,v,4),M.fillStyle="rgba(255,255,255,.1)",M.fillRect(0,_*64+5,v,5);for(let w=0;w<14;w++)M.fillStyle="rgba(60,32,14,.18)",M.fillRect(s()*v,_*64+10+s()*48,40+s()*160,2)}M.strokeStyle=e[1],M.lineWidth=44,M.lineJoin="miter";for(let _=0;_<2;_++)M.beginPath(),M.moveTo(90,300+_*170),M.lineTo(256,150+_*170),M.lineTo(422,300+_*170),M.stroke()});for(let M of n.ramps){let v=(A,I)=>n.at(n.py,A)+Math.pow(Math.max(0,n.wrap(A-M.s)>M.len+1?0:n.wrap(A-M.s))/M.len,1.35)*M.h+.06,_=new Zt(b(M.s,M.len,M.d,M.w,v,10),new me({map:E,roughness:.7,side:be}));_.castShadow=_.receiveShadow=!0,i.add(_);let w=new mt,T=A=>n.at(n.py,A);for(let A of[-1,1]){let I=[];for(let C=0;C<=8;C++){let N=M.s+M.len*C/8,R=n.pos(N,M.d+A*M.w);I.push([R.x,v(N)+.05,R.z]),C>1&&C%2===0&&w.add(st(.1,.1,v(N)-T(N),8),e[3],"matte",[R.x,(v(N)+T(N))/2,R.z])}w.add(Ft(I,.11,12,8),e[2],"paint")}for(let A=0;A<5;A++){let I=n.pos(M.s+M.len-.05,M.d+(A-2)*M.w*.42);w.add(Et(.18,M.h,.18,.03,1),e[3],"matte",[I.x,T(M.s+M.len)+M.h/2,I.z])}i.add(w.mesh())}return{group:i,boxes:a,mar:l,pads:S,step:(M,v)=>r.forEach(_=>_(M,v))}}function am(){let n=new mt,t=He(3);n.add(F(22),"#d3123f","paint",[0,0,0],[0,0,0],[1.15,.13,1.05]);for(let e=0;e<9;e++){let i=e/9*pt;n.add(F(12),"#d3123f","paint",[Math.cos(i)*1.05,0,Math.sin(i)*1],[0,0,0],[.28+t()*.25,.1,.26+t()*.22])}for(let e=0;e<7;e++)n.add(F(10),"#ff5470","paint",[(t()-.5)*1.3,.1,(t()-.5)*1.3],[0,0,0],[.13,.1,.13]);return n.mesh()}function om(n){let t=new mt;return t.add(F(22),n,"paint",[0,0,0],[0,0,0],[.5,.5,.6]),t.add(ee(.12,.16,10),n,"paint",[0,0,-.64],[Math.PI/2,0,0]),t.add(F(10),"#ffffff","glow",[.18,.26,.3],[0,0,0],[.1,.06,.08]),t.mesh()}function lm(){let n=new Zt(new Ts(.72,1,48).rotateX(-Math.PI/2),new li({color:new Vt(3,2.1,.5),transparent:!0,depthWrite:!1,blending:yn,side:be}));return n.renderOrder=6,n}var Jy=["boost","toet","pak","bel","tol","coin","splash","pop","hit","jump","drop","win","lose"],jy={boost:.7,toet:.6,pak:.6,bel:.7,tol:.6,coin:.38,splash:.8,pop:.5,hit:.5,drop:.5,jump:.3,win:.8,lose:.6},Ky={jungle:[.06,44.8],woud:[.06,38.927],pool:[.06,39.028],ruimte:[.03,25.602],snoep:[.06,36.921],zee:[.025,30.868],speel:[.3,32]},Ph=!0,Ih=null,Lh=[1,1],_e,Pi,Sa,er,Fo=!0,Dh=null,hi=null,Ur=null,zo={},Nh={},cm={},Wt={unlock(){if(!_e){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;_e=new n,Pi=_e.createGain(),Pi.gain.value=Fo?1:0;let t=_e.createDynamicsCompressor();Pi.connect(t),t.connect(_e.destination),Sa=_e.createGain(),Sa.gain.value=.5,Sa.connect(Pi),Jy.forEach(Oo),Oo("sfeer").then(x=>{if(!x)return;Ur=_e.createBufferSource(),Ur.buffer=x,Ur.loop=!0,Ur.loopStart=.15,Ur.loopEnd=x.duration-.15;let c=_e.createGain();c.gain.value=Ph?.16:0,Ih=c,Ur.connect(c),c.connect(Pi),Ur.start()});let e=_e.createOscillator(),i=_e.createOscillator(),s=_e.createBiquadFilter(),r=_e.createGain();e.type="sawtooth",i.type="square",e.frequency.value=i.frequency.value=40,s.type="lowpass",s.frequency.value=300,r.gain.value=0;let a=_e.createGain();a.gain.value=.35,e.connect(s),i.connect(a),a.connect(s),s.connect(r),r.connect(Pi),e.start(),i.start();let o=_e.createBuffer(1,_e.sampleRate,_e.sampleRate),l=o.getChannelData(0);for(let x=0;x<l.length;x++)l[x]=Math.random()*2-1;let f=_e.createBufferSource();f.buffer=o,f.loop=!0;let h=_e.createBiquadFilter();h.type="bandpass",h.frequency.value=900,h.Q.value=.8;let p=_e.createGain();p.gain.value=0,f.connect(h),h.connect(p),p.connect(Pi),f.start(),er={o1:e,o2:i,f:s,g:r,nf:h,ng:p}}_e.state!=="running"&&_e.resume().catch(()=>{})},set(n){Fo=n,Pi&&(Pi.gain.value=n?1:0)},play(n,t=1,e=1){if(!_e||!Fo)return;let i=_e.currentTime;if(i-(cm[n]||-1)<.05)return;if(cm[n]=i,!zo[n])return void Oo(n);let s=_e.createBufferSource(),r=_e.createGain();return s.buffer=zo[n],s.playbackRate.value=e,r.gain.value=(jy[n]||.8)*t,s.connect(r),r.connect(Pi),s.start(),s},say(n){!_e||!Fo||Oo(n).then(t=>{if(!t)return;let e=_e.createBufferSource(),i=_e.createGain();e.buffer=t,i.gain.value=1.05,e.connect(i),i.connect(Pi),Sa.gain.setTargetAtTime(.2,_e.currentTime,.05),Sa.gain.setTargetAtTime(.5,_e.currentTime+t.duration,.25),e.start()})},world(n,t){Ph=n==="jungle"||n==="mist",Ih&&(Ih.gain.value=Ph?.16:0),Lh=t==="raket"?[1.7,5]:t==="duik"?[.62,1.6]:[1,1]},beep(n,t=.16,e=.25){if(!_e||!Fo)return;let i=_e.currentTime,s=_e.createOscillator(),r=_e.createGain();s.type="triangle",s.frequency.value=n,r.gain.setValueAtTime(e,i),r.gain.exponentialRampToValueAtTime(1e-4,i+t),s.connect(r),r.connect(Pi),s.start(i),s.stop(i+t+.02)},music(n,t=1){if(Dh===n&&hi){hi.playbackRate.value=t;return}if(hi){try{hi.stop()}catch{}hi=null}Dh=n,!(!n||!_e)&&Oo("m_"+n).then(e=>{if(!e||Dh!==n||hi)return;hi=_e.createBufferSource(),hi.buffer=e,hi.loop=!0;let[i,s]=Ky[n]||[.06,e.duration-.12];hi.loopStart=i,hi.loopEnd=Math.min(i+s,e.duration),hi.playbackRate.value=t,hi.connect(Sa),hi.start(0,i)})},engine(n,t,e,i,s){if(!er)return;let r=_e.currentTime,a=(38+n*3.1+(t?26:0))*Lh[0];er.o1.frequency.setTargetAtTime(a,r,.05),er.o2.frequency.setTargetAtTime(a*.503,r,.05),er.f.frequency.setTargetAtTime(220+n*26+(t?500:0),r,.08),er.g.gain.setTargetAtTime(s?.075+n*.0012:0,r,.08),er.nf.frequency.setTargetAtTime(i?420:1300,r,.05),er.ng.gain.setTargetAtTime(s?e?.09:i?.1:.012*Lh[1]:0,r,.06)},pause(n){_e&&(n?_e.suspend():_e.resume()).catch(()=>{})},get ready(){return!!_e}};function Oo(n){return zo[n]?Promise.resolve(zo[n]):_e?Nh[n]||(Nh[n]=(async()=>{try{let t,e=window.TT_ASSETS&&window.TT_ASSETS[n];if(e){let i=atob(e),s=new Uint8Array(i.length);for(let r=0;r<s.length;r++)s[r]=i.charCodeAt(r);t=s.buffer}else{let i=await fetch("audio/"+n+".mp3");if(!i.ok)throw 0;t=await i.arrayBuffer()}return zo[n]=await new Promise((i,s)=>_e.decodeAudioData(t,i,s))}catch{return delete Nh[n],null}})()):Promise.resolve(null)}var hs=n=>document.querySelector(n),In=hs("#ui"),ut=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i},$e=(n,t="")=>`<svg viewBox="0 0 64 64" ${t}>${n}</svg>`,qn='stroke="#0d2f28" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',Kt={pepper:$e(`<path ${qn} fill="#ff4b2e" d="M44 18c10 8 8 34-22 40-8 1-14-3-14-7 14 0 20-10 20-20 0-9 8-18 16-13z"/><path ${qn} fill="#5fc13e" d="M34 20c2-7 12-9 15 1-5-3-9 2-15-1zM43 14c0-5 3-8 8-8"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M42 27c2 8-1 15-7 20"/>`),jam:$e(`<path ${qn} fill="#e0184a" d="M14 24h36l3 8v20a7 7 0 0 1-7 7H18a7 7 0 0 1-7-7V32z"/><path ${qn} fill="#ffb02e" d="M12 10h40v13H12z"/><path ${qn} fill="#fff3da" d="M18 36h28v14H18z"/><circle cx="32" cy="43" r="4.500" fill="#e0184a"/>`),ballon:$e(`<path ${qn} fill="#2fb5e0" d="M32 50C10 40 12 7 32 7s22 33 0 43z"/><path ${qn} fill="#2fb5e0" d="m27 57 5-7 5 7z"/><path fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" d="M23 27c0-6 3-10 7-11"/>`),bel:$e(`<circle ${qn} cx="32" cy="32" r="25" fill="#bdf0ff"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M17 30c1-7 6-12 12-13"/><circle cx="45" cy="44" r="3.500" fill="#ff9fd0"/><circle cx="38" cy="49" r="2" fill="#fff"/>`),toet:$e(`<path ${qn} fill="#ffc02e" d="M24 26 54 10v44L24 38z"/><path ${qn} fill="#e8432f" d="M8 25h10a6 6 0 0 1 6 6v2a6 6 0 0 1-6 6H8a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z"/><path ${qn} fill="#ffe07a" d="M54 10c6 6 6 38 0 44-4-8-4-36 0-44z"/>`),koek:$e(`<circle ${qn} cx="32" cy="32" r="25" fill="#e0a050"/><circle cx="22" cy="22" r="4" fill="#6a3a1c"/><circle cx="42" cy="19" r="3.500" fill="#6a3a1c"/><circle cx="18" cy="40" r="3.500" fill="#6a3a1c"/><circle cx="47" cy="42" r="4" fill="#6a3a1c"/><path ${qn} fill="#fff3da" d="m32 18 12 14h-7v14H27V32h-7z"/>`),magneet:$e(`<path ${qn} fill="#e8432f" d="M10 10h14v24a8 8 0 0 0 16 0V10h14v24a22 22 0 0 1-44 0z"/><path ${qn} fill="#e9ecf2" d="M10 10h14v10H10zM40 10h14v10H40z"/>`),drift:$e('<path fill="none" stroke="#fff3da" stroke-width="6" stroke-linecap="round" d="M12 54c0-26 12-36 34-36M26 56c0-18 8-24 22-24"/><path fill="#fff3da" d="m42 6 18 12-18 12z"/>'),l:$e('<path fill="#fff3da" d="M44 10v44L12 32z"/>'),r:$e('<path fill="#fff3da" d="M20 10v44l32-22z"/>'),back:$e('<path fill="none" stroke="#fff3da" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M40 12 20 32l20 20"/>'),pause:$e('<path stroke="#fff3da" stroke-width="10" stroke-linecap="round" d="M22 14v36M42 14v36"/>'),on:$e('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M10 24h11l13-11v38L21 40H10z"/><path fill="none" stroke="#fff3da" stroke-width="5" stroke-linecap="round" d="M43 24q5 8 0 16M51 17q10 15 0 30"/>'),off:$e('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M10 24h11l13-11v38L21 40H10z"/><path stroke="#fff3da" stroke-width="5" stroke-linecap="round" d="m44 24 14 16M58 24 44 40"/>'),full:$e('<path fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M10 24V10h14M40 10h14v14M54 40v14H40M24 54H10V40"/>'),small:$e('<path fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M24 10v14H10M54 24H40V10M40 54V40h14M10 40h14v14"/>'),lock:$e('<path fill="none" stroke="#0d2f28" stroke-width="7" d="M20 30V20a12 12 0 0 1 24 0v10"/><rect x="12" y="28" width="40" height="28" rx="8" fill="#0d2f28"/><circle cx="32" cy="41" r="5" fill="#fff3da"/>'),paw:$e('<g fill="#fff3da"><ellipse cx="32" cy="43" rx="15" ry="12"/><ellipse cx="13" cy="29" rx="6" ry="8"/><ellipse cx="51" cy="29" rx="6" ry="8"/><ellipse cx="24" cy="17" rx="6" ry="9"/><ellipse cx="40" cy="17" rx="6" ry="9"/></g>'),kwast:$e('<path fill="#ffc02e" stroke="#0d2f28" stroke-width="3" stroke-linejoin="round" d="M32 6c10 14 17 22 17 33a17 17 0 0 1-34 0C15 28 22 20 32 6z"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M23 40c0 5 3 8 7 9"/>'),dob:$e('<rect x="8" y="8" width="48" height="48" rx="12" fill="#0d2f28"/><g fill="#fff3da"><circle cx="21" cy="21" r="5"/><circle cx="43" cy="43" r="5"/><circle cx="32" cy="32" r="5"/><circle cx="43" cy="21" r="5"/><circle cx="21" cy="43" r="5"/></g>'),niet:$e('<circle cx="32" cy="32" r="20" fill="none" stroke="#8a7a58" stroke-width="6"/><path stroke="#8a7a58" stroke-width="6" d="m18 46 28-28"/>'),lijst:$e('<rect x="12" y="10" width="40" height="48" rx="7" fill="#fff3da"/><rect x="23" y="5" width="18" height="11" rx="4" fill="#ff6a3a"/><path fill="none" stroke="#12a391" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="m19 28 4 4 7-8M19 44l4 4 7-8"/><path stroke="#0d2f28" stroke-width="4" stroke-linecap="round" d="M36 29h9M36 45h9"/>'),bek:n=>$e(`<path fill="none" stroke="#0d2f28" stroke-width="5" d="M16 14H7c0 12 5 17 13 18M48 14h9c0 12-5 17-13 18"/><path ${qn} fill="${n}" d="M15 7h34c0 18-5 31-13 33v8h9v9H19v-9h9v-8C20 38 15 25 15 7z"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8" d="M23 14c0 8 2 13 4 17"/>`),med:n=>$e(`<path fill="#2f74ea" d="M18 4h12l6 22H26z"/><path fill="#ec3f38" d="M46 4H34l-6 22h10z"/><circle ${qn} cx="32" cy="42" r="16" fill="${n}"/><path fill="#fff" opacity=".75" d="m32 32 3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>`),home:$e('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M32 10 8 32h7v20h12V38h10v14h12V32h7z"/>'),star:n=>$e(`<path fill="${n?"#ffc02e":"#dcc79a"}" stroke="#0d2f28" stroke-width="4" stroke-linejoin="round" d="m32 5 8 17 19 2-14 13 4 19-17-10-17 10 4-19L5 24l19-2z"/>`),mar:$e('<circle cx="32" cy="32" r="26" fill="#39d0ff"/><path fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" d="M16 40c8 4 10-18 18-16s8 12 14 8"/>')};for(let[n,t]of[["twee",[[-7,-3],[9,5]]],["drie",[[-11,2],[3,-9],[13,9]]]])Kt[n]=Kt.pepper.replace(/(<svg[^>]*>)(.*)(<\/svg>)/s,(e,i,s,r)=>i+t.map(([a,o])=>`<g transform="translate(${a+10} ${o+10}) scale(.7)">${s}</g>`).join("")+r);var Vh={pepper:"Turbopeper!",jam:"Plakjam!",ballon:"Waterballon!",bel:"Zeepbel!",toet:"Megatoeter!",drie:"Drie pepers!",magneet:"Parelmagneet!",koek:"Groeikoek!"},fm=Object.keys(Vh),bm=[{id:"rustig",n:"Rustig",top:20,ai:.915,rub:.36},{id:"vlot",n:"Vlot",top:25,ai:.985,rub:.24},{id:"turbo",n:"Turbo",top:30,ai:1.005,rub:.15}],Sm=Object.fromEntries(Object.entries({dag:[80,64,52.3],avond:[80,64,52.3],nacht:[80,64,52.3],snoep:[84.5,67.3,58],ruimte:[98,78.3,66],zee:[86.2,73,59],mist:[85.5,68.4,56.3],ijs:[109,87,73],feest:[106.5,85.7,70.8],diep:[102,82.5,67.4],speel:[95.5,81,66],pyjama:[112,89,76]}).map(([n,t])=>[n,t.map(e=>[e*1.04,e*1.14])])),Rf={dag:"jungle",avond:"woud",nacht:"pool",ruimte:"ruimte",snoep:"snoep",zee:"zee",mist:"woud",ijs:"ruimte",feest:"snoep",diep:"zee",speel:"speel",pyjama:"speel"},wm="toetertoer-v2",Vo=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},su=(n,t)=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}},ru=()=>{let n=Vo("speelkist-v1");return n&&Array.isArray(n.kids)&&n.kids.length?n:null},us=()=>ru()?.kids.map((n,t)=>String(n.name||"Speler "+(t+1)))||["Speler 1","Speler 2"],Qy=n=>Object.values(n||{}).reduce((t,e)=>t+(+e||0),0),Ze=Vo(wm),ot;if(!Ze||!Array.isArray(Ze.kids)){let n=Vo("toetertoer-v1");if(Ze={snd:n?.snd!==!1,cur:0,kids:[]},n){let{snd:t,...e}=n;e.tot=Math.max(Qy(e.st),+e.n||0),Ze.kids=us().map(()=>JSON.parse(JSON.stringify(e)))}}var Hn=()=>su(wm,Ze),au=null,Cf=n=>{let t=Ze.kids[n]={ch:0,mood:"dag",sp:0,help:!0,gt:{},st:{},best:{},n:0,tot:0,look:{},tb:{},cups:{},ct:{},op:{},...Ze.kids[n]};return _h[t.mood]||(t.mood="dag"),Ye[t.ch]||(t.ch=0),t};function ou(n){Ze.cur=n,ot=Cf(n),window.TT_TEST?.tot!=null&&(ot.tot=window.TT_TEST.tot),Ra(Ns(ot.mood))||(ot.mood="dag")}var Ds={jungle:0,mist:3,ruimte:5,ijs:9,snoep:12,feest:16,zee:20,diep:25,speel:30,pyjama:36},Pf=Object.keys(Ds),lu={mist:"jungle",ijs:"ruimte",feest:"snoep",diep:"zee",pyjama:"speel"},tM=n=>lu[n]||n,eM=Pf.filter(n=>!lu[n]),Ra=n=>ot.tot>=Ds[n]||(ot.st[n]||0)>0,nM=n=>ot.tot>=(Ye[n].z||0)||ot.ch===n,Yi=null,bi=n=>{let t=au||(Yi&&Yi.ch===n?Yi.kid:ot);return t.look[Ye[n].id]||(t.look[Ye[n].id]={})};Wt.set(Ze.snd);var Xn=new hf(hs("#gl")),Ln=new Bn(58,1,.25,900),Em=Ln,St,je,En,Zi,cn,ps=[],sn="menu",yi=1,Ii=1,nr=!1,pi=0,Ie=null,Ho=null,Si=[],wt=null,or={jungle:{def:vh,mk:Mh,veh:"",n:"Jungle",load:"De jungle wordt geplant...",dust:["#b98a5e","#6f9a3a"],leaf:["#7fbf45","#d6b23c","#4f9a34"]},ruimte:{def:z0,mk:bh,veh:"raket",n:"Ruimte",load:"De raketten worden volgetankt...",dust:["#a9a0d8","#c9c0ea"],leaf:["#2fe0ff","#ff5db6","#d7cdf0"]},snoep:{def:B0,mk:Sh,veh:"",n:"Snoepland",load:"De taarten komen uit de oven...",dust:["#c9986e","#ffe3ef"],leaf:["#ff5d8f","#ffcf3c","#57c9f0"]},zee:{def:k0,mk:wh,veh:"duik",n:"Onderwater",load:"De duikboten gaan te water...",dust:["#e8c8a0","#f2e4c8"],leaf:["#ffd8b0","#fff0d8","#ff9a8a"]},mist:{def:H0,mk:Mh,veh:"",n:"Mistvallei",load:"De paddenstoelen schieten uit de grond...",dust:["#b98a5e","#6f9a3a"],leaf:["#f0483a","#8f6bff","#7fbf45"]},ijs:{def:G0,mk:bh,veh:"raket",n:"IJsmaan",load:"Het poollicht gaat aan...",dust:["#d8f0ff","#b8dcf0"],leaf:["#2fe0ff","#ffffff","#8fd0ff"]},feest:{def:V0,mk:Sh,veh:"",n:"Taartenfeest",load:"De lampions worden aangestoken...",dust:["#c9986e","#ffd0f0"],leaf:["#ff5d8f","#ffcf3c","#b98cff"]},diep:{def:W0,mk:wh,veh:"duik",n:"Diepzee",load:"De duiklampen gaan aan...",dust:["#a8b8e0","#c8d8f8"],leaf:["#39e8ff","#ff4fc0","#8f7bff"]},speel:{def:X0,mk:Th,veh:"",n:"Speelkamer",load:"Het speelgoed wordt klaargezet...",dust:["#e2c08a","#fff3dc"],leaf:["#f0483a","#ffc22e","#2f9be8"]},pyjama:{def:Y0,mk:Th,veh:"",n:"Pyjamanacht",load:"Het nachtlampje gaat aan...",dust:["#a8a0d8","#d8d0f8"],leaf:["#ffe08a","#8fa0ff","#ff9cc8"]}},Ns=n=>or[n]?n:"jungle",dm={},Wh={},oi=null,cu,fu,du,qh=Xi("#ffffff"),If=["#ff5d8f","#ffd23c","#2fb5e0","#5fd13e","#ff6a3a"].map(Xi),iM=[[3,1.6,.3],[.5,1.7,3.2],[3.2,.6,2.6]];for(let n=us().length;n-- >0;)ou(n);ou(Math.min(ru()?.cur??Ze.cur,us().length-1)||0);var Uh=n=>{let t=new Set;Object.values(Wh).flat().forEach(e=>{e.m.root.traverse(i=>{t.add(i.geometry),t.add(i.material)})}),(n.userData.tx||[]).forEach(e=>e.dispose()),n.traverse(e=>{e.geometry&&!t.has(e.geometry)&&e.geometry.dispose(),(e.isInstancedMesh||e.isLight)&&e.dispose?.();let i=e.material;if(i&&!t.has(i)&&!Object.values(Tm).includes(i)){for(let s of["map","emissiveMap","normalMap"])i[s]?.dispose();for(let s of Object.values(i.uniforms||{}))s?.value?.isTexture&&s.value.dispose();i.dispose()}})},Tm={},hm=[],wf=[],Am=[1.1,.82,1.35,1.2,.95,.88,.6,1.5,1.25,1.62];function sM(){let n=St.ramps[0],t=s=>{let r=St.wrap(s)/St.L;if(r>St.def.log[0]-.02&&r<St.def.log[1]+.02)return!0;for(let a=-12;a<=12;a+=4)if(St.bridge[Math.floor(St.wrap(s+a)/St.ds)%St.n])return!0;return(St.def.haz||[]).some(a=>Math.abs(a[0]-r)<.02)},e=[[n.s+n.len+5,n.d,3.1]];[[.52,1],[.8,-1]].forEach(([s,r])=>{let a=s*St.L,o=0;for(;t(a)&&o++<60;)a+=6;e.push([St.wrap(a),r*(St.hw+2.6),1.35])});let i=new mt;i.add(mn([[.1,0],[.13,.5],[.2,.95],[.36,1.25],[.66,1.45],[.7,1.45],[.68,1.5],[.3,1.34],[0,1.1]],28),"#ffb81a","paint"),i.add(new ss(.33,.09,10,26),"#ffb81a","paint",[0,-.3,0]),i.add(new pn(.34,18,14),"#f0483a","paint",[0,-.85,0]),i.add(new ss(.68,.07,8,28),"#ffe28a","paint",[0,1.45,0],[Math.PI/2,0,0]),wf=e.map(([s,r,a],o)=>{let l=St.pos(s,r),f=new en,h=i.mesh();h.rotation.z=-.75,h.scale.setScalar(1.25),h.traverse(c=>{c.material&&(c.material=c.material.clone(),c.material.emissive.set("#ff9a10"),c.material.emissiveIntensity=.35)}),f.add(h);let p=new Zt(new Ts(1.6,1.8,40),new li({color:new Vt(2.4,1.7,.4),transparent:!0,opacity:.75,depthWrite:!1,side:be}));f.add(p);let x=St.ground(s,r)+a;return f.position.set(l.x,x,l.z),Zi.group.add(f),{s,d:r,y:x,g:f,i:o,halo:p}})}function rM(n){if(!wf.length)return;let t=Ns(ui),e=sn==="race"&&Se!=="samen"&&Se!=="split",i=ot.gt[t]||0;for(let s of wf){if(s.g.visible=e&&!(i>>s.i&1),!s.g.visible||(s.g.rotation.y=pi*1.8+s.i,s.halo.rotation.set(pi*1.3,0,0),s.g.position.y=s.y+Math.sin(pi*2.2+s.i)*.14,Math.random()<.16&&cn.add&&cn.burst(s.g.position.x,s.g.position.y,s.g.position.z,1,2,[[3,2.2,.5]],{s:.13,add:!0,life:.7,up:1}),!wt||!wt.go||!Ie))continue;let r=Math.abs(s.s-St.wrap(Ie.D));if(r=Math.min(r,St.L-r),r<2.2&&Math.abs(s.d-Ie.d)<3.1&&Math.abs(s.y-Ie.y)<3.4){ot.gt[t]=i|1<<s.i,ot.tot++;let a=_u(ot.gt[t]);Wt.play("win",.55,1.25),Wt.play("toet",.7,1.3),cn.burst(s.g.position.x,s.g.position.y,s.g.position.z,40,7,[[3,2.2,.5],[3,1.2,.4],[2.5,2.5,2]],{s:.24,add:!0,life:.9,up:3}),Zm(`Gouden toeter ${a} van 3!`,1),fn("hoorn"),Hn();break}}}function Ef(n){if(Ho===n)return;let t=_h[n],e=Xn.r;je&&(Uh(En.group),Uh(Zi.group),Uh(cn.o),hm.forEach(l=>l.dispose())),je=new es;let i=yh(e,t,!0),s=yh(e,t,!1),r=new ya(e);je.background=i.texture;let a=r.fromCubemap(s.texture);je.environment=a.texture,hm=[i,a],r.dispose(),je.environmentIntensity=t.env,s.dispose(),je.fog=new $a(t.fog,t.fogD),Xn.mood(t);let o=Ns(n);if(oi=or[o],St=dm[o]=dm[o]||new lf(oi.def),ko=null,[cu,fu]=oi.dust.map(Xi),du=oi.leaf.map(Xi),Wt.world(o,oi.veh),En=oi.mk(St,t,e),Tm=Mn,Zi=rm(St,t.night),sM(),je.add(En.group,Zi.group),ps=Wh[oi.veh]=Wh[oi.veh]||Ye.map((l,f)=>({m:Uo(f,oi.veh,bi(f)),lk:Lr(bi(f))})),ps.forEach(l=>je.add(l.m.root,l.m.blob)),Br(),cn=new pf,je.add(cn.o),t.night){let l=new go("#ffe2b0",260,48,.52,.75,1.5);je.add(l,l.target),En.lamp=l}Si=[],Ho=n,Ln.position.set(0,8,40),aM(-10,Ln),Xn.r.compile(je,Ln)}function Br(){ps.forEach((n,t)=>{let e=Lr(bi(t));if(e===n.lk)return;let i=n.m;n.m=Uo(t,oi.veh,bi(t)),n.lk=e;for(let s of["root","blob"])n.m[s].position.copy(i[s].position),n.m[s].rotation.copy(i[s].rotation),n.m[s].visible=i[s].visible,je.remove(i[s]),je.add(n.m[s]);i.drop()})}var aM=(n,t)=>{let e=St.pos(n,0);t.position.set(e.x,St.at(St.py,n)+3,e.z)};function Rm(n,t){let e=hs("#load");e.querySelector("p").textContent=n,e.classList.remove("off"),setTimeout(()=>requestAnimationFrame(()=>{t(),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("off")))}),window.TT_TEST?0:480)}var xe=(n,t)=>n+Math.random()*(t-n);function oM(n,t,e,i){return{...ps[n],i:n,me:i,D:t,d:e,phi:0,v:0,y:St.ground(t,e),vy:0,gvy:0,air:!1,steer:0,drift:0,ch:0,slip:0,boost:0,spin:0,inv:0,shield:0,item:null,roul:0,mar:0,ai:{lane:xe(-2.5,2.5),t:xe(1,3),use:0,sk:xe(-.025,.02)},rank:0,done:0,top:0,jmp:0}}function Xh(n,t,e){let i=St.wrap(n.D),s=St.at(St.k,i),r=St.lim(i),a=n.top*(1+.011*n.mar),o=Math.abs(n.d)>St.hw+.4&&!n.air;n.boost>0?(n.boost-=e,a*=1.4):o&&(a*=.68),n.spin>0&&(n.spin-=e,a*=.22),n.inv>0&&(n.inv-=e),n.mag>0&&(n.mag-=e),n.big>0&&(n.big-=e,a*=1.13),n.gr=Pn(n.gr||1,n.big>0?1.75:1,6,e),n.shield>0&&(n.shield-=e),n.v+=(a-n.v)*(1-Math.exp(-e*(n.v>a?n.spin>0?4:1.6:n.boost>0?4.5:.95))),n.steer=Pn(n.steer,n.spin>0?0:t.steer,t.ana?18:9,e);let l=n.steer;if(t.drift&&!n.drift&&!n.air&&n.spin<=0&&n.v>9&&Math.abs(l)>.28&&(n.drift=Math.sign(l),n.ch=0,n.vy=3.1*Math.sqrt((St.def.grav||23)/23),n.air=!0,n.me&&Wt.play("jump")),n.drift)if(!t.drift||n.spin>0||n.v<7){let x=n.ch>2.1?1.45:n.ch>.85?.75:0;x&&n.spin<=0&&(n.boost=Math.max(n.boost,x),n.me&&(Wt.play("boost",.8,x>1?1:1.2),fr(x>1?"Superdrift!":"Drift!",n),fn(x>1?"sdrift":"drift"),x>1&&fn("drift"))),n.drift=0}else n.ch+=e*(.75+.5*Math.max(0,l*n.drift));n.slip=Pn(n.slip,n.drift*.42,8,e);let f=n.v*Math.cos(n.phi)/Math.max(.45,1-s*n.d)*e;if(t.help){let x=n.drift?n.drift*.26+l*.36:l*.5;n.phi+=(x-n.phi)*(1-Math.exp(-5*e))-s*f*.24;let c=Math.abs(n.d)-(St.hw-1);c>0&&Math.abs(l)<.9&&(n.phi-=Math.sign(n.d)*Math.min(c,2)*.5*e*(1-Math.abs(l)*.5))}else n.phi+=(n.drift?n.drift*.62+l*1.05:l*1.5)*pe(n.v/9,0,1)*e-s*f;if(n.phi=pe(n.phi,-.95,.95),n.d+=n.v*Math.sin(n.phi)*e,Math.abs(n.d)>r){let x=Math.sign(n.d);if(n.d=x*r,n.phi*x>.12&&n.v>8){n.me&&Wt.play("hit",pe(n.phi*x,0,1)*1.5);let c=n.p;cn.burst(c.x,c.y+.5,c.z,6,4,du,{s:.3,drag:1})}n.phi*x>0&&(n.phi=-x*.1),n.v*=1-1.1*e}n.D+=f;let h=St.ground(n.D,n.d);if(n.air)n.vy-=(St.def.grav||23)*e,n.y+=n.vy*e,n.jmp+=e,n.y<=h&&n.vy<=Math.max(0,n.gvy)+.01&&(n.y=h,n.air=!1,n.jmp>.42&&(lM(n,9),n.me&&Wt.play("drop",.6),n.boost=Math.max(n.boost,.5)),n.vy=0),n.gvy=0;else{let x=(h-n.y)/e;n.y-h>.55?(n.air=!0,n.jmp=0,n.vy=pe(n.gvy,0,7.5),n.me&&n.vy>3&&(fr("Hoppa!",n),Wt.play("jump"),fn("sprong"))):(n.gvy=Pn(n.gvy,x,20,e),n.y=x<0?Math.max(h,n.y-Math.max(9,-x)*e):h),n.air===!1&&(n.jmp=0)}let p=St.pos(n.D,n.d);n.p={x:p.x,y:n.y,z:p.z},n.yaw=Math.atan2(p.tx,p.tz)-n.phi}var lM=(n,t)=>{let e=Math.abs(n.d)>St.hw?fu:cu;for(let i=0;i<t;i++)cn.add(n.p.x+xe(-.9,.9),n.p.y+.15,n.p.z+xe(-.9,.9),xe(-2,2),xe(.6,2.4),xe(-2,2),xe(.4,.9),.35,1.5,e,.42,!1,-1,2)};function cM(n,t){let e=Math.sin(n.yaw-n.slip*1),i=Math.cos(n.yaw-n.slip),s=Math.abs(n.d)>St.hw+.3;if(!(n.me||Math.abs(n.D-hu(n).D)<45))return;let a=(o,l)=>[n.p.x-e*l-i*o*-1*-1,n.p.y+.14,n.p.z-i*l+e*o];if(!n.air&&n.v>6){let o=n.drift||s?.9:.28;if(Math.random()<o){let l=Math.random()<.5?-1:1,[f,h,p]=a(l*.8,1);cn.add(f,h,p,-e*2+xe(-.8,.8),xe(.5,1.7),-i*2+xe(-.8,.8),xe(.35,.75),.3,s||n.drift?1.5:1,s?fu:cu,n.drift||s?.42:.26,!1,-.5,1.5)}if(s&&Math.random()<.3){let[l,f,h]=a(xe(-.8,.8),.9);cn.add(l,f,h,xe(-2,2),xe(2,5),xe(-2,2),.7,.16,.12,du[Math.random()*3|0],1,!1,-9)}}if(n.drift&&!n.air){let o=iM[n.ch>2.1?2:n.ch>.85?1:0];if(n.ch>.25)for(let l of[-1,1]){let[f,h,p]=a(l*.82,.95);cn.add(f,h,p,-e*3+xe(-2.5,2.5),xe(1,4.5),-i*3+xe(-2.5,2.5),xe(.15,.38),.2,.05,o,1,!0,-9)}}if(n.boost>0&&Math.random()<.8){let[o,l,f]=a(xe(-.4,.4),1.7);cn.add(o,l+.5,f,-e*4+xe(-1,1),xe(0,1.4),-i*4+xe(-1,1),.3,.42,.08,[2.6,.9,.2],.8,!0,0)}if(oi.veh==="duik"&&Math.random()<(n.boost>0?.9:.35)){let[o,l,f]=a(xe(-.5,.5),1.8);cn.add(o,l+.5,f,xe(-.6,.6),xe(1,2.6),xe(-.6,.6),xe(.5,1.1),.16,.26,[.8,1,1.1],.55,!0,2)}oi.def===vh&&St.bridge[Math.floor(St.wrap(n.D)/St.ds)%St.n]&&n.me&&Math.random()<.05&&cn.burst(n.p.x+i*6,1,n.p.z-e*6,4,2,[qh],{s:.2})}function fM(n){let t=n.rank/5,e={pepper:1+t*3,jam:1.6-t,ballon:n.rank?1.2+t*.6:0,bel:1.3-t*.6,toet:n.rank?.5+t*1.1:.35,drie:t*1.1,magneet:1.1-t*.5,koek:n.rank>1?t*1.2:0},i=Object.values(e).reduce((s,r)=>s+Math.max(0,r),0)*Math.random();for(let s in e)if(i-=Math.max(0,e[s]),i<=0)return s;return"pepper"}function Ta(n,t){if(n.shield>0){n.shield=0,n.inv=.8,Wt.play("pop",Ls(n)),cn.burst(n.p.x,n.p.y+1,n.p.z,16,5,[Xi("#bdf0ff"),qh],{s:.22,gr:-3});return}if(n.inv>0||n.done)return;n.spin=t==="toet"?.7:1.05,n.inv=2.6,n.boost=0,n.drift=0;let e=Math.min(n.mar,2);n.mar-=e,Wt.play(t==="ballon"?"splash":"tol",Ls(n)),n.me&&(fr(t.say||(t==="ballon"?"Kletsnat!":t==="jam"?"Plak plak!":t==="koek"?"Boem!":"Toet! Schrik!"),n),cr(0,n)),cn.burst(n.p.x,n.p.y+.8,n.p.z,t==="ballon"?34:14,t==="ballon"?6:4,t==="ballon"?[Xi("#7fdcff"),qh]:t==="jam"?[Xi("#e0184a")]:[Xi("#ffe15a")],{s:.3})}var hu=n=>wt?.pl?wt.pl.reduce((t,e)=>Math.abs(e.D-n.D)<Math.abs(t.D-n.D)?e:t):Ie,Ls=n=>n.me?1:pe(1-Math.abs(n.D-hu(n).D)/55,0,1)*.7;function uu(n){if(!wt||!wt.go||n.spin>0||n.done)return;if(!n.item){n.me&&(Wt.play("toet",.8,Am[n.i]),n.toot=.5);return}let t=n.item;if(--n.n>0||(n.item=null),n.me&&(fr(t==="drie"?Vh.pepper:Vh[t],n),cr(0,n),wt.solo||fn("ding")),t==="pepper"||t==="drie")n.boost=t==="drie"?1.3:1.9,Wt.play("boost",Ls(n));else if(t==="magneet")n.mag=8,Wt.play("bel",Ls(n),1.3);else if(t==="koek")n.big=7,n.inv=7,Wt.play("pak",Ls(n),.6);else if(t==="bel")n.shield=7,Wt.play("bel",Ls(n));else if(t==="jam"){let e=n.D-3.2,i=n.d,s=St.pos(e,i),r=am();r.position.set(s.x,St.ground(e,i)+.06,s.z),je.add(r),Si.push({k:"jam",D:e,d:i,m:r,own:n,t:45,age:0}),Wt.play("drop",Ls(n))}else if(t==="ballon"){let e=om(Ye[n.i].col);je.add(e);let i=null,s=150;for(let r of wt.ks){let a=r.D-n.D;r!==n&&!r.done&&a>1&&a<s&&(s=a,i=r)}Si.push({k:"ballon",D:n.D+2.2,d:n.d,m:e,own:n,tg:i,t:5,age:0}),Wt.play("jump",Ls(n))}else{Wt.play("toet",Math.max(Ls(n),.25),.72);let e=lm();e.position.set(n.p.x,n.p.y+.7,n.p.z),je.add(e),Si.push({k:"ring",m:e,t:.55,T:.55}),n.toot=.8;for(let i of wt.ks)i!==n&&Math.abs(i.D-n.D)<24&&(Ta(i,"toet"),n.me&&fn("raak"))}}function dM(n){Si=Si.filter(t=>{t.t-=n,t.age=(t.age||0)+n;let e=t.t<=0;if(t.k==="ring"){let i=1-t.t/t.T;t.m.scale.setScalar(2+i*24),t.m.material.opacity=1-i}else{if(t.k==="ballon"){t.D+=n*(Math.max(t.own.v,wt.sp.top)+17),t.tg&&(t.d=Pn(t.d,t.tg.d,5,n));let i=St.pos(t.D,t.d);t.m.position.set(i.x,St.ground(t.D,t.d)+1+Math.sin(t.age*9)*.12,i.z),t.m.rotation.set(0,Math.atan2(i.tx,i.tz),t.age*6),Math.random()<.5&&cn.add(i.x,t.m.position.y,i.z,xe(-1,1),xe(0,1),xe(-1,1),.5,.16,.04,Xi("#9fe6ff"),.9,!1,-6),t.tg&&t.D>t.tg.D+4&&(e=!0)}else{let i=Math.min(1,t.age*4);t.m.scale.set(i,i,i)}for(let i of wt.ks)!(i===t.own&&t.age<(t.k==="jam"?1.2:9))&&!e&&Math.abs(i.D-t.D-(t.k==="jam"?Math.round((i.D-t.D)/St.L)*St.L:0))<1.5&&Math.abs(i.d-t.d)<1.5&&i.y-St.at(St.py,i.D)<1.6&&(Ta(i,t.k),t.own.me&&!i.me&&fn("raak"),e=!0);e&&t.k==="ballon"&&t.t>0&&cn.burst(t.m.position.x,t.m.position.y,t.m.position.z,12,4,[Xi("#9fe6ff")],{s:.2})}return e&&(je.remove(t.m),t.m.traverse(i=>i.geometry&&i.geometry.dispose())),!e})}var Cm=(n,t)=>Math.sin(t*n.w+n.ph)*n.amp;function hM(){for(let n of En.haz||[]){let t=n.d=Cm(n,pi),e=St.pos(n.s,t),i=Math.abs(Math.sin(pi*(n.hop>.5?3.4:9)+n.ph)),s=St.ground(n.s,t);if(n.y=s+n.hop*i,n.g.position.set(e.x,n.y,e.z),n.g.rotation.y=n.spin?pi*2.5:Math.atan2(-e.tx,-e.tz),n.hop>.5&&n.g.scale.set(1.12-.2*i,.82+.3*i,1.12-.2*i),wt&&wt.go)for(let r of wt.ks){let a=St.wrap(r.D)-n.s;Math.abs(a)<1.9&&Math.abs(r.d-t)<(wt.sp.id==="rustig"&&r.me?1.15:1.6)&&r.y-s<1.5&&r.inv<=0&&!r.done&&(n.n=(n.n||0)+(r.me?1:0),Ta(r,n),wt.sp.id==="rustig"&&r.spin>0&&(r.spin=Math.min(r.spin,.6)))}}}function uM(n){let t=St.wrap(n.D),e=n.mag>0;if(n.y-St.at(St.py,t)>2.4&&!e)return;let i=s=>{let r=Math.abs(s-t);return Math.min(r,St.L-r)};for(let s of Zi.mar)if(s.t<=0&&Math.abs(s.d-n.d)<(e?15:1.35)&&i(s.s)<(e?9:1.3)){if(!n.me&&n.mar>5)continue;s.t=9,n.mar<10&&n.mar++,n.me&&(fn("parel"),Wt.play("coin",1,1+n.mar*.05),cn.burst(s.x,s.y,s.z,7,3,[[1.5,2.4,3]],{s:.16,add:!0,life:.5,up:1}),cr(0,n))}for(let s of Zi.boxes)if(s.t<=0&&Math.abs(s.d-n.d)<1.6&&i(s.s)<1.5){s.t=3.5;let r=s.g.position;Math.abs(n.D-hu(n).D)<60&&cn.burst(r.x,r.y,r.z,22,5,If,{s:.22,gr:-7,drag:1}),!n.item&&n.roul<=0&&(n.roul=n.me?1:.5,n.me&&Wt.play("pak"))}for(let s of Zi.pads)St.wrap(t-s.s)<s.len&&Math.abs(n.d-s.d)<s.w+.3&&!n.air&&(n.boost<.3&&n.me&&(Wt.play("boost"),fn("strook")),n.boost=Math.max(n.boost,.95))}function pM(n,t){let e=n.ai,i=St.wrap(n.D),s=St.at(St.ks,i+14);e.t-=t,e.t<0&&(e.t=xe(1.5,4),e.lane=xe(-3.2,3.2));let r=pe(s*95,-1,1)*(St.hw-2.6)*.75+e.lane*.6;if(!n.item){for(let l of Zi.boxes)if(St.wrap(l.s-i)<34&&l.t<=0&&Math.abs(l.d-n.d)<2.6){r=l.d;break}}for(let l of Si)if(l.k==="jam"){let f=l.D-n.D;f>0&&f<20&&Math.abs(l.d-n.d)<2.2&&(n.i+(l.age*.2|0))%4&&(r=l.d+(n.d>=l.d?3:-3))}for(let l of wt.ks)if(l!==n){let f=l.D-n.D;f>0&&f<7&&Math.abs(l.d-n.d)<1.7&&(r+=(n.d>=l.d?1:-1)*2.4)}for(let l of En.haz||[]){let f=St.wrap(l.s-i);if(f<26&&f>.5){let h=Cm(l,pi+f/Math.max(n.v,8));Math.abs(h-n.d)<2.9&&(n.i+Math.floor(n.D/St.L))%4&&(r=h+(n.d>=h?3.4:-3.4)),Math.abs(r)>St.hw-1.3&&(r=h-Math.sign(r)*3.6)}}r=pe(r,-(St.hw-1.3),St.hw-1.3);let a=wt.sp,o=n.D-(wt.pl?(wt.pl[0].D+wt.pl[1].D)/2:Ie.D);if(n.top=a.top*(a.ai+e.sk-pe(o/95,-.6,.75)*a.rub),n.done&&(n.top=a.top*.8),n.item&&wt.go){e.use+=t;let l=-o;if(e.use>2.2+n.i*.5){let f=n.item==="ballon"&&l>0&&l<60;(!(a.id==="rustig"&&(f||n.item==="toet"&&Math.abs(o)<26))||e.use>9)&&(a.id==="rustig"&&f?n.item=null:uu(n),e.use=0)}}return{steer:pe((r-n.d)*.34-n.phi*.6,-1,1),drift:Math.abs(s)>.026&&n.v>14,help:!0}}function mM(){let n=wt.ks;for(let t=0;t<n.length;t++)for(let e=t+1;e<n.length;e++){let i=n[t],s=n[e],r=i.D-s.D,a=i.d-s.d;if(Math.abs(r)<2.5&&Math.abs(a)<1.65&&Math.abs(i.y-s.y)<1.3){if(i.big>0!=s.big>0){let f=i.big>0?i:s,h=i.big>0?s:i;h.inv<=0&&!(h.me&&wt.sp.id==="rustig")&&(Ta(h,"koek"),f.me&&fn("reus"));continue}let o=1.65-Math.abs(a),l=2.5-Math.abs(r);if(o<l){let f=(a>=0?1:-1)*o*.5;i.d+=f,s.d-=f,i.phi+=Math.sign(f)*.05,s.phi-=Math.sign(f)*.05}else{let f=r>=0?1:-1;i.D+=f*l*.5,s.D-=f*l*.5;let h=(i.v+s.v)/2;i.v=Jt(i.v,h+f*.8,.5),s.v=Jt(s.v,h-f*.8,.5)}(i.me||s.me)&&Wt.play("hit",.45),i.shield>0&&s.shield<=0?Ta(s,"bel"):s.shield>0&&i.shield<=0&&Ta(i,"bel")}}}function Ca(){Mi=null,Ra(Ns(ot.mood))||(ot.mood="dag"),In.replaceChildren(),ui=Se==="beker"?wn.list[wn.i]:ot.mood,Rm(or[Ns(ui)].load,()=>{Ef(ui),Se==="samen"&&Kh(Ke.k[Ke.i]),Se==="split"&&Br(),Wt.music(Rf[ui]),Us()})}function Us(){Si.forEach(o=>je.remove(o.m)),Si=[];let n=Se==="tijd"||Se==="samen",t=Se==="samen"?Ke.k[Ke.i].ch:ot.ch;km(),ps.forEach(o=>o.m.root.visible=o.m.blob.visible=!1),n&&(pi=0),Zi.mar.forEach(o=>o.t=0),Zi.boxes.forEach(o=>{o.t=n?1e9:0,o.g.visible=!n});let e=bm[ot.sp],i=Se==="split"&&Yi,s=i?Yh(t).filter(o=>o!==Yi.ch).slice(0,4):Se==="beker"&&wn?[...wn.o].sort(()=>Math.random()-.5):Yh(t),a=(n?[t]:i?[s[0],s[1],t,Yi.ch,s[2],s[3]]:[s[0],s[1],s[2],t,s[3],s[4]]).map((o,l)=>oM(o,i?-5.5-(l>>1)*7:-5.5-l*3.5,l%2?2.6:-2.6,o===t||!!i&&o===Yi.ch));wt={ks:a,sp:e,solo:n,laps:Se==="race"?3:2,tot0:ot.tot,gr:n?[]:null,rn:0,t:-4.3,go:!1,n:4,time:0,res:null},Ie=a.find(o=>o.i===t),i&&(wt.pl=[Ie,a.find(o=>o.i===Yi.ch)]),a.forEach(o=>{o.top=e.top,o.m.root.visible=o.m.blob.visible=!0,Xh(o,{steer:0,help:!0},1e-4),o.v=0}),sn="race",n&&EM(),kM(),pu(!0)}var Yh=n=>Ye.map((t,e)=>e).filter(t=>t!==n).sort(()=>Math.random()-.5).slice(0,5),ds={steer:0,drift:!1,ana:!1},rr={},ze={};function pu(n){[...wt.ks].sort((e,i)=>e.done&&i.done?e.done-i.done:e.done?-1:i.done?1:i.D-e.D).forEach((e,i)=>e.rank=i);for(let e of wt.pl||[Ie])(n||e.pr!==e.rank)&&(e.pr=e.rank,cr(!0,e))}function Pm(n){if(pi+=n,he.value+=n,sn==="race"||sn==="done"){let e=wt;if(e.t+=n,e.go)e.clock=(e.clock||0)+n,e.gr&&!Ie.done&&bM(e),sn==="race"&&(e.time=e.clock);else{let r=Math.ceil(-e.t);if(r!==e.n&&r<=3&&(e.n=r,r>0&&(Mm(r),Wt.beep(523))),e.t>=0){e.go=!0,Mm("Toet!","go"),Wt.beep(1046,.45,.3),Wt.play("toet",.6,1.15);for(let a of e.pl||[Ie])a.early!=null&&a.early>-.45&&(a.boost=1.2,fr("Raketstart!",a),fn("start"),Wt.play("boost"));wt.ks.forEach(a=>{!a.me&&Math.random()<.3&&(a.boost=.5)})}}let i=Math.max(1,Math.ceil(n/.0168)),s=n/i;for(let r=0;r<i;r++)for(let a of e.ks){if(!e.go){a.m.hold=1;continue}a.me&&!a.done?(a.top=e.sp.top,Xh(a,{...a.inp||ds,help:a.pane?Ke.k[a.pn].help:ot.help},s)):Xh(a,pM(a,s),s),uM(a),a.roul>0&&(a.roul-=s,a.me&&(a.roul*12|0)!==a.rq&&(a.rq=a.roul*12|0,tg(fm[Math.random()*fm.length|0],a)),a.roul<=0&&(a.item=fM(a),a.n=a.item==="drie"?3:1,a.me&&(cr(0,a),Wt.play("pop")))),!a.done&&a.D>=e.laps*St.L&&(a.done=e.clock+1e-4-Math.min(.016,(a.D-e.laps*St.L)/Math.max(a.v,1)*.5),a.me&&(e.pl?AM(a):gM()))}e.go&&(mM(),dM(n),pu());for(let r of e.pl||[Ie]){let a=pe(Math.floor(r.D/St.L)+1,1,e.laps);a!==r.lap&&(e.solo&&e.go&&(r.item="pepper"),a===e.laps&&r.lap&&(e.ll||(e.ll=1,Wt.say("v_laatste"),Wt.music(Rf[ui],1.07)),fr("Laatste ronde!",r)),r.lap=a,cr(0,r))}for(let r of e.ks)cM(r,n),Dm(r,n);$i&&Hm(e,n),Wt.engine(Ie.v,Ie.boost>0,Ie.drift&&!Ie.air,Math.abs(Ie.d)>St.hw+.4,sn==="race"&&!e.res),GM(),e.pl?e.pl.forEach(r=>mm(n,r,r.cam)):mm(n)}else sn==="podium"?DM(n):_M(n);hM(),rM(n),Zi.step(n,pi),cn.step(n,Xn.rt.height/(2*Math.tan(Ln.fov*Math.PI/360)));let t=Ie&&sn!=="menu"&&sn!=="podium"?Ie.p:ln;En.update(n,Ie?.cam||Ln,Xn.rt.height,t),Im(Ie)}function Im(n){if(En.lamp&&n&&sn!=="menu"&&sn!=="podium"){let t=Math.sin(n.yaw),e=Math.cos(n.yaw);En.lamp.intensity=130,En.lamp.position.set(n.p.x+t*1.4,n.p.y+1.5,n.p.z+e*1.4),En.lamp.target.position.set(n.p.x+t*14,n.p.y-.2,n.p.z+e*14)}else En.lamp&&(En.lamp.intensity=45,En.lamp.position.set(ln.x,ln.y+6,ln.z+2),En.lamp.target.position.copy(ln))}var $h=new k,kw=new k,um=new Te,pm=new Te,Lm=new k(0,1,0);function Dm(n,t){let e=n.m.root,i=St.at(St.py,n.D+1.3)+St.ramp(n.D+1.3,n.d),s=St.at(St.py,n.D-1.3)+St.ramp(n.D-1.3,n.d);e.position.set(n.p.x,n.y+.02,n.p.z);let r=n.spin>0?n.spin/1.05*pt*2:0;if(n.pt=Pn(n.pt||0,n.air?pe(-n.vy*.035,-.2,.25):-Math.atan2(i-s,2.6),10,t),um.setFromAxisAngle(Lm,n.yaw-n.slip+r),pm.setFromAxisAngle($h.set(1,0,0),n.pt),e.quaternion.copy(um).multiply(pm),e.scale.setScalar(n.gr||1),n.mag>0&&n.me&&Math.random()<.5){let o=Math.random()*pt;cn.add(n.p.x+Math.cos(o)*3,n.p.y+1+Math.random(),n.p.z+Math.sin(o)*3,-Math.cos(o)*7+Math.sin(n.yaw)*n.v,0,-Math.sin(o)*7+Math.cos(n.yaw)*n.v,.35,.14,.05,[1.4,2.2,3],.9,!0,0)}let a=St.ground(n.D,n.d);n.m.blob.position.set(n.p.x,a+.07,n.p.z),n.m.blob.rotation.set(0,n.yaw-n.slip+r,0),n.m.blob.scale.setScalar(pe(1-(n.y-a)*.13,.4,1)),n.m.anim(t,{steer:n.steer,v:wt.go?n.v:.2,slip:n.slip,boost:n.boost>0,spin:n.spin>0,air:n.air,shield:n.shield>0,t:pi,happy:n.done&&n.rank<3})}function mu(){if(!wt?.pl||wt.res||!wt.pl[0].cam)return Xn.render(je,Ln);let[n,t]=wt.pl,e=Xn.r.shadowMap,i=Math.hypot(n.p.x-t.p.x,n.p.z-t.p.z)<22;Xn.duo(je,wt.pl.map(s=>({cam:s.cam,pre(){let r=s===t&&i;e.autoUpdate=!r,Xo(!1,s.cam,Fr?75:115),En.update(0,s.cam,Xn.rt.height,r?n.p:s.p),Im(s)}}))),e.autoUpdate=!0}function mm(n,t=Ie,e=Em){let i=t.camS,s=wt,r=t.yaw-t.slip*.35,a=6.3,o=3.45,l=58;t.done&&(t.orb=(t.orb||0)+n*.55,r+=Math.PI-.55+Math.sin(t.orb)*.5,a=5.2,o=1.7,l=44);let f=!s.go&&s.t<-3?Nm((-3-s.t)/1.3):0;s.pl&&(l+=6),i||(i=t.camS={yaw:r,y:t.p.y,fov:l});let h=((r-i.yaw+Math.PI)%pt+pt)%pt-Math.PI;i.yaw+=h*(1-Math.exp(-n*(t.done?2.4:6.5))),i.y=Pn(i.y,t.p.y,t.air?4:11,n),i.fov=Pn(i.fov,l+(t.boost>0?13:0),t.boost>0?6:3,n),s.pl||(Xn.boost=Pn(Xn.boost,t.boost>0&&!t.done?1:0,7,n));let p=i.yaw+f*1.9,x=(a+f*3)*(1+((t.gr||1)-1)*.5),c=t.p.x-Math.sin(p)*x,d=t.p.z-Math.cos(p)*x;e.position.set(c,Math.max(i.y+o*(1+((t.gr||1)-1)*.45)-f*.8,St.height(c,d)+.7),d),e.fov=i.fov;let m=t.done?0:7;$h.set(t.p.x+Math.sin(i.yaw)*m*(1-f),i.y+(t.done?.9:1.25),t.p.z+Math.cos(i.yaw)*m*(1-f)),e.lookAt($h),e.rotateZ(-t.steer*.018),s.pl?(e.aspect=yi/2/Ii,e.updateProjectionMatrix()):gu(t.done&&s.res?[.2,0]:[0,0])}var Nm=n=>(n=pe(n,0,1),n*n*(3-2*n)),mf=0,gf=0;function gu([n,t]){mf=Jt(mf,n,.08),gf=Jt(gf,t,.08),Math.abs(mf)+Math.abs(gf)>.002?Ln.setViewOffset(yi,Ii,mf*yi,gf*Ii,yi,Ii):Ln.clearViewOffset(),Ln.updateProjectionMatrix()}function gM(){sn="done";let n=Ie.rank;Wt.engine(0,0,0,0,!1),Wt.play("win"),setTimeout(()=>Wt.say(n===0&&!wt?.solo?"v_eerste":"v_klaar"),500),fr(wt.solo?"Finish!":n===0?"Eerste!":"Finish!"),MM(n),Hn(),ze.ctl?.forEach(i=>i.remove());let t=0,e=setInterval(()=>{if(!wt||t++>9||sn!=="done")return clearInterval(e);let i=Ie.p;cn.burst(i.x+xe(-3,3),i.y+4+xe(0,2),i.z+xe(-3,3),22,4,If,{s:.24,gr:-3,drag:1.2,life:2})},260);setTimeout(()=>sn==="done"&&eg(),window.TT_TEST?1e9:2700)}var re=(n,t,e,i)=>{let s=ut("button",n,t);return i&&s.setAttribute("aria-label",i),s.onclick=()=>{Wt.unlock(),Wt.play("pop"),e(s)},s},Zh=document.documentElement,_f=()=>document.fullscreenElement||document.webkitFullscreenElement,Um=Zh.requestFullscreen||Zh.webkitRequestFullscreen,gm=!!Um&&!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),xM=()=>navigator.standalone===!0||matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches,Fm=/iPhone|iPod/.test(navigator.userAgent);function vM(){return xM()&&!_f()||!gm&&!Fm?"":re("rnd fs",_f()?Kt.small:Kt.full,async()=>{if(!gm)return xm();try{if(_f())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{await Um.call(Zh,{navigationUI:"hide"});try{await screen.orientation.lock("landscape")}catch{}}}catch{xm()}},"Volledig scherm")}function xm(){let n=ut("div","ov"),t=ut("div","box");t.append(ut("h2","","Volledig scherm"),ut("p","",Fm?window.TT_PREVIEW?"Op een iPhone kan dit niet in de proefversie. Zet Speelkist op je beginscherm en open Toetertoer van daaruit.":"Tik in Safari op Deel en kies \u201CZet op beginscherm\u201D. Open Speelkist daarna vanaf het beginscherm: dan vult de race het hele scherm.":"Deze browser laat hier geen volledig scherm toe."),re("big","Ok\xE9",()=>n.remove())),n.append(t),In.append(n)}for(let n of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(n,()=>{document.querySelectorAll(".fs").forEach(t=>t.innerHTML=_f()?Kt.small:Kt.full),Pa()});var xu=()=>re("rnd",Ze.snd?Kt.on:Kt.off,n=>{Ze.snd=!Ze.snd,Hn(),Wt.set(Ze.snd),n.innerHTML=Ze.snd?Kt.on:Kt.off},"Geluid aan of uit"),lr=n=>`${n/60|0}:${(n%60).toFixed(1).padStart(4,"0").replace(".",",")}`,Wo=(n,t)=>window.TT_IMG&&window.TT_IMG[t]||`img/${t}.${n}`,ln=new k,Fh=0,sr=1;function On(){sn="menu",Mi=null,wn=Ke=Yi=null,En&&Xo(!0),Ym(),km(),au=null,Br(),wt=null,Ie=null,Xn.boost=0,Wt.engine(0,0,0,0,!1),Si.forEach(h=>je.remove(h.m)),Si=[],Oh(ot.ch);let n=ut("div","gar"),t=ut("h1"),e=ut("p"),i=ut("div","por"),s=h=>{ot.ch=h,Hn(),Oh(h),t.textContent=Ye[h].name,e.textContent=`${Ye[h].what}, ${{raket:"in een raket",duik:"in een duikboot"}[oi.veh]||"met "+Ye[h].kart}`,[...i.children].forEach((p,x)=>{p.classList.toggle("on",x===h)})};Ye.forEach((h,p)=>{let x=!nM(p),c=re("",`<img alt="" data-p="${p}" src="${Gr(p)}">`+(x?`<i>${Kt.lock}</i>`:""),()=>{if(x){Oh(p),t.textContent=h.name,e.innerHTML=`${h.what}: nog <b>${h.z-ot.tot}</b> ${Kt.star(1)}`,Wt.play("drop",.5),[...i.children].forEach((d,m)=>d.classList.toggle("on",m===p)),r.lastChild.style.visibility=r.firstChild.style.visibility="hidden";return}r.lastChild.style.visibility=r.firstChild.style.visibility="",s(p),Wt.play("toet",.4,.9+p*.06)},h.name+(x?`, nog ${h.z-ot.tot} sterren`:""));x&&c.classList.add("dicht"),c.style.setProperty("--c",h.col),i.append(c)});let r=ut("div","row");r.append(re("sm","Aankleden",()=>yu()),re("big","Kies een race",kr)),n.append(t,e,i,r),setTimeout(Km,60);let a=ut("div","top");!window.TT_PREVIEW&&a.append(re("rnd",Kt.home,()=>location.href="../index.html","Terug naar Speelkist"));let l=re("chip",`<span></span>${Kt.star(1)}<b>${ot.tot}</b>`,jm,"Wie speelt er?");l.firstChild.textContent=us()[Ze.cur],a.append(ut("div","logo","Toetertoer"),ut("i"),NM(),l,vM(),xu()),a.querySelector(".logo").style.fontSize="clamp(30px,8.5vmin,58px)",In.replaceChildren(a,n),s(ot.ch);let f=Rf[Ho]||"jungle";if(Wt.ready)Wt.music(f);else{let h=()=>{Wt.unlock(),sn==="menu"&&(Wt.music(f),Wt.say("v_welkom"))};addEventListener("pointerup",h,{once:!0})}}var Om=0;function Oh(n){Om=n,sr=0;let t=-9,e=St.pos(t,0),i=St.ground(t,0);ln.set(e.x,i,e.z),ps.forEach((s,r)=>{let a=n===r;s.m.root.visible=s.m.blob.visible=a,a&&(s.m.root.position.copy(ln),s.m.root.rotation.set(0,Math.atan2(e.tx,e.tz),0),s.m.blob.position.set(e.x,i+.07,e.z),s.m.blob.rotation.set(0,s.m.root.rotation.y,0),s.m.blob.scale.setScalar(1))})}var Mi=null,xf=0,vf=1;function _M(n){let t=oi.veh?1:0;Fh+=n,sr=Math.min(1,sr+n*2.4);let e=ps[Om].m,i=e.root.rotation.y+.55+Math.sin(Fh*.35)*.38,s=5.5+t*1.1,r=1+2.2*Math.pow(1-sr,2)*Math.sin(sr*9)*.12;Ln.fov=38;let a=Mi&&Mi!=="c"&&Mi!=="p",o=bi(ot.ch).h?1:0;xf=Pn(xf,a?1:0,5,n),vf=Pn(vf,a?e.seat+.95+(Mi==="h"?.3+t*.35:0):1+t*.3+o*(.12+t*.2),5,n);let l=Jt(s+o*(.3+t*.5),t?5:3.9,xf);Ln.position.set(ln.x+Math.sin(i)*l,ln.y+Jt(1.65,vf+.35,xf),ln.z+Math.cos(i)*l),Ln.lookAt(ln.x,ln.y+vf,ln.z),e.root.scale.set(1/Math.sqrt(r),r,1/Math.sqrt(r)),e.anim(n,{steer:Math.sin(Fh*.9)*.5,v:0,slip:0,t:pi,happy:sr<1,look:0}),gu([.2,0])}var wa={dag:["Ochtend",'<circle cx="32" cy="32" r="12" fill="#ffc02e"/><path stroke="#ffc02e" stroke-width="5" stroke-linecap="round" d="M32 6v7M32 51v7M6 32h7M51 32h7M14 14l5 5M45 45l5 5M50 14l-5 5M19 45l-5 5"/>'],avond:["Zonsondergang",'<path fill="#ff8a3c" d="M14 42a18 18 0 0 1 36 0z"/><path stroke="#ff8a3c" stroke-width="5" stroke-linecap="round" d="M6 51h52M32 10v8M10 24l6 5M54 24l-6 5"/>'],nacht:["Vuurvliegnacht",'<path fill="#8fb4ff" d="M40 8a24 24 0 1 0 16 36A22 22 0 0 1 40 8z"/>']},yM=Object.keys(wa),vm=[["race","Race"],["beker","Beker"],["tijd","Tijdrit"],["split","Met twee"],["samen","Om de beurt"]];function kr(){let n=ut("div","pick"),t=ut("div","cards"),e=ut("div","opt"),i=re("big","Racen!",()=>{if(Se==="beker"){if(!_m(Go[ot.cu||0]))return;vu(ot.cu||0)}else Se==="samen"?Gm():Se==="split"?Vm():Ca()}),s=()=>wa[ot.mood]?ot.mood:wa[ot.jm]?ot.jm:"dag",r=ut("div","seg jm"),a=ut("div","vs"),o=(E,M,v,_)=>{let w=re("dicht",`${E}<i>${Kt.lock}</i><b>${M}</b><span>${_||`nog ${v} ${Kt.star(1)}`}</span>`,()=>{Wt.play("drop",.6),w.classList.remove("nee"),w.offsetWidth,w.classList.add("nee")},M+(_?"":`, nog ${v} sterren`));return w},l=E=>`<img alt="" src="${Wo("jpg","m_"+E)}">`,f=()=>{let E=t.scrollLeft;if(t.replaceChildren(),n.dataset.md=Se,[...h.children].forEach((M,v)=>M.className=vm[v][0]===Se?"on":""),Se==="beker")Go.forEach((M,v)=>{let _=`<div class="trio">${M.list.map(l).join("")}</div>`,w=ot.cups[M.id]||0;t.append(_m(M)?re(v===(ot.cu||0)?"on":"",`${_}<b>${M.n}</b><span>${w?Kt.bek(Jh[w]):"nog te winnen"}</span>`,()=>{ot.cu=v,Hn(),f()}):o(_,M.n,0,"nog "+(Ds[M.list.map(Ns).sort((T,A)=>Ds[A]-Ds[T])[0]]-ot.tot)+" "+Kt.star(1)))});else for(let M of Pf){let v=M==="jungle"?s():M,_=ot.st[v]||0;if(!Ra(M)){t.append(o(l(v),or[M].n,Ds[M]-ot.tot));continue}let w=ot.tb[v+ot.sp];t.append(re(v===ot.mood?"on":"",`${l(v)}<b>${or[M].n}</b><span>${Se==="tijd"?w?Kt.med(jh[Bm(v,ot.sp,w)])+lr(w):"nog geen tijd":[1,2,3].map(T=>Kt.star(T<=_)).join("")}<u class="gt">${Kt.toet}${_u(ot.gt[M]||0)}/3</u></span>`,()=>{ot.mood=v,Hn(),f()}))}if(r.style.display=Se!=="beker"&&wa[ot.mood]?"":"none",r.replaceChildren(...yM.map(M=>re(M===ot.mood?"on":"",$e(wa[M][1]),()=>{ot.mood=ot.jm=M,Hn(),f()},wa[M][0]))),a.style.display=Se==="samen"||Se==="split"?"":"none",Se==="samen"||Se==="split"){let M=us();(ot.vs==null||ot.vs===Ze.cur||ot.vs>=M.length)&&(ot.vs=M.findIndex((w,T)=>T!==Ze.cur));let v=ut("b"),_=re("",null,()=>{let w=ot.vs;do w=(w+1)%M.length;while(w===Ze.cur);ot.vs=w,Hn(),f()});v.textContent=M[Ze.cur],_.textContent=ot.vs<0?"Speler 2":M[ot.vs],a.replaceChildren(v,ut("i","","tegen"),_)}t.scrollLeft=E,i.textContent=Se==="beker"?"Start de beker!":Se==="samen"||Se==="split"?"Samen racen!":"Racen!"},h=ut("div","seg mds");vm.forEach(([E,M])=>h.append(re("",M,()=>{Se=E,f()})));let p=ut("div","seg");bm.forEach((E,M)=>{let v=re(M===ot.sp?"on":"",E.n,()=>{ot.sp=M,Hn(),[...p.children].forEach((_,w)=>_.className=w===M?"on":""),f()});p.append(v)});let x=ut("div","seg");[["Stuurhulp",!0],["Zelf sturen",!1]].forEach(([E,M])=>{let v=re(M===ot.help?"on":"",E,()=>{ot.help=M,Hn(),[...x.children].forEach(_=>_.className=_===v?"on":"")});x.append(v)}),e.append(r,p,x);let c=ut("div","top");c.append(re("rnd",Kt.back,On,"Terug"),ut("i"),h,ut("i"),xu());let d=ut("div","row");d.append(a,i);let m=ut("div","cw"),u=(E,M)=>re("rnd "+(E<0?"vl":"vr"),M,()=>{let v=t.firstChild;t.scrollBy({left:E*2*(v.offsetWidth+12),behavior:"smooth"})},E<0?"Vorige banen":"Volgende banen"),g=u(-1,Kt.l),y=u(1,Kt.r),S=()=>{g.classList.toggle("uit",t.scrollLeft<8),y.classList.toggle("uit",t.scrollLeft>t.scrollWidth-t.clientWidth-8)};t.addEventListener("scroll",S),m.append(t,g,y),n.append(m,e,d),f(),In.replaceChildren(n,c);let b=()=>{let E=t.querySelector(".on");E&&(t.scrollLeft=E.offsetLeft-(t.clientWidth-E.offsetWidth)/2),S()};b(),[...h.children].forEach(E=>E.addEventListener("click",b))}var Se="race",ui="dag",wn=null,Ke=null,$i=null,ar=null,zm=[10,8,6,4,3,1],Jh=["","#d58a4e","#d7dde8","#ffc02e"],jh=["#d8c39a","#d58a4e","#d7dde8","#ffc02e"],Go=[{id:"jungle",n:"Junglebeker",list:["dag","avond","nacht"]},{id:"zoet",n:"Snoepbeker",list:["ruimte","dag","snoep"]},{id:"diep",n:"Parelbeker",list:["nacht","snoep","zee"]},{id:"groot",n:"Grote Beker",list:["ruimte","snoep","avond","zee"]},{id:"avontuur",n:"Avonturenbeker",list:["mist","ijs","feest","diep"]},{id:"speel",n:"Speelgoedbeker",list:["speel","feest","pyjama"]}],_m=n=>n.list.every(t=>Ra(Ns(t)));function Kh(n){au=n,Br()}function MM(n){let t=ui+ot.sp,e=wt.tot0;if(wt.news=[],wt.solo){let i=wt.time;if(Se==="tijd"){let s=ot.tb[t];wt.old=s,wt.med=Bm(ui,ot.sp,i),wt.rec=!s||i<s,wt.stars=Math.max(1,wt.med),wt.rec&&(ot.tb[t]=+i.toFixed(3),SM(t,wt)),fn("tijd"),wt.med===3&&fn("ttgoud")}else if(Ke.t[Ke.i]=i,Ke.rec[Ke.i]=wt.gr,wt.rec=!1,wt.stars=Ke.i?1:0,Ke.i){fn("samen");let s=Ke.k[1];s!==ot&&(s.tot+=1)}}else{let i=wt.stars=[3,2,1][n]||1;ot.st[ui]=Math.max(ot.st[ui]||0,i),wt.rec=Se==="race"&&(!ot.best[t]||wt.time<ot.best[t]),wt.rec&&(ot.best[t]=wt.time),Se==="beker"&&wt.ks.forEach(s=>wn.p[s.i]+=zm[s.rank]),fn("race"),ot.ct.dier=(ot.ct.dier||0)|1<<ot.ch,n===0&&(fn("win"),ot.sp>0&&fn("winvlot"),St.def.over&&fn("viaduct"),ot.sp>1&&fn("winturbo"),ot.ct.wereld=(ot.ct.wereld||0)|1<<eM.indexOf(tM(Ns(ui)))),fn()}ot.tot+=wt.stars,ot.n++,wt.news=qo(e,ot.tot)}var Bm=(n,t,e)=>{let i=Sm[n]?.[t]||[0,0];return e<=i[0]?3:e<=i[1]?2:1},Qh="toetertoer-schim";function bM(n){if(n.clock<n.rn*.2)return;n.rn++;let t=Ie;n.gr.push(Math.round(t.D*10),Math.round(t.d*20),Math.round(Math.max(0,t.y-St.ground(t.D,t.d))*20),Math.round(t.slip*50))}function SM(n,t){let e=Vo(Qh)||{},i=t.gr,s=i.map((a,o)=>o<4?a:a-i[o-4]);e[Ze.cur+n]={c:ot.ch,l:{...bi(ot.ch)},r:s.join()};let r=Object.keys(e);r.length>40&&delete e[r[0]],su(Qh,e)}function wM(n){let t=(Vo(Qh)||{})[Ze.cur+n];if(!t)return null;let e=t.r.split(",").map(Number);for(let i=4;i<e.length;i++)e[i]+=e[i-4];return{c:t.c,l:t.l,r:e}}var zh=null;function EM(){let n=null;if(Se==="tijd"?n=wM(ui+ot.sp):Ke.i&&(n={c:Ke.k[0].ch,l:Ke.k[0].look[Ye[Ke.k[0].ch].id],r:Ke.rec[0]}),!n||!n.r||n.r.length<8||!Ye[n.c])return;zh||(zh=new me({vertexColors:!0,transparent:!0,opacity:.42,roughness:.4,emissive:"#5fc8ff",emissiveIntensity:.35,depthWrite:!1}));let t=Uo(n.c,oi.veh,n.l);t.root.traverse(e=>{e.isMesh&&e.geometry.attributes.color&&(e.material=zh,e.castShadow=e.receiveShadow=!1,e.renderOrder=4)}),je.add(t.root),$i={m:t,i:n.c,r:n.r,p:{x:0,y:0,z:0},D:0,d:0,y:0,yaw:0,slip:0,v:0,steer:0,vy:0,spin:0},Hm({clock:0,go:!1},.016)}function km(){$i&&($i.m.root.parent?.remove($i.m.root),$i.m.drop(),$i=null)}function Hm(n,t){let e=$i,i=e.r.length/4,s=Math.min(i-1,(n.clock||0)/.2),r=Math.min(i-2,s|0),a=Math.min(1,s-r),o=c=>Jt(e.r[r*4+c],e.r[r*4+4+c],a),l=o(0)/10;e.v=Math.max(0,(l-e.D)/t),e.D=l;let f=o(1)/20;e.steer=Pn(e.steer,pe((f-e.d)/t*.15,-1,1),6,t),e.d=f,e.slip=o(3)/50,e.y=St.ground(l,f)+o(2)/20,e.air=o(2)>4;let h=St.pos(l,f);e.p={x:h.x,y:e.y,z:h.z},e.yaw=Math.atan2(h.tx,h.tz),wt&&Dm(e,t);let x=Ie?Math.abs(l-Ie.D):9;e.m.root.visible=x>2.2||x<-1,e.m.blob.visible=!1}var tu=(n,t)=>`${Math.abs(n-t).toFixed(1).replace(".",",")} seconden`;function Tf(n,t,e,...i){ir?.classList?.add("li"),ze.pos?.remove(),ze.inf?.remove(),ze.map?.parentNode?.remove(),wt.res=1;let s=ut("div","ov res"),r=ut("div","box");return r.append(ut("h2","",n)),t!=null&&r.append(ut("div","sts",t)),r.append(ut("div","mid",e),...i),s.append(r),In.append(s),r}function TM(){let n=wt,t=Sm[ui]?.[ot.sp]||[0,0],e=ut("div","row");e.append(re("sm","Andere baan",()=>{On(),kr()}),re("sm","Ander dier",On)),Tf(n.rec&&n.old?"Nieuw record!":["","Gereden!","Zilver, knap!","Goud, wauw!"][n.med],Kt.med(jh[n.med]),`<div class="groot">${lr(n.time)}</div>${n.old?n.rec?`${tu(n.time,n.old)} sneller dan je schim`:`${tu(n.time,n.old)} trager dan je schim`:"Volgende keer race je tegen je eigen schim."}<br>${n.med<3?`${Kt.med(jh[n.med+1])} vanaf ${lr(t[n.med===1?1:0])}`:""}`,re("big","Nog een keer",()=>Us()),e),n.news?.length&&Hr(n.news)}function Gm(){let n=ot.vs>=0?ot.vs:1;Ke={i:0,k:[ot,Cf(n)],n:[us()[Ze.cur],us()[n]||"Speler 2"],t:[],rec:[]},Ca()}function Vm(){let n=ot.vs>=0?ot.vs:1,t=Cf(n);Yi={ch:t.ch!==ot.ch?t.ch:Ye.findIndex((i,s)=>s!==ot.ch&&t.tot>=(i.z||0)),kid:t},Ke={i:0,k:[ot,t],n:[us()[Ze.cur],us()[n]||"Speler 2"],w:[0,0]},Ca()}function AM(n){Wt.play("win"),fr(n.rank?`${n.rank+1}e!`:"Eerste!",n),n.pane.ctl.forEach(r=>r.remove());let t=0,e=wt,i=setInterval(()=>{if(wt!==e||t++>7)return clearInterval(i);cn.burst(n.p.x+xe(-3,3),n.p.y+4+xe(0,2),n.p.z+xe(-3,3),18,4,If,{s:.24,gr:-3,drag:1.2,life:2})},260);if(!e.pl.every(r=>r.done))return;sn="done",Wt.engine(0,0,0,0,!1),e.gs=e.pl.map(r=>[3,2,1][r.rank]||1);let s=ot.tot;ot.tot+=e.gs[0],Ke.k[1].tot+=e.gs[1],ot.n++,fn("samen"),e.news=qo(s,ot.tot),Hn(),setTimeout(()=>Wt.say("v_klaar"),500),setTimeout(()=>wt===e&&sn==="done"&&Wm(),window.TT_TEST?1e9:2700)}function Wm(){let n=wt,t=Ke,e=n.pl[0].rank<n.pl[1].rank?0:1;t.w[e]++,Xo(!0),n.pl.forEach(r=>r.pane.el.remove()),document.querySelector(".mid2")?.remove(),Ie=n.pl[e],Ln.aspect=yi/Ii,n.pl2=n.pl,n.pl=null,Ie.camS=null;let i=ut("div","row");i.append(re("sm","Andere baan",()=>{let r=Se;On(),Se=r,kr()}),re("sm","Stoppen",On)),ze={};let s=Tf("",Kt.bek("#ffc02e"),`<ol class="duo">${[e,1-e].map((r,a)=>`<li class="${a?"":"me"}"><img alt="" src="${Gr(n.pl2[r].i)}"><span>${Aa(t.n[r])}</span><b>${n.pl2[r].rank+1}e</b><em>+${n.gs[r]}${Kt.star(1)}</em></li>`).join("")}</ol>${t.w[0]+t.w[1]>1?`Stand: ${Aa(t.n[0])} <b>${t.w[0]}</b>, ${Aa(t.n[1])} <b>${t.w[1]}</b>`:`${lr(n.pl2[e].done)} voor de winnaar`}`,re("big","Revanche!",()=>Us()),i);s.querySelector("h2").textContent=t.n[e]+" wint!",n.news?.length&&Hr(n.news)}var ym=(n,t,e)=>{n.addEventListener("pointerdown",i=>{i.preventDefault(),Wt.unlock();try{n.setPointerCapture(i.pointerId)}catch{}n.classList.add("on"),t()});for(let i of["pointerup","pointercancel"])n.addEventListener(i,()=>{n.classList.remove("on"),e&&e()})};function RM(){In.replaceChildren(),ze={};let n=ze.map=ut("canvas"),t=ut("div","mid2");n.id="map",n.width=n.height=208,t.append(re("rnd",Kt.pause,Df,"Pauze"),n);let e=[];wt.pl.forEach((i,s)=>{i.pn=s,i.cam=new Bn(64,1,.25,900),i.inp={steer:0,drift:!1};let r=ut("div","pane p"+s),a=ut("div","pos"),o=ut("div","info"),l=ut("div","zone",`<i></i><i></i><b class="l">${Kt.l}</b><b class="r">${Kt.r}</b>`),f=ut("div","act"),h=ut("div","act lft"),p=ut("button","it"),x=ut("button","dr",Kt.drift+"<em>Drift</em>"),c=ut("div","wie2");c.textContent=Ke.n[s],p.setAttribute("aria-label","Voorwerp gebruiken of toeteren"),x.setAttribute("aria-label","Driften"),f.append(p),h.append(x),i.pane={el:r,pos:a,inf:o,it:p,ctl:[l,f,h]};let d=new Map,m=yi*(s?.75:.25),u=S=>(nr?S.clientY:S.clientX)<m?-1:1,g=s?["ArrowLeft","ArrowRight"]:["a","d"],y=()=>{let S=0;for(let E of d.values())S=E;i.inp.steer=S||(rr[g[1]]?1:0)-(rr[g[0]]?1:0);let b=l.children;for(let E of[0,2])b[E].classList.toggle("on",i.inp.steer<0);for(let E of[1,3])b[E].classList.toggle("on",i.inp.steer>0)};e.push([y,d]),l.addEventListener("pointerdown",S=>{S.preventDefault(),Wt.unlock(),d.delete(S.pointerId),d.set(S.pointerId,u(S));try{l.setPointerCapture(S.pointerId)}catch{}y()}),l.addEventListener("pointermove",S=>{d.has(S.pointerId)&&d.get(S.pointerId)!==u(S)&&(d.set(S.pointerId,u(S)),y())});for(let S of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(S,b=>{d.delete(b.pointerId),y()});ym(x,()=>i.inp.drift=!0,()=>i.inp.drift=!1),ym(p,()=>Lf(i)),r.append(l,a,o,c,h,f),In.append(r),cr(0,i),setTimeout(()=>c.remove(),6e3)}),ze.upd=()=>e.forEach(i=>i[0]()),ze.rel=()=>e.forEach(i=>{i[1].clear(),i[0]()}),ze.upd(),In.append(t)}var Aa=n=>{let t=ut("i");return t.textContent=n,t.innerHTML};function CM(){let n=Ke;if(!n.i){let s=Tf("Klaar, "+n.n[0]+"!",null,`<div class="groot">${lr(wt.time)}</div>Geef de telefoon door aan <b>${Aa(n.n[1])}</b>. Je racet tegen de schim van ${Aa(n.n[0])}.`,re("big","",()=>{n.i=1,Kh(n.k[1]),Us()}));s.querySelector("h2").textContent="Klaar, "+n.n[0]+"!",s.querySelector(".big").textContent=n.n[1]+" is klaar!";return}let t=n.t[0]<=n.t[1]?0:1,e=ut("div","row");e.append(re("sm","Andere baan",()=>{On(),kr()}),re("sm","Stoppen",On));let i=Tf("",Kt.bek("#ffc02e"),`<ol class="duo">${[t,1-t].map((s,r)=>`<li class="${r?"":"me"}"><span>${Aa(n.n[s])}</span><b>${lr(n.t[s])}</b></li>`).join("")}</ol>Het scheelt ${tu(n.t[0],n.t[1])}. Jullie krijgen elk een ster.`,re("big","Revanche!",()=>{n.i=0,n.t=[],n.rec=[],n.k.reverse(),n.n.reverse(),Kh(n.k[0]),Us()}),e);i.querySelector("h2").textContent=n.n[t]+" wint!",wt.news?.length&&Hr(wt.news)}function vu(n){let t=Go[n];wn={q:t,list:t.list,i:0,o:Yh(ot.ch),p:Ye.map(()=>0)},Ca()}var qm=()=>[ot.ch,...wn.o].sort((n,t)=>wn.p[t]-wn.p[n]||(t===ot.ch)-(n===ot.ch)),PM=()=>{let n=qm(),t=n.indexOf(ot.ch);return`Race ${wn.i+1} van ${wn.list.length}. Jij staat <b>${t+1}e</b> met <b>${wn.p[ot.ch]}</b> punten${t?`, ${Ye[n[0]].name} leidt met ${wn.p[n[0]]}`:""}.`};function IM(){wn.i<wn.list.length-1?(wn.i++,Ca()):Xm()}function LM(n){let t=new mt,e="metal";t.add(mn([[0,0],[.42,0],[.42,.12],[.3,.2],[.12,.3],[.1,.55],[.2,.68],[.44,.9],[.56,1.25],[.6,1.5],[.55,1.5],[.5,1.25],[.38,.95],[0,.8]],30),n,e);for(let s of[-1,1])t.add(Ft([[s*.53,1.35,0],[s*.85,1.35,0],[s*.82,1,0],[s*.42,.88,0]],.05,16,8),n,e);t.add(Et(.95,.24,.95,.06),"#4a2f6a","paint",[0,-.1,0]);let i=new ri;for(let s=0;s<10;s++){let r=s/10*pt,a=s%2?.1:.22;i[s?"lineTo":"moveTo"](Math.sin(r)*a,Math.cos(r)*a)}for(let s of[.5,-.5])t.add(new fi(i,{depth:.04,bevelEnabled:!1}),"#ffffff","paint",[0,1.18,s-(s<0?.04:0)]);return t.mesh()}function Xm(){let n=qm(),t=n.indexOf(ot.ch),e=t<3?3-t:0,i=wn.q,s=ot.tot;e&&(ot.cups[i.id]=Math.max(ot.cups[i.id]||0,e),ot.tot+=e*2,e===3&&fn("beker")),Hn(),sn="podium",wt=null,Ie=null,Si.forEach(m=>je.remove(m.m)),Si=[],Wt.engine(0,0,0,0,!1),Wt.music(Rf[Ho]||"jungle"),Wt.play("win");let r=St.pos(-9,0),a=St.ground(-9,0),o=Math.atan2(r.tx,r.tz);ln.set(r.x,a,r.z);let l=new en,f=new mt;if([[0,1.5,"#ffc02e"],[3,1,"#d7dde8"],[-3,.6,"#d58a4e"]].forEach(([m,u,g],y)=>{f.add(Et(2.9,u,4,.12),y?"#fff3da":"#ff6a3a","paint",[m,u/2,0]),f.add(st(.5,.5,.08,28),g,"metal",[m,u/2,2.02],[Math.PI/2,0,0])}),l.add(f.mesh()),l.position.copy(ln),l.rotation.y=o,ps.forEach(m=>m.m.root.visible=m.m.blob.visible=!1),ar={g:l,ks:[],t:0},n.slice(0,3).forEach((m,u)=>{let g=ps[m].m,y=[0,3,-3][u];g.root.visible=!0,g.root.position.set(y,[1.5,1,.6][u],0).applyAxisAngle(Lm,o).add(ln),g.root.quaternion.identity(),g.root.rotation.set(0,o,0),g.root.scale.setScalar(1),ar.ks.push(g)}),e){let m=ar.tr=LM(Jh[e]);m.position.set([0,3,-3][t],[1.5,1,.6][t]+4.1,.2),m.scale.setScalar(.85),l.add(m)}je.add(l);let h=ut("div","ov res"),p=ut("div","box");p.append(ut("h2","",["Jij wint de "+i.n+"!","Zilver in de "+i.n+"!","Brons in de "+i.n+"!"][t]||"Goed geracet!"),ut("div","sts",e?Kt.bek(Jh[e]):""),ut("ol","rank",n.map((m,u)=>`<li class="${m===ot.ch?"me":""}">${u+1}<img alt="" src="${Gr(m)}">${Ye[m].name}<em>${wn.p[m]}</em></li>`).join("")),ut("div","",e?`Extra: +${e*2} ${Kt.star(1)}`:"Bij de eerste drie win je een beker. Probeer het nog eens!"));let x=qo(s,ot.tot),c=Go.indexOf(i),d=ut("div","row");d.append(re("sm","Opnieuw",()=>{Ym(),vu(c)}),re("big","Klaar",()=>{On(),kr()})),p.append(d),h.append(p),In.replaceChildren(h),x.length&&Hr(x)}function Ym(){ar&&(je.remove(ar.g),ar.g.traverse(n=>n.geometry?.dispose()),ar=null)}function DM(n){let t=ar;t.t+=n;let e=Math.atan2(St.at(St.tx,-9),St.at(St.tz,-9))+Math.sin(t.t*.4)*.4+.1,i=17-3.5*Nm(t.t/2.5);Ln.fov=40,Ln.position.set(ln.x+Math.sin(e)*i,ln.y+4,ln.z+Math.cos(e)*i),Ln.lookAt(ln.x,ln.y+2.9,ln.z),t.ks.forEach((s,r)=>s.anim(n,{steer:0,v:0,slip:0,t:pi+r,happy:!0,look:Math.sin(pi*1.5+r)*.3})),t.tr&&(t.tr.rotation.y+=n*1.6),(t.c=(t.c||0)-n)<0&&(t.c=.35,cn.burst(ln.x+xe(-4,4),ln.y+5.5+xe(0,1.5),ln.z+xe(-2,3),16,4,If,{s:.22,gr:-3,drag:1.2,life:2.4})),gu([.235,0])}var _u=n=>{let t=0;for(;n;)t+=n&1,n>>=1;return t},Or=[["r1","Rijd een race uit","race",1],["p1","Pak 25 parels","parel",25],["d1","Gebruik 5 voorwerpen","ding",5],["k1","Kleed je dier aan","kleed",1],["j1","Vlieg 5 keer van een schans","sprong",5],["s1","Rijd over 10 turbostroken","strook",10],["b1","Start met een raketstart: toeter vlak voor het licht op Toet! springt","start",1],["f1","Maak 5 drifts: stuur en houd Drift vast","drift",5],["w1","Win een race","win",1],["t1","Rijd een tijdrit","tijd",1],["m1","Race een keer met twee","samen",1],["h1","Raak 10 racers met een voorwerp","raak",10],["f2","Maak 5 superdrifts: hou een drift lang vol","sdrift",5],["a1","Race met 3 verschillende dieren","dier",3],["p2","Pak 150 parels","parel",150],["b2","Win een gouden beker","beker",1],["w2","Win op Vlot of Turbo","winvlot",1],["g1","Win in 4 werelden","wereld",4],["j2","Vlieg 30 keer van een schans","sprong",30],["a2","Race met 6 verschillende dieren","dier",6],["t2","Haal goud in een tijdrit","ttgoud",1],["w3","Win 10 races","win",10],["h2","Raak 40 racers","raak",40],["p3","Pak 500 parels","parel",500],["w4","Win op Turbo","winturbo",1],["i1","Bots als reus tegen 3 racers","reus",3],["v1","Win op een baan met een viaduct","viaduct",1],["a3","Race met 10 verschillende dieren","dier",10],["g2","Win in 5 werelden","wereld",5],["b3","Win 5 gouden bekers","beker",5],["u1","Zoek 3 gouden toeters langs de banen","hoorn",3],["u2","Zoek 12 gouden toeters","hoorn",12],["u3","Vind alle 30 gouden toeters","hoorn",30]].map(([n,t,e,i])=>({id:n,n:t,k:e,m:i})),$m=n=>Math.min(n.m,n.k==="dier"||n.k==="wereld"?_u(ot.ct[n.k]||0):ot.ct[n.k]||0);function fn(n){if(!(Se==="split"&&n!=="samen")&&!(Se==="samen"&&Ke&&Ke.k[Ke.i]!==ot)){n&&(ot.ct[n]=(ot.ct[n]||0)+1);for(let t of Or)if(!ot.op[t.id]&&$m(t)>=t.m){ot.op[t.id]=1;let e=ot.tot;if(ot.tot+=2,Zm(`Opdracht gelukt: ${t.n.split(":")[0]}`),Hn(),!wt){let i=qo(e,ot.tot);i.length&&setTimeout(()=>sn==="menu"&&!hs(".nw")&&Hr(i),60)}}}}var eu=[],ir=null;function Zm(n,t=2){eu.push([n,t]),ir||nu()}function nu(){if(ir?.remove(),ir=null,eu.length&&hs(".ops,.nw")){ir=ut("i"),setTimeout(nu,500);return}let n=eu.shift();n&&(ir=ut("div","toast",`${n[1]===1?Kt.toet:Kt.lijst}<span>${n[0]}</span><b>+${n[1]}</b>${Kt.star(1)}`),hs(".res")&&ir.classList.add("li"),hs("#stage").append(ir),Wt.play("bel"),setTimeout(nu,3e3))}function NM(){let n=Or.filter(t=>ot.op[t.id]).length;return re("rnd",Kt.lijst,Jm,`Opdrachten, ${n} van ${Or.length} gelukt`)}function Jm(){let n=ut("div","ov"),t=ut("div","box ops"),e=ut("ol",""),i=Or.filter(r=>ot.op[r.id]);[...Or.filter(r=>!ot.op[r.id]).slice(0,6),...i.reverse()].forEach(r=>{let a=$m(r),o=ot.op[r.id];e.append(ut("li",o?"ok":"",`<span>${r.n}</span><em><i style="width:${a/r.m*100}%"></i><u>${a}/${r.m}</u></em><b>${o?Kt.star(1):"+2"+Kt.star(1)}</b>`))}),t.append(ut("h2","",`Opdrachten ${i.length}/${Or.length}`),e,re("big","Ok\xE9",()=>n.remove())),n.append(t),In.append(n)}function qo(n,t){let e=[];return Ye.forEach((i,s)=>{i.z&&n<i.z&&t>=i.z&&e.push({d:s,n:i.name})}),e.push(...UM(n,t)),e}function UM(n,t){let e=Pf.filter(i=>n<Ds[i]&&t>=Ds[i]&&!(ot.st[i]>0)).map(i=>({w:i,n:or[i].n}));for(let i of qi)for(let s of i.o)n<s[2]&&t>=s[2]&&e.push({c:i,x:s,n:s[1]});return e}function FM(){let n=Pf.find(e=>!Ra(e));if(n)return`Nog <b>${Ds[n]-ot.tot}</b> ${Kt.star(1)} tot ${or[n].n}`;let t=qi.flatMap(e=>e.o).filter(e=>e[2]>ot.tot).sort((e,i)=>e[2]-i[2])[0];return t?`Nog <b>${t[2]-ot.tot}</b> ${Kt.star(1)} tot ${t[1]}`:`Je hebt <b>${ot.tot}</b> ${Kt.star(1)}`}var OM={h:[0,0],b:[1,0],n:[1,6],p:[2,0]},zM=(n,t)=>{let e=Ye[ot.ch],i=t[3]||(t[0]?"":n.k==="f"?{plons:"#8a5a3a",sloom:"#a98f6c",kwebbel:"#26222e",klieder:"#4cc76a",boing:"#5fd13e",vlek:"#f5a63a",tuut:"#8fa6cc",prik:"#5a4030",glij:"#2c3a66",glinster:"#fbf6ff"}[e.id]:e.col);return t[0]==="goud"?"linear-gradient(140deg,#fff0b0,#ffb92e 45%,#b8760c)":t[0]==="zilver"?"linear-gradient(140deg,#fff,#c3cad8 45%,#8a93a6)":i==="rb"?"conic-gradient(#ff5148,#ffc02e,#5fd13e,#2fb5e0,#8d55dc,#ff5db6,#ff5148)":i};function iu(n,t){let e=ut("s");if(n.k==="f"||n.k==="c")return e.className="kl",e.style.background=zM(n,t),e;let i=n.o.indexOf(t),s=OM[n.k];return!i&&n.k!=="p"?ut("s","",Kt.niet):(e.style.cssText=`background:url(${Wo("webp","spul")}) ${(s[1]+i)/11*100}% ${s[0]/2*100}%/1200% 300%`,e)}function yu(n="h"){sn="menu",Mi=n;let t=Ye[ot.ch],e=bi(ot.ch),i=ut("div","gar drs"),s=ut("h2"),r=ut("div","tabs"),a=ut("div","kast"),o=d=>d[2]<=ot.tot,l=(d,m)=>{if(s.innerHTML="",s.append(d.n+": "+m[1]),!o(m)){let u=ut("span","",`nog ${m[2]-ot.tot} ${Kt.star(1)}`);s.append(u)}},f=(d,m)=>{m?e[d]=m:delete e[d],Hn(),Br(),sr=.35},h=()=>{let d=qi.find(u=>u.k===Mi),m=cs(Mi,e[Mi]);l(d,m),[...r.children].forEach((u,g)=>u.className=qi[g].k===Mi?"on":""),a.replaceChildren(...d.o.map(u=>{let g=re((u===m?"on":"")+(o(u)?"":" dicht"),"",()=>{if(!o(u)){l(d,u),Wt.play("drop",.5);return}f(d.k,u[0]),h()},u[1]+(o(u)?"":`, nog ${u[2]-ot.tot} sterren`));return g.append(iu(d,u)),o(u)||g.append(ut("em","",u[2]+Kt.star(1))),g}))};for(let d of qi){let m=re("","",()=>{Mi=d.k,h()},d.n);d.k==="f"?m.innerHTML=Kt.paw:d.k==="c"?m.innerHTML=Kt.kwast:m.append(iu(d,d.o[{h:1,b:2,n:1,p:2}[d.k]])),r.append(m)}let p=ut("div","row"),x=re("big","Klaar",()=>{Wt.play("toet",.4,1.1),Lr(e)&&fn("kleed"),On()});p.append(re("sm dob",Kt.dob,()=>{for(let d of qi){let m=d.o.filter(o),u=m[Math.random()*m.length|0];u[0]?e[d.k]=u[0]:delete e[d.k]}Hn(),Br(),sr=0,h()},"Verras me"),x),i.append(s,r,a,p);let c=ut("div","top");c.append(re("rnd",Kt.back,On,"Terug"),ut("div","logo",t.name),ut("i"),xu()),c.querySelector(".logo").style.fontSize="clamp(30px,8.5vmin,58px)",In.replaceChildren(c,i),h()}function jm(){let n=ut("div","ov"),t=ut("div","box wie");t.append(ut("h2","","Wie speelt er?")),us().forEach((e,i)=>{let s=Ze.kids[i]||{},r=re("sm"+(i===Ze.cur?" on":""),`<span></span>${Kt.star(1)}<b>${i===Ze.cur?ot.tot:s.tot||0}</b>`,()=>{if(n.remove(),i===Ze.cur)return;ou(i),Hn();let a=ru();a&&(a.cur=i,su("speelkist-v1",a)),Ra(Ns(Ho))?On():Rm(or.jungle.load,()=>{Ef("dag"),On()})});r.firstChild.textContent=e,t.append(r)}),n.onclick=e=>{e.target===n&&n.remove()},n.append(t),In.append(n)}function Hr(n){let t=ut("div","ov nw"),e=ut("div","box"),i=n.find(l=>l.w),s=n.find(l=>l.d!=null),r=n.filter(l=>l.x).slice(0,i?3:4),a=ut("div","row"),o=ut("div","buit");if(Wt.play("bel"),setTimeout(()=>Wt.play("win",.7),250),e.append(ut("h2","",i?(lu[i.w]?"Nieuwe baan: ":"Nieuwe wereld: ")+i.n+"!":s?"Nieuw dier: "+s.n+"!":"Nieuw vrijgespeeld!")),s){let l=ut("div"),f=ut("img");f.alt="",f.src=Gr(s.d),f.className="dier",l.append(f,ut("small","",s.n)),o.append(l)}if(i&&e.append(ut("img")),i){let l=e.lastChild;l.alt="",l.src=Wo("jpg","m_"+i.w)}for(let l of r){let f=ut("div");f.append(iu(l.c,l.x),ut("small","",l.n)),o.append(f)}o.children.length&&e.append(o),a.append(re("sm","Straks",()=>t.remove()),i?re("big","Meteen racen",()=>{ot.mood=i.w,Hn(),Ca()}):s?re("big","Kies "+s.n,()=>{ot.ch=s.d,Hn(),On()}):re("big","Aankleden",()=>{On(),yu(r[0].c.k)})),e.append(a),t.append(e),In.append(t)}var yf={},Mf=n=>Ye[n].id+Lr(bi(n)),Gr=n=>Lr(bi(n))&&yf[Mf(n)]||Wo("png","p_"+Ye[n].id);function Km(){if(sn!=="menu"||Mi)return;let n=Ye.findIndex((t,e)=>Lr(bi(e))&&!yf[Mf(e)]);if(!(n<0)){try{yf[Mf(n)]=BM(n)}catch{yf[Mf(n)]=Wo("png","p_"+Ye[n].id)}document.querySelectorAll(`img[data-p="${n}"]`).forEach(t=>t.src=Gr(n)),setTimeout(Km,90)}}function BM(n){let e=Xn.r,i=new es,s=Uo(n,"",bi(n)),r=new Cn(160,160,{samples:4}),a=new As("#fff",2.4),o=new Bn(bi(n).h?31:26,1,.1,50),l=s.seat+1.06+(bi(n).h?.13:0);i.environment=je.environment,i.environmentIntensity=.8,i.add(s.root,a),s.anim(.016,{steer:0,slip:0,v:0,t:1}),o.position.set(Math.sin(.42)*3.3,l+.2,Math.cos(.42)*3.3),o.lookAt(0,l,.05),a.position.copy(o.position).add(new k(2,3,0));let f=e.getClearColor(new Vt),h=e.getClearAlpha(),p=new Uint8Array(25600*4);e.setRenderTarget(r),e.setClearColor(0,0),e.clear(),e.render(i,o),e.readRenderTargetPixels(r,0,0,160,160,p),e.setRenderTarget(null),e.setClearColor(f,h),r.dispose(),s.drop(),a.dispose();let x=document.createElement("canvas");x.width=x.height=160;let c=x.getContext("2d"),d=c.createImageData(160,160);for(let m=0;m<160;m++)for(let u=0;u<160;u++){let g=(m*160+u)*4,y=((159-m)*160+u)*4,S=p[g+3]/255;for(let b=0;b<3;b++)d.data[y+b]=S?255*Math.pow(Math.min(1,p[g+b]/255/S*1.05),1/2.2):0;d.data[y+3]=p[g+3]}return c.putImageData(d,0,0),x.toDataURL()}function kM(){if(wt.pl)return RM();In.replaceChildren(),ze={};let n=ze.pos=ut("div","pos"),t=ze.inf=ut("div","info"),e=ut("div","rt"),i=ze.map=ut("canvas");i.id="map",i.width=i.height=208,e.append(i,re("rnd",Kt.pause,Df,"Pauze"));let s=ut("div","zone",`<i></i><i></i><b class="l">${Kt.l}</b><b class="r">${Kt.r}</b>`),r=ut("div","act"),a=ut("div","act lft"),o=()=>{let u=ut("button","dr",Kt.drift+"<em>Drift</em>");return u.setAttribute("aria-label","Driften"),u},l=o(),f=o(),h=ze.it=ut("button","it");h.setAttribute("aria-label","Voorwerp gebruiken of toeteren"),r.append(l,h),a.append(f),ze.ctl=[s,r,a];let p=new Map,x=u=>(nr?u.clientY:u.clientX)<yi/2?-1:1,c=()=>{let u=0;for(let y of p.values())u=y;ds.steer=u||(rr.ArrowRight||rr.d?1:0)-(rr.ArrowLeft||rr.a?1:0);let g=s.children;for(let y of[0,2])g[y].classList.toggle("on",ds.steer<0);for(let y of[1,3])g[y].classList.toggle("on",ds.steer>0)};ze.upd=c,ze.rel=()=>{p.clear(),c()},s.addEventListener("pointerdown",u=>{u.preventDefault(),Wt.unlock(),p.delete(u.pointerId),p.set(u.pointerId,x(u));try{s.setPointerCapture(u.pointerId)}catch{}c()}),s.addEventListener("pointermove",u=>{p.has(u.pointerId)&&p.get(u.pointerId)!==x(u)&&(p.set(u.pointerId,x(u)),c())});for(let u of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(u,g=>{p.delete(g.pointerId),c()});let d=(u,g,y)=>{u.addEventListener("pointerdown",S=>{S.preventDefault(),Wt.unlock();try{u.setPointerCapture(S.pointerId)}catch{}u.classList.add("on"),g()});for(let S of["pointerup","pointercancel"])u.addEventListener(S,()=>{u.classList.remove("on"),y&&y()})},m=0;for(let u of[l,f])d(u,()=>{m++,ds.drift=!0},()=>{m=Math.max(0,m-1),ds.drift=m>0});if(d(h,Lf),In.append(s,n,t,e,a,r),ds={steer:0,drift:!1},c(),cr(),ot.n<3){let u=ut("div","hint","<div>Tik hier<br>voor links</div><div>Tik hier<br>voor rechts</div>"),g=ut("div","tip","<span>Gas geven gaat vanzelf. Houd vast om te blijven sturen.</span>");In.append(u,g),setTimeout(()=>{u.remove(),g.remove()},5600)}}function Lf(n=Ie){if(!(!wt||!n||n.done)){if(!wt.go){n.early=wt.t,Wt.play("toet",.8,Am[n.i]);return}uu(n)}}function cr(n,t=Ie){let e=t?.pane||Qm();if(!e.pos||!wt)return;let i=t;wt.solo?(e.pos.classList.add("klok"),n=0):e.pos.innerHTML=`${i.rank+1}<small>e van 6</small>`,n&&(e.pos.classList.remove("ch"),e.pos.offsetWidth,e.pos.classList.add("ch")),e.inf.innerHTML=`<span>Ronde ${t.lap||1}/${wt.laps}</span><span>${Kt.mar}${i.mar}</span>`,i.roul<=0&&tg(i.item,t)}var Qm=()=>ze;function tg(n,t=HM()){let e=t.pane||Qm();e.it&&(e.it.innerHTML=(n?Kt[n==="drie"&&t.item&&t.n<3?t.n===2?"twee":"pepper":n]:$e(Kt.toet.replace(/<\/?svg[^>]*>/g,""),'style="opacity:.55"'))+`<em>${n?"Gebruik":"Toeter"}</em>`,e.it.classList.toggle("has",!!n))}function Mm(n,t=""){let e=ut("div","cd",`<b class="${t}">${n}</b>`);In.append(e),setTimeout(()=>e.remove(),950)}var HM=()=>Ie,Bh=null;function fr(n,t){let e=t?.pane;(e?e.sy:Bh)&&(e?e.sy:Bh).remove();let i=ut("div","say",n);e?e.sy=i:Bh=i,(e?e.el:In).append(i),setTimeout(()=>i.remove(),1500)}var ko=null;function GM(){let n=ze.map;if(wt.solo&&ze.pos){let e=lr(wt.time||0);ze.kl!==e&&(ze.pos.textContent=ze.kl=e)}if(!n||!n.isConnected)return;let t=n.getContext("2d");if(!ko){let e=1e9,i=-1e9,s=1e9,r=-1e9;for(let o=0;o<St.n;o++)e=Math.min(e,St.px[o]),i=Math.max(i,St.px[o]),s=Math.min(s,St.pz[o]),r=Math.max(r,St.pz[o]);let a=176/Math.max(i-e,r-s);ko=(o,l)=>[104+(o-(e+i)/2)*a,104+(l-(s+r)/2)*a]}t.clearRect(0,0,208,208),t.lineJoin="round";for(let[e,i]of[[20,"#0d2f28"],[11,"#fff3da"]]){t.beginPath();for(let s=0;s<St.n;s+=4)t.lineTo(...ko(St.px[s],St.pz[s]));t.closePath(),t.lineWidth=e,t.strokeStyle=i,t.stroke()}for(let e of[...wt.ks.filter(i=>!i.me),...$i?[$i]:[],...wt.pl||[Ie]]){let[i,s]=ko(e.p.x,e.p.z);t.beginPath(),t.arc(i,s,e.me?14:9,0,pt),t.fillStyle=Ye[e.i].col,t.fill(),t.lineWidth=e.me?6:3,t.strokeStyle=e.me?"#fff":"#0d2f28",t.stroke()}}var zr=!1;function Df(){if(sn!=="race"||zr)return;zr=!0,Wt.pause(!0);let n=ut("div","ov"),t=ut("div","box"),e=i=>()=>{zr=!1,n.remove(),Wt.pause(!1),i&&i()};t.append(ut("h2","","Pauze"),re("big","Verder racen",e()),re("sm","Opnieuw beginnen",e(Us)),re("sm","Stoppen",e(On))),n.append(t),In.append(n)}function eg(){let n=wt;if(n.solo)return Se==="samen"?CM():TM();n.res=1,ze.pos.remove(),ze.inf.remove(),ze.map.parentNode.remove(),pu(!0);let t=ut("div","ov res"),e=ut("div","box"),i=[...n.ks].sort((r,a)=>r.rank-a.rank).map(r=>`<li class="${r.me?"me":""}">${r.rank+1}<img alt="" src="${Gr(r.i)}">${Ye[r.i].name}${Se==="beker"?`<em>+${zm[r.rank]}</em>`:""}</li>`).join("");e.append(ut("h2","",["Gewonnen!","Knap, tweede!","Goed, derde!"][Ie.rank]||"Goed gereden!"),ut("div","sts",[1,2,3].map(r=>Kt.star(r<=n.stars)).join("")),ut("div","",`Jouw tijd: <b>${lr(n.time)}</b>${n.rec?", een nieuw record!":""}<br>${FM()}`),ut("ol","rank",i),Se==="beker"?re("big",wn.i<wn.list.length-1?"Volgende race":"Naar het podium",IM):re("big","Nog een keer",()=>{Us()}));let s=ut("div","row");Se==="beker"?s.append(ut("div","tus",PM())):s.append(re("sm","Andere race",()=>{On(),kr()}),re("sm","Ander dier",On)),e.append(s),t.append(e),In.append(t),n.news?.length&&Hr(n.news)}addEventListener("keydown",n=>{rr[n.key]=1,sn==="race"&&!zr&&((n.key===" "||wt?.pl&&(n.key==="w"||n.key==="ArrowUp"))&&!n.repeat&&(n.preventDefault(),Lf(wt?.pl?wt.pl[n.key==="ArrowUp"?1:0]:Ie)),n.key==="Shift"&&(ds.drift=!0),n.key==="Escape"&&Df(),ze.upd&&ze.upd())});addEventListener("keyup",n=>{delete rr[n.key],n.key==="Shift"&&(ds.drift=!1),sn==="race"&&ze.upd&&ze.upd()});document.addEventListener("visibilitychange",()=>{document.hidden?(Df(),Wt.pause(!0)):(zr||Wt.pause(!1),Pa()),bf=0});for(let n of["gesturestart","dblclick","contextmenu"])document.addEventListener(n,t=>t.preventDefault());hs("#gl").addEventListener("webglcontextlost",n=>{n.preventDefault(),setTimeout(()=>location.reload(),300)});var Af=document.body.appendChild(ut("div"));Af.style.cssText="position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1";var ng="";function ig(){let n=Af.clientWidth,t=Af.clientHeight,e=innerWidth,i=innerHeight;(!e||!i||n&&t&&i>e!=t>n)&&(e=n,i=t);let s=screen.orientation?.type||(typeof window.orientation=="number"?Math.abs(window.orientation)===90?"landscape":"portrait":"");return[e,i,i>e&&!s.startsWith("landscape")]}function sg(){let n=ig(),[t,e,i]=n,s=hs("#stage"),r=i!==nr;if(!(!t||!e)&&(ng=n.join(),nr=i,yi=nr?e:t,Ii=nr?t:e,s.style.width=yi+"px",s.style.height=Ii+"px",s.style.transform=nr?`translateX(${t}px) rotate(90deg)`:"none",s.style.setProperty("--w",yi+"px"),document.body.classList.toggle("rot",nr),document.body.classList.toggle("low",Ii<=430),document.body.classList.toggle("tiny",Ii<=345),Xn.size(yi,Ii,window.TT_TEST?1:Math.min(2,devicePixelRatio||1)),Ln.aspect=yi/Ii,Ln.updateProjectionMatrix(),r&&ze.rel&&ze.rel(),zr&&je)){if(wt?.pl)for(let a of wt.pl)a.cam.aspect=yi/2/Ii,a.cam.updateProjectionMatrix();mu()}}var Pa=()=>{ig().join()!==ng&&sg()};for(let n of["resize","orientationchange","pageshow"])addEventListener(n,Pa);screen.orientation?.addEventListener?.("change",Pa);window.ResizeObserver&&new ResizeObserver(Pa).observe(Af);setInterval(Pa,250);var bf=0,kh=0,Hh=0,Ea=0,Bo=0,Sf=!1,Gh=[1,.85,.72,.6,.5],Fr=!1,VM=0;function Xo(n,t=Em,e=105){for(let i of En.group.children)i.isInstancedMesh&&i.boundingSphere&&(i.visible=n||t.position.distanceTo(i.boundingSphere.center)-i.boundingSphere.radius<e)}function rg(n){if(Sf||sn!=="race"||!wt.go||n>.2||(kh+=n,++Hh<80))return;let t=kh/Hh;if(kh=Hh=0,Bo&&t>Bo*.93){if(Fr){Fr=!1,Xo(!0),Sf=!0;return}Ea=Math.max(0,Ea-1),Xn.setScale(Gh[Ea]),Fr=!0,Bo=t;return}if(Fr){Sf=!0;return}t>1/50&&Ea<Gh.length-1?(Bo=t,Xn.setScale(Gh[++Ea])):Bo=0}function ag(n){requestAnimationFrame(ag);let t=Math.min(.05,(n-bf)/1e3||.016),e=(n-bf)/1e3;bf=n,!(zr||document.hidden)&&(Pm(t),Fr&&En&&!wt?.pl&&!(++VM%10)&&Xo(!1),mu(),rg(e))}sg();(document.fonts?document.fonts.load("700 40px Fredoka"):Promise.resolve()).catch(()=>{}).then(()=>setTimeout(()=>{Ef(window.TT_TEST?.mood||ot.mood),On(),window.TT_TEST||requestAnimationFrame(ag),hs("#load").classList.add("off"),window.TT={zuinig:rg,get licht(){return[Ea,Fr,Sf]},get hoorn(){return wf},kidOf:Cf,get world(){return En},startM(n){ui=n,Us()},OPS:Or,CUPS:Go,tel:fn,cupStart:vu,cupEnd:Xm,opBox:Jm,duelStart:Gm,get md(){return Se},set md(n){Se=n},get cup(){return wn},get duel(){return Ke},get gho(){return $i},tick:Pm,render:mu,duoStart:Vm,duoEnd:Wm,get duo(){return Yi},fire:Lf,get mem(){return ot},get inp(){return ds},grid:Us,setMood:Ef,menu:On,pickTrack:kr,results:eg,use:uu,pipe:Xn,CHARS:Ye,CAT:qi,db:Ze,dress:yu,whoBox:jm,wear:Br,news:qo,por:Gr,unlockBox:Hr,get race(){return wt},get cur(){return Ie},get state(){return sn},get haz(){return En.haz},get cam(){return Ln},get sc(){return je},get karts(){return ps},get T(){return St}}},60));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
