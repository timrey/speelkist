(()=>{var wu=0,ih=1,Eu=2;var Ns=1,Tu=2,_r=3,ds=0,gn=1,_e=2,Us=0,yr=1,Qe=2,sh=3,rh=4,nl=5;var Fs=100,Au=101,Ru=102,Cu=103,Iu=104,Pu=200,il=201,Lu=202,Du=203,ah=204,xa=205,Nu=206,Uu=207,Fu=208,Ou=209,Bu=210,zu=211,Hu=212,ku=213,Gu=214,_o=0,yo=1,Mo=2,cr=3,So=4,bo=5,wo=6,Eo=7,oh=0,Vu=1,Wu=2,ii=0,lh=1,ch=2,hh=3,fh=4,uh=5,dh=6,ph=7;var mh=300,Ji=301,ps=302,va=303,_a=304,Cs=1e3,In=1001,To=1002,qe=1003,sl=1004;var gh=1005;var nn=1006,qu=1007;var si=1008;var Bn=1009,xh=1010,vh=1011,Mr=1012,rl=1013,gi=1014,Ln=1015,En=1016,al=1017,ol=1018,Os=1020,_h=35902,yh=35899,Mh=1021,Sh=1022,xi=1023,Ti=1026,Pi=1027,ll=1028,cl=1029,ms=1030,hl=1031;var fl=1033,ya=33776,Ma=33777,Sa=33778,ba=33779,ul=35840,dl=35841,pl=35842,ml=35843,gl=36196,xl=37492,vl=37496,_l=37488,yl=37489,wa=37490,Ml=37491,Sl=37808,bl=37809,wl=37810,El=37811,Tl=37812,Al=37813,Rl=37814,Cl=37815,Il=37816,Pl=37817,Ll=37818,Dl=37819,Nl=37820,Ul=37821,Fl=36492,Ol=36494,Bl=36495,zl=36283,Hl=36284,Ea=36285,kl=36286;var Xr=2300,Ao=2301,xo=2302,Zc=2303,Jc=2400,$c=2401,Kc=2402;var Xu=3200;var Gl=0,Yu=1,$i="",pn="srgb",Yr="srgb-linear",Zr="linear",Te="srgb";var vo=7680;var Zu=519,Ju=512,$u=513,Ku=514,bh=515,ju=516,Qu=517,wh=518,Eh=519,td=35044,Th=35048;var Ah="300 es",Qn=2e3,hr=2001;function Hp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var kp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kp.Float16Array=Float16Array);function Gp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ed(){let i=Jr("canvas");return i.style.display="block",i}var qf={},fr=null;function Rh(...i){let t="THREE."+i.shift();fr?fr("log",t,...i):console.log(t,...i)}function nd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=nd(i);let t="THREE."+i.shift();if(fr)fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=nd(i);let t="THREE."+i.shift();if(fr)fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ti(...i){let t=i.join(" ");t in qf||(qf[t]=!0,Jt(...i))}function id(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sd={[_o]:_o,[Mo]:wo,[So]:So,[cr]:bo,[yo]:yo,[wo]:Mo,[Eo]:Eo,[bo]:cr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,$r=180/Math.PI;function Ta(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Vp(i,t){return(i%t+t)%t}function Sc(i,t,e){return(1-e)*i+e*t}function Vl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function qp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Uh=class Uh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uh.prototype.isVector2=!0;var bt=Uh,we=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],f=n[s+1],d=n[s+2],p=n[s+3],l=r[a+0],h=r[a+1],u=r[a+2],x=r[a+3];if(p!==x||c!==l||f!==h||d!==u){let m=c*l+f*h+d*u+p*x;m<0&&(l=-l,h=-h,u=-u,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,c=c*g+l*o,f=f*g+h*o,d=d*g+u*o,p=p*g+x*o}else{c=c*g+l*o,f=f*g+h*o,d=d*g+u*o,p=p*g+x*o;let v=1/Math.sqrt(c*c+f*f+d*d+p*p);c*=v,f*=v,d*=v,p*=v}}t[e]=c,t[e+1]=f,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],f=n[s+2],d=n[s+3],p=r[a],l=r[a+1],h=r[a+2],u=r[a+3];return t[e]=o*u+d*p+c*h-f*l,t[e+1]=c*u+d*l+f*p-o*h,t[e+2]=f*u+d*h+o*l-c*p,t[e+3]=d*u-o*p-c*l-f*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,f=o(n/2),d=o(s/2),p=o(r/2),l=c(n/2),h=c(s/2),u=c(r/2);switch(a){case"XYZ":this._x=l*d*p+f*h*u,this._y=f*h*p-l*d*u,this._z=f*d*u+l*h*p,this._w=f*d*p-l*h*u;break;case"YXZ":this._x=l*d*p+f*h*u,this._y=f*h*p-l*d*u,this._z=f*d*u-l*h*p,this._w=f*d*p+l*h*u;break;case"ZXY":this._x=l*d*p-f*h*u,this._y=f*h*p+l*d*u,this._z=f*d*u+l*h*p,this._w=f*d*p-l*h*u;break;case"ZYX":this._x=l*d*p-f*h*u,this._y=f*h*p+l*d*u,this._z=f*d*u-l*h*p,this._w=f*d*p+l*h*u;break;case"YZX":this._x=l*d*p+f*h*u,this._y=f*h*p+l*d*u,this._z=f*d*u-l*h*p,this._w=f*d*p-l*h*u;break;case"XZY":this._x=l*d*p-f*h*u,this._y=f*h*p-l*d*u,this._z=f*d*u+l*h*p,this._w=f*d*p+l*h*u;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],f=e[2],d=e[6],p=e[10],l=n+o+p;if(l>0){let h=.5/Math.sqrt(l+1);this._w=.25/h,this._x=(d-c)*h,this._y=(r-f)*h,this._z=(a-s)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(d-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+f)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(r-f)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+d)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(a-s)/h,this._x=(r+f)/h,this._y=(c+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,f=e._z,d=e._w;return this._x=n*d+a*o+s*f-r*c,this._y=s*d+a*c+r*o-n*f,this._z=r*d+a*f+n*c-s*o,this._w=a*d-n*o-s*c-r*f,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let f=Math.acos(o),d=Math.sin(f);c=Math.sin(c*f)/d,e=Math.sin(e*f)/d,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fh=class Fh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,f=2*(a*s-o*n),d=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+c*f+a*p-o*d,this.y=n+c*d+o*f-r*p,this.z=s+c*p+r*d-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fh.prototype.isVector3=!0;var N=Fh,bc=new N,Xf=new we,Oh=class Oh{constructor(t,e,n,s,r,a,o,c,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,f)}set(t,e,n,s,r,a,o,c,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],f=n[1],d=n[4],p=n[7],l=n[2],h=n[5],u=n[8],x=s[0],m=s[3],g=s[6],v=s[1],S=s[4],y=s[7],w=s[2],M=s[5],_=s[8];return r[0]=a*x+o*v+c*w,r[3]=a*m+o*S+c*M,r[6]=a*g+o*y+c*_,r[1]=f*x+d*v+p*w,r[4]=f*m+d*S+p*M,r[7]=f*g+d*y+p*_,r[2]=l*x+h*v+u*w,r[5]=l*m+h*S+u*M,r[8]=l*g+h*y+u*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],f=t[7],d=t[8];return e*a*d-e*o*f-n*r*d+n*o*c+s*r*f-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],f=t[7],d=t[8],p=d*a-o*f,l=o*c-d*r,h=f*r-a*c,u=e*p+n*l+s*h;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return t[0]=p*x,t[1]=(s*f-d*n)*x,t[2]=(o*n-s*a)*x,t[3]=l*x,t[4]=(d*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=h*x,t[7]=(n*c-f*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),f=Math.sin(r);return this.set(n*c,n*f,-n*(c*a+f*o)+a+t,-s*f,s*c,-s*(-f*a+c*o)+o+e,0,0,1),this}scale(t,e){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(t,e)),this}rotate(t){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-t)),this}translate(t,e){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Oh.prototype.isMatrix3=!0;var te=Oh,wc=new te,Yf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:t,whitePoint:n,transfer:Zr,toXYZ:Yf,fromXYZ:Zf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Yf,fromXYZ:Zf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var xe=Xp();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=Jr("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yp=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Ta(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ec(s[a].image)):r.push(Ec(s[a]))}else r=Ec(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var Zp=0,Tc=new N,Pn=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,s=In,r=nn,a=si,o=xi,c=Bn,f=i.DEFAULT_ANISOTROPY,d=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Ta(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=mh;Pn.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,f=c[0],d=c[4],p=c[8],l=c[1],h=c[5],u=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(d-l)<.01&&Math.abs(p-x)<.01&&Math.abs(u-m)<.01){if(Math.abs(d+l)<.1&&Math.abs(p+x)<.1&&Math.abs(u+m)<.1&&Math.abs(f+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(f+1)/2,y=(h+1)/2,w=(g+1)/2,M=(d+l)/4,_=(p+x)/4,b=(u+m)/4;return S>y&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-u)*(m-u)+(p-x)*(p-x)+(l-d)*(l-d));return Math.abs(v)<.001&&(v=1),this.x=(m-u)/v,this.y=(p-x)/v,this.z=(l-d)/v,this.w=Math.acos((f+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var Re=Bh,Co=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Co{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Kr=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var el=class el{constructor(t,e,n,s,r,a,o,c,f,d,p,l,h,u,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,f,d,p,l,h,u,x,m)}set(t,e,n,s,r,a,o,c,f,d,p,l,h,u,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=f,g[6]=d,g[10]=p,g[14]=l,g[3]=h,g[7]=u,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),a=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),f=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let l=a*d,h=a*p,u=o*d,x=o*p;e[0]=c*d,e[4]=-c*p,e[8]=f,e[1]=h+u*f,e[5]=l-x*f,e[9]=-o*c,e[2]=x-l*f,e[6]=u+h*f,e[10]=a*c}else if(t.order==="YXZ"){let l=c*d,h=c*p,u=f*d,x=f*p;e[0]=l+x*o,e[4]=u*o-h,e[8]=a*f,e[1]=a*p,e[5]=a*d,e[9]=-o,e[2]=h*o-u,e[6]=x+l*o,e[10]=a*c}else if(t.order==="ZXY"){let l=c*d,h=c*p,u=f*d,x=f*p;e[0]=l-x*o,e[4]=-a*p,e[8]=u+h*o,e[1]=h+u*o,e[5]=a*d,e[9]=x-l*o,e[2]=-a*f,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let l=a*d,h=a*p,u=o*d,x=o*p;e[0]=c*d,e[4]=u*f-h,e[8]=l*f+x,e[1]=c*p,e[5]=x*f+l,e[9]=h*f-u,e[2]=-f,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let l=a*c,h=a*f,u=o*c,x=o*f;e[0]=c*d,e[4]=x-l*p,e[8]=u*p+h,e[1]=p,e[5]=a*d,e[9]=-o*d,e[2]=-f*d,e[6]=h*p+u,e[10]=l-x*p}else if(t.order==="XZY"){let l=a*c,h=a*f,u=o*c,x=o*f;e[0]=c*d,e[4]=-p,e[8]=f*d,e[1]=l*p+x,e[5]=a*d,e[9]=h*p-u,e[2]=u*p-h,e[6]=o*d,e[10]=x*p+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jp,t,$p)}lookAt(t,e,n){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ss.crossVectors(n,Gn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ss.crossVectors(n,Gn)),ss.normalize(),Ga.crossVectors(Gn,ss),s[0]=ss.x,s[4]=Ga.x,s[8]=Gn.x,s[1]=ss.y,s[5]=Ga.y,s[9]=Gn.y,s[2]=ss.z,s[6]=Ga.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],f=n[12],d=n[1],p=n[5],l=n[9],h=n[13],u=n[2],x=n[6],m=n[10],g=n[14],v=n[3],S=n[7],y=n[11],w=n[15],M=s[0],_=s[4],b=s[8],R=s[12],E=s[1],P=s[5],B=s[9],L=s[13],W=s[2],C=s[6],U=s[10],D=s[14],V=s[3],z=s[7],J=s[11],$=s[15];return r[0]=a*M+o*E+c*W+f*V,r[4]=a*_+o*P+c*C+f*z,r[8]=a*b+o*B+c*U+f*J,r[12]=a*R+o*L+c*D+f*$,r[1]=d*M+p*E+l*W+h*V,r[5]=d*_+p*P+l*C+h*z,r[9]=d*b+p*B+l*U+h*J,r[13]=d*R+p*L+l*D+h*$,r[2]=u*M+x*E+m*W+g*V,r[6]=u*_+x*P+m*C+g*z,r[10]=u*b+x*B+m*U+g*J,r[14]=u*R+x*L+m*D+g*$,r[3]=v*M+S*E+y*W+w*V,r[7]=v*_+S*P+y*C+w*z,r[11]=v*b+S*B+y*U+w*J,r[15]=v*R+S*L+y*D+w*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],f=t[13],d=t[2],p=t[6],l=t[10],h=t[14],u=t[3],x=t[7],m=t[11],g=t[15],v=c*h-f*l,S=o*h-f*p,y=o*l-c*p,w=a*h-f*d,M=a*l-c*d,_=a*p-o*d;return e*(x*v-m*S+g*y)-n*(u*v-m*w+g*M)+s*(u*S-x*w+g*_)-r*(u*y-x*M+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],f=t[6],d=t[10];return e*(a*d-o*f)-n*(r*d-o*c)+s*(r*f-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],f=t[7],d=t[8],p=t[9],l=t[10],h=t[11],u=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,S=e*c-s*a,y=e*f-r*a,w=n*c-s*o,M=n*f-r*o,_=s*f-r*c,b=d*x-p*u,R=d*m-l*u,E=d*g-h*u,P=p*m-l*x,B=p*g-h*x,L=l*g-h*m,W=v*L-S*B+y*P+w*E-M*R+_*b;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/W;return t[0]=(o*L-c*B+f*P)*C,t[1]=(s*B-n*L-r*P)*C,t[2]=(x*_-m*M+g*w)*C,t[3]=(l*M-p*_-h*w)*C,t[4]=(c*E-a*L-f*R)*C,t[5]=(e*L-s*E+r*R)*C,t[6]=(m*y-u*_-g*S)*C,t[7]=(d*_-l*y+h*S)*C,t[8]=(a*B-o*E+f*b)*C,t[9]=(n*E-e*B-r*b)*C,t[10]=(u*M-x*y+g*v)*C,t[11]=(p*y-d*M-h*v)*C,t[12]=(o*R-a*P-c*b)*C,t[13]=(e*P-n*R+s*b)*C,t[14]=(x*S-u*w-m*v)*C,t[15]=(d*w-p*S+l*v)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,f=r*a,d=r*o;return this.set(f*a+n,f*o-s*c,f*c+s*o,0,f*o+s*c,d*o+n,d*c-s*a,0,f*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,f=r+r,d=a+a,p=o+o,l=r*f,h=r*d,u=r*p,x=a*d,m=a*p,g=o*p,v=c*f,S=c*d,y=c*p,w=n.x,M=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(h+y)*w,s[2]=(u-S)*w,s[3]=0,s[4]=(h-y)*M,s[5]=(1-(l+g))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(u+S)*_,s[9]=(m-v)*_,s[10]=(1-(l+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),c=Js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let f=1/a,d=1/o,p=1/c;return fi.elements[0]*=f,fi.elements[1]*=f,fi.elements[2]*=f,fi.elements[4]*=d,fi.elements[5]*=d,fi.elements[6]*=d,fi.elements[8]*=p,fi.elements[9]*=p,fi.elements[10]*=p,e.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Qn,c=!1){let f=this.elements,d=2*r/(e-t),p=2*r/(n-s),l=(e+t)/(e-t),h=(n+s)/(n-s),u,x;if(c)u=r/(a-r),x=a*r/(a-r);else if(o===Qn)u=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===hr)u=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=d,f[4]=0,f[8]=l,f[12]=0,f[1]=0,f[5]=p,f[9]=h,f[13]=0,f[2]=0,f[6]=0,f[10]=u,f[14]=x,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qn,c=!1){let f=this.elements,d=2/(e-t),p=2/(n-s),l=-(e+t)/(e-t),h=-(n+s)/(n-s),u,x;if(c)u=1/(a-r),x=a/(a-r);else if(o===Qn)u=-2/(a-r),x=-(a+r)/(a-r);else if(o===hr)u=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=d,f[4]=0,f[8]=0,f[12]=l,f[1]=0,f[5]=p,f[9]=0,f[13]=h,f[2]=0,f[6]=0,f[10]=u,f[14]=x,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};el.prototype.isMatrix4=!0;var jt=el,Js=new N,fi=new jt,Jp=new N(0,0,0),$p=new N(1,1,1),ss=new N,Ga=new N,Gn=new N,Jf=new jt,$f=new we,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],f=s[5],d=s[9],p=s[2],l=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(l,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,f),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $f.setFromEuler(this),this.setFromQuaternion($f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,Kf=new N,$s=new we,Fi=new jt,Va=new N,Br=new N,jp=new N,Qp=new we,jf=new N(1,0,0),Qf=new N(0,1,0),tu=new N(0,0,1),eu={type:"added"},tm={type:"removed"},Ks={type:"childadded",child:null},Ac={type:"childremoved",child:null},Rc=!0,Cc=!0,mn=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new un,n=new we,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new te}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Rc,this.matrixWorldAutoUpdate=Cc,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(jf,t)}rotateY(t){return this.rotateOnAxis(Qf,t)}rotateZ(t){return this.rotateOnAxis(tu,t)}translateOnAxis(t,e){return Kf.copy(t).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jf,t)}translateY(t){return this.translateOnAxis(Qf,t)}translateZ(t){return this.translateOnAxis(tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Va.copy(t):Va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Br,Va,this.up):Fi.lookAt(Va,Br,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Fi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eu),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tm),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eu),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let f=0,d=c.length;f<d;f++){let p=c[f];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,f=this.material.length;c<f;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),f=a(t.textures),d=a(t.images),p=a(t.shapes),l=a(t.skeletons),h=a(t.animations),u=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),f.length>0&&(n.textures=f),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),l.length>0&&(n.skeletons=l),h.length>0&&(n.animations=h),u.length>0&&(n.nodes=u)}return n.object=s,n;function a(o){let c=[];for(let f in o){let d=o[f];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc=t}};mn.DEFAULT_UP=new N(0,1,0);var Ge=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},em={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(f,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let d=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],l=d.position.distanceTo(p.position),h=.02,u=.005;f.inputState.pinching&&l>h+u?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&l<=h-u&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(em)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Vp(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ic(a,r,t+1/3),this.g=Ic(a,r,t),this.b=Ic(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=rd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return xe.workingToColorSpace(Sn.copy(this),t),Math.round(ce(Sn.r*255,0,255))*65536+Math.round(ce(Sn.g*255,0,255))*256+Math.round(ce(Sn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,f,d=(o+a)/2;if(o===a)c=0,f=0;else{let p=a-o;switch(f=d<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=f,t.l=d,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=pn){xe.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(ws),ui.s===0&&(ui.h=ws.h),ws.s===0&&(ws.h=ui.h);let n=Sc(ui.h,ws.h,e),s=Sc(ui.s,ws.s,e),r=Sc(ui.l,ws.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new zt;zt.NAMES=rd;var Qr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gi=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new N,Oi=new N,Pc=new N,Bi=new N,js=new N,Qs=new N,nu=new N,Lc=new N,Dc=new N,Nc=new N,Uc=new Re,Fc=new Re,Oc=new Re,ta=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Oi.subVectors(n,e),Pc.subVectors(t,e);let a=di.dot(di),o=di.dot(Oi),c=di.dot(Pc),f=Oi.dot(Oi),d=Oi.dot(Pc),p=a*f-o*o;if(p===0)return r.set(0,0,0),null;let l=1/p,h=(f*c-o*d)*l,u=(a*d-o*c)*l;return r.set(1-h-u,u,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(a,Bi.y),c.addScaledVector(o,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Uc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Uc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,n),Oc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Uc,r.x),a.addScaledVector(Fc,r.y),a.addScaledVector(Oc,r.z),a}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Oi.subVectors(t,e),di.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),di.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;js.subVectors(s,n),Qs.subVectors(r,n),Lc.subVectors(t,n);let c=js.dot(Lc),f=Qs.dot(Lc);if(c<=0&&f<=0)return e.copy(n);Dc.subVectors(t,s);let d=js.dot(Dc),p=Qs.dot(Dc);if(d>=0&&p<=d)return e.copy(s);let l=c*p-d*f;if(l<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),e.copy(n).addScaledVector(js,a);Nc.subVectors(t,r);let h=js.dot(Nc),u=Qs.dot(Nc);if(u>=0&&h<=u)return e.copy(r);let x=h*f-c*u;if(x<=0&&f>=0&&u<=0)return o=f/(f-u),e.copy(n).addScaledVector(Qs,o);let m=d*u-h*p;if(m<=0&&p-d>=0&&h-u>=0)return nu.subVectors(r,s),o=(p-d)/(p-d+(h-u)),e.copy(s).addScaledVector(nu,o);let g=1/(m+x+l);return a=x*g,o=l*g,e.copy(n).addScaledVector(js,a).addScaledVector(Qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zr),qa.subVectors(this.max,zr),tr.subVectors(t.a,zr),er.subVectors(t.b,zr),nr.subVectors(t.c,zr),!Bc(nm,tr,er,nr,qa)))return!1;rs.subVectors(er,tr),as.subVectors(nr,er),Es.subVectors(tr,nr);let e=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Es.z,Es.y,rs.z,0,-rs.x,as.z,0,-as.x,Es.z,0,-Es.x,-rs.y,rs.x,0,-as.y,as.x,0,-Es.y,Es.x,0];return Bc(e,tr,er,nr,qa)?(Xa.crossVectors(rs,as),e=[Xa.x,Xa.y,Xa.z],Bc(e,tr,er,nr,qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new N,new N,new N,new N,new N,new N,new N,new N],pi=new N,Wa=new Ri,tr=new N,er=new N,nr=new N,rs=new N,as=new N,Es=new N,zr=new N,qa=new N,Xa=new N,Ts=new N,nm=[1,0,0,0,1,0,0,0,1];function Bc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ts.fromArray(i,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=t.dot(Ts),f=e.dot(Ts),d=n.dot(Ts);if(Math.max(-Math.max(c,f,d),Math.min(c,f,d))>o)return!1}return!0}var je=new N,Ya=new bt,im=0,Be=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=td,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?Ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qp(t,this.array)}};var pr=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mr=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},sm=new Ri,Hr=new N,zc=new N,Vi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(zc)),this.expandByPoint(Hr.copy(t.center).sub(zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rm=0,jn=new jt,Hc=new mn,ir=new N,Vn=new Ri,kr=new Ri,wi=new N,Za=new N,Ja=new N,de=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hp(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Za.addVectors(this.boundingBox.min,Vn.min),Ja.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Za),this.boundingBox.expandByPoint(Ja)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Za.addVectors(Vn.min,kr.min),Ja.addVectors(Vn.max,kr.max),Vn.expandByPoint(Za),Vn.expandByPoint(Ja)):(Vn.expandByPoint(kr.min),Vn.expandByPoint(kr.max))}Vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)wi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let f=0,d=o.count;f<d;f++)wi.fromBufferAttribute(o,f),c&&(ir.fromBufferAttribute(t,f),wi.add(ir)),s=Math.max(s,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],f=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new N,c[R]=new N;let d=new N,p=new N,l=new N,h=new bt,u=new bt,x=new bt,m=new N,g=new N;function v(R,E,P){f[R]=f[E]=f[P]=1,d.fromBufferAttribute(n,R),p.fromBufferAttribute(n,E),l.fromBufferAttribute(n,P),h.fromBufferAttribute(r,R),u.fromBufferAttribute(r,E),x.fromBufferAttribute(r,P),p.sub(d),l.sub(d),u.sub(h),x.sub(h);let B=1/(u.x*x.y-x.x*u.y);isFinite(B)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(l,-u.y).multiplyScalar(B),g.copy(l).multiplyScalar(u.x).addScaledVector(p,-x.x).multiplyScalar(B),o[R].add(m),o[E].add(m),o[P].add(m),c[R].add(g),c[E].add(g),c[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,E=S.length;R<E;++R){let P=S[R],B=P.start,L=P.count;for(let W=B,C=Math.min(t.count,B+L);W<C;W+=3)v(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let y=new N,w=new N,M=new N,_=new N;function b(R){M.fromBufferAttribute(s,R),_.copy(M);let E=o[R];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,E);let B=w.dot(c[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,B)}for(let R=0,E=n.count;R<E;++R)f[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,h=n.count;l<h;l++)n.setXYZ(l,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,f=new N,d=new N,p=new N;if(t)for(let l=0,h=t.count;l<h;l+=3){let u=t.getX(l+0),x=t.getX(l+1),m=t.getX(l+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(n,u),c.fromBufferAttribute(n,x),f.fromBufferAttribute(n,m),o.add(d),c.add(d),f.add(d),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,f.x,f.y,f.z)}else for(let l=0,h=e.count;l<h;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),a.fromBufferAttribute(e,l+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),n.setXYZ(l+0,d.x,d.y,d.z),n.setXYZ(l+1,d.x,d.y,d.z),n.setXYZ(l+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wi.fromBufferAttribute(t,e),wi.normalize(),t.setXYZ(e,wi.x,wi.y,wi.z)}toNonIndexed(){function t(o,c){let f=o.array,d=o.itemSize,p=o.normalized,l=new f.constructor(c.length*d),h=0,u=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?h=c[x]*o.data.stride+o.offset:h=c[x]*d;for(let g=0;g<d;g++)l[u++]=f[h++]}return new Be(l,d,p)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],f=t(c,n);e.setAttribute(o,f)}let r=this.morphAttributes;for(let o in r){let c=[],f=r[o];for(let d=0,p=f.length;d<p;d++){let l=f[d],h=t(l,n);c.push(h)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let f=a[o];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let f in c)c[f]!==void 0&&(t[f]=c[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let f=n[c];t.data.attributes[c]=f.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let f=this.morphAttributes[c],d=[];for(let p=0,l=f.length;p<l;p++){let h=f[p];d.push(h.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let r=t.morphAttributes;for(let f in r){let d=[],p=r[f];for(let l=0,h=p.length;l<h;l++)d.push(p[l].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let f=0,d=a.length;f<d;f++){let p=a[f];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kc=new N,am=new N,om=new te,mi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kc.subVectors(n,e).cross(am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||om.getNormalMatrix(t),s=this.coplanarPoint(kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lm=0,Wi=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Ta(),this.name="",this.type="Material",this.blending=yr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=xa,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hi=new N,Gc=new N,$a=new N,Ka=new N,ea=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gc.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Ka.copy(this.origin).sub(Gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=Ka.dot(this.direction),c=-Ka.dot($a),f=Ka.lengthSq(),d=Math.abs(1-a*a),p,l,h,u;if(d>0)if(p=a*c-o,l=a*o-c,u=r*d,p>=0)if(l>=-u)if(l<=u){let x=1/d;p*=x,l*=x,h=p*(p+a*l+2*o)+l*(a*p+l+2*c)+f}else l=r,p=Math.max(0,-(a*l+o)),h=-p*p+l*(l+2*c)+f;else l=-r,p=Math.max(0,-(a*l+o)),h=-p*p+l*(l+2*c)+f;else l<=-u?(p=Math.max(0,-(-a*r+o)),l=p>0?-r:Math.min(Math.max(-r,-c),r),h=-p*p+l*(l+2*c)+f):l<=u?(p=0,l=Math.min(Math.max(-r,-c),r),h=l*(l+2*c)+f):(p=Math.max(0,-(a*r+o)),l=p>0?r:Math.min(Math.max(-r,-c),r),h=-p*p+l*(l+2*c)+f);else l=a>0?-r:r,p=Math.max(0,-(a*l+o)),h=-p*p+l*(l+2*c)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Gc).addScaledVector($a,l),h}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,f=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,l=this.origin;return f>=0?(n=(t.min.x-l.x)*f,s=(t.max.x-l.x)*f):(n=(t.max.x-l.x)*f,s=(t.min.x-l.x)*f),d>=0?(r=(t.min.y-l.y)*d,a=(t.max.y-l.y)*d):(r=(t.max.y-l.y)*d,a=(t.min.y-l.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-l.z)*p,c=(t.max.z-l.z)*p):(o=(t.max.z-l.z)*p,c=(t.min.z-l.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,f=o.y,d=o.z,p=t.x-a.x,l=t.y-a.y,h=t.z-a.z,u=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(c),w=Math.abs(f),M=Math.abs(d),_,b,R,E,P,B,L,W,C,U,D,V;if(y>=w&&y>=M?(R=c,B=p,C=u,V=g,c>=0?(_=f,b=d,E=l,P=h,L=x,W=m,U=v,D=S):(_=d,b=f,E=h,P=l,L=m,W=x,U=S,D=v)):w>=M?(R=f,B=l,C=x,V=v,f>=0?(_=d,b=c,E=h,P=p,L=m,W=u,U=S,D=g):(_=c,b=d,E=p,P=h,L=u,W=m,U=g,D=S)):(R=d,B=h,C=m,V=S,d>=0?(_=c,b=f,E=p,P=l,L=u,W=x,U=g,D=v):(_=f,b=c,E=l,P=p,L=x,W=u,U=v,D=g)),R===0)return null;let z=_/R,J=b/R,$=1/R,K=E-z*B,nt=P-J*B,k=L-z*C,Y=W-J*C,X=U-z*V,O=D-J*V,H=X*Y-O*k,st=K*O-nt*X,lt=k*nt-Y*K;if(s){if(H<0||st<0||lt<0)return null}else if((H<0||st<0||lt<0)&&(H>0||st>0||lt>0))return null;let it=H+st+lt;if(it===0)return null;let gt=$*(H*B+st*C+lt*V);return(it>0?gt<0:gt>0)?null:this.at(gt/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ci=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},iu=new jt,As=new ea,ja=new Vi,su=new N,Qa=new N,to=new N,eo=new N,ru=new N,au=new N,ou=new N,no=new bt,io=new bt,so=new bt,Vc=new Re,ro=new Re,lu=new N,ao=new N,Gt=class extends mn{constructor(t=new de,e=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){ro.setScalar(0);for(let f=0,d=a.length;f<d;f++){let p=c[f];p!==0&&(Vc.fromBufferAttribute(a[f],e),o?ro.addScaledVector(Vc,p):ro.addScaledVector(Vc.sub(n),p))}n.add(ro)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(ja.containsPoint(As.origin)===!1&&(As.intersectSphere(ja,su)===null||As.origin.distanceToSquared(su)>(t.far-t.near)**2))&&(iu.copy(r).invert(),As.copy(t.ray).applyMatrix4(iu),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,f=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,l=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,x=l.length;u<x;u++){let m=l[u],g=a[m.materialIndex],v=Math.max(m.start,h.start),S=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,w=S;y<w;y+=3){let M=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);s=oo(this,g,t,n,f,d,p,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=u,g=x;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=oo(this,a,t,n,f,d,p,v,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let u=0,x=l.length;u<x;u++){let m=l[u],g=a[m.materialIndex],v=Math.max(m.start,h.start),S=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,w=S;y<w;y+=3){let M=y,_=y+1,b=y+2;s=oo(this,g,t,n,f,d,p,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let m=u,g=x;m<g;m+=3){let v=m,S=m+1,y=m+2;s=oo(this,a,t,n,f,d,p,v,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function cm(i,t,e,n,s,r,a,o){let c;if(t.side===gn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ds,o),c===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(ao);return f<e.near||f>e.far?null:{distance:f,point:ao.clone(),object:i}}function oo(i,t,e,n,s,r,a,o,c,f){i.getVertexAttribute("position",o,Qa),i.getVertexAttribute("position",c,to),i.getVertexAttribute("position",f,eo);let d=cm(i,t,e,n,Qa,to,eo,lu);if(d){let p=new N;ta.getBarycoord(lu,Qa,to,eo,p),s&&(i.getVertexAttribute("uv",o,no),i.getVertexAttribute("uv",c,io),i.getVertexAttribute("uv",f,so),d.uv=new bt().addScaledVector(no,p.x).addScaledVector(io,p.y).addScaledVector(so,p.z)),r&&(i.getVertexAttribute("uv1",o,no),i.getVertexAttribute("uv1",c,io),i.getVertexAttribute("uv1",f,so),d.uv1=new bt().addScaledVector(no,p.x).addScaledVector(io,p.y).addScaledVector(so,p.z)),a&&(i.getVertexAttribute("normal",o,ru),i.getVertexAttribute("normal",c,au),i.getVertexAttribute("normal",f,ou),d.normal=new N().addScaledVector(ru,p.x).addScaledVector(au,p.y).addScaledVector(ou,p.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let l={a:o,b:c,c:f,normal:new N,materialIndex:0};ta.getNormal(Qa,to,eo,l.normal),d.face=l,d.barycoord=p}return d}var qi=class extends Pn{constructor(t=null,e=1,n=1,s,r,a,o,c,f=qe,d=qe,p,l){super(null,a,o,c,f,d,s,r,p,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new jt,cu=new jt,lo=[],hu=new Ri,hm=new jt,Gr=new Gt,Vr=new Vi,sn=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),hu.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(hu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Vr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),cu.multiplyMatrices(n,sr),Gr.matrixWorld=cu,Gr.raycast(t,lo);for(let a=0,o=lo.length;a<o;a++){let c=lo[a];c.instanceId=r,c.object=this,e.push(c)}lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qi(new Float32Array(s*this.count),s,this.count,ll,Ln));let r=this.morphTexture.source.data.data,a=0;for(let f=0;f<n.length;f++)a+=n[f];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rs=new Vi,fm=new bt(.5,.5),co=new N,ls=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],f=r[3],d=r[4],p=r[5],l=r[6],h=r[7],u=r[8],x=r[9],m=r[10],g=r[11],v=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(f-a,h-d,g-u,w-v).normalize(),s[1].setComponents(f+a,h+d,g+u,w+v).normalize(),s[2].setComponents(f+o,h+p,g+x,w+S).normalize(),s[3].setComponents(f-o,h-p,g-x,w-S).normalize(),n)s[4].setComponents(c,l,m,y).normalize(),s[5].setComponents(f-c,h-l,g-m,w-y).normalize();else if(s[4].setComponents(f-c,h-l,g-m,w-y).normalize(),e===Qn)s[5].setComponents(f+c,h+l,g+m,w+y).normalize();else if(e===hr)s[5].setComponents(c,l,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=fm.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(co.x=s.normal.x>0?t.max.x:t.min.x,co.y=s.normal.y>0?t.max.y:t.min.y,co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fu=new jt,Po=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ls),n[s].setFromProjectionMatrix(fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ls),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Lo=class extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uu=new jt,jc=new ea,ho=new Vi,fo=new N,Xi=class extends mn{constructor(t=new de,e=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;uu.copy(s).invert(),jc.copy(t.ray).applyMatrix4(uu);let o=r/s.getMaxScaleOnAxis(),c=o*o,f=n.index,p=n.attributes.position;if(f!==null){let l=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let u=l,x=h;u<x;u++){let m=f.getX(u);fo.fromBufferAttribute(p,m),du(fo,m,c,s,t,e,this)}}else{let l=Math.max(0,a.start),h=Math.min(p.count,a.start+a.count);for(let u=l,x=h;u<x;u++)fo.fromBufferAttribute(p,u),du(fo,u,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function du(i,t,e,n,s,r,a){let o=jc.distanceSqToPoint(i);if(o<e){let c=new N;jc.closestPointToPoint(i,c),c.applyMatrix4(n);let f=s.ray.origin.distanceTo(c);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var na=class extends Pn{constructor(t=[],e=Ji,n,s,r,a,o,c,f,d){super(t,e,n,s,r,a,o,c,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ia=class extends Pn{constructor(t,e,n,s,r,a,o,c,f){super(t,e,n,s,r,a,o,c,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends Pn{constructor(t,e,n=gi,s,r,a,o=qe,c=qe,f,d=Ti,p=1){if(d!==Ti&&d!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:t,height:e,depth:p};super(l,s,r,a,o,c,d,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sa=class extends Yi{constructor(t,e=gi,n=Ji,s,r,a=qe,o=qe,c,f=Ti){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,c,f),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ra=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fn=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],f=[],d=[],p=[],l=0,h=0;u("z","y","x",-1,-1,n,e,t,a,r,0),u("z","y","x",1,-1,n,e,-t,a,r,1),u("x","z","y",1,1,t,n,e,s,a,2),u("x","z","y",1,-1,t,n,-e,s,a,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(p,2));function u(x,m,g,v,S,y,w,M,_,b,R){let E=y/_,P=w/b,B=y/2,L=w/2,W=M/2,C=_+1,U=b+1,D=0,V=0,z=new N;for(let J=0;J<U;J++){let $=J*P-L;for(let K=0;K<C;K++){let nt=K*E-B;z[x]=nt*v,z[m]=$*S,z[g]=W,f.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[g]=M>0?1:-1,d.push(z.x,z.y,z.z),p.push(K/_),p.push(1-J/b),D+=1}}for(let J=0;J<b;J++)for(let $=0;$<_;$++){let K=l+$+C*J,nt=l+$+C*(J+1),k=l+($+1)+C*(J+1),Y=l+($+1)+C*J;c.push(K,nt,Y),c.push(nt,k,Y),V+=6}o.addGroup(h,V,R),h+=V,l+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wn=class i extends de{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],f=[],d=e/2,p=Math.PI/2*t,l=e,h=2*p+l,u=n*2+r,x=s+1,m=new N,g=new N;for(let v=0;v<=u;v++){let S=0,y=0,w=0,M=0;if(v<=n){let R=v/n,E=R*Math.PI/2;y=-d-t*Math.cos(E),w=t*Math.sin(E),M=-t*Math.cos(E),S=R*p}else if(v<=n+r){let R=(v-n)/r;y=-d+R*e,w=t,M=0,S=p+R*l}else{let R=(v-n-r)/n,E=R*Math.PI/2;y=d+t*Math.sin(E),w=t*Math.cos(E),M=t*Math.sin(E),S=p+l+R*p}let _=Math.max(0,Math.min(1,S/h)),b=0;v===0?b=-.5/s:v===u&&(b=.5/s);for(let R=0;R<=s;R++){let E=R/s,P=E*Math.PI*2,B=Math.sin(P),L=Math.cos(P);g.x=-w*L,g.y=y,g.z=w*B,o.push(g.x,g.y,g.z),m.set(-w*L,M,w*B),m.normalize(),c.push(m.x,m.y,m.z),f.push(E+b,_)}if(v>0){let R=(v-1)*x;for(let E=0;E<s;E++){let P=R+E,B=R+E+1,L=v*x+E,W=v*x+E+1;a.push(P,B,L),a.push(B,W,L)}}}this.setIndex(a),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},aa=class i extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],f=new N,d=new bt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,l=3;p<=e;p++,l+=3){let h=n+p/e*s;f.x=t*Math.cos(h),f.y=t*Math.sin(h),a.push(f.x,f.y,f.z),o.push(0,0,1),d.x=(a[l]/t+1)/2,d.y=(a[l+1]/t+1)/2,c.push(d.x,d.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xr=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let f=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],l=[],h=[],u=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(h,2));function v(){let y=new N,w=new N,M=0,_=(e-t)/n;for(let b=0;b<=r;b++){let R=[],E=b/r,P=E*(e-t)+t;for(let B=0;B<=s;B++){let L=B/s,W=L*c+o,C=Math.sin(W),U=Math.cos(W);w.x=P*C,w.y=-E*n+m,w.z=P*U,p.push(w.x,w.y,w.z),y.set(C,_,U).normalize(),l.push(y.x,y.y,y.z),h.push(L,1-E),R.push(u++)}x.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let E=x[R][b],P=x[R+1][b],B=x[R+1][b+1],L=x[R][b+1];(t>0||R!==0)&&(d.push(E,P,L),M+=3),(e>0||R!==r-1)&&(d.push(P,B,L),M+=3)}f.addGroup(g,M,0),g+=M}function S(y){let w=u,M=new bt,_=new N,b=0,R=y===!0?t:e,E=y===!0?1:-1;for(let B=1;B<=s;B++)p.push(0,m*E,0),l.push(0,E,0),h.push(.5,.5),u++;let P=u;for(let B=0;B<=s;B++){let W=B/s*c+o,C=Math.cos(W),U=Math.sin(W);_.x=R*U,_.y=m*E,_.z=R*C,p.push(_.x,_.y,_.z),l.push(0,E,0),M.x=C*.5+.5,M.y=U*.5*E+.5,h.push(M.x,M.y),u++}for(let B=0;B<s;B++){let L=w+B,W=P+B;y===!0?d.push(W,W+1,L):d.push(W+1,W,L),b+=3}f.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zi=class i extends xr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Do=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),f(n),d(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new N,y=new N,w=new N;for(let M=0;M<e.length;M+=3)h(e[M+0],S),h(e[M+1],y),h(e[M+2],w),c(S,y,w,v)}function c(v,S,y,w){let M=w+1,_=[];for(let b=0;b<=M;b++){_[b]=[];let R=v.clone().lerp(y,b/M),E=S.clone().lerp(y,b/M),P=M-b;for(let B=0;B<=P;B++)B===0&&b===M?_[b][B]=R:_[b][B]=R.clone().lerp(E,B/P)}for(let b=0;b<M;b++)for(let R=0;R<2*(M-b)-1;R++){let E=Math.floor(R/2);R%2===0?(l(_[b][E+1]),l(_[b+1][E]),l(_[b][E])):(l(_[b][E+1]),l(_[b+1][E+1]),l(_[b+1][E]))}}function f(v){let S=new N;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function d(){let v=new N;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(y,1-w)}u(),p()}function p(){for(let v=0;v<a.length;v+=6){let S=a[v+0],y=a[v+2],w=a[v+4],M=Math.max(S,y,w),_=Math.min(S,y,w);M>.9&&_<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function l(v){r.push(v.x,v.y,v.z)}function h(v,S){let y=v*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function u(){let v=new N,S=new N,y=new N,w=new N,M=new bt,_=new bt,b=new bt;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),M.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),w.copy(v).add(S).add(y).divideScalar(3);let P=m(w);x(M,E+0,v,P),x(_,E+2,S,P),x(b,E+4,y,P)}}function x(v,S,y,w){w<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,f;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),f=n[s]-a,f<0)o=s+1;else if(f>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let d=n[s],l=n[s+1]-d,h=(a-d)/l;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new bt:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new jt;for(let h=0;h<=t;h++){let u=h/t;s[h]=this.getTangentAt(u,new N)}r[0]=new N,a[0]=new N;let f=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),l=Math.abs(s[0].z);d<=f&&(f=d,n.set(1,0,0)),p<=f&&(f=p,n.set(0,1,0)),l<=f&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(ce(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(o,u))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(ce(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let u=1;u<=t;u++)r[u].applyMatrix4(c.makeRotationAxis(s[u],h*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},oa=class extends ei{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),f=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),l=c-this.aX,h=f-this.aY;c=l*d-h*p+this.aX,f=l*p+h*d+this.aY}return n.set(c,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},No=class extends oa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,f){s(a,o,f*(o-r),f*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,f,d,p){let l=(a-r)/f-(o-r)/(f+d)+(o-a)/d,h=(o-a)/d-(c-a)/(d+p)+(c-o)/p;l*=d,h*=d,s(a,o,l,h)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var pu=new N,mu=new N,Wc=new Ih,qc=new Ih,Xc=new Ih,Ii=class extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let f,d;this.closed||o>0?f=s[(o-1)%r]:(mu.subVectors(s[0],s[1]).add(s[0]),f=mu);let p=s[o%r],l=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=pu),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,u=Math.pow(f.distanceToSquared(p),h),x=Math.pow(p.distanceToSquared(l),h),m=Math.pow(l.distanceToSquared(d),h);x<1e-4&&(x=1),u<1e-4&&(u=x),m<1e-4&&(m=x),Wc.initNonuniformCatmullRom(f.x,p.x,l.x,d.x,u,x,m),qc.initNonuniformCatmullRom(f.y,p.y,l.y,d.y,u,x,m),Xc.initNonuniformCatmullRom(f.z,p.z,l.z,d.z,u,x,m)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(f.x,p.x,l.x,d.x,this.tension),qc.initCatmullRom(f.y,p.y,l.y,d.y,this.tension),Xc.initCatmullRom(f.z,p.z,l.z,d.z,this.tension));return n.set(Wc.calc(c),qc.calc(c),Xc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function um(i,t){let e=1-i;return e*e*t}function dm(i,t){return 2*(1-i)*i*t}function pm(i,t){return i*i*t}function Wr(i,t,e,n){return um(i,t)+dm(i,e)+pm(i,n)}function mm(i,t){let e=1-i;return e*e*e*t}function gm(i,t){let e=1-i;return 3*e*e*i*t}function xm(i,t){return 3*(1-i)*i*i*t}function vm(i,t){return i*i*i*t}function qr(i,t,e,n,s){return mm(i,t)+gm(i,e)+xm(i,n)+vm(i,s)}var Uo=class extends ei{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(t,s.x,r.x,a.x,o.x),qr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends ei{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(t,s.x,r.x,a.x,o.x),qr(t,s.y,r.y,a.y,o.y),qr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oo=class extends ei{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends ei{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends ei{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends ei{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y),Wr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],f=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(gu(o,c.x,f.x,d.x,p.x),gu(o,c.y,f.y,d.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},_m=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:Ii,CubicBezierCurve:Uo,CubicBezierCurve3:Fo,EllipseCurve:oa,LineCurve:Oo,LineCurve3:Bo,QuadraticBezierCurve:zo,QuadraticBezierCurve3:la,SplineCurve:Ho});var ca=class i extends Do{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ha=class i extends de{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],f=[],d=1/e,p=new N,l=new bt,h=new N,u=new N,x=new N,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,h.x=g*1,h.y=-m,h.z=g*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,h.x=g*1,h.y=-m,h.z=g*0,u.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(u)}for(let v=0;v<=e;v++){let S=n+v*d*s,y=Math.sin(S),w=Math.cos(S);for(let M=0;M<=t.length-1;M++){p.x=t[M].x*y,p.y=t[M].y,p.z=t[M].x*w,a.push(p.x,p.y,p.z),l.x=v/e,l.y=M/(t.length-1),o.push(l.x,l.y);let _=c[3*M+0]*y,b=c[3*M+1],R=c[3*M+0]*w;f.push(_,b,R)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let y=S+v*t.length,w=y,M=y+t.length,_=y+t.length+1,b=y+1;r.push(w,M,b),r.push(_,b,M)}this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("uv",new Ut(o,2)),this.setAttribute("normal",new Ut(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ue=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),f=o+1,d=c+1,p=t/o,l=e/c,h=[],u=[],x=[],m=[];for(let g=0;g<d;g++){let v=g*l-a;for(let S=0;S<f;S++){let y=S*p-r;u.push(y,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let S=v+f*g,y=v+f*(g+1),w=v+1+f*(g+1),M=v+1+f*g;h.push(S,y,M),h.push(y,w,M)}this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},fa=class i extends de{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],f=[],d=[],p=t,l=(e-t)/s,h=new N,u=new bt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;h.x=p*Math.cos(g),h.y=p*Math.sin(g),c.push(h.x,h.y,h.z),f.push(0,0,1),u.x=(h.x/e+1)/2,u.y=(h.y/e+1)/2,d.push(u.x,u.y)}p+=l}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,S=v,y=v+n+1,w=v+n+2,M=v+1;o.push(S,y,M),o.push(y,w,M)}}this.setIndex(o),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var On=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),f=0,d=[],p=new N,l=new N,h=[],u=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,y=a+S*o,w=t*Math.cos(y),M=Math.sqrt(t*t-w*w),_=0;g===0&&a===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let R=b/e,E=s+R*r;p.x=-M*Math.cos(E),p.y=w,p.z=M*Math.sin(E),u.push(p.x,p.y,p.z),l.copy(p).normalize(),x.push(l.x,l.y,l.z),m.push(R+_,1-S),v.push(f++)}d.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=d[g][v+1],y=d[g][v],w=d[g+1][v],M=d[g+1][v+1];(g!==0||a>0)&&h.push(S,y,M),(g!==n-1||c<Math.PI)&&h.push(y,w,M)}this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Is=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],f=[],d=[],p=[],l=new N,h=new N,u=new N;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let v=g/s*r;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),f.push(h.x,h.y,h.z),l.x=t*Math.cos(v),l.y=t*Math.sin(v),u.subVectors(h,l).normalize(),d.push(u.x,u.y,u.z),p.push(g/s),p.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,y=(s+1)*x+m;c.push(g,v,y),c.push(v,S,y)}this.setIndex(c),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ua=class i extends de{constructor(t=new la(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,f=new bt,d=new N,p=[],l=[],h=[],u=[];x(),this.setIndex(u),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(h,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),v(),g()}function m(S){d=t.getPointAt(S/e,d);let y=a.normals[S],w=a.binormals[S];for(let M=0;M<=s;M++){let _=M/s*Math.PI*2,b=Math.sin(_),R=-Math.cos(_);c.x=R*y.x+b*w.x,c.y=R*y.y+b*w.y,c.z=R*y.z+b*w.z,c.normalize(),l.push(c.x,c.y,c.z),o.x=d.x+n*c.x,o.y=d.y+n*c.y,o.z=d.z+n*c.z,p.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let w=(s+1)*(S-1)+(y-1),M=(s+1)*S+(y-1),_=(s+1)*S+y,b=(s+1)*(S-1)+y;u.push(w,M,b),u.push(M,_,b)}}function v(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)f.x=S/e,f.y=y/s,h.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new _m[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xu(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=Bs(i[e]);for(let s in n)t[s]=n[s]}return t}function xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ym(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var ad={clone:Bs,merge:Tn},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ko=class extends Ee{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ve=class extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ni=class extends ve{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Go=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wo=class extends cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=t,o=2*e-n;break;case Kc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $c:a=t,c=2*n-e;break;case Kc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let f=(n-e)*.5,d=this.valueSize;this._weightPrev=f/(e-o),this._weightNext=f/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,f=c-o,d=this._offsetPrev,p=this._offsetNext,l=this._weightPrev,h=this._weightNext,u=(n-e)/(s-e),x=u*u,m=x*u,g=-l*m+2*l*x-l*u,v=(1+l)*m+(-1.5-2*l)*x+(-.5+l)*u+1,S=(-1-h)*m+(1.5+h)*x+.5*u,y=h*m-h*x;for(let w=0;w!==o;++w)r[w]=g*a[d+w]+v*a[f+w]+S*a[c+w]+y*a[p+w];return r}},qo=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,f=c-o,d=(n-e)/(s-e),p=1-d;for(let l=0;l!==o;++l)r[l]=a[f+l]*p+a[c+l]*d;return r}},Xo=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yo=class extends cs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,f=c-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let u=(n-e)/(s-e),x=1-u;for(let m=0;m!==o;++m)r[m]=a[f+m]*x+a[c+m]*u;return r}let l=o*2,h=t-1;for(let u=0;u!==o;++u){let x=a[f+u],m=a[c+u],g=h*l+u*2,v=p[g],S=p[g+1],y=t*l+u*2,w=d[y],M=d[y+1],_=wm(n,e,v,w,s);r[u]=od(_,x,S,M,m)}return r}};function od(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function wm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=od(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=bm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),uo(t.settings)&&(n.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case Ao:e=this.InterpolantFactoryMethodLinear;break;case xo:e=this.InterpolantFactoryMethodSmooth;break;case Zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;uo(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;uo(this.settings)&&(_u(this.settings.inTangents,t),_u(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Zt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Zt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Gp(s))for(let o=0,c=s.length;o!==c;++o){let f=s[o];if(isNaN(f)){Zt("KeyframeTrack: Value is not a valid number.",this,o,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,f=t[o],d=t[o+1];if(f!==d&&(o!==1||f!==t[0]))if(s)c=!0;else{let p=o*n,l=p-n,h=p+n;for(let u=0;u!==n;++u){let x=e[p+u];if(x!==e[l+u]||x!==e[h+u]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let p=o*n,l=a*n;for(let h=0;h!==n;++h)e[l+h]=e[p+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,f=0;f!==n;++f)e[c+f]=e[o+f];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _u(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Ao;var hs=class extends qn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Xr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="color";var Jo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="number";var $o=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),f=t*o;for(let d=f+o;f!==d;f+=4)we.slerpFlat(r,0,a,f-o,a,f,c);return r}},da=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends qn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Xr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="vector";var jo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,p){return f.push(d,p),this},this.removeHandler=function(d){let p=f.indexOf(d);return p!==-1&&f.splice(p,2),this},this.getHandler=function(d){for(let p=0,l=f.length;p<l;p+=2){let h=f[p],u=f[p+1];if(h.global&&(h.lastIndex=0),h.test(d))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ld=new jo,Qo=class{constructor(t){this.manager=t!==void 0?t:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ps=class extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yc=new jt,yu=new N,Mu=new N,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),Mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,f=s?s.y/r.y:0;t.coordinateSystem===hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+f,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+f,0,0,.5,.5,0,0,0,1),e.multiply(Yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},po=new N,mo=new we,Ei=new N,Ls=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(po,mo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(po,mo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new N,Su=new bt,bu=new bt,bn=class extends Ls{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,Su,bu),e.subVectors(bu,Su)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,f=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/f,s*=a.width/c,n*=a.height/f}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qc=class extends pa{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=$r*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ma=class extends vr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var ga=class extends Ls{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,a=r+f*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},th=class extends pa{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ar=-90,or=1,us=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(ar,or,t,e);s.layers=this.layers,this.add(s);let r=new bn(ar,or,t,e);r.layers=this.layers,this.add(r);let a=new bn(ar,or,t,e);a.layers=this.layers,this.add(a);let o=new bn(ar,or,t,e);o.layers=this.layers,this.add(o);let c=new bn(ar,or,t,e);c.layers=this.layers,this.add(c);let f=new bn(ar,or,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let f of e)this.remove(f);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,f,d]=this.children,p=t.getRenderTarget(),l=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(p,l,h),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},tl=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",Em=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",Tm="[^"+Lh.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Dh),Rm=/(WCOD+)?/.source.replace("WCOD",Tm),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),Im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),Pm=new RegExp("^"+Am+Rm+Cm+Im+"$"),Lm=["material","materials","bones","map"],go=["__proto__","constructor","prototype"],eh=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(t){let e=Pm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(go.includes(n)||go.includes(e.objectIndex)||go.includes(s)||go.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(f!==void 0){if(t[f]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let a=t[s];if(a===void 0){let f=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=eh;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b_=new Float32Array(1);var zh=class zh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};zh.prototype.isMatrix2=!0;var nh=zh;function Nh(i,t,e,n){let s=Dm(n);switch(e){case Mh:return i*t;case ll:return i*t/s.components*s.byteLength;case cl:return i*t/s.components*s.byteLength;case ms:return i*t*2/s.components*s.byteLength;case hl:return i*t*2/s.components*s.byteLength;case Sh:return i*t*3/s.components*s.byteLength;case xi:return i*t*4/s.components*s.byteLength;case fl:return i*t*4/s.components*s.byteLength;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(t,8)/4;case ul:case pl:return Math.max(i,8)*Math.max(t,8)/2;case gl:case xl:case _l:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:case wa:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fl:case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dm(i){switch(i){case Bn:case xh:return{byteLength:1,components:1};case Mr:case vh:case En:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case gi:case rl:case Ln:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Id(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function km(i){let t=new WeakMap;function e(c,f){let d=c.array,p=c.usage,l=d.byteLength,h=i.createBuffer();i.bindBuffer(f,h),i.bufferData(f,d,p),c.onUploadCallback();let u;if(d instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)u=i.HALF_FLOAT;else if(d instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)u=i.SHORT;else if(d instanceof Uint32Array)u=i.UNSIGNED_INT;else if(d instanceof Int32Array)u=i.INT;else if(d instanceof Int8Array)u=i.BYTE;else if(d instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:h,type:u,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:l}}function n(c,f,d){let p=f.array,l=f.updateRanges;if(i.bindBuffer(d,c),l.length===0)i.bufferSubData(d,0,p);else{l.sort(s);let h=0;for(let u=1;u<l.length;u++){let x=l[h],m=l[u];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++h,l[h]=m)}l.length=h+1;for(let u=0,x=l.length;u<x;u++){let m=l[u];i.bufferSubData(d,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(c,f){return c.start-f.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let f=t.get(c);f&&(i.deleteBuffer(f.buffer),t.delete(c))}function o(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=t.get(c);if(d===void 0)t.set(c,e(c,f));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,f),d.version=c.version}}return{get:r,remove:a,update:o}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,f0=`#define PI 3.141592653589793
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
} // validated`,u0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,D0=`#ifdef USE_ANISOTROPY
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
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,z0=`uniform sampler2D dfgLUT;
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
}`,H0=`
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform float backgroundBlurriness;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,$g=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#define LAMBERT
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define MATCAP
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
}`,a1=`#define MATCAP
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
}`,o1=`#define NORMAL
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
}`,l1=`#define NORMAL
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
}`,c1=`#define PHONG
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
}`,h1=`#define PHONG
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
}`,f1=`#define STANDARD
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
}`,u1=`#define STANDARD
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
}`,d1=`#define TOON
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
}`,p1=`#define TOON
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
}`,m1=`uniform float size;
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,v1=`uniform vec3 color;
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
}`,_1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Gm,alphahash_pars_fragment:Vm,alphamap_fragment:Wm,alphamap_pars_fragment:qm,alphatest_fragment:Xm,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:Jm,batching_pars_vertex:$m,batching_vertex:Km,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:a0,color_fragment:o0,color_pars_fragment:l0,color_pars_vertex:c0,color_vertex:h0,common:f0,defaultnormal_vertex:u0,displacementmap_pars_vertex:d0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:x0,colorspace_pars_fragment:v0,envmap_fragment:_0,envmap_common_pars_fragment:y0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:D0,envmap_vertex:b0,fog_vertex:w0,fog_pars_vertex:E0,fog_fragment:T0,fog_pars_fragment:A0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:C0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:P0,lights_pars_begin:L0,lights_toon_fragment:N0,lights_toon_pars_fragment:U0,lights_phong_fragment:F0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:z0,lights_fragment_begin:H0,lights_fragment_maps:k0,lights_fragment_end:G0,lightprobes_pars_fragment:V0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:Y0,map_fragment:Z0,map_pars_fragment:J0,map_particle_fragment:$0,map_particle_pars_fragment:K0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:ag,normal_pars_fragment:og,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:dg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:xg,project_vertex:vg,dithering_fragment:_g,dithering_pars_fragment:yg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:wg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Tg,skinbase_vertex:Ag,skinning_pars_vertex:Rg,skinning_vertex:Cg,skinnormal_vertex:Ig,specularmap_fragment:Pg,specularmap_pars_fragment:Lg,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ng,transmission_fragment:Ug,transmission_pars_fragment:Fg,uv_pars_fragment:Og,uv_pars_vertex:Bg,uv_vertex:zg,worldpos_vertex:Hg,background_vert:kg,background_frag:Gg,backgroundCube_vert:Vg,backgroundCube_frag:Wg,cube_vert:qg,cube_frag:Xg,depth_vert:Yg,depth_frag:Zg,distance_vert:Jg,distance_frag:$g,equirect_vert:Kg,equirect_frag:jg,linedashed_vert:Qg,linedashed_frag:t1,meshbasic_vert:e1,meshbasic_frag:n1,meshlambert_vert:i1,meshlambert_frag:s1,meshmatcap_vert:r1,meshmatcap_frag:a1,meshnormal_vert:o1,meshnormal_frag:l1,meshphong_vert:c1,meshphong_frag:h1,meshphysical_vert:f1,meshphysical_frag:u1,meshtoon_vert:d1,meshtoon_frag:p1,points_vert:m1,points_frag:g1,shadow_vert:x1,shadow_frag:v1,sprite_vert:_1,sprite_frag:y1},zs=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Us});r.uniforms.tEquirect.value=e;let a=new Gt(s,r),o=e.minFilter;return e.minFilter===si&&(e.minFilter=nn),new us(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new us(1,10,null),this._boxMesh=new Gt(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ji||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yl(i,t,e){return new zs(i,{minFilter:si,generateMipmaps:t,type:En,colorSpace:Yr,depthBuffer:e})}function wr(i,t,e){return new Ee({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:gn,blending:Us,depthTest:!1,depthWrite:!1})}function cd(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hd(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var M1=256,fd=256,S1=512,Gh=class{constructor(t){this._cubeMapGenerator=new Xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vl(6/r),16),M1),o=Math.min(2*a,fd),c=2/o,f=2/a,d=Math.max(Math.sqrt(Math.max(r*r-f*f/3-c*c/6,0)),.25*f);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yl(a,!1,!1),n.texture.minFilter=nn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=b1());let l=this._blurMaterial.uniforms;return l.envMap.value=p.texture,l.falloff.value=-.5/(d*d),l.level.value=Math.log2(p.width/o),l.sourceSize.value=o,l.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ji||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Vl(s),fd),S1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function b1(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Di={basic:{uniforms:Tn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Tn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Tn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Tn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Tn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new zt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Tn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Tn([At.points,At.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Tn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Tn([At.common,At.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Tn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Tn([At.sprite,At.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Tn([At.common,At.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Tn([At.lights,At.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Di.physical={uniforms:Tn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Wl={r:0,b:0,g:0},w1=new jt,Pd=new te;Pd.set(-1,0,0,0,1,0,0,0,1);function E1(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,c,f,d=null,p=0,l=null,h=new WeakMap,u=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let _=M.mapping;(_===Ji||_===ps||_===va||_===_a)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=t.get(M)}return M}function m(w){let M=w.background,_=h.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},h.set(w,_));let b=w.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==b){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;u===null&&(u=new Gh(i)),_.renderTarget=u.fromTexture(M,b,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(w){let M=!1,_=x(w);_===null?S(a,o):_&&_.isColor&&(S(_,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,M){let _=x(M);_&&_.isCubeTexture?(f===void 0&&(f=new Gt(new Fn(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:Bs(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=_,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(w1.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Pd),f.material.toneMapped=xe.getTransfer(_.colorSpace)!==Te,(d!==_||p!==_.version||l!==i.toneMapping)&&(f.material.needsUpdate=!0,d=_,p=_.version,l=i.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Gt(new Ue(2,2),new Ee({name:"BackgroundMaterial",uniforms:Bs(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=xe.getTransfer(_.colorSpace)!==Te,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||p!==_.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,p=_.version,l=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function S(w,M){w.getRGB(Wl,Ph(i)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,M,r)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:g,addToRenderList:v,dispose:y}}function T1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,a=!1;function o(P,B,L,W,C){let U=!1,D=p(P,W,L,B);r!==D&&(r=D,f(r.object)),U=h(P,W,L,C),U&&u(P,W,L,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(P,B,L,W),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function c(){return i.createVertexArray()}function f(P){return i.bindVertexArray(P)}function d(P){return i.deleteVertexArray(P)}function p(P,B,L,W){let C=W.wireframe===!0,U=n[B.id];U===void 0&&(U={},n[B.id]=U);let D=P.isInstancedMesh===!0?P.id:0,V=U[D];V===void 0&&(V={},U[D]=V);let z=V[L.id];z===void 0&&(z={},V[L.id]=z);let J=z[C];return J===void 0&&(J=l(c()),z[C]=J),J}function l(P){let B=[],L=[],W=[];for(let C=0;C<e;C++)B[C]=0,L[C]=0,W[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:W,object:P,attributes:{},index:null}}function h(P,B,L,W){let C=r.attributes,U=B.attributes,D=0,V=L.getAttributes();for(let z in V)if(V[z].location>=0){let $=C[z],K=U[z];if(K===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),$===void 0||$.attribute!==K||K&&$.data!==K.data)return!0;D++}return r.attributesNum!==D||r.index!==W}function u(P,B,L,W){let C={},U=B.attributes,D=0,V=L.getAttributes();for(let z in V)if(V[z].location>=0){let $=U[z];$===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&($=P.instanceColor));let K={};K.attribute=$,$&&$.data&&(K.data=$.data),C[z]=K,D++}r.attributes=C,r.attributesNum=D,r.index=W}function x(){let P=r.newAttributes;for(let B=0,L=P.length;B<L;B++)P[B]=0}function m(P){g(P,0)}function g(P,B){let L=r.newAttributes,W=r.enabledAttributes,C=r.attributeDivisors;L[P]=1,W[P]===0&&(i.enableVertexAttribArray(P),W[P]=1),C[P]!==B&&(i.vertexAttribDivisor(P,B),C[P]=B)}function v(){let P=r.newAttributes,B=r.enabledAttributes;for(let L=0,W=B.length;L<W;L++)B[L]!==P[L]&&(i.disableVertexAttribArray(L),B[L]=0)}function S(P,B,L,W,C,U,D){D===!0?i.vertexAttribIPointer(P,B,L,C,U):i.vertexAttribPointer(P,B,L,W,C,U)}function y(P,B,L,W){x();let C=W.attributes,U=L.getAttributes(),D=B.defaultAttributeValues;for(let V in U){let z=U[V];if(z.location>=0){let J=C[V];if(J===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let $=J.normalized,K=J.itemSize,nt=t.get(J);if(nt===void 0)continue;let k=nt.buffer,Y=nt.type,X=nt.bytesPerElement,O=Y===i.INT||Y===i.UNSIGNED_INT||J.gpuType===rl;if(J.isInterleavedBufferAttribute){let H=J.data,st=H.isInterleavedBuffer===!0?H.stride:H.itemSize,lt=J.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let it=0;it<z.locationSize;it++)g(z.location+it,H.meshPerAttribute);P.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let it=0;it<z.locationSize;it++)m(z.location+it);i.bindBuffer(i.ARRAY_BUFFER,k);for(let it=0;it<z.locationSize;it++)S(z.location+it,K/z.locationSize,Y,$,st*X,(lt+K/z.locationSize*it)*X,O)}else{if(J.isInstancedBufferAttribute){for(let H=0;H<z.locationSize;H++)g(z.location+H,J.meshPerAttribute);P.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let H=0;H<z.locationSize;H++)m(z.location+H);i.bindBuffer(i.ARRAY_BUFFER,k);for(let H=0;H<z.locationSize;H++)S(z.location+H,K/z.locationSize,Y,$,K*X,K/z.locationSize*H*X,O)}}else if(D!==void 0){let $=D[V];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(z.location,$);break;case 3:i.vertexAttrib3fv(z.location,$);break;case 4:i.vertexAttrib4fv(z.location,$);break;default:i.vertexAttrib1fv(z.location,$)}}}}v()}function w(){R();for(let P in n){let B=n[P];for(let L in B){let W=B[L];for(let C in W){let U=W[C];for(let D in U)d(U[D].object),delete U[D];delete W[C]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let B=n[P.id];for(let L in B){let W=B[L];for(let C in W){let U=W[C];for(let D in U)d(U[D].object),delete U[D];delete W[C]}}delete n[P.id]}function _(P){for(let B in n){let L=n[B];for(let W in L){let C=L[W];if(C[P.id]===void 0)continue;let U=C[P.id];for(let D in U)d(U[D].object),delete U[D];delete C[P.id]}}}function b(P){for(let B in n){let L=n[B],W=P.isInstancedMesh===!0?P.id:0,C=L[W];if(C!==void 0){for(let U in C){let D=C[U];for(let V in D)d(D[V].object),delete D[V];delete C[U]}delete L[W],Object.keys(L).length===0&&delete n[B]}}}function R(){E(),a=!0,r!==s&&(r=s,f(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function A1(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function a(c,f,d){d!==0&&(i.drawArraysInstanced(n,c,f,d),e.update(f,n,d))}function o(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let l=0;for(let h=0;h<d;h++)l+=f[h];e.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function R1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==xi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Bn&&_!==Ln&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=c(f);d!==f&&(Jt("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),l=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:l,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:M}}function C1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mi,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,l){let h=p.length!==0||l||n!==0||s;return s=l,n=p.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,l){e=d(p,l,0)},this.setState=function(p,l,h){let u=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!s||u===null||u.length===0||r&&!m)r?d(null):f();else{let v=r?0:n,S=v*4,y=g.clippingState||null;c.value=y,y=d(u,l,S,h);for(let w=0;w!==S;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function f(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(p,l,h,u){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=c.value,u!==!0||m===null){let g=h+x*4,v=l.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=h;S!==x;++S,y+=4)a.copy(p[S]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ud=256,I1=3,P1=20,Ld=256,Dd=16,L1=3,D1=new N,N1=new zt,br=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=D1}=r,c=this._renderer;this._setSize(a);let f=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,l=c.autoClearColor,h=c.autoClearDepth,u=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(N1));let m=new us(n,s,d);return m.position.copy(o),m.update(c,t),c.autoClear=p,c.autoClearColor=l,c.autoClearDepth=h,c.autoClearStencil=u,t.background=x,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ud,Vl(t))}_fromTexture(t,e){t.mapping===Ji||t.mapping===ps?this._setSize(t.image.length===0?ud:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yl(t,!1,!1),n=Math.log2(t)-I1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=U1(),this._integrationMaterial=F1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Dd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-L1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=O1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function U1(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ld}u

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
	`)}function F1(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dd}},`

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
	`)}function O1(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P1}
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
	`)}function B1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(l,h=!1){return l==null?null:h?a(l):r(l)}function r(l){if(l&&l.isTexture){let h=l.mapping;if(h===va||h===_a)if(t.has(l)){let u=t.get(l).texture;return o(u,l.mapping)}else{let u=l.image;if(u&&u.height>0){let x=new zs(u.height);return x.fromEquirectangularTexture(i,l),t.set(l,x),l.addEventListener("dispose",f),o(x.texture,l.mapping)}else return null}}return l}function a(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let h=l.mapping,u=h===va||h===_a,x=h===Ji||h===ps;if(u||x){let m=e.get(l),g=m!==void 0?m.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==g)return n===null&&(n=new br(i)),m=u?n.fromEquirectangular(l,m):n.fromCubemap(l,m),m.texture.pmremVersion=l.pmremVersion,e.set(l,m),m.texture;if(m!==void 0)return m.texture;{let v=l.image;return u&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new br(i)),m=u?n.fromEquirectangular(l):n.fromCubemap(l),m.texture.pmremVersion=l.pmremVersion,e.set(l,m),l.addEventListener("dispose",d),m.texture):null}}}return l}function o(l,h){return h===va?l.mapping=Ji:h===_a&&(l.mapping=ps),l}function c(l){let h=0,u=6;for(let x=0;x<u;x++)l[x]!==void 0&&h++;return h===u}function f(l){let h=l.target;h.removeEventListener("dispose",f);let u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function d(l){let h=l.target;h.removeEventListener("dispose",d);let u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function z1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ti("WebGLRenderer: "+n+" extension not supported."),s}}}function H1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function o(u){c(u.target)}function c(u){u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id],a.unregister(u);let x=r.get(u);x&&(t.remove(x),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function f(u,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function d(u){let x=u.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function p(u){let x=u.index,m=u.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?mr:pr,y=new S(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,R=0;b<v;b+=3){let E=_[b+0],P=_[b+1],B=_[b+2];w[R++]=E,w[R++]=P,w[R++]=P,w[R++]=B,w[R++]=B,w[R++]=E}}else{g=m.version;for(let _=0,b=0;_<v;_+=3){let R=_+0,E=_+1,P=_+2;w[b++]=R,w[b++]=E,w[b++]=E,w[b++]=P,w[b++]=P,w[b++]=R}}y.version=g;let M=r.get(u);M&&t.remove(M),r.set(u,y)}function l(u){let x=r.get(u);if(x){let m=u.index;m!==null&&x.version<m.version&&p(u)}else p(u);return r.get(u)}function h(){for(let u in s){let x=s[u].deref();x!==void 0&&c(x)}}return{get:f,update:d,getWireframeAttribute:l,dispose:h}}function k1(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,l){i.drawElements(n,l,r,p*a),e.update(l,n,1)}function f(p,l,h){h!==0&&(i.drawElementsInstanced(n,l,r,p*a,h),e.update(l,n,h))}function d(p,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,p,0,h);let x=0;for(let m=0;m<h;m++)x+=l[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=f,this.renderMultiDraw=d}function G1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V1(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,c){let f=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,l=n.get(o);if(l===void 0||l.count!==p){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};l!==void 0&&l.texture.dispose();let h=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;h===!0&&(S=1),u===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*p),_=new Kr(M,y,w,p);_.type=Ln,_.needsUpdate=!0;let b=S*4;for(let E=0;E<p;E++){let P=m[E],B=g[E],L=v[E],W=y*w*4*E;for(let C=0;C<P.count;C++){let U=C*b;h===!0&&(s.fromBufferAttribute(P,C),M[W+U+0]=s.x,M[W+U+1]=s.y,M[W+U+2]=s.z,M[W+U+3]=0),u===!0&&(s.fromBufferAttribute(B,C),M[W+U+4]=s.x,M[W+U+5]=s.y,M[W+U+6]=s.z,M[W+U+7]=0),x===!0&&(s.fromBufferAttribute(L,C),M[W+U+8]=s.x,M[W+U+9]=s.y,M[W+U+10]=s.z,M[W+U+11]=L.itemSize===4?s.w:1)}}l={count:p,texture:_,size:new bt(y,w)},n.set(o,l),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let h=0;for(let x=0;x<f.length;x++)h+=f[x];let u=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",u),c.getUniforms().setValue(i,"morphTargetInfluences",f)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function W1(i,t,e,n,s){let r=new WeakMap;function a(f){let d=s.render.frame,p=f.geometry,l=t.get(f,p);if(r.get(l)!==d&&(t.update(l),r.set(l,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",c)===!1&&f.addEventListener("dispose",c),r.get(f)!==d&&(e.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,i.ARRAY_BUFFER),r.set(f,d))),f.isSkinnedMesh){let h=f.skeleton;r.get(h)!==d&&(h.update(),r.set(h,d))}return l}function o(){r=new WeakMap}function c(f){let d=f.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var q1={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[fh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function X1(i,t,e,n,s,r){let a=new wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,f=null,d=new de;d.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let p=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Gt(d,p),h=new ga(-1,1,1,-1,0,1),u=null,x=null,m=!1,g,v=null,S=[],y=!1,w=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),c!==null&&c.setSize(M,_);for(let b=0;b<S.length;b++){let R=S[b];R.setSize&&R.setSize(M,_)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let _=a.width,b=a.height;S.length>0&&o===null&&(o=new wn(_,b,{type:En,depthBuffer:!1,stencilBuffer:!1}),c=new wn(_,b,{type:En,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&f===null&&(f=new Yi(_,b),r===!0&&(f.format=Pi,f.type=Os)),a.dispose(),a.depthTexture=R?f:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<S.length;E++){let P=S[E];P.setSize&&P.setSize(_,b),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(f)}},this.begin=function(M,_){if(m||M.toneMapping===ii&&S.length===0)return!1;if(v=_,_!==null){let b=_.width,R=_.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=ii,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),b=(_-w)/1e3;w=_;let R=a,E=o;for(let P=0;P<S.length;P++){let B=S[P];B.enabled!==!1&&(B.render(M,E,R,b),B.needsSwap!==!1&&(R=E,E=E===o?c:o))}if(u!==M.outputColorSpace||x!==M.toneMapping){u=M.outputColorSpace,x=M.toneMapping,p.defines={},xe.getTransfer(u)===Te&&(p.defines.SRGB_TRANSFER="");let P=q1[x];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(v),M.render(l,h),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),f!==null&&f.dispose(),d.dispose(),p.dispose()}}var Nd=new Pn,Ud=new Yi(1,1),Fd=new sa(1),Od=new Kr,Bd=new Io,zd=new na,dd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),xd=new Float32Array(4);function Er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dd[s];if(r===void 0&&(r=new Float32Array(s),dd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jl(i,t){let e=pd[t];e===void 0&&(e=new Int32Array(t),pd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function K1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;xd.set(n),i.uniformMatrix2fv(this.addr,!1,xd),an(e,n)}}function j1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;gd.set(n),i.uniformMatrix3fv(this.addr,!1,gd),an(e,n)}}function Q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;md.set(n),i.uniformMatrix4fv(this.addr,!1,md),an(e,n)}}function tx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function $l(i){return i.version===0&&(i.compareFunction=Eh,i.needsUpdate=!0),i}function lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$l(Ud):r=Nd,e.setTexture2D(t||r,s)}function cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bd,s)}function hx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$l(Fd):r=zd,e.setTextureCube(t||r,s)}function fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Od,s)}function ux(i){switch(i){case 5126:return Y1;case 35664:return Z1;case 35665:return J1;case 35666:return $1;case 35674:return K1;case 35675:return j1;case 35676:return Q1;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return fx}}function dx(i,t){i.uniform1fv(this.addr,t)}function px(i,t){let e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function mx(i,t){let e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function gx(i,t){let e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function xx(i,t){let e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vx(i,t){let e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _x(i,t){let e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function yx(i,t){i.uniform1iv(this.addr,t)}function Mx(i,t){i.uniform2iv(this.addr,t)}function Sx(i,t){i.uniform3iv(this.addr,t)}function bx(i,t){i.uniform4iv(this.addr,t)}function wx(i,t){i.uniform1uiv(this.addr,t)}function Ex(i,t){i.uniform2uiv(this.addr,t)}function Tx(i,t){i.uniform3uiv(this.addr,t)}function Ax(i,t){i.uniform4uiv(this.addr,t)}function Rx(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$l(Ud):a=Nd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Cx(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bd,r[a])}function Ix(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$l(Fd):a=zd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Px(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Od,r[a])}function Lx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return vx;case 35676:return _x;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return Sx;case 35669:case 35673:return bx;case 5125:return wx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}var Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ux(e.type)}},Wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lx(e.type)}},qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function vd(i,t){i.seq.push(t),i.map[t.id]=t}function Dx(i,t,e){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),a=Hh.lastIndex,o=r[1],c=r[2]==="]",f=r[3];if(c&&(o=o|0),f===void 0||f==="["&&a+2===s){vd(e,f===void 0?new Vh(o,i,t):new Wh(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new qh(o),vd(e,p)),e=p}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Dx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _d(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Nx=37297,Ux=0;function Fx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yd=new te;function Ox(i){xe._getMatrix(yd,xe.workingColorSpace,i);let t=`mat3( ${yd.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Zr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Md(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fx(i.getShaderSource(t),o)}else return r}function Bx(i,t){let e=Ox(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zx={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[fh]:"ACESFilmic",[dh]:"AgX",[ph]:"Neutral",[uh]:"Custom"};function Hx(i,t){let e=zx[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ql=new N;function kx(){xe.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),t=ql.y.toFixed(4),e=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function Vx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ra(i){return i!==""}function Sd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(qx,Xx)}function Xx(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xh(e)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(i){return i.replace(Yx,Zx)}function Zx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ed(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Jx={[Ns]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function $x(i){return Jx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kx={[ps]:"ENVMAP_MODE_REFRACTION"};function jx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qx={[oh]:"ENVMAP_BLENDING_MULTIPLY",[Vu]:"ENVMAP_BLENDING_MIX",[Wu]:"ENVMAP_BLENDING_ADD"};function tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qx[i.combine]||"ENVMAP_BLENDING_NONE"}function ev(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=$x(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=jx(e),p=tv(e),l=Gx(e),h=Vx(r),u=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ra).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(x=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?re.tonemapping_pars_fragment:"",e.toneMapping!==ii?Hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Bx("linearToOutputTexel",e.outputColorSpace),kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Xh(a),a=Sd(a,e),a=bd(a,e),o=Xh(o),o=Sd(o,e),o=bd(o,e),a=wd(a),o=wd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,S=g+m+o,y=_d(s,s.VERTEX_SHADER,v),w=_d(s,s.FRAGMENT_SHADER,S);s.attachShader(u,y),s.attachShader(u,w),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function M(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(u)||"",B=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(w)||"",W=P.trim(),C=B.trim(),U=L.trim(),D=!0,V=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,y,w);else{let z=Md(s,y,"vertex"),J=Md(s,w,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+W+`
`+z+`
`+J)}else W!==""?Jt("WebGLProgram: Program Info Log:",W):(C===""||U==="")&&(V=!1);V&&(E.diagnostics={runnable:D,programLog:W,vertexShader:{log:C,prefix:x},fragmentShader:{log:U,prefix:m}})}s.deleteShader(y),s.deleteShader(w),_=new Sr(s,u),b=Wx(s,u)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(u,Nx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ux++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=y,this.fragmentShader=w,this}var nv=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zh(t),e.set(t,n)),n}},Zh=class{constructor(t){this.id=nv++,this.code=t,this.usedTimes=0}};function iv(i){return i===ms||i===wa||i===Ea}function sv(i,t,e,n,s,r){let a=new jr,o=new Yh,c=new Set,f=[],d=new Map,p=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return c.add(_),_===0?"uv":`uv${_}`}function u(_,b,R,E,P,B){let L=E.fog,W=P.geometry,C=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||C,U),V=l[_.type],z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&Jt("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));let J=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$=J!==void 0?J.length:0,K=0;W.morphAttributes.position!==void 0&&(K=1),W.morphAttributes.normal!==void 0&&(K=2),W.morphAttributes.color!==void 0&&(K=3);let nt,k,Y,X;if(V){let Tt=Di[V];nt=Tt.vertexShader,k=Tt.fragmentShader}else{nt=_.vertexShader,k=_.fragmentShader;let Tt=o.getVertexShaderStage(_),le=o.getFragmentShaderStage(_);o.update(_,Tt,le),Y=Tt.id,X=le.id}let O=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),st=P.isInstancedMesh===!0,lt=P.isBatchedMesh===!0,it=!!_.map,gt=!!_.matcap,Bt=!!D,Rt=Bt&&D.isPMREMTexture===!0,oe=!!_.aoMap,se=!!_.lightMap,Xe=!!_.bumpMap&&_.wireframe===!1,Se=!!_.normalMap,li=!!_.displacementMap,dn=!!_.emissiveMap,kn=!!_.metalnessMap,Jn=!!_.roughnessMap,$n=_.anisotropy>0,Z=_.clearcoat>0,Kn=_.diffuseRoughness>0,He=_.dispersion>0,ke=_.retroreflectivity>0,vt=_.iridescence>0,tn=_.sheen>0,Xt=_.transmission>0,ee=$n&&!!_.anisotropyMap,I=Z&&!!_.clearcoatMap,T=Z&&!!_.clearcoatNormalMap,j=Z&&!!_.clearcoatRoughnessMap,ht=Kn&&!!_.diffuseRoughnessMap,ct=vt&&!!_.iridescenceMap,mt=vt&&!!_.iridescenceThicknessMap,_t=tn&&!!_.sheenColorMap,at=tn&&!!_.sheenRoughnessMap,ot=!!_.specularMap,xt=!!_.specularColorMap,Lt=!!_.specularIntensityMap,F=Xt&&!!_.transmissionMap,rt=Xt&&!!_.thicknessMap,ft=!!_.gradientMap,pt=!!_.alphaMap,St=_.alphaTest>0,Et=!!_.alphaHash,Yt=!!_.extensions,ut=ii;_.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ut=i.toneMapping);let ae=Rt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ot={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:nt,fragmentShader:k,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:lt,batchingColor:lt&&P._colorsTexture!==null,instancing:st,instancingColor:st&&P.instanceColor!==null,instancingMorph:st&&P.morphTexture!==null,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:it,matcap:gt,envMap:Bt,envMapMode:Bt&&D.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?ae.length-1:null,envMapSize:Rt?ae[0].width:null,aoMap:oe,lightMap:se,bumpMap:Xe,normalMap:Se,displacementMap:li,emissiveMap:dn,normalMapObjectSpace:Se&&_.normalMapType===Yu,normalMapTangentSpace:Se&&_.normalMapType===Gl,packedNormalMap:Se&&_.normalMapType===Gl&&iv(_.normalMap.format),metalnessMap:kn,roughnessMap:Jn,anisotropy:$n,anisotropyMap:ee,clearcoat:Z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:Kn,diffuseRoughnessMap:ht,dispersion:He,retroreflection:ke,iridescence:vt,iridescenceMap:ct,iridescenceThicknessMap:mt,sheen:tn,sheenColorMap:_t,sheenRoughnessMap:at,specularMap:ot,specularColorMap:xt,specularIntensityMap:Lt,transmission:Xt,transmissionMap:F,thicknessMap:rt,gradientMap:ft,opaque:_.transparent===!1&&_.blending===yr&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:St,alphaHash:Et,combine:_.combine,mapUv:it&&h(_.map.channel),aoMapUv:oe&&h(_.aoMap.channel),lightMapUv:se&&h(_.lightMap.channel),bumpMapUv:Xe&&h(_.bumpMap.channel),normalMapUv:Se&&h(_.normalMap.channel),displacementMapUv:li&&h(_.displacementMap.channel),emissiveMapUv:dn&&h(_.emissiveMap.channel),metalnessMapUv:kn&&h(_.metalnessMap.channel),roughnessMapUv:Jn&&h(_.roughnessMap.channel),anisotropyMapUv:ee&&h(_.anisotropyMap.channel),clearcoatMapUv:I&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:at&&h(_.sheenRoughnessMap.channel),specularMapUv:ot&&h(_.specularMap.channel),specularColorMapUv:xt&&h(_.specularColorMap.channel),specularIntensityMapUv:Lt&&h(_.specularIntensityMap.channel),transmissionMapUv:F&&h(_.transmissionMap.channel),thicknessMapUv:rt&&h(_.thicknessMap.channel),alphaMapUv:pt&&h(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Se||$n),vertexNormals:!!W.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!W.attributes.uv&&(it||pt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||W.attributes.normal===void 0&&Se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:H,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:K,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:it&&_.map.isVideoTexture===!0&&xe.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:dn&&_.emissiveMap.isVideoTexture===!0&&xe.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_e,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Yt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&_.extensions.multiDraw===!0||lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=l[_.type],R;if(b){let E=Di[b];R=ad.clone(E.uniforms)}else R=_.uniforms;return R}function S(_,b){let R=d.get(b);return R!==void 0?++R.usedTimes:(R=new ev(i,b,_,s),f.push(R),d.set(b,R)),R}function y(_){if(--_.usedTimes===0){let b=f.indexOf(_);f[b]=f[f.length-1],f.pop(),d.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function M(){o.dispose()}return{getParameters:u,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:f,dispose:M}}function rv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function av(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Td(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ad(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(l){let h=0;return l.isInstancedMesh&&(h+=2),l.isSkinnedMesh&&(h+=1),h}function o(l,h,u,x,m,g){let v=i[t];return v===void 0?(v={id:l.id,object:l,geometry:h,material:u,materialVariant:a(l),groupOrder:x,renderOrder:l.renderOrder,z:m,group:g},i[t]=v):(v.id=l.id,v.object=l,v.geometry=h,v.material=u,v.materialVariant=a(l),v.groupOrder=x,v.renderOrder=l.renderOrder,v.z=m,v.group=g),t++,v}function c(l,h,u,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(l,h,u,x,m,g);u.transmission>0?n.push(S):u.transparent===!0?s.push(S):e.push(S)}function f(l,h,u,x,m,g){let v=o(l,h,u,x,m,g);u.transmission>0?n.unshift(v):u.transparent===!0?s.unshift(v):e.unshift(v)}function d(l,h){e.length>1&&e.sort(l||av),n.length>1&&n.sort(h||Td),s.length>1&&s.sort(h||Td)}function p(){for(let l=t,h=i.length;l<h;l++){let u=i[l];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:f,finish:p,sort:d}}function ov(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ad,i.set(n,[a])):s>=r.length?(a=new Ad,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function lv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new zt};break;case"SpotLight":e={position:new N,direction:new N,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hv=0;function fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function uv(i){let t=new lv,e=cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new jt,a=new jt;function o(f){let d=0,p=0,l=0,h=0,u=0,x=0,m=0,g=0,v=0,S=0,y=0,w=0,M=0,_=0,b=0,R=0;f.sort(fv);for(let P=0,B=f.length;P<B;P++){let L=f[P],W=L.color,C=L.intensity,U=L.distance,D=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ms?D=L.shadow.map.texture:D=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=W.r*C,p+=W.g*C,l+=W.b*C;else if(L.isSunLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,J=e.get(L);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[u]=J,n.sunShadowMap[u]=D;let $=z.getViewportCount();for(let K=0;K<$;K++)n.sunShadowMatrix[x+K]=z.getMatrix(K),n.sunShadowCascade[x+K]=z._cascadeData[K];x+=$,u++}n.sun[h]=V,h++}else if(L.isDirectionalLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,J=e.get(L);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=D,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=V,m++}else if(L.isSpotLight){let V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(W).multiplyScalar(C),V.distance=U,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[v]=V;let z=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,z.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=z.matrix,L.castShadow){let J=e.get(L);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=D,_++}v++}else if(L.isRectAreaLight){let V=t.get(L);V.color.copy(W).multiplyScalar(C),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=V,S++}else if(L.isPointLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let z=L.shadow,J=e.get(L);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,J.shadowCameraNear=z.camera.near,J.shadowCameraFar=z.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=V,g++}else if(L.isHemisphereLight){let V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(C),V.groundColor.copy(L.groundColor).multiplyScalar(C),n.hemi[y]=V,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=l;let E=n.hash;(E.sunLength!==h||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==y||E.numSunShadows!==u||E.numDirectionalShadows!==w||E.numPointShadows!==M||E.numSpotShadows!==_||E.numSpotMaps!==b)&&(n.sun.length=h,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,E.sunLength=h,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=y,E.numSunShadows=u,E.numDirectionalShadows=w,E.numPointShadows=M,E.numSpotShadows=_,E.numSpotMaps=b,n.version=hv++)}function c(f,d){let p=0,l=0,h=0,u=0,x=0,m=0,g=d.matrixWorldInverse;for(let v=0,S=f.length;v<S;v++){let y=f[v];if(y.isSunLight){let w=n.sun[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}else if(y.isDirectionalLight){let w=n.directional[l];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),l++}else if(y.isSpotLight){let w=n.spot[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=n.point[h];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Rd(i){let t=new uv(i),e=[],n=[],s=[];function r(p){d.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function c(){t.setup(e),s.sort((p,l)=>p.priority-l.priority||p.id-l.id)}function f(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:o}}function dv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Rd(i),t.set(s,[o])):r>=a.length?(o=new Rd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`,gv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],xv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Cd=new jt,Aa=new N,kh=new N;function vv(i,t,e){let n=new ls,s=new bt,r=new bt,a=new Re,o=new Go,c=new Vo,f={},d=e.maxTextureSize,p={[ds]:gn,[gn]:ds,[_e]:_e},l=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),h=l.clone();h.defines.HORIZONTAL_PASS=1;let u=new de;u.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Gt(u,l),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let g=this.type;this.render=function(M,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Tu&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Us),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(C=>C.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,C=M.length;W<C;W++){let U=M[W],D=U.shadow;if(D===void 0){Jt("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let V=D.getFrameExtents();s.multiply(V),r.copy(D.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/V.x),s.x=r.x*V.x,D.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/V.y),s.y=r.y*V.y,D.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=z,D.map===null||L===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===_r){if(U.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new wn(s.x,s.y,{format:ms,type:En,minFilter:nn,magFilter:nn,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new Yi(s.x,s.y,Ln),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=Ti,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=qe,D.map.depthTexture.magFilter=qe}else U.isPointLight?(D.map=new zs(s.x),D.map.depthTexture=new sa(s.x,gi)):(D.map=new wn(s.x,s.y),D.map.depthTexture=new Yi(s.x,s.y,gi)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=Ti,this.type===Ns?(D.map.depthTexture.compareFunction=z?wh:bh,D.map.depthTexture.minFilter=nn,D.map.depthTexture.magFilter=nn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=qe,D.map.depthTexture.magFilter=qe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let J=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();U.isPointLight!==!0&&D.updateMatrices(U,b);let $=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:b.layers;for(let K=0;K<J;K++){let nt=D.getCamera(K);if(U.isPointLight){let k=D.camera,Y=D.matrix,X=U.distance||k.far;X!==k.far&&(k.far=X,k.updateProjectionMatrix()),Aa.setFromMatrixPosition(U.matrixWorld),k.position.copy(Aa),kh.copy(k.position),kh.add(gv[K]),k.up.copy(xv[K]),k.lookAt(kh),k.updateMatrixWorld(),Y.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Cd.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Cd,k.coordinateSystem,k.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,K),i.clear();else{K===0&&(i.setRenderTarget(D.map),i.clear());let k=D.getViewport(K);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),B.viewport(a)}n=D.getFrustum(K),y(_,b,nt,U,$,this.type)}D.isPointLightShadow!==!0&&this.type===_r&&v(D,b),D.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,P)};function v(M,_){let b=t.update(x);l.defines.VSM_SAMPLES!==M.blurSamples&&(l.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,l.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new wn(s.x,s.y,{format:ms,type:En}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),l.uniforms.shadow_pass.value=M.map.depthTexture,l.uniforms.resolution.value.set(M.map.width,M.map.height),l.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,b,l,x,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,b,h,x,null)}function S(M,_,b,R){let E=null,P=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)E=P;else if(E=b.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=E.uuid,L=_.uuid,W=f[B];W===void 0&&(W={},f[B]=W);let C=W[L];C===void 0&&(C=E.clone(),W[L]=C,_.addEventListener("dispose",w)),E=C}if(E.visible=_.visible,E.wireframe=_.wireframe,R===_r?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:p[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=i.properties.get(E);B.light=b}return E}function y(M,_,b,R,E,P){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===_r)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let W=t.update(M),C=M.material;if(Array.isArray(C)){let U=W.groups;for(let D=0,V=U.length;D<V;D++){let z=U[D],J=C[z.materialIndex];if(J&&J.visible){let $=S(M,J,R,P);M.onBeforeShadow(i,M,_,b,W,$,z),i.renderBufferDirect(b,null,W,$,M,z),M.onAfterShadow(i,M,_,b,W,$,z)}}}else if(C.visible){let U=S(M,C,R,P);M.onBeforeShadow(i,M,_,b,W,U,null),i.renderBufferDirect(b,null,W,U,M,null),M.onAfterShadow(i,M,_,b,W,U,null)}}let L=M.children;for(let W=0,C=L.length;W<C;W++)y(L[W],_,b,R,E,P)}function w(M){M.target.removeEventListener("dispose",w);for(let b in f){let R=f[b],E=M.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function _v(i,t){function e(){let F=!1,rt=new Re,ft=null,pt=new Re(0,0,0,0);return{setMask:function(St){ft!==St&&!F&&(i.colorMask(St,St,St,St),ft=St)},setLocked:function(St){F=St},setClear:function(St,Et,Yt,ut,ae){ae===!0&&(St*=ut,Et*=ut,Yt*=ut),rt.set(St,Et,Yt,ut),pt.equals(rt)===!1&&(i.clearColor(St,Et,Yt,ut),pt.copy(rt))},reset:function(){F=!1,ft=null,pt.set(-1,0,0,0)}}}function n(){let F=!1,rt=!1,ft=null,pt=null,St=null;return{setReversed:function(Et){if(rt!==Et){let Yt=t.get("EXT_clip_control");Et?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),rt=Et;let ut=St;St=null,this.setClear(ut)}},getReversed:function(){return rt},setTest:function(Et){Et?H(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(Et){ft!==Et&&!F&&(i.depthMask(Et),ft=Et)},setFunc:function(Et){if(rt&&(Et=sd[Et]),pt!==Et){switch(Et){case _o:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case wo:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Et}},setLocked:function(Et){F=Et},setClear:function(Et){St!==Et&&(St=Et,rt&&(Et=1-Et),i.clearDepth(Et))},reset:function(){F=!1,ft=null,pt=null,St=null,rt=!1}}}function s(){let F=!1,rt=null,ft=null,pt=null,St=null,Et=null,Yt=null,ut=null,ae=null;return{setTest:function(Ot){F||(Ot?H(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(Ot){rt!==Ot&&!F&&(i.stencilMask(Ot),rt=Ot)},setFunc:function(Ot,Tt,le){(ft!==Ot||pt!==Tt||St!==le)&&(i.stencilFunc(Ot,Tt,le),ft=Ot,pt=Tt,St=le)},setOp:function(Ot,Tt,le){(Et!==Ot||Yt!==Tt||ut!==le)&&(i.stencilOp(Ot,Tt,le),Et=Ot,Yt=Tt,ut=le)},setLocked:function(Ot){F=Ot},setClear:function(Ot){ae!==Ot&&(i.clearStencil(Ot),ae=Ot)},reset:function(){F=!1,rt=null,ft=null,pt=null,St=null,Et=null,Yt=null,ut=null,ae=null}}}let r=new e,a=new n,o=new s,c={},f=new WeakMap,d={},p={},l={},h=new WeakMap,u=[],x=null,m=!1,g=null,v=null,S=null,y=null,w=null,M=null,_=null,b=new zt(0,0,0),R=0,E=!1,P=null,B=null,L=null,W=null,C=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,V=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=V>=2);let J=null,$={},K=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),k=new Re().fromArray(K),Y=new Re().fromArray(nt);function X(F,rt,ft,pt){let St=new Uint8Array(4),Et=i.createTexture();i.bindTexture(F,Et),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<ft;Yt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(rt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Et}let O={};O[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(i.DEPTH_TEST),a.setFunc(cr),Se(!1),li(ih),H(i.CULL_FACE),se(Us);function H(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function st(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function lt(F,rt){return F===i.FRAMEBUFFER?l[i.DRAW_FRAMEBUFFER]===rt&&l[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),l[i.DRAW_FRAMEBUFFER]=rt,l[i.READ_FRAMEBUFFER]=rt,!0):l[F]===rt?!1:(i.bindFramebuffer(F,rt),l[F]=rt,!0)}function it(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),l[F]||null}function gt(F,rt){let ft=u,pt=!1;if(F){ft=h.get(rt),ft===void 0&&(ft=[],h.set(rt,ft));let St=F.textures;if(ft.length!==St.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Yt=St.length;Et<Yt;Et++)ft[Et]=i.COLOR_ATTACHMENT0+Et;ft.length=St.length,pt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ft)}function Bt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let Rt={[Fs]:i.FUNC_ADD,[Au]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};Rt[Cu]=i.MIN,Rt[Iu]=i.MAX;let oe={[Pu]:i.ZERO,[il]:i.ONE,[Lu]:i.SRC_COLOR,[ah]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Fu]:i.DST_COLOR,[Nu]:i.DST_ALPHA,[Du]:i.ONE_MINUS_SRC_COLOR,[xa]:i.ONE_MINUS_SRC_ALPHA,[Ou]:i.ONE_MINUS_DST_COLOR,[Uu]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[ku]:i.CONSTANT_ALPHA,[Gu]:i.ONE_MINUS_CONSTANT_ALPHA};function se(F,rt,ft,pt,St,Et,Yt,ut,ae,Ot){if(F===Us){m===!0&&(st(i.BLEND),m=!1);return}if(m===!1&&(H(i.BLEND),m=!0),F!==nl){if(F!==g||Ot!==E){if((v!==Fs||w!==Fs)&&(i.blendEquation(i.FUNC_ADD),v=Fs,w=Fs),Ot)switch(F){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qe:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",F);break}else switch(F){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qe:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",F);break}S=null,y=null,M=null,_=null,b.set(0,0,0),R=0,g=F,E=Ot}return}St=St||rt,Et=Et||ft,Yt=Yt||pt,(rt!==v||St!==w)&&(i.blendEquationSeparate(Rt[rt],Rt[St]),v=rt,w=St),(ft!==S||pt!==y||Et!==M||Yt!==_)&&(i.blendFuncSeparate(oe[ft],oe[pt],oe[Et],oe[Yt]),S=ft,y=pt,M=Et,_=Yt),(ut.equals(b)===!1||ae!==R)&&(i.blendColor(ut.r,ut.g,ut.b,ae),b.copy(ut),R=ae),g=F,E=!1}function Xe(F,rt){F.side===_e?st(i.CULL_FACE):H(i.CULL_FACE);let ft=F.side===gn;rt&&(ft=!ft),Se(ft),F.blending===yr&&F.transparent===!1?se(Us):se(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let pt=F.stencilWrite;o.setTest(pt),pt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),kn(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(F){P!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),P=F)}function li(F){F!==wu?(H(i.CULL_FACE),F!==B&&(F===ih?i.cullFace(i.BACK):F===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),B=F}function dn(F){F!==L&&(D&&i.lineWidth(F),L=F)}function kn(F,rt,ft){F?(H(i.POLYGON_OFFSET_FILL),(W!==rt||C!==ft)&&(W=rt,C=ft,a.getReversed()&&(rt=-rt,ft=-ft),i.polygonOffset(rt,ft))):st(i.POLYGON_OFFSET_FILL)}function Jn(F){F?H(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function $n(F){F===void 0&&(F=i.TEXTURE0+U-1),J!==F&&(i.activeTexture(F),J=F)}function Z(F,rt,ft){ft===void 0&&(J===null?ft=i.TEXTURE0+U-1:ft=J);let pt=$[ft];pt===void 0&&(pt={type:void 0,texture:void 0},$[ft]=pt),(pt.type!==F||pt.texture!==rt)&&(J!==ft&&(i.activeTexture(ft),J=ft),i.bindTexture(F,rt||O[F]),pt.type=F,pt.texture=rt)}function Kn(){let F=$[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function He(){try{i.compressedTexImage2D(...arguments)}catch(F){Zt("WebGLState:",F)}}function ke(){try{i.compressedTexImage3D(...arguments)}catch(F){Zt("WebGLState:",F)}}function vt(){try{i.texSubImage2D(...arguments)}catch(F){Zt("WebGLState:",F)}}function tn(){try{i.texSubImage3D(...arguments)}catch(F){Zt("WebGLState:",F)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Zt("WebGLState:",F)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Zt("WebGLState:",F)}}function I(){try{i.texStorage2D(...arguments)}catch(F){Zt("WebGLState:",F)}}function T(){try{i.texStorage3D(...arguments)}catch(F){Zt("WebGLState:",F)}}function j(){try{i.texImage2D(...arguments)}catch(F){Zt("WebGLState:",F)}}function ht(){try{i.texImage3D(...arguments)}catch(F){Zt("WebGLState:",F)}}function ct(F){return p[F]!==void 0?p[F]:i.getParameter(F)}function mt(F,rt){p[F]!==rt&&(i.pixelStorei(F,rt),p[F]=rt)}function _t(F){k.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),k.copy(F))}function at(F){Y.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function ot(F,rt){let ft=f.get(rt);ft===void 0&&(ft=new WeakMap,f.set(rt,ft));let pt=ft.get(F);pt===void 0&&(pt=i.getUniformBlockIndex(rt,F.name),i.uniformBlockBinding(rt,pt,pt),ft.set(F,pt))}function xt(F,rt,ft){let St=f.get(rt).get(F);c[St]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,ft),c[St]=ft)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},p={},J=null,$={},l={},c={},h=new WeakMap,u=[],x=null,m=!1,g=null,v=null,S=null,y=null,w=null,M=null,_=null,b=new zt(0,0,0),R=0,E=!1,P=null,B=null,L=null,W=null,C=null,k.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:st,bindFramebuffer:lt,getBoundFramebuffer:it,drawBuffers:gt,useProgram:Bt,setBlending:se,setMaterial:Xe,setFlipSided:Se,setCullFace:li,setLineWidth:dn,setPolygonOffset:kn,setScissorTest:Jn,activeTexture:$n,bindTexture:Z,unbindTexture:Kn,compressedTexImage2D:He,compressedTexImage3D:ke,texImage2D:j,texImage3D:ht,pixelStorei:mt,getParameter:ct,updateUBOMapping:ot,uniformBlockBinding:xt,texStorage2D:I,texStorage3D:T,texSubImage2D:vt,texSubImage3D:tn,compressedTexSubImage2D:Xt,compressedTexSubImage3D:ee,scissor:_t,viewport:at,reset:Lt}}function yv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new bt,d=new WeakMap,p=new Set,l,h=new WeakMap,u=new Set,x=new FinalizationRegistry(I=>u.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):Jr("canvas")}function v(I,T,j){let ht=1,ct=ee(I);if((ct.width>j||ct.height>j)&&(ht=j/Math.max(ct.width,ct.height)),ht<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let mt=Math.floor(ht*ct.width),_t=Math.floor(ht*ct.height);l===void 0&&(l=g(mt,_t));let at=T?g(mt,_t):l;return at.width=mt,at.height=_t,at.getContext("2d").drawImage(I,0,0,mt,_t),Jt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+mt+"x"+_t+")."),at}else return"data"in I&&Jt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),I;return I}function S(I){return I.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,T,j,ht,ct,mt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t;ht&&(_t=t.get("EXT_texture_norm16"),_t||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=T;if(T===i.RED&&(j===i.FLOAT&&(at=i.R32F),j===i.HALF_FLOAT&&(at=i.R16F),j===i.UNSIGNED_BYTE&&(at=i.R8),j===i.UNSIGNED_SHORT&&_t&&(at=_t.R16_EXT),j===i.SHORT&&_t&&(at=_t.R16_SNORM_EXT)),T===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.R8UI),j===i.UNSIGNED_SHORT&&(at=i.R16UI),j===i.UNSIGNED_INT&&(at=i.R32UI),j===i.BYTE&&(at=i.R8I),j===i.SHORT&&(at=i.R16I),j===i.INT&&(at=i.R32I)),T===i.RG&&(j===i.FLOAT&&(at=i.RG32F),j===i.HALF_FLOAT&&(at=i.RG16F),j===i.UNSIGNED_BYTE&&(at=i.RG8),j===i.UNSIGNED_SHORT&&_t&&(at=_t.RG16_EXT),j===i.SHORT&&_t&&(at=_t.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RG8UI),j===i.UNSIGNED_SHORT&&(at=i.RG16UI),j===i.UNSIGNED_INT&&(at=i.RG32UI),j===i.BYTE&&(at=i.RG8I),j===i.SHORT&&(at=i.RG16I),j===i.INT&&(at=i.RG32I)),T===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGB8UI),j===i.UNSIGNED_SHORT&&(at=i.RGB16UI),j===i.UNSIGNED_INT&&(at=i.RGB32UI),j===i.BYTE&&(at=i.RGB8I),j===i.SHORT&&(at=i.RGB16I),j===i.INT&&(at=i.RGB32I)),T===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),j===i.UNSIGNED_INT&&(at=i.RGBA32UI),j===i.BYTE&&(at=i.RGBA8I),j===i.SHORT&&(at=i.RGBA16I),j===i.INT&&(at=i.RGBA32I)),T===i.RGB&&(j===i.UNSIGNED_SHORT&&_t&&(at=_t.RGB16_EXT),j===i.SHORT&&_t&&(at=_t.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),T===i.RGBA){let ot=mt?Zr:xe.getTransfer(ct);j===i.FLOAT&&(at=i.RGBA32F),j===i.HALF_FLOAT&&(at=i.RGBA16F),j===i.UNSIGNED_BYTE&&(at=ot===Te?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&_t&&(at=_t.RGBA16_EXT),j===i.SHORT&&_t&&(at=_t.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(I,T){let j;return I?T===null||T===gi||T===Os?j=i.DEPTH24_STENCIL8:T===Ln?j=i.DEPTH32F_STENCIL8:T===Mr&&(j=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===gi||T===Os?j=i.DEPTH_COMPONENT24:T===Ln?j=i.DEPTH_COMPONENT32F:T===Mr&&(j=i.DEPTH_COMPONENT16),j}function b(I,T){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==qe&&I.minFilter!==nn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);n.get(I).__ref=T,u.add(T),x.register(I,T,T)}function E(I){let T=n.get(I).__ref;T!==void 0&&(u.delete(T),x.unregister(T))}function P(I){L(I.target)}function B(I){W(I.target)}function L(I){I.removeEventListener("dispose",P),E(I),U(I),I.isVideoTexture&&d.delete(I),I.isHTMLTexture&&p.delete(I)}function W(I){I.removeEventListener("dispose",B),E(I),V(I)}function C(){for(let I of u){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?W(T):L(T))}u.clear(),p.clear()}function U(I){let T=n.get(I);if(T.__webglInit===void 0)return;let j=I.source,ht=h.get(j);if(ht){let ct=ht[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&D(I),Object.keys(ht).length===0&&h.delete(j)}n.remove(I)}function D(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let j=I.source,ht=h.get(j);delete ht[T.__cacheKey],a.memory.textures--}function V(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=I.depthTexture;if(j&&j.renderTarget===I&&L(j),I.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(T.__webglFramebuffer[ct]))for(let mt=0;mt<T.__webglFramebuffer[ct].length;mt++)i.deleteFramebuffer(T.__webglFramebuffer[ct][mt]);else i.deleteFramebuffer(T.__webglFramebuffer[ct]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let ct=0;ct<T.__webglFramebuffer.length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[ct]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ct=0;ct<T.__webglColorRenderbuffer.length;ct++)T.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ct]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ht=I.textures;for(let ct=0,mt=ht.length;ct<mt;ct++){let _t=n.get(ht[ct]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(ht[ct])}n.remove(I)}let z=0;function J(){z=0}function $(){return z}function K(I){z=I}function nt(){let I=z;return I>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function k(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function Y(I,T){let j=n.get(I);if(I.isVideoTexture&&tn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&j.__version!==I.version){let ht=I.image;if(ht===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{se(j,I,T);return}}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+T)}function X(I,T){let j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){se(j,I,T);return}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+T)}function O(I,T){let j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){se(j,I,T);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+T)}function H(I,T){let j=n.get(I);if(I.version>0&&j.__version!==I.version){Xe(j,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+T)}let st={[Cs]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[To]:i.MIRRORED_REPEAT},lt={[qe]:i.NEAREST,[sl]:i.NEAREST_MIPMAP_NEAREST,[gh]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[qu]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},it={[Ju]:i.NEVER,[Eh]:i.ALWAYS,[$u]:i.LESS,[bh]:i.LEQUAL,[Ku]:i.EQUAL,[wh]:i.GEQUAL,[ju]:i.GREATER,[Qu]:i.NOTEQUAL};function gt(I,T){let j=T.magFilter,ht=T.minFilter;if(T.type===Ln&&T.format!==Ti&&T.format!==Pi&&t.has("OES_texture_float_linear")===!1&&((j!==qe||ht!==qe&&ht!==sl)&&ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=qe,ht=ht!==qe&&ht!==nn&&T.mipmaps.length>0?sl:qe),i.texParameteri(I,i.TEXTURE_WRAP_S,st[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,st[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,st[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,lt[j]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,lt[ht]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,it[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qe||T.minFilter!==gh&&T.minFilter!==si||T.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Bt(I,T){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",P),R(T));let ht=T.source,ct=h.get(ht);ct===void 0&&(ct={},h.set(ht,ct));let mt=k(T);if(mt!==I.__cacheKey){ct[mt]===void 0&&(ct[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ct[mt].usedTimes++;let _t=ct[I.__cacheKey];_t!==void 0&&(ct[I.__cacheKey].usedTimes--,_t.usedTimes===0&&D(T)),I.__cacheKey=mt,I.__webglTexture=ct[mt].texture}return j}function Rt(I,T,j){return Math.floor(Math.floor(I/j)/T)}function oe(I,T,j,ht){let mt=I.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,j,ht,T.data);else{mt.sort((Lt,F)=>Lt.start-F.start);let _t=0;for(let Lt=1;Lt<mt.length;Lt++){let F=mt[_t],rt=mt[Lt],ft=F.start+F.count,pt=Rt(rt.start,T.width,4),St=Rt(F.start,T.width,4);rt.start<=ft+1&&pt===St&&Rt(rt.start+rt.count-1,T.width,4)===pt?F.count=Math.max(F.count,rt.start+rt.count-F.start):(++_t,mt[_t]=rt)}mt.length=_t+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Lt=0,F=mt.length;Lt<F;Lt++){let rt=mt[Lt],ft=Math.floor(rt.start/4),pt=Math.ceil(rt.count/4),St=ft%T.width,Et=Math.floor(ft/T.width),Yt=pt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,St,Et,Yt,ut,j,ht,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function se(I,T,j){let ht=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ht=i.TEXTURE_3D);let ct=Bt(I,T),mt=T.source;e.bindTexture(ht,I.__webglTexture,i.TEXTURE0+j);let _t=n.get(mt);if(mt.version!==_t.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ut=xe.getPrimaries(xe.workingColorSpace),ae=T.colorSpace===$i?null:xe.getPrimaries(T.colorSpace),Ot=T.colorSpace===$i||ut===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ot=v(T.image,!1,s.maxTextureSize);ot=Xt(T,ot);let xt=r.convert(T.format,T.colorSpace),Lt=r.convert(T.type),F=M(T.internalFormat,xt,Lt,T.normalized,T.colorSpace,T.isVideoTexture);gt(ht,T);let rt,ft=T.mipmaps,pt=T.isVideoTexture!==!0,St=_t.__version===void 0||ct===!0,Et=mt.dataReady,Yt=b(T,ot);if(T.isDepthTexture)F=_(T.format===Pi,T.type),St&&(pt?e.texStorage2D(i.TEXTURE_2D,1,F,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,F,ot.width,ot.height,0,xt,Lt,null));else if(T.isDataTexture)if(ft.length>0){pt&&St&&e.texStorage2D(i.TEXTURE_2D,Yt,F,ft[0].width,ft[0].height);for(let ut=0,ae=ft.length;ut<ae;ut++)rt=ft[ut],pt?Et&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,rt.width,rt.height,xt,Lt,rt.data):e.texImage2D(i.TEXTURE_2D,ut,F,rt.width,rt.height,0,xt,Lt,rt.data);T.generateMipmaps=!1}else pt?(St&&e.texStorage2D(i.TEXTURE_2D,Yt,F,ot.width,ot.height),Et&&oe(T,ot,xt,Lt)):e.texImage2D(i.TEXTURE_2D,0,F,ot.width,ot.height,0,xt,Lt,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,F,ft[0].width,ft[0].height,ot.depth);for(let ut=0,ae=ft.length;ut<ae;ut++)if(rt=ft[ut],T.format!==xi)if(xt!==null)if(pt){if(Et)if(T.layerUpdates.size>0){let Ot=Nh(rt.width,rt.height,T.format,T.type);for(let Tt of T.layerUpdates){let le=rt.data.subarray(Tt*Ot/rt.data.BYTES_PER_ELEMENT,(Tt+1)*Ot/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Tt,rt.width,rt.height,1,xt,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,rt.width,rt.height,ot.depth,xt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,F,rt.width,rt.height,ot.depth,0,rt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,rt.width,rt.height,ot.depth,xt,Lt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,F,rt.width,rt.height,ot.depth,0,xt,Lt,rt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{pt&&St&&e.texStorage2D(i.TEXTURE_2D,Yt,F,ft[0].width,ft[0].height);for(let ut=0,ae=ft.length;ut<ae;ut++)rt=ft[ut],T.format!==xi?xt!==null?pt?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,rt.width,rt.height,xt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,F,rt.width,rt.height,0,rt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Et&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,rt.width,rt.height,xt,Lt,rt.data):e.texImage2D(i.TEXTURE_2D,ut,F,rt.width,rt.height,0,xt,Lt,rt.data)}else if(T.isDataArrayTexture)if(pt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,F,ot.width,ot.height,ot.depth),Et)if(T.layerUpdates.size>0){let ut=Nh(ot.width,ot.height,T.format,T.type);for(let ae of T.layerUpdates){let Ot=ot.data.subarray(ae*ut/ot.data.BYTES_PER_ELEMENT,(ae+1)*ut/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,ot.width,ot.height,1,xt,Lt,Ot)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,xt,Lt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ot.width,ot.height,ot.depth,0,xt,Lt,ot.data);else if(T.isData3DTexture)pt?(St&&e.texStorage3D(i.TEXTURE_3D,Yt,F,ot.width,ot.height,ot.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,xt,Lt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,F,ot.width,ot.height,ot.depth,0,xt,Lt,ot.data);else if(T.isFramebufferTexture){if(St)if(pt)e.texStorage2D(i.TEXTURE_2D,Yt,F,ot.width,ot.height);else{let ut=ot.width,ae=ot.height;for(let Ot=0;Ot<Yt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,F,ut,ae,0,xt,Lt,null),ut>>=1,ae>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==ut){ut.appendChild(ot),p.add(T),ut.onpaint=le=>{let Ke=le.changedElements;for(let ci of p)Ke.includes(ci.image)&&(ci.needsUpdate=!0)},ut.requestPaint();return}let ae;try{ae=ut.getElementImageDefaultSize(ot)}catch(le){if(le.name!=="InvalidStateError")throw le;ut.requestPaint();return}let Ot=Math.ceil(ae.width),Tt=Math.ceil(ae.height);if(Ot===0||Tt===0)return;(St||I.__width!==Ot||I.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ot,I.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:Ot,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(pt&&St){let ut=ee(ft[0]);e.texStorage2D(i.TEXTURE_2D,Yt,F,ut.width,ut.height)}for(let ut=0,ae=ft.length;ut<ae;ut++)rt=ft[ut],pt?Et&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,xt,Lt,rt):e.texImage2D(i.TEXTURE_2D,ut,F,xt,Lt,rt);T.generateMipmaps=!1}else if(pt){if(St){let ut=ee(ot);e.texStorage2D(i.TEXTURE_2D,Yt,F,ut.width,ut.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Lt,ot)}else e.texImage2D(i.TEXTURE_2D,0,F,xt,Lt,ot);S(T)&&T.mipmapsAutoUpdate===!0&&y(ht),_t.__version=mt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Xe(I,T,j){if(T.image.length!==6)return;let ht=Bt(I,T),ct=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+j);let mt=n.get(ct);if(ct.version!==mt.__version||ht===!0){e.activeTexture(i.TEXTURE0+j);let _t=xe.getPrimaries(xe.workingColorSpace),at=T.colorSpace===$i?null:xe.getPrimaries(T.colorSpace),ot=T.colorSpace===$i||_t===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let xt=T.isCompressedTexture||T.image[0].isCompressedTexture,Lt=T.image[0]&&T.image[0].isDataTexture,F=[];for(let Tt=0;Tt<6;Tt++)!xt&&!Lt?F[Tt]=v(T.image[Tt],!0,s.maxCubemapSize):F[Tt]=Lt?T.image[Tt].image:T.image[Tt],F[Tt]=Xt(T,F[Tt]);let rt=F[0],ft=r.convert(T.format,T.colorSpace),pt=r.convert(T.type),St=M(T.internalFormat,ft,pt,T.normalized,T.colorSpace),Et=T.isVideoTexture!==!0,Yt=mt.__version===void 0||ht===!0,ut=ct.dataReady,ae=b(T,rt);gt(i.TEXTURE_CUBE_MAP,T);let Ot;if(T.isDepthTexture){if(St=_(T.format===Pi,T.type),Yt)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,rt.width,rt.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,rt.width,rt.height,0,ft,pt,null)}else if(xt){Et&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,St,rt.width,rt.height);for(let Tt=0;Tt<6;Tt++){Ot=F[Tt].mipmaps;for(let le=0;le<Ot.length;le++){let Ke=Ot[le];T.format!==xi?ft!==null?Et?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le,0,0,Ke.width,Ke.height,ft,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le,St,Ke.width,Ke.height,0,Ke.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le,0,0,Ke.width,Ke.height,ft,pt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le,St,Ke.width,Ke.height,0,ft,pt,Ke.data)}}}else{if(Ot=T.mipmaps,Et&&Yt){Ot.length>0&&ae++;let Tt=ee(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,St,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Lt){Et?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,F[Tt].width,F[Tt].height,ft,pt,F[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,F[Tt].width,F[Tt].height,0,ft,pt,F[Tt].data);for(let le=0;le<Ot.length;le++){let ci=Ot[le].image[Tt].image;Et?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le+1,0,0,ci.width,ci.height,ft,pt,ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le+1,St,ci.width,ci.height,0,ft,pt,ci.data)}}else{Et?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ft,pt,F[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,ft,pt,F[Tt]);for(let le=0;le<Ot.length;le++){let Ke=Ot[le];Et?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le+1,0,0,ft,pt,Ke.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le+1,St,ft,pt,Ke.image[Tt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),mt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Se(I,T,j,ht,ct,mt){let _t=r.convert(j.format,j.colorSpace),at=r.convert(j.type),ot=M(j.internalFormat,_t,at,j.normalized,j.colorSpace),xt=n.get(T),Lt=n.get(j);if(Lt.__renderTarget=T,!xt.__hasExternalTextures){let F=Math.max(1,T.width>>mt),rt=Math.max(1,T.height>>mt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,mt,ot,F,rt,T.depth,0,_t,at,null):e.texImage2D(ct,mt,ot,F,rt,0,_t,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),vt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ct,Lt.__webglTexture,0,ke(T)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ct,Lt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function li(I,T,j){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let ht=T.depthTexture,ct=ht&&ht.isDepthTexture?ht.type:null,mt=_(T.stencilBuffer,ct),_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(T),mt,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(T),mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,I)}else{let ht=T.textures;for(let ct=0;ct<ht.length;ct++){let mt=ht[ct],_t=r.convert(mt.format,mt.colorSpace),at=r.convert(mt.type),ot=M(mt.internalFormat,_t,at,mt.normalized,mt.colorSpace);vt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(T),ot,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(T),ot,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ot,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dn(I,T,j){let ht=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(T.depthTexture);ct.__renderTarget=T;let mt=ht?T.depthTexture.image[0]:T.depthTexture.image;(!ct.__webglTexture||mt.width!==T.width||mt.height!==T.height)&&(mt.width=T.width,mt.height=T.height,T.depthTexture.needsUpdate=!0),ht?H(T.depthTexture,0):Y(T.depthTexture,0);let _t=ct.__webglTexture,at=ke(T),ot=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,xt=T.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ti)vt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,ot,_t,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,xt,ot,_t,0);else if(T.depthTexture.format===Pi)vt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,ot,_t,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,xt,ot,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kn(I){let T=n.get(I),j=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ht=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ht){let ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ht.removeEventListener("dispose",ct)};ht.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=ht}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let ht=0;ht<6;ht++)dn(T.__webglFramebuffer[ht],I,ht);else I.texture.mipmaps.length>0?dn(T.__webglFramebuffer[0],I,0):dn(T.__webglFramebuffer,I,0);else if(j){T.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ht]),T.__webglDepthbuffer[ht]===void 0)T.__webglDepthbuffer[ht]=i.createRenderbuffer(),li(T.__webglDepthbuffer[ht],I,!1);else{let ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,mt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),li(T.__webglDepthbuffer,I,!1);else{let ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jn(I,T,j){let ht=n.get(I);T!==void 0&&Se(ht.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&kn(I)}function $n(I){let T=I.texture,j=n.get(I),ht=n.get(T);I.addEventListener("dispose",B),R(I);let ct=I.textures,mt=I.isWebGLCubeRenderTarget===!0,_t=ct.length>1;if(_t||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=T.version,a.memory.textures++),mt){j.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps.length>0){j.__webglFramebuffer[at]=[];for(let ot=0;ot<T.mipmaps.length;ot++)j.__webglFramebuffer[at][ot]=i.createFramebuffer()}else j.__webglFramebuffer[at]=i.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)j.__webglFramebuffer[at]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(_t)for(let at=0,ot=ct.length;at<ot;at++){let xt=n.get(ct[at]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&vt(I)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let at=0;at<ct.length;at++){let ot=ct[at];j.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[at]);let xt=r.convert(ot.format,ot.colorSpace),Lt=r.convert(ot.type),F=M(ot.internalFormat,xt,Lt,ot.normalized,ot.colorSpace,I.isXRRenderTarget===!0),rt=ke(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,F,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,j.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),li(j.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),gt(i.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)Se(j.__webglFramebuffer[at][ot],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ot);else Se(j.__webglFramebuffer[at],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);S(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let at=0,ot=ct.length;at<ot;at++){let xt=ct[at],Lt=n.get(xt),F=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Lt.__webglTexture),gt(F,xt),Se(j.__webglFramebuffer,I,xt,i.COLOR_ATTACHMENT0+at,F,0),S(xt)&&y(F)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(at=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,ht.__webglTexture),gt(at,T),T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)Se(j.__webglFramebuffer[ot],I,T,i.COLOR_ATTACHMENT0,at,ot);else Se(j.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,at,0);S(T)?y(at):T.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&kn(I)}function Z(I){let T=I.textures;for(let j=0,ht=T.length;j<ht;j++){let ct=T[j];if(S(ct)&&ct.mipmapsAutoUpdate===!0){let mt=w(I),_t=n.get(ct).__webglTexture;e.bindTexture(mt,_t),y(mt),e.unbindTexture()}}}let Kn=[];function He(I){if(I.samples>0){if(vt(I)===!1){let T=I.textures,j=I.width,ht=I.height,ct=i.COLOR_BUFFER_BIT,mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(I),at=T.length>1;if(at)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Lt=n.get(T[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,j,ht,0,0,j,ht,ct,i.NEAREST),c===!0&&(Kn.length=0,Kn.push(i.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Kn.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Lt=n.get(T[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ke(I){return Math.min(s.maxSamples,I.samples)}function vt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function tn(I){let T=a.render.frame;d.get(I)!==T&&(d.set(I,T),I.update())}function Xt(I,T){let j=I.colorSpace,ht=I.format,ct=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==Yr&&j!==$i&&(xe.getTransfer(j)===Te?(ht!==xi||ct!==Bn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",j)),T}function ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(f.width=I.naturalWidth||I.width,f.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(f.width=I.displayWidth,f.height=I.displayHeight):(f.width=I.width,f.height=I.height),f}this.allocateTextureUnit=nt,this.resetTextureUnits=J,this.getTextureUnits=$,this.setTextureUnits=K,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=O,this.setTextureCube=H,this.rebindTextures=Jn,this.setupRenderTarget=$n,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=kn,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=vt,this.dispose=C}function Mv(i,t){function e(n,s=$i){let r,a=xe.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return i.BYTE;if(n===vh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===Sh)return i.RGB;if(n===xi)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===ya||n===Ma||n===Sa||n===ba)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===xl||n===vl||n===_l||n===yl||n===wa||n===Ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===xl)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return r.COMPRESSED_R11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Ol||n===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Hl||n===Ea||n===kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ee({vertexShader:Sv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,f=null,d=null,p=null,l=null,h=null,u=null,x=typeof XRWebGLBinding<"u",m=new Jh,g={},v=e.getContextAttributes(),S=null,y=null,w=[],M=[],_=new bt,b=null,R=null,E=new bn;E.viewport=new Re;let P=new bn;P.viewport=new Re;let B=[E,P],L=new tl,W=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Y=w[k];return Y===void 0&&(Y=new dr,w[k]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(k){let Y=w[k];return Y===void 0&&(Y=new dr,w[k]=Y),Y.getGripSpace()},this.getHand=function(k){let Y=w[k];return Y===void 0&&(Y=new dr,w[k]=Y),Y.getHandSpace()};function U(k){let Y=M.indexOf(k.inputSource);if(Y===-1)return;let X=w[Y];X!==void 0&&(X.update(k.inputSource,k.frame,f||a),X.dispatchEvent({type:k.type,data:k.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",V);for(let k=0;k<w.length;k++){let Y=M[k];Y!==null&&(M[k]=null,w[k].disconnect(Y))}W=null,C=null,m.reset();for(let k in g)delete g[k];if(t.setRenderTarget(S),h=null,l=null,p=null,s=null,y=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),R!==null){let k=R.camera;k.fov=R.fov,k.zoom=R.zoom,k.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(k){f=k},this.getBaseLayer=function(){return l!==null?l:h},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,O=null,H=null;v.depth&&(H=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=v.stencil?Pi:Ti,O=v.stencil?Os:gi);let st={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};p=this.getBinding(),l=p.createProjectionLayer(st),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),y=new wn(l.textureWidth,l.textureHeight,{format:xi,type:Bn,depthTexture:new Yi(l.textureWidth,l.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let X={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,X),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new wn(h.framebufferWidth,h.framebufferHeight,{format:xi,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),f=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(k){for(let Y=0;Y<k.removed.length;Y++){let X=k.removed[Y],O=M.indexOf(X);O>=0&&(M[O]=null,w[O].disconnect(X))}for(let Y=0;Y<k.added.length;Y++){let X=k.added[Y],O=M.indexOf(X);if(O===-1){for(let st=0;st<w.length;st++)if(st>=M.length){M.push(X),O=st;break}else if(M[st]===null){M[st]=X,O=st;break}if(O===-1)break}let H=w[O];H&&H.connect(X)}}function z(k,Y){Y===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Y.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Y=k.near,X=k.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(X=m.depthFar)),L.near=P.near=E.near=Y,L.far=P.far=E.far=X,(W!==L.near||C!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),W=L.near,C=L.far),L.layers.mask=k.layers.mask|6,E.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let O=k.parent,H=L.cameras;z(L,O);for(let st=0;st<H.length;st++)z(H[st],O);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&k.isPerspectiveCamera&&(R={camera:k,fov:k.fov,zoom:k.zoom}),J(k,L,O)};function J(k,Y,X){X===null?k.matrix.copy(Y.matrixWorld):(k.matrix.copy(X.matrixWorld),k.matrix.invert(),k.matrix.multiply(Y.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=$r*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(l===null&&h===null))return c},this.setFoveation=function(k){c=k,l!==null&&(l.fixedFoveation=k),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(k){return g[k]};let $=null;function K(k,Y){if(d=Y.getViewerPose(f||a),u=Y,d!==null){let X=d.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let O=!1;X.length!==L.cameras.length&&(L.cameras.length=0,O=!0);for(let it=0;it<X.length;it++){let gt=X[it],Bt=null;if(h!==null)Bt=h.getViewport(gt);else{let oe=p.getViewSubImage(l,gt);Bt=oe.viewport,it===0&&(t.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),t.setRenderTarget(y))}let Rt=B[it];Rt===void 0&&(Rt=new bn,Rt.layers.enable(it),Rt.viewport=new Re,B[it]=Rt),Rt.matrix.fromArray(gt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(gt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),it===0&&(L.matrix.copy(Rt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),O===!0&&L.cameras.push(Rt)}let H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let it=p.getDepthInformation(X[0]);it&&it.isValid&&it.texture&&m.init(it,s.renderState)}if(H&&H.includes("camera-access")&&x){t.state.unbindTexture(),p=n.getBinding();for(let it=0;it<X.length;it++){let gt=X[it].camera;if(gt){let Bt=g[gt];Bt||(Bt=new ra,g[gt]=Bt);let Rt=p.getCameraImage(gt);Bt.sourceTexture=Rt}}}}for(let X=0;X<w.length;X++){let O=M[X],H=w[X];O!==null&&H!==void 0&&H.update(O,Y,f||a)}$&&$(k,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),u=null}let nt=new Id;nt.setAnimationLoop(K),this.setAnimationLoop=function(k){$=k},this.dispose=function(){}}},wv=new jt,Hd=new te;Hd.set(-1,0,0,0,1,0,0,0,1);function Ev(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ph(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),d(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),l(m,g),g.isMeshPhysicalMaterial&&h(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),u(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,S):g.isSpriteMaterial?f(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,y=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(wv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function d(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function l(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tv(i,t,e,n){let s={},r={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,S){let y=s[v.id];y===void 0&&(u(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(f(v),r[v.id]=M)}function c(v){let S=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function f(v){let S=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,_=y.length;M<_;M++){let b=y[M];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)d(b[R],M,R,w);else d(b,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,S,y,w){if(l(v,S,y,w)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let R=0;R<_.length;R++){let E=_[R],P=x(E,!0);p(E,v.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function p(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function l(v,S,y,w){let M=v.value,_=S+"_"+y;if(Array.isArray(M)){w[_]===void 0&&(w[_]=[]);let b=w[_],R=!1;for(let E=0;E<M.length;E++)h(M[E],b,E)===!0&&(R=!0);return R}return h(M,w,_)}function h(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let w=S[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function u(v){let S=v.uniforms,y=0,w=16;for(let _=0,b=S.length;_<b;_++){let R=Array.isArray(S[_])?S[_]:[S[_]];for(let E=0,P=R.length;E<P;E++){let B=R[E],L=Array.isArray(B.value)?B.value:[B.value],W=Array.isArray(S[_])||Array.isArray(B.value),C=y;for(let D=0,V=L.length;D<V;D++){let z=L[D],J=x(z,W),$=y%w,K=$%J.boundary,nt=$+K;y+=K,nt!==0&&w-nt<J.storage&&(y+=w-nt),D===0&&(C=y),y+=J.storage}let U=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new U((y-C)/Float32Array.BYTES_PER_ELEMENT),B.__offset=C}}let M=y%w;return M>0&&(y+=w-M),v.__size=y,v.__cache={},this}function x(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function Rv(){return Li===null&&(Li=new qi(Av,16,16,ms,En),Li.name="DFG_LUT",Li.minFilter=nn,Li.magFilter=nn,Li.wrapS=In,Li.wrapT=In,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Zl=class{constructor(t={}){let{canvas:e=ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:l=!1,outputBufferType:h=Bn}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let x=h,m=new Set([fl,hl,cl]),g=new Set([Bn,gi,Mr,Os,al,ol]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,_=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,B=null,L=null,W=null,C=null;this._outputColorSpace=pn;let U=0,D=0,V=null,z=-1,J=null,$=new Re,K=new Re,nt=null,k=new zt(0),Y=0,X=e.width,O=e.height,H=1,st=null,lt=null,it=new Re(0,0,X,O),gt=new Re(0,0,X,O),Bt=!1,Rt=new ls,oe=new Po,se=!1,Xe=!1,Se=new jt,li=new N,dn=new Re,kn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jn=!1;function $n(){return V===null?H:1}let Z=n;function Kn(A,G){return e.getContext(A,G)}let He,ke,vt,tn,Xt,ee,I,T,j,ht,ct,mt,_t,at,ot,xt,Lt,F,rt,ft,pt,St,Et;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),Z===null){let G="webgl2";if(Z=Kn(G,A),Z===null)throw Kn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(A){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Zt("WebGLRenderer: "+A.message),A}function Yt(){He=new z1(Z),He.init(),pt=new Mv(Z,He),ke=new R1(Z,He,t,pt),vt=new _v(Z,He),ke.reversedDepthBuffer&&l&&vt.buffers.depth.setReversed(!0),L=Z.createFramebuffer(),W=Z.createFramebuffer(),C=Z.createFramebuffer(),tn=new G1(Z),Xt=new rv,ee=new yv(Z,He,vt,Xt,ke,pt,tn),I=new B1(E),T=new km(Z),St=new T1(Z,T),j=new H1(Z,T,tn,St),ht=new W1(Z,j,T,St,tn),F=new V1(Z,ke,ee),ot=new C1(Xt),ct=new sv(E,I,He,ke,St,ot),mt=new Ev(E,Xt),_t=new ov,at=new dv(He),Lt=new E1(E,I,vt,ht,u,c),xt=new vv(E,ht,ke),Et=new Tv(Z,tn,ke,vt),rt=new A1(Z,He,tn),ft=new k1(Z,He,tn),tn.programs=ct.programs,E.capabilities=ke,E.extensions=He,E.properties=Xt,E.renderLists=_t,E.shadowMap=xt,E.state=vt,E.info=tn}x!==Bn&&(R=new X1(x,e.width,e.height,o,s,r));let ut=new $h(E,Z);this.xr=ut,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let A=He.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=He.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A===void 0||A===H||(H=A,this.setSize(X,O,!1))},this.getSize=function(A){return A.set(X,O)},this.setSize=function(A,G,et=!0){if(ut.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,O=G,e.width=Math.floor(A*H),e.height=Math.floor(G*H),et===!0&&(e.style.width=A+"px",e.style.height=G+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(X*H,O*H).floor()},this.setDrawingBufferSize=function(A,G,et){X=A,O=G,H=et,e.width=Math.floor(A*et),e.height=Math.floor(G*et),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(x===Bn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy($)},this.getViewport=function(A){return A.copy(it)},this.setViewport=function(A,G,et,Q){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,G,et,Q),vt.viewport($.copy(it).multiplyScalar($n()).round())},this.getScissor=function(A){return A.copy(gt)},this.setScissor=function(A,G,et,Q){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,G,et,Q),vt.scissor(K.copy(gt).multiplyScalar($n()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(A){vt.setScissorTest(Bt=A)},this.setOpaqueSort=function(A){st=A},this.setTransparentSort=function(A){lt=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,et=!0){let Q=0;if(A){let tt=!1;if(V!==null){let yt=V.texture.format;tt=m.has(yt)}if(tt){let yt=V.texture.type,Dt=g.has(yt),Mt=Lt.getClearColor(),Ct=Lt.getClearAlpha(),kt=Mt.r,Kt=Mt.g,ge=Mt.b;Dt?(v[0]=kt,v[1]=Kt,v[2]=ge,v[3]=Ct,Z.clearBufferuiv(Z.COLOR,0,v)):(S[0]=kt,S[1]=Kt,S[2]=ge,S[3]=Ct,Z.clearBufferiv(Z.COLOR,0,S))}else Q|=Z.COLOR_BUFFER_BIT}G&&(Q|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Q|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),R!==null&&R.dispose(),Lt.dispose(),_t.dispose(),at.dispose(),ee.dispose(),Xt.dispose(),I.dispose(),ht.dispose(),j.dispose(),St.dispose(),Et.dispose(),ct.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Uf),ut.removeEventListener("sessionend",Ff),Ms.stop()};function ae(A){A.preventDefault(),Rh("WebGLRenderer: Context Lost."),P=!0}function Ot(){Rh("WebGLRenderer: Context Restored."),P=!1;let A=tn.autoReset,G=xt.enabled,et=xt.autoUpdate,Q=xt.needsUpdate,tt=xt.type;Yt(),tn.autoReset=A,xt.enabled=G,xt.autoUpdate=et,xt.needsUpdate=Q,xt.type=tt}function Tt(A){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function le(A){let G=A.target;G.removeEventListener("dispose",le),Ke(G)}function Ke(A){ci(A),Xt.remove(A)}function ci(A){let G=Xt.get(A).programs;G!==void 0&&(G.forEach(function(et){ct.releaseProgram(et)}),(A.isShaderMaterial||A.isNodeMaterial)&&ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,et,Q,tt,yt){G===null&&(G=kn);let Dt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Mt=Op(A,G,et,Q,tt);vt.setMaterial(Q,Dt);let Ct=et.index,kt=1;if(Q.wireframe===!0){if(Ct=j.getWireframeAttribute(et),Ct===void 0)return;kt=2}let Kt=et.drawRange,ge=et.attributes.position,Ft=Kt.start*kt,ue=(Kt.start+Kt.count)*kt;yt!==null&&(Ft=Math.max(Ft,yt.start*kt),ue=Math.min(ue,(yt.start+yt.count)*kt)),Ct!==null?(Ft=Math.max(Ft,0),ue=Math.min(ue,Ct.count)):ge!=null&&(Ft=Math.max(Ft,0),ue=Math.min(ue,ge.count));let Ye=ue-Ft;if(Ye<0||Ye===1/0)return;St.setup(tt,Q,Mt,et,Ct);let Ne,Ce=rt;if(Ct!==null&&(Ne=T.get(Ct),Ce=ft,Ce.setIndex(Ne)),tt.isMesh)Q.wireframe===!0?(vt.setLineWidth(Q.wireframeLinewidth*$n()),Ce.setMode(Z.LINES)):Ce.setMode(Z.TRIANGLES);else if(tt.isLine){let _n=Q.linewidth;_n===void 0&&(_n=1),vt.setLineWidth(_n*$n()),tt.isLineSegments?Ce.setMode(Z.LINES):tt.isLineLoop?Ce.setMode(Z.LINE_LOOP):Ce.setMode(Z.LINE_STRIP)}else tt.isPoints?Ce.setMode(Z.POINTS):tt.isSprite&&Ce.setMode(Z.TRIANGLES);if(tt.isBatchedMesh)if(He.get("WEBGL_multi_draw"))Ce.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let _n=tt._multiDrawStarts,Nt=tt._multiDrawCounts,Cn=tt._multiDrawCount,be=Ct?T.get(Ct).bytesPerElement:1,Ss=Xt.get(Q).currentProgram.getUniforms();for(let yn=0;yn<Cn;yn++)Ss.setValue(Z,"_gl_DrawID",yn),Ce.render(_n[yn]/be,Nt[yn])}else if(tt.isInstancedMesh)Ce.renderInstances(Ft,Ye,tt.count);else if(et.isInstancedBufferGeometry){let _n=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Nt=Math.min(et.instanceCount,_n);Ce.renderInstances(Ft,Ye,Nt)}else Ce.render(Ft,Ye)};function Nf(A,G,et,Q){B!==null&&A.isNodeMaterial&&B.setObject(Q,A),se===!0&&ot.setState(A,et,!1),A.transparent===!0&&A.side===_e&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,Or(A,G,Q),A.side=ds,A.needsUpdate=!0,Or(A,G,Q),A.side=_e):Or(A,G,Q)}this.compile=function(A,G,et=null){et===null&&(et=A),B!==null&&B.renderStart(A,G,et),M=at.get(et),M.init(G),b.push(M),et.traverseVisible(function(tt){tt.isLight&&tt.layers.test(G.layers)&&(M.pushLight(tt),tt.castShadow&&M.pushShadow(tt))}),A!==et&&A.traverseVisible(function(tt){tt.isLight&&tt.layers.test(G.layers)&&(M.pushLight(tt),tt.castShadow&&M.pushShadow(tt))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),Xe=this.localClippingEnabled,se=ot.init(this.clippingPlanes,Xe),se===!0&&ot.setGlobalState(this.clippingPlanes,G),B!==null&&xt.render(M.state.shadowsArray,et,G);let Q=new Set;return A.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let yt=tt.material;if(yt)if(Array.isArray(yt))for(let Dt=0;Dt<yt.length;Dt++){let Mt=yt[Dt];Nf(Mt,et,G,tt),Q.add(Mt)}else Nf(yt,et,G,tt),Q.add(yt)}),M=b.pop(),B!==null&&B.renderEnd(),Q},this.compileAsync=function(A,G,et=null){let Q=this.compile(A,G,et);return new Promise(tt=>{function yt(){if(Q.forEach(function(Dt){let Ct=Xt.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&Q.delete(Dt)}),Q.size===0){tt(A);return}setTimeout(yt,10)}He.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let _c=null;function Up(A){_c&&_c(A)}function Uf(){Ms.stop()}function Ff(){Ms.start()}let Ms=new Id;Ms.setAnimationLoop(Up),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(A){_c=A,ut.setAnimationLoop(A),A===null?Ms.stop():Ms.start()},ut.addEventListener("sessionstart",Uf),ut.addEventListener("sessionend",Ff),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;B!==null&&B.renderStart(A,G);let et=ut.enabled===!0&&ut.isPresenting===!0,Q=R!==null&&(V===null||et)&&R.begin(E,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,G,V),M=at.get(A,b.length),M.init(G),M.state.textureUnits=ee.getTextureUnits(),b.push(M),Se.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?oe.setFromArrayCamera(G):Rt.setFromProjectionMatrix(Se,Qn,G.reversedDepth),Xe=this.localClippingEnabled,se=ot.init(this.clippingPlanes,Xe),w=_t.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Dt=E.xr.getDepthSensingMesh();Dt!==null&&yc(Dt,G,-1/0,E.sortObjects)}yc(A,G,0,E.sortObjects),w.finish(),B!==null&&B.updateLights(M.state.lightsArray),E.sortObjects===!0&&w.sort(st,lt),Jn=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Jn&&Lt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),se===!0&&ot.beginShadows();let tt=M.state.shadowsArray;if(xt.render(tt,A,G),se===!0&&ot.endShadows(),(Q&&R.hasRenderPass())===!1){let Dt=w.opaque,Mt=w.transmissive;if(M.setupLights(),G.isArrayCamera){let Ct=G.cameras;if(Mt.length>0)for(let kt=0,Kt=Ct.length;kt<Kt;kt++){let ge=Ct[kt];Bf(Dt,Mt,A,ge)}Jn&&Lt.render(A);for(let kt=0,Kt=Ct.length;kt<Kt;kt++){let ge=Ct[kt];Of(w,A,ge,ge.viewport)}}else Mt.length>0&&Bf(Dt,Mt,A,G),Jn&&Lt.render(A),Of(w,A,G)}V!==null&&D===0&&(ee.updateMultisampleRenderTarget(V),ee.updateRenderTargetMipmap(V)),Q&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,G),St.resetDefaultState(),z=-1,J=null,b.pop(),b.length>0?(M=b[b.length-1],ee.setTextureUnits(M.state.textureUnits),se===!0&&ot.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,B!==null&&B.renderEnd()};function yc(A,G,et,Q){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)et=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Dt=G.isArrayCamera?oe:Rt;if(!A.frustumCulled||A.intersectsFrustum(Dt)){Q&&dn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Se);let Mt=ht.update(A),Ct=A.material;Ct.visible&&w.push(A,Mt,Ct,et,dn.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Dt=G.isArrayCamera?oe:Rt;if(!A.frustumCulled||A.intersectsFrustum(Dt)){let Mt=ht.update(A),Ct=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),dn.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),dn.copy(Mt.boundingSphere.center)),dn.applyMatrix4(A.matrixWorld).applyMatrix4(Se)),Array.isArray(Ct)){let kt=Mt.groups;for(let Kt=0,ge=kt.length;Kt<ge;Kt++){let Ft=kt[Kt],ue=Ct[Ft.materialIndex];ue&&ue.visible&&w.push(A,Mt,ue,et,dn.z,Ft,G)}}else Ct.visible&&w.push(A,Mt,Ct,et,dn.z,null,G)}}}let yt=A.children;for(let Dt=0,Mt=yt.length;Dt<Mt;Dt++)yc(yt[Dt],G,et,Q)}function Of(A,G,et,Q){let{opaque:tt,transmissive:yt,transparent:Dt}=A;M.setupLightsView(et),se===!0&&ot.setGlobalState(E.clippingPlanes,et),Q&&vt.viewport($.copy(Q)),tt.length>0&&Ha(tt,G,et),yt.length>0&&Ha(yt,G,et),Dt.length>0&&Ha(Dt,G,et),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Bf(A,G,et,Q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let Ft=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new wn(1,1,{generateMipmaps:!0,type:Ft?En:Bn,minFilter:si,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let yt=M.state.transmissionRenderTarget[Q.id],Dt=Q.viewport||$;yt.setSize(Dt.z*E.transmissionResolutionScale,Dt.w*E.transmissionResolutionScale);let Mt=E.getRenderTarget(),Ct=E.getActiveCubeFace(),kt=E.getActiveMipmapLevel();E.setRenderTarget(yt),E.getClearColor(k),Y=E.getClearAlpha(),Y<1&&E.setClearColor(16777215,.5),E.clear(),Jn&&Lt.render(et);let Kt=E.toneMapping;E.toneMapping=ii;let ge=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),se===!0&&ot.setGlobalState(E.clippingPlanes,Q),Ha(A,et,Q),ee.updateMultisampleRenderTarget(yt),ee.updateRenderTargetMipmap(yt),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ue=0,Ye=G.length;ue<Ye;ue++){let Ne=G[ue],{object:Ce,geometry:_n,material:Nt,group:Cn}=Ne;if(Nt.side===_e&&Ce.layers.test(Q.layers)){let be=Nt.side;Nt.side=gn,Nt.needsUpdate=!0,zf(Ce,et,Q,_n,Nt,Cn),Nt.side=be,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(ee.updateMultisampleRenderTarget(yt),ee.updateRenderTargetMipmap(yt))}E.setRenderTarget(Mt,Ct,kt),E.setClearColor(k,Y),ge!==void 0&&(Q.viewport=ge),E.toneMapping=Kt}function Ha(A,G,et){let Q=G.isScene===!0?G.overrideMaterial:null;for(let tt=0,yt=A.length;tt<yt;tt++){let Dt=A[tt],{object:Mt,geometry:Ct,group:kt}=Dt,Kt=Dt.material;Kt.allowOverride===!0&&Q!==null&&(Kt=Q),Mt.layers.test(et.layers)&&zf(Mt,G,et,Ct,Kt,kt)}}function zf(A,G,et,Q,tt,yt){B!==null&&tt.isNodeMaterial&&B.setObject(A,tt),A.onBeforeRender(E,G,et,Q,tt,yt),A.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),tt.onBeforeRender(E,G,et,Q,A,yt),tt.transparent===!0&&tt.side===_e&&tt.forceSinglePass===!1?(tt.side=gn,tt.needsUpdate=!0,E.renderBufferDirect(et,G,Q,tt,A,yt),tt.side=ds,tt.needsUpdate=!0,E.renderBufferDirect(et,G,Q,tt,A,yt),tt.side=_e):E.renderBufferDirect(et,G,Q,tt,A,yt),A.onAfterRender(E,G,et,Q,tt,yt)}function Hf(A){let G=0;for(let et of A)et.texture!==null&&G++;return G}function Or(A,G,et){G.isScene!==!0&&(G=kn);let Q=Xt.get(A),tt=M.state.lights,yt=M.state.shadowsArray,Dt=tt.state.version,Mt=ct.getParameters(A,tt.state,yt,G,et,M.state.lightProbeGridArray),Ct=ct.getProgramCacheKey(Mt),kt=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,Q.fog=G.fog;let Kt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=I.get(A.envMap||Q.environment,Kt),Q.envMapRotation=Q.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",le),kt=new Map,Q.programs=kt,Q.programVariants=new Map);let ge=kt.get(Ct);if(ge!==void 0){if(Q.currentProgram===ge&&Q.lightsStateVersion===Dt)return Gf(A,Mt),ge}else Mt.uniforms=ct.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,et,Mt),A.onBeforeCompile(Mt,E),ge=ct.acquireProgram(Mt,Ct),kt.set(Ct,ge),Q.uniforms=Mt.uniforms;let Ft=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=ot.uniform),Gf(A,Mt),Q.needsLights=zp(A),Q.lightsStateVersion=Dt,Q.needsLights&&(Ft.ambientLightColor.value=tt.state.ambient,Ft.sunLights.value=tt.state.sun,Ft.sunLightShadows.value=tt.state.sunShadow,Ft.directionalLights.value=tt.state.directional,Ft.directionalLightShadows.value=tt.state.directionalShadow,Ft.spotLights.value=tt.state.spot,Ft.spotLightShadows.value=tt.state.spotShadow,Ft.rectAreaLights.value=tt.state.rectArea,Ft.ltc_1.value=tt.state.rectAreaLTC1,Ft.ltc_2.value=tt.state.rectAreaLTC2,Ft.pointLights.value=tt.state.point,Ft.pointLightShadows.value=tt.state.pointShadow,Ft.hemisphereLights.value=tt.state.hemi,Ft.sunShadowMatrix.value=tt.state.sunShadowMatrix,Ft.sunShadowCascade.value=tt.state.sunShadowCascade,Ft.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Ft.spotLightMatrix.value=tt.state.spotLightMatrix,Ft.spotLightMap.value=tt.state.spotLightMap,Ft.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Hf(M.state.lightProbeGridArray),Q.currentProgram=ge,Q.uniformsList=null,ge}function Fp(A,G,et,Q,tt){let yt=Xt.get(A),Dt=yt.currentProgram.id+","+Q+","+tt,Mt=yt.programVariants.get(Dt);return Mt===void 0?(Mt=Or(A,G,et),yt.programVariants.set(Dt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=Q,yt.toneMapping=tt),Mt}function kf(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Sr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Gf(A,G){let et=Xt.get(A);et.outputColorSpace=G.outputColorSpace,et.batching=G.batching,et.batchingColor=G.batchingColor,et.instancing=G.instancing,et.instancingColor=G.instancingColor,et.instancingMorph=G.instancingMorph,et.skinning=G.skinning,et.morphTargets=G.morphTargets,et.morphNormals=G.morphNormals,et.morphColors=G.morphColors,et.morphTargetsCount=G.morphTargetsCount,et.numClippingPlanes=G.numClippingPlanes,et.numIntersection=G.numClipIntersection,et.vertexAlphas=G.vertexAlphas,et.vertexTangents=G.vertexTangents,et.toneMapping=G.toneMapping}function Op(A,G,et,Q,tt){G.isScene!==!0&&(G=kn),ee.resetTextureUnits();let yt=G.fog,Dt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?G.environment:null,Mt=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:xe.workingColorSpace,Ct=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,kt=I.get(Q.envMap||Dt,Ct),Kt=Q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ge=!!et.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ft=!!et.morphAttributes.position,ue=!!et.morphAttributes.normal,Ye=!!et.morphAttributes.color,Ne=ii;Q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ne=E.toneMapping);let Ce=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,_n=Ce!==void 0?Ce.length:0,Nt=Xt.get(Q),Cn=M.state.lights;if(se===!0&&(Xe===!0||A!==J)){let Fe=A===J&&Q.id===z;ot.setState(Q,A,Fe)}let be=!1,Ss=!1;Q.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Cn.state.version||tt.isBatchedMesh&&Nt.batching===!1||!tt.isBatchedMesh&&Nt.batching===!0||tt.isBatchedMesh&&Nt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Nt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Nt.instancing===!1||!tt.isInstancedMesh&&Nt.instancing===!0||tt.isSkinnedMesh&&Nt.skinning===!1||!tt.isSkinnedMesh&&Nt.skinning===!0||tt.isInstancedMesh&&Nt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Nt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Nt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Nt.instancingMorph===!1&&tt.morphTexture!==null||Nt.envMap!==kt||Q.fog===!0&&Nt.fog!==yt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ot.numPlanes||Nt.numIntersection!==ot.numIntersection)||Nt.vertexAlphas!==Kt||Nt.vertexTangents!==ge||Nt.morphTargets!==Ft||Nt.morphNormals!==ue||Nt.morphColors!==Ye||Nt.morphTargetsCount!==_n||Nt.numLightProbeGrids!==Hf(M.state.lightProbeGridArray)?be=!0:(Nt.outputColorSpace!==Mt||Nt.toneMapping!==Ne)&&(Ss=!0):(be=!0,Nt.__version=Q.version);let yn=Nt.currentProgram;(be===!0||Ss===!0)&&(yn=Ss===!0?Fp(Q,G,tt,Mt,Ne):Or(Q,G,tt),B&&Q.isNodeMaterial&&B.onUpdateProgram(Q,yn,Nt));let ka=!1,is=!1,bs=!1,ye=yn.getUniforms(),fn=Nt.uniforms;if(vt.useProgram(yn.program)&&(ka=!0,is=!0,bs=!0),Q.id!==z&&(z=Q.id,is=!0),ka||J!==A){vt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ye.setValue(Z,"projectionMatrix",A.projectionMatrix),ye.setValue(Z,"viewMatrix",A.matrixWorldInverse);let en=ye.map.cameraPosition;en!==void 0&&en.setValue(Z,li.setFromMatrixPosition(A.matrixWorld)),ke.logarithmicDepthBuffer&&ye.setValue(Z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ye.setValue(Z,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,is=!0,bs=!0)}if(Nt.needsLights&&(Cn.state.sunShadowMap.length>0&&ye.setValue(Z,"sunShadowMap",Cn.state.sunShadowMap,ee),Cn.state.directionalShadowMap.length>0&&ye.setValue(Z,"directionalShadowMap",Cn.state.directionalShadowMap,ee),Cn.state.spotShadowMap.length>0&&ye.setValue(Z,"spotShadowMap",Cn.state.spotShadowMap,ee),Cn.state.pointShadowMap.length>0&&ye.setValue(Z,"pointShadowMap",Cn.state.pointShadowMap,ee)),tt.isSkinnedMesh){ye.setOptional(Z,tt,"bindMatrix"),ye.setOptional(Z,tt,"bindMatrixInverse");let Fe=tt.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ye.setValue(Z,"boneTexture",Fe.boneTexture,ee))}tt.isBatchedMesh&&(ye.setOptional(Z,tt,"batchingTexture"),ye.setValue(Z,"batchingTexture",tt._matricesTexture,ee),ye.setOptional(Z,tt,"batchingIdTexture"),ye.setValue(Z,"batchingIdTexture",tt._indirectTexture,ee),ye.setOptional(Z,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ye.setValue(Z,"batchingColorTexture",tt._colorsTexture,ee));let hi=et.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&F.update(tt,et,yn),(is||Nt.receiveShadow!==tt.receiveShadow)&&(Nt.receiveShadow=tt.receiveShadow,ye.setValue(Z,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&G.environment!==null&&(fn.envMapIntensity.value=G.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Rv()),is){if(ye.setValue(Z,"toneMappingExposure",E.toneMappingExposure),Nt.needsLights&&Bp(fn,bs),yt&&Q.fog===!0&&mt.refreshFogUniforms(fn,yt),mt.refreshMaterialUniforms(fn,Q,H,O,M.state.transmissionRenderTarget[A.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Fe=y,en=0;for(let bi of M.state.lightProbeGridArray)bi.texture!==null&&(Fe.textures[en]=bi.texture,Fe.min[en]=bi.boundingBox.min,Fe.max[en]=bi.boundingBox.max,Fe.resolution[en]=bi.resolution,Fe.intensity[en]=bi.intensity,en++);for(let bi in Fe)Fe[bi].length=en;fn.probesSH.value=Fe.textures,fn.probesMin.value=Fe.min,fn.probesMax.value=Fe.max,fn.probesResolution.value=Fe.resolution,fn.probesIntensity.value=Fe.intensity}Sr.upload(Z,kf(Nt),fn,ee)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Sr.upload(Z,kf(Nt),fn,ee),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ye.setValue(Z,"center",tt.center),ye.setValue(Z,"modelViewMatrix",tt.modelViewMatrix),ye.setValue(Z,"normalMatrix",tt.normalMatrix),ye.setValue(Z,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Fe=Q.uniformsGroups;for(let en=0,bi=Fe.length;en<bi;en++){let Wf=Fe[en];Et.update(Wf,yn),Et.bind(Wf,yn)}}return yn}function Bp(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function zp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,G,et){let Q=Xt.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=G,Xt.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:et,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let et=Xt.get(A);et.__webglFramebuffer=G,et.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,et=0){V=A,U=G,D=et;let Q=null,tt=!1,yt=!1;if(A){let Mt=Xt.get(A);if(Mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(Z.FRAMEBUFFER,Mt.__webglFramebuffer),$.copy(A.viewport),K.copy(A.scissor),nt=A.scissorTest,vt.viewport($),vt.scissor(K),vt.setScissorTest(nt),z=-1;return}else if(Mt.__webglFramebuffer===void 0)ee.setupRenderTarget(A);else if(Mt.__hasExternalTextures)ee.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Kt=A.depthTexture;if(Mt.__boundDepthTexture!==Kt){if(Kt!==null&&Xt.has(Kt)&&(A.width!==Kt.image.width||A.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(A)}}let Ct=A.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(yt=!0);let kt=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(kt[G])?Q=kt[G][et]:Q=kt[G],tt=!0):A.samples>0&&ee.useMultisampledRTT(A)===!1?Q=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(kt)?Q=kt[et]:Q=kt,$.copy(A.viewport),K.copy(A.scissor),nt=A.scissorTest}else $.copy(it).multiplyScalar(H).round(),K.copy(gt).multiplyScalar(H).round(),nt=Bt;if(et!==0&&(Q=L),vt.bindFramebuffer(Z.FRAMEBUFFER,Q)&&vt.drawBuffers(A,Q),vt.viewport($),vt.scissor(K),vt.setScissorTest(nt),tt){let Mt=Xt.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Mt.__webglTexture,et)}else if(yt){let Mt=G;for(let Ct=0;Ct<A.textures.length;Ct++){let kt=Xt.get(A.textures[Ct]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ct,kt.__webglTexture,et,Mt)}}else if(A!==null&&et!==0){let Mt=Xt.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Mt.__webglTexture,et)}z=-1};function Vf(A){let G=Xt.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=ke.textureFormatReadable(A.format),G.__typeReadable=ke.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,et,Q,tt,yt,Dt,Mt=0){if(!(A&&A.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let kt=vt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);vt.bindFramebuffer(Z.READ_FRAMEBUFFER,Ct);try{let Kt=A.textures[Mt],ge=Kt.format,Ft=Kt.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Mt);let ue=Vf(Kt);if(ue.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Q&&et>=0&&et<=A.height-tt&&Z.readPixels(G,et,Q,tt,pt.convert(ge),pt.convert(Ft),yt)}finally{vt.bindFramebuffer(Z.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,G,et,Q,tt,yt,Dt,Mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(G>=0&&G<=A.width-Q&&et>=0&&et<=A.height-tt){let kt=vt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);vt.bindFramebuffer(Z.READ_FRAMEBUFFER,Ct);let Kt=A.textures[Mt],ge=Kt.format,Ft=Kt.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Mt);let ue=Vf(Kt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ye),Z.bufferData(Z.PIXEL_PACK_BUFFER,yt.byteLength,Z.STREAM_READ),Z.readPixels(G,et,Q,tt,pt.convert(ge),pt.convert(Ft),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(Z.READ_FRAMEBUFFER,kt);let Ne=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await id(Z,Ne,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ye),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,yt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Ye),Z.deleteSync(Ne),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,et=0){let Q=Math.pow(2,-et),tt=Math.floor(A.image.width*Q),yt=Math.floor(A.image.height*Q),Dt=G!==null?G.x:0,Mt=G!==null?G.y:0;ee.setTexture2D(A,0),vt.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,et,0,0,Dt,Mt,tt,yt),vt.unbindTexture()},this.copyTextureToTexture=function(A,G,et=null,Q=null,tt=0,yt=0){let Dt,Mt,Ct,kt,Kt,ge,Ft,ue,Ye,Ne=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(et!==null)Dt=et.max.x-et.min.x,Mt=et.max.y-et.min.y,Ct=et.isBox3?et.max.z-et.min.z:1,kt=et.min.x,Kt=et.min.y,ge=et.isBox3?et.min.z:0;else{let ye=Math.pow(2,-tt);Dt=Math.floor(A.width*ye),Mt=Math.floor(A.height*ye),A.isDataArrayTexture?Ct=Ne.depth:A.isData3DTexture?Ct=Math.floor(Ne.depth*ye):Ct=1,kt=0,Kt=0,ge=0}Q!==null?(Ft=Q.x,ue=Q.y,Ye=Q.z):(Ft=0,ue=0,Ye=0);let Ce=pt.convert(G.format),_n=pt.convert(G.type),Nt;G.isData3DTexture?(ee.setTexture3D(G,0),Nt=Z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ee.setTexture2DArray(G,0),Nt=Z.TEXTURE_2D_ARRAY):(ee.setTexture2D(G,0),Nt=Z.TEXTURE_2D),vt.activeTexture(Z.TEXTURE0),vt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,G.flipY),vt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),vt.pixelStorei(Z.UNPACK_ALIGNMENT,G.unpackAlignment);let Cn=vt.getParameter(Z.UNPACK_ROW_LENGTH),be=vt.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ss=vt.getParameter(Z.UNPACK_SKIP_PIXELS),yn=vt.getParameter(Z.UNPACK_SKIP_ROWS),ka=vt.getParameter(Z.UNPACK_SKIP_IMAGES);vt.pixelStorei(Z.UNPACK_ROW_LENGTH,Ne.width),vt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ne.height),vt.pixelStorei(Z.UNPACK_SKIP_PIXELS,kt),vt.pixelStorei(Z.UNPACK_SKIP_ROWS,Kt),vt.pixelStorei(Z.UNPACK_SKIP_IMAGES,ge);let is=A.isDataArrayTexture||A.isData3DTexture,bs=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let ye=Xt.get(A),fn=Xt.get(G),hi=Xt.get(ye.__renderTarget),Fe=Xt.get(fn.__renderTarget);vt.bindFramebuffer(Z.READ_FRAMEBUFFER,hi.__webglFramebuffer),vt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let en=0;en<Ct;en++)is&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,tt,ge+en),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Xt.get(G).__webglTexture,yt,Ye+en)),Z.blitFramebuffer(kt,Kt,kt+Dt,Kt+Mt,Ft,ue,Ft+Dt,ue+Mt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);vt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(tt!==0||A.isRenderTargetTexture||Xt.has(A)){let ye=Xt.get(A),fn=Xt.get(G);vt.bindFramebuffer(Z.READ_FRAMEBUFFER,W),vt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,C);for(let hi=0;hi<Ct;hi++)is?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ye.__webglTexture,tt,ge+hi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ye.__webglTexture,tt),bs?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,fn.__webglTexture,yt,Ye+hi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,fn.__webglTexture,yt),tt!==0?Z.blitFramebuffer(kt,Kt,kt+Dt,Kt+Mt,Ft,ue,Ft+Dt,ue+Mt,Z.COLOR_BUFFER_BIT,Z.NEAREST):bs?Z.copyTexSubImage3D(Nt,yt,Ft,ue,Ye+hi,kt,Kt,Dt,Mt):Z.copyTexSubImage2D(Nt,yt,Ft,ue,kt,Kt,Dt,Mt);vt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else bs?A.isDataTexture||A.isData3DTexture?Z.texSubImage3D(Nt,yt,Ft,ue,Ye,Dt,Mt,Ct,Ce,_n,Ne.data):G.isCompressedArrayTexture?Z.compressedTexSubImage3D(Nt,yt,Ft,ue,Ye,Ne.width,Ne.height,Ct,Ce,Ne.data):Z.texSubImage3D(Nt,yt,Ft,ue,Ye,Dt,Mt,Ct,Ce,_n,Ne):A.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,yt,Ft,ue,Dt,Mt,Ce,_n,Ne.data):A.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,yt,Ft,ue,Ne.width,Ne.height,Ce,Ne.data):Z.texSubImage2D(Z.TEXTURE_2D,yt,Ft,ue,Dt,Mt,Ce,_n,Ne);vt.pixelStorei(Z.UNPACK_ROW_LENGTH,Cn),vt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,be),vt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ss),vt.pixelStorei(Z.UNPACK_SKIP_ROWS,yn),vt.pixelStorei(Z.UNPACK_SKIP_IMAGES,ka),yt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&Z.generateMipmap(Nt),vt.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ee.setTextureCube(A,0):A.isData3DTexture?ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ee.setTexture2DArray(A,0):ee.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){U=0,D=0,V=null,vt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};function Gd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new de;c.morphTargetsRelative=o;let f=0;for(let d=0;d<i.length;++d){let p=i[d],l=0,h=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in p.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(p.attributes[u]),l++}if(l!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in p.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(p.morphAttributes[u]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=p.index.count;else if(p.attributes.position!==void 0)u=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,u,d),f+=u}}if(e){let d=0,p=[];for(let l=0;l<i.length;++l){let h=i[l].index;for(let u=0;u<h.count;++u)p.push(h.getX(u)+d);d+=i[l].attributes.position.count}c.setIndex(p)}for(let d in r){let p=kd(r[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,p)}for(let d in a){let p=a[d][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let l=0;l<p;++l){let h=[];for(let x=0;x<a[d].length;++x)h.push(a[d][x][l]);let u=kd(h);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(u)}}}return c}function kd(i){let t,e,n,s=-1,r=0;for(let f=0;f<i.length;++f){let d=i[f];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=d.isInterleavedBufferAttribute?Ln:d.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let a=new t(r),o=new Be(a,e,n),c=0;for(let f=0;f<i.length;++f){let d=i[f];if(d.isInterleavedBufferAttribute){let p=c/e;for(let l=0,h=d.count;l<h;l++)for(let u=0;u<e;u++){let x=d.getComponent(l,u);o.setComponent(l+p,u,x)}}else a.set(d.array,c);c+=d.count*e}return s!==void 0&&(o.gpuType=s),o}var Cv=new Float64Array(1),T2=new Int32Array(Cv.buffer);var Ca=new N;function ri(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ca.copy(t),Ca[n]=0,Ca.normalize();let f=.5*a/(a+o),d=1-Ca.angleTo(i)/c;return Math.sign(Ca[e])===1?d*f:o/(a+o)+f+f*(1-d)}var Kl=class i extends Fn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new N,f=new N,d=new N(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,l=this.attributes.normal.array,h=this.attributes.uv.array,u=p.length/6,x=new N,m=.5/a;for(let g=0,v=0;g<p.length;g+=3,v+=2)switch(c.fromArray(p,g),f.copy(c),f.x-=Math.sign(f.x)*m,f.y-=Math.sign(f.y)*m,f.z-=Math.sign(f.z)*m,f.normalize(),p[g+0]=d.x*Math.sign(c.x)+f.x*r,p[g+1]=d.y*Math.sign(c.y)+f.y*r,p[g+2]=d.z*Math.sign(c.z)+f.z*r,l[g+0]=f.x,l[g+1]=f.y,l[g+2]=f.z,Math.floor(g/u)){case 0:x.set(1,0,0),h[v+0]=ri(x,f,"z","y",r,n),h[v+1]=1-ri(x,f,"y","z",r,e);break;case 1:x.set(-1,0,0),h[v+0]=1-ri(x,f,"z","y",r,n),h[v+1]=1-ri(x,f,"y","z",r,e);break;case 2:x.set(0,1,0),h[v+0]=1-ri(x,f,"x","z",r,t),h[v+1]=ri(x,f,"z","x",r,n);break;case 3:x.set(0,-1,0),h[v+0]=1-ri(x,f,"x","z",r,t),h[v+1]=1-ri(x,f,"z","x",r,n);break;case 4:x.set(0,0,1),h[v+0]=1-ri(x,f,"x","y",r,t),h[v+1]=1-ri(x,f,"y","x",r,e);break;case 5:x.set(0,0,-1),h[v+0]=ri(x,f,"x","y",r,t),h[v+1]=1-ri(x,f,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var me=(i,t,e)=>i<t?t:i>e?e:i,Vt=(i,t,e)=>i+(t-i)*e,fe=(i,t,e)=>{let n=me((e-i)/(t-i),0,1);return n*n*(3-2*n)},An=(i,t,e,n)=>Vt(i,t,1-Math.exp(-e*n)),It=Math.PI*2;function Ie(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ia=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function gs(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Vt(Vt(Ia(e,n),Ia(e+1,n),a),Vt(Ia(e,n+1),Ia(e+1,n+1),a),o)}var ze=(i,t,e=4)=>{let n=.5,s=0;for(let r=0;r<e;r++)s+=n*gs(i,t),i=i*2.03+17,t=t*2.03+9,n*=.5;return s},Me={value:0};function tc(i,t=.12,e=!1){return i.onBeforeCompile=n=>{n.uniforms.uT=Me,n.vertexShader=`uniform float uT;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float ph=ip.x*.13+ip.z*.17;
#else
 float ph=0.;
#endif
 float sw=${e?"smoothstep(1.,7.,position.y)":"position.y"};
 transformed.x+=sw*${t.toFixed(3)}*(sin(uT*1.7+ph+position.y*.3)+.4*sin(uT*4.1+ph*3.+position.x*2.));
 transformed.z+=sw*${(t*.7).toFixed(3)}*cos(uT*1.3+ph*1.4+position.x);`)},i.customProgramCacheKey=()=>"sway"+t+e,i}var Ze={paint:new ni({vertexColors:!0,roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}),matte:new ve({vertexColors:!0,roughness:.78}),flat:new ve({vertexColors:!0,roughness:.85,flatShading:!0}),metal:new ve({vertexColors:!0,roughness:.2,metalness:1}),glow:new Ci({vertexColors:!0}),two:new ve({vertexColors:!0,roughness:.7,side:_e})},jl=new zt,wt=class{constructor(){this.b={}}add(t,e,n="paint",s=[0,0,0],r=[0,0,0],a=[1,1,1],o=null){t.index?t=t.toNonIndexed():t=t.clone(),typeof a=="number"&&(a=[a,a,a]),t.applyMatrix4(new jt().compose(new N(...s),r.isQuaternion?r:new we().setFromEuler(new un(...r)),new N(...a)));let c=t.attributes.position.count,f=new Float32Array(c*3);jl.set(e);let d=n==="glow"?2.2:1;for(let p=0;p<c;p++){let l=d;o&&(l*=o(t.attributes.position.getX(p),t.attributes.position.getY(p),t.attributes.position.getZ(p),t.attributes.normal.getY(p))),f[p*3]=jl.r*l,f[p*3+1]=jl.g*l,f[p*3+2]=jl.b*l}t.setAttribute("color",new Be(f,3));for(let p of Object.keys(t.attributes))["position","normal","color"].includes(p)||t.deleteAttribute(p);return(this.b[n]=this.b[n]||[]).push(t),this}geos(){let t={};for(let e in this.b)t[e]=Gd(this.b[e]);return t}mesh(t=!0){let e=new Ge,n=this.geos();for(let s in n){let r=new Gt(n[s],Ze[s]);r.castShadow=t&&s!=="glow",r.receiveShadow=s!=="glow",e.add(r)}return e}},Vd={},q=(i=18)=>Vd[i]||(Vd[i]=new On(1,i,Math.round(i*.7))),Ht=(i,t,e,n=.08,s=3)=>new Kl(i,t,e,s,Math.min(n,i/2.01,t/2.01,e/2.01)),dt=(i,t,e,n=18,s=!1)=>new xr(i,t,e,n,1,s),Pe=(i,t,e=16)=>new Zi(i,t,e),Qt=(i,t,e=20,n=It)=>new Is(i,t,10,e,n),Dn=(i,t,e=12)=>new Wn(i,t,5,e),zn=(i,t=24)=>new ha(i.map(e=>new bt(e[0],e[1])),t),Wt=(i,t,e=14,n=8)=>new ua(new Ii(i.map(s=>new N(...s))),e,t,n);function ji(i,t=2){let e=new ca(1,t),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),a=n.getY(s),o=n.getZ(s),c=.72+.55*ze(r*1.3+i*7+5,o*1.3+a*1.7+i*3+5,3);n.setXYZ(s,r*c,a*c*.8,o*c)}return e.computeVertexNormals(),e}function xn(i,t,e,n={}){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ia(s);return r.wrapS=r.wrapT=Cs,r.anisotropy=8,n.data||(r.colorSpace=pn),r}function Iv(i=256,t=8,e=5){let n=new Uint8Array(i*i*4),s=(r,a,o)=>{let c=Math.floor(r),f=Math.floor(a),d=r-c,p=a-f,l=d*d*(3-2*d),h=p*p*(3-2*p),u=(x,m)=>Ia((x%o+o)%o,(m%o+o)%o+o*3);return Vt(Vt(u(c,f),u(c+1,f),l),Vt(u(c,f+1),u(c+1,f+1),l),h)};for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=.5,c=0,f=t;for(let l=0;l<e;l++)c+=o*s(a/i*f,r/i*f,f),f*=2,o*=.55;let d=me(c/1.05*255,0,255),p=(r*i+a)*4;n[p]=n[p+1]=n[p+2]=d,n[p+3]=255}return n}function Ql(i,t){let e=new qi(i,t,t);return e.wrapS=e.wrapT=Cs,e.magFilter=nn,e.minFilter=si,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e}function Pv(i,t,e){let n=new Uint8Array(t*t*4),s=(r,a)=>i[((a+t)%t*t+(r+t)%t)*4]/255;for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=(s(a-1,r)-s(a+1,r))*e,c=(s(a,r-1)-s(a,r+1))*e,f=Math.hypot(o,c,1),d=(r*t+a)*4;n[d]=(o/f*.5+.5)*255,n[d+1]=(c/f*.5+.5)*255,n[d+2]=(1/f*.5+.5)*255,n[d+3]=255}return n}var Kh,Pa=()=>{if(!Kh){let i=Iv(256,8,5);Kh={noise:Ql(i,256),normal:Ql(Pv(i,256,5),256)}}return Kh},Qi=(i,t,e)=>new we().setFromUnitVectors(new N(0,1,0),new N(i,t,e).normalize());var ec=class{constructor(t){this.def=t,this.hw=t.hw;let e=new Ii(t.pts.map(d=>new N(d[0],d[2],d[1])),!0,"centripetal"),n=6e3,s=[];for(let d=0;d<=n;d++)s.push(e.getPoint(d/n));let r=[0];for(let d=1;d<=n;d++)r.push(r[d-1]+Math.hypot(s[d].x-s[d-1].x,s[d].z-s[d-1].z));this.L=r[n];let a=this.n=Math.round(this.L/2);this.ds=this.L/a;let o=()=>new Float32Array(a);Object.assign(this,{px:o(),py:o(),pz:o(),tx:o(),tz:o(),k:o(),ks:o(),bridge:new Uint8Array(a)});let c=0;for(let d=0;d<a;d++){let p=d*this.ds;for(;r[c+1]<p;)c++;let l=(p-r[c])/(r[c+1]-r[c]);this.px[d]=Vt(s[c].x,s[c+1].x,l),this.py[d]=Vt(s[c].y,s[c+1].y,l),this.pz[d]=Vt(s[c].z,s[c+1].z,l)}let f=(d,p)=>{let l=d.slice();for(let h=0;h<a;h++){let u=0;for(let x=-p;x<=p;x++)u+=l[(h+x+a)%a];d[h]=u/(2*p+1)}};f(this.px,3),f(this.pz,3),f(this.py,5);for(let d=0;d<a;d++){let p=(d+1)%a,l=(d-1+a)%a,h=this.px[p]-this.px[l],u=this.pz[p]-this.pz[l],x=Math.hypot(h,u);this.tx[d]=h/x,this.tz[d]=u/x}for(let d=0;d<a;d++){let p=(d+1)%a,l=(d-1+a)%a;this.k[d]=((this.tx[p]-this.tx[l])*-this.tz[d]+(this.tz[p]-this.tz[l])*this.tx[d])/(2*this.ds)}f(this.k,3),this.ks.set(this.k),f(this.ks,8);for(let d=0;d<a;d++)this.bridge[d]=t.water&&t.water(this.px[d],this.pz[d])>.25?1:0;this.ramps=t.ramps.map(([d,p])=>({s:d*this.L,d:p,w:3.4,len:9,h:1.7})),this.terrain()}wrap(t){return(t%this.L+this.L)%this.L}at(t,e){let n=this.wrap(e)/this.ds,s=Math.floor(n)%this.n,r=n-Math.floor(n);return Vt(t[s],t[(s+1)%this.n],r)}pos(t,e,n={}){let s=this.at(this.tx,t),r=this.at(this.tz,t);return n.x=this.at(this.px,t)-r*e,n.z=this.at(this.pz,t)+s*e,n.tx=s,n.tz=r,n}lim(t){let e=this.wrap(t)/this.L;return this.def.narrow&&e>this.def.log[0]&&e<this.def.log[1]?this.hw+1.8:this.bridge[Math.floor(this.wrap(t)/this.ds)%this.n]?this.hw-.4:this.hw+5.5}ramp(t,e){for(let n of this.ramps){let s=this.wrap(t-n.s);if(s<n.len&&Math.abs(e-n.d)<n.w)return Math.pow(s/n.len,1.35)*n.h}return 0}ground(t,e){let n=this.at(this.py,t),s=Math.abs(e)-this.hw;if(s<.9)return n+(s>0?.08:0)+this.ramp(t,e);let r=this.pos(t,e);return Math.min(n+.05,Vt(n,this.height(r.x,r.z),me((s-.9)/.8,0,1)))}near(t,e){let n=1e9,s=0;for(let r=0;r<this.n;r+=3){let a=(this.px[r]-t)**2+(this.pz[r]-e)**2;a<n&&(n=a,s=r)}return[Math.sqrt(n),s]}inside(t,e){let n=!1;for(let s=0,r=this.n-4;s<this.n;r=s,s+=4){let a=this.pz[s],o=this.pz[r];a>e!=o>e&&t<(this.px[r]-this.px[s])*(e-a)/(o-a)+this.px[s]&&(n=!n)}return n}terrain(){let t=1e9,e=-1e9,n=1e9,s=-1e9;for(let h=0;h<this.n;h++)t=Math.min(t,this.px[h]),e=Math.max(e,this.px[h]),n=Math.min(n,this.pz[h]),s=Math.max(s,this.pz[h]);this.cx=(t+e)/2,this.cz=(n+s)/2;let r=this.size=Math.max(e-t,s-n)+320,a=this.G=Math.round(r/3.1);this.cell=r/a,this.ox=this.cx-r/2,this.oz=this.cz-r/2;let o=a+1;this.h=new Float32Array(o*o),this.dist=new Float32Array(o*o);let c=this.hw,f=this.n,{px:d,py:p,pz:l}=this;for(let h=0;h<o;h++)for(let u=0;u<o;u++){let x=this.ox+u*this.cell,m=this.oz+h*this.cell,g=1e9,v=0,S=0;for(let b=0;b<f;b+=3){let R=(d[b]-x)**2+(l[b]-m)**2;R<g&&(g=R);let E=1/((R+4)*(R+4)*(R+4));v+=E,S+=E*p[b]}let y=Math.sqrt(g),w=y<170&&this.inside(x,m),M=this.def.base(x,m,y,w),_=Vt(S/v-.42,M,fe(c+7,c+34,y));if(this.def.water){let b=this.def.water(x,m);b>0&&(_=Vt(_,Math.min(_,this.def.deep??-3.2),fe(0,1,b)))}this.h[h*o+u]=_,this.dist[h*o+u]=w?-y:y}}height(t,e){let n=me((t-this.ox)/this.cell,0,this.G-.001),s=me((e-this.oz)/this.cell,0,this.G-.001),r=n|0,a=s|0,o=n-r,c=s-a,f=this.G+1,d=this.h[a*f+r],p=this.h[a*f+r+1],l=this.h[a*f+f+r],h=this.h[a*f+f+r+1];return o+c<1?d+(p-d)*o+(l-d)*c:h+(l-h)*(1-o)+(p-h)*(1-c)}dst(t,e){let n=me(Math.round((t-this.ox)/this.cell),0,this.G),s=me(Math.round((e-this.oz)/this.cell),0,this.G);return this.dist[s*(this.G+1)+n]}check(){let t=1e9,e=1e9;for(let n=0;n<this.n;n++){t=Math.min(t,1/Math.abs(this.k[n]));for(let s=n+40;s<this.n;s+=2)this.n-(s-n)>40&&(e=Math.min(e,Math.hypot(this.px[n]-this.px[s],this.pz[n]-this.pz[s])))}return{L:this.L|0,minR:t|0,near:e|0,bridge:this.bridge.reduce((n,s)=>n+s,0)*this.ds|0}}},Tr=(i,t,e,n,s,r,a=.35)=>{let o=Math.hypot((i-e)/s,(t-n)/r);return me((1-o)/a,0,1)},jh=[48,64],Qh={id:"jungle",name:"Junglebaan",hw:6.8,temple:jh,fall:[142,239,13,35],pts:[[0,70,5],[0,-10,5],[12,-90,7],[60,-138,12],[128,-134,18],[168,-84,20],[142,-28,14],[98,8,10],[114,62,7],[176,84,5.4],[198,142,4],[148,184,3.6],[76,172,4],[22,142,5]],base:(i,t,e,n)=>{let s=n?4.5+ze(i*.02+3,t*.02+8)*7:5+ze(i*.016+13,t*.016+2)*12+fe(46,150,e)*(10+ze(i*.02+5,t*.02)*44),r=Math.hypot(i-jh[0],t-jh[1]);s=Vt(5.5,s,fe(26,38,r));let a=fe(0,1,me((i-58)/26,0,1))*fe(0,1,me((262-i)/40,0,1));return Vt(s,35+ze(i*.05,t*.05)*7,fe(233,243,t+ze(i*.07,3)*9-4)*a)},water:(i,t)=>Math.max(Tr(i,t,132,208,76,48)*(t<241?1:0),Tr(i,t,44,9,23,17)),ramps:[[.262,0],[.415,1.5]],pads:[[.055,-2.2],[.345,2.5],[.6,0],[.905,2]],boxes:[.15,.385,.64,.93],log:[.105,.14],arches:[.215,.235,.452,.472]},Lv=[[46,20,20],[-62,-62,24],[-112,62,17],[62,110,26],[-40,112,18],[-215,-120,24],[-100,-205,26],[95,-60,30],[-230,70,28],[-120,148,15],[-20,-190,22],[-235,230,26],[40,215,30],[-112,2,9]],Dv=(i,t)=>{let e=0;for(let[n,s,r]of Lv){let a=Math.hypot(i-n,t-s)/r;a<1.7&&(e+=a<1?(a*a-1)*r*.24+r*.085:r*.085*Math.pow(1-(a-1)/.7,2))}return e},Wd={id:"ruimte",hw:7,grav:13.5,deep:-30,narrow:!0,pts:[[0,70,9],[0,-20,9],[-14,-95,11],[-64,-148,16],[-138,-146,23],[-176,-88,22],[-150,-28,15],[-84,8,10],[-76,62,8],[-128,98,11],[-190,122,16],[-206,178,18],[-152,226,16],[-76,216,12],[-16,164,9]],base:(i,t,e)=>6+ze(i*.018+4,t*.018+9)*7+Dv(i,t)+fe(40,90,e)*ze(i*.03,t*.03+3)*18-fe(95,165,e)*70,water:(i,t)=>Tr(i,t,-112,224,46,46,.28),ramps:[[.085,0],[.455,-1.5],[.9,0]],pads:[[.14,2.2],[.4,-2],[.66,0],[.965,-2]],boxes:[.115,.345,.6,.86],log:[.225,.295]},qd={id:"snoep",hw:6.8,narrow:!0,pts:[[0,60,5],[0,-25,5],[24,-92,9],[84,-122,16],[142,-92,20],[138,-34,15],[104,14,9],[138,58,7],[204,62,6],[250,104,5],[236,162,4.6],[170,190,4.6],[112,172,6],[80,134,9],[44,146,8],[12,118,6]],base:(i,t,e)=>{let n=5+3.2*Math.sin(i*.045+1)*Math.cos(t*.04)+ze(i*.02,t*.02)*5,s=fe(34,100,e);return n+s*(9+11*Math.sin(i*.05)*Math.sin(t*.045+2)+ze(i*.02+7,t*.02)*20)},water:(i,t)=>Math.max(Tr(i,t,207,182,50,34),Tr(i,t,52,-22,26,30)),ramps:[[.49,0],[.77,1.2]],pads:[[.06,2.2],[.4,-2.2],[.7,0],[.93,-1.5]],boxes:[.14,.375,.55,.84],log:[.175,.235]},Xd={id:"zee",hw:7,grav:16,deep:-24,narrow:!0,pts:[[0,66,6],[0,-24,6],[-26,-88,5],[-86,-112,8],[-134,-76,13],[-176,-42,18],[-224,-10,18],[-228,52,13],[-178,88,9],[-122,66,7],[-82,88,5],[-92,148,6],[-84,206,8],[-28,228,9],[18,186,8],[14,126,6]],base:(i,t,e)=>4+ze(i*.022+2,t*.022)*6+Math.sin(i*.09+ze(i*.03,t*.03)*6)*.5+fe(34,110,e)*(3+Math.pow(ze(i*.032+9,t*.032),1.6)*58),water:(i,t)=>Tr(i,t,-56,232,42,36,.3),ramps:[[.33,0],[.55,1.5]],pads:[[.07,-2.2],[.44,2],[.68,-1],[.94,1.5]],boxes:[.15,.4,.6,.9],log:[.235,.31]};var Le=i=>new zt(i),tf={dag:{name:"Ochtend",top:"#1f86d8",mid:"#6cc4ee",hor:"#d3eddb",sun:"#fff1cc",sunI:3.9,dir:[-.78,.6,-.2],hemiS:"#bfe6ff",hemiG:"#5f7a35",hemiI:.75,env:.75,fog:"#bfe3d4",fogD:.0031,cloud:"#ffffff",cloudD:"#a9c9dc",cov:.5,water:"#0f8f8c",deep:"#05484f",exp:1,bloom:.35,rays:.5,sat:1.14},avond:{name:"Zonsondergang",top:"#37407f",mid:"#e07a5f",hor:"#ffcf8f",sun:"#ffdcb0",sunI:4,dir:[-.72,.34,-.6],hemiS:"#ffe0cc",hemiG:"#6a6a3a",hemiI:1,env:.95,fog:"#f2bf92",fogD:.0034,cloud:"#ffd0a0",cloudD:"#a8567a",cov:.56,water:"#3a7f86",deep:"#16303f",exp:1.1,bloom:.55,rays:.6,sat:1},nacht:{name:"Vuurvliegnacht",top:"#050d2c",mid:"#12315f",hor:"#2b6a7c",sun:"#9cc4ff",sunI:3,dir:[-.5,.55,-.66],hemiS:"#4f7fc0",hemiG:"#16303a",hemiI:1.5,env:1.3,fog:"#1b4a5c",fogD:.0042,cloud:"#3f6790",cloudD:"#0d1f40",cov:.42,water:"#0b4a5e",deep:"#041a2c",exp:1.45,bloom:.9,rays:0,sat:1.12,night:1},ruimte:{name:"Ruimte",space:1,planet:[.34,.3,-.86],top:"#7a3bd0",mid:"#d03a8a",hor:"#060818",sun:"#fff3e0",sunI:3.6,dir:[.62,.55,.56],hemiS:"#8fa0ff",hemiG:"#6a4a90",hemiI:1.15,env:1,fog:"#1a1440",fogD:.0011,cov:0,exp:1.15,bloom:.75,rays:0,sat:1.12},snoep:{name:"Snoepwereld",top:"#5aa8f0",mid:"#a9dcff",hor:"#ffe3ee",sun:"#fff0d8",sunI:3.5,dir:[-.6,.66,.44],hemiS:"#dff0ff",hemiG:"#f0a8b8",hemiI:.75,env:.7,fog:"#ffdcea",fogD:.003,cloud:"#ffffff",cloudD:"#ffb6d6",cov:.55,exp:.88,bloom:.28,rays:0,sat:1.12},zee:{name:"Onderwater",sea:1,top:"#8ff0ea",mid:"#1f9fc4",hor:"#0f6fa0",sun:"#fff6e6",sunI:3.3,dir:[-.34,.9,.28],hemiS:"#d4e8f0",hemiG:"#8a7a80",hemiI:1.25,env:.5,fog:"#1380ae",fogD:.0095,cov:0,exp:1.1,bloom:.5,rays:.5,sat:1.14}},Nv=`float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.07+3.1;a*=.5;}return s;}`;function ef(i,t,e){let n=new N(...t.dir).normalize(),s=new Gt(new On(50,48,32),new Ee({side:gn,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:Le(t.top)},b:{value:Le(t.mid)},c:{value:Le(t.hor)},s:{value:Le(t.sun)},d:{value:n},w:{value:Le(t.cloud)},e:{value:Le(t.cloudD)},cov:{value:t.cov},nt:{value:t.night?1:0},gr:{value:Le(t.hemiG).multiplyScalar(.5)},disc:{value:e?1:.25},md:{value:t.space?1:t.sea?2:0},pd:{value:new N(...t.planet||[0,1,0]).normalize()}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b,c,s,d,w,e,gr;uniform float cov,nt,disc,md;uniform vec3 pd;${Nv}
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
  col=mix(col,gr,smoothstep(0.,-.12,y));gl_FragColor=vec4(col,1.);}`})),r=new Gi;r.add(s);let a=new zs(e?1024:128,{type:En,generateMipmaps:!0,minFilter:si});return new us(.1,100,a).update(i,r),s.geometry.dispose(),s.material.dispose(),a}function Uv(){let t=document.createElement("canvas");t.width=512*4,t.height=512*2;let e=t.getContext("2d"),n=Ie(5),s=(d,p,l,h,u,x,m,g=1)=>{e.save(),e.translate(d,p),e.rotate(u);let v=e.createLinearGradient(0,-h,0,h);if(v.addColorStop(0,x),v.addColorStop(.5,m),v.addColorStop(.52,x),v.addColorStop(1,m),e.fillStyle=v,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(l*.25,-h*1.25,l*.75,-h,l,0),e.bezierCurveTo(l*.75,h,l*.25,h*1.25,0,0),e.fill(),g){e.strokeStyle="rgba(255,255,235,.35)",e.lineWidth=Math.max(1,h*.07),e.beginPath(),e.moveTo(0,0),e.lineTo(l*.95,0);for(let S=1;S<7;S++){let y=S/7.5*l,w=h*.62*Math.sin(S/7.5*Math.PI);e.moveTo(y,0),e.lineTo(y+l*.1,-w),e.moveTo(y,0),e.lineTo(y+l*.1,w)}e.stroke()}e.restore()},r=d=>`hsl(0,0%,${d}%)`,a=(d,p)=>{e.save(),e.translate(d%4*512,(d>>2)*512),e.beginPath(),e.rect(2,2,508,508),e.clip(),p(),e.restore()};a(0,()=>{for(let d=0;d<64;d++){let p=1-d/64,l=n()*It,h=p*512*.34,u=60+34*(1-p)+n()*8-8;s(512/2+Math.cos(l)*h*.9,512/2+Math.sin(l)*h*.9,512*(.15+n()*.05),512*.042,l+(n()-.5)*1.1,r(u),r(u-15),0)}}),a(1,()=>{e.strokeStyle=r(55),e.lineWidth=9,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.95,512/2),e.stroke();for(let d=0;d<27;d++){let p=d/27,l=512*(.05+p*.9),h=512*.45*Math.pow(Math.sin(Math.PI*(.12+p*.86)),.7)*(1-p*.25);for(let u of[-1,1])s(l,512/2,h,512*.02,u*(1.2-p*.5),r(92-n()*12),r(74),0)}}),a(2,()=>{s(0,512/2,512*.99,512*.36,0,r(93),r(76))}),a(3,()=>{for(let d=0;d<34;d++){let p=512*(.2+n()*.6),l=p+(p-512/2)*(.5+n()*.6),h=512*(.45+n()*.5),u=e.createLinearGradient(0,512,0,512-h);u.addColorStop(0,r(42)),u.addColorStop(1,r(96)),e.fillStyle=u,e.beginPath(),e.moveTo(p-9,512),e.quadraticCurveTo(p-3,512-h*.6,l,512-h),e.quadraticCurveTo(p+9,512-h*.5,p+10,512),e.fill()}}),a(4,()=>{e.fillStyle=r(86),e.beginPath(),e.moveTo(6,512/2),e.bezierCurveTo(512*.02,512*.02,512*.55,-512*.02,512*.97,512/2),e.bezierCurveTo(512*.55,512*1.02,512*.02,512*.98,6,512/2),e.fill(),e.globalCompositeOperation="destination-out";for(let d of[-1,1])for(let p=0;p<6;p++){let l=512*(.16+p*.125);e.beginPath(),e.moveTo(l+512*.03,512/2+d*512*.1),e.quadraticCurveTo(l+512*.11,512/2+d*512*.3,l+512*.2,512/2+d*512*.55),e.lineTo(l+512*.25,512/2+d*512*.55),e.quadraticCurveTo(l+512*.13,512/2+d*512*.28,l+512*.03,512/2+d*512*.1),e.fill()}e.globalCompositeOperation="source-over",e.strokeStyle="rgba(255,255,240,.5)",e.lineWidth=8,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.9,512/2),e.stroke(),e.lineWidth=3,e.beginPath();for(let d of[-1,1])for(let p=0;p<6;p++){let l=512*(.1+p*.125);e.moveTo(l,512/2),e.quadraticCurveTo(l+512*.06,512/2+d*512*.2,l+512*.13,512/2+d*512*.34)}e.stroke()}),a(5,()=>{for(let d=0;d<2;d++)for(let p=0;p<5;p++)s(512/2,512/2,512*(.46-d*.14),512*(.15-d*.04),p/5*It+d*.6-.3,r(97),r(80+d*8));e.fillStyle="#ffd23c",e.beginPath(),e.arc(512/2,512/2,512*.075,0,It),e.fill()}),a(6,()=>{e.strokeStyle=r(45),e.lineWidth=10,e.beginPath(),e.moveTo(0,512/2);for(let d=0;d<=20;d++)e.lineTo(d*512/20,512/2+Math.sin(d*1.1)*10);e.stroke();for(let d=0;d<26;d++)s(d/26*512,512/2,512*.14,512*.045,(d%2?1:-1)*(.8+n()*.6),r(90-n()*14),r(68),0)}),a(7,()=>{e.strokeStyle=r(80),e.lineWidth=12,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.97,512/2),e.stroke();for(let d=0;d<46;d++){let p=d/46,l=512*(.03+p*.94),h=512*.5*Math.pow(Math.sin(Math.PI*(.16+p*.8)),.6);for(let u of[-1,1])s(l,512/2,h,512*.013,u*(1.15-p*.6)+(n()-.5)*.08,r(95-n()*14),r(72),0)}});let o=e.getImageData(0,0,t.width,t.height),c=o.data;for(let d=0;d<c.length;d+=4)c[d+3]<8&&(c[d]=c[d+1]=c[d+2]=190,c[d+3]=0);let f=new qi(new Uint8Array(c.buffer),t.width,t.height);return f.colorSpace=pn,f.magFilter=nn,f.minFilter=si,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var vi=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}strip(t,e,n,s,r={}){let a=this.p.length/3,o=n%4/4,c=(n>>2)/2,f=Le(s),d=t.length,p=.004;return t.forEach((l,h)=>{let u=h/(d-1),x=r.side,m=r.nor?r.nor(l,u):[0,1,0];for(let g of[-1,1]){let v=e*(r.wf?r.wf(u):1)/2,S=(r.fold||0)*v,y=l[0]+x[0]*g*v,w=l[1]+x[1]*g*v-S,M=l[2]+x[2]*g*v;this.p.push(y,w,M),this.n.push(...m),this.u.push(o+p+u*(.25-2*p),c+2*p+(g*.5+.5)*(.5-4*p));let _=r.sh?r.sh(u,w):1;this.c.push(f.r*_,f.g*_,f.b*_)}h&&this.i.push(a+h*2-2,a+h*2-1,a+h*2,a+h*2-1,a+h*2+1,a+h*2)}),this}geo(){let t=new de,e=(n,s,r)=>t.setAttribute(n,new Ut(s,r));return e("position",this.p,3),e("normal",this.n,3),e("uv",this.u,2),e("color",this.c,3),t.setIndex(this.i),t}};function La(i,t,e,n,s,r,a,o,c,f){let d=Le(c);for(let p=0;p<a;p++){let l=1-2*(p+.5)/a*.86,h=p*2.39996+o(),u=Math.sqrt(Math.max(0,1-l*l)),x=[Math.cos(h)*u,l,Math.sin(h)*u],m=.74+o()*.26,g=[t+x[0]*s*m,e+x[1]*r*m,n+x[2]*s*m],v=new N(...x).addScaledVector(new N(o()-.5,o()-.5,o()-.5),1.1).normalize(),S=new N(o()-.5,o()-.5,o()-.5).cross(v).normalize(),y=v.clone().cross(S),w=f*(.8+o()*.5),M=.42+.58*fe(-1,.9,l)+(o()-.5)*.16,_=d.clone().offsetHSL((o()-.5)*.035,0,(o()-.5)*.03),b=new N(x[0],x[1]+.45,x[2]).normalize().toArray();i.strip([[g[0]-S.x*w/2,g[1]-S.y*w/2,g[2]-S.z*w/2],[g[0]+S.x*w/2,g[1]+S.y*w/2,g[2]+S.z*w/2]],w,0,_,{side:y.toArray(),nor:()=>b,sh:()=>M})}}var nc=(i,t,e,n,s=0,r=5,a=0)=>{let o=[];for(let c=0;c<=r;c++){let f=c/r;o.push([Math.cos(i)*(a+t*f*(1-.18*f)),s+e*Math.sin(f*1.7)-n*f*f,Math.sin(i)*(a+t*f*(1-.18*f))])}return o},ic=i=>(t,e)=>{let n=[Math.cos(i)*(.2+e*.5),1,Math.sin(i)*(.2+e*.5)],s=Math.hypot(...n);return n.map(r=>r/s)};function Fv(){let i=Ie(11),t={},e=(s,r,a,o=0)=>{let c=new wt,f=Ie(a);c.add(Wt([[0,-1,0],[o*.1,s*.35,.2],[o*.5,s*.7,-.2],[o,s,0]],r,10,9),"#8a7156","bark",[0,0,0],[0,0,0],1,(d,p)=>.55+.5*fe(0,s,p));for(let d=0;d<6;d++){let p=d/6*It+f();c.add(Wt([[Math.cos(p)*r*.5,2.7,Math.sin(p)*r*.5],[Math.cos(p)*r*1.5,.9,Math.sin(p)*r*1.5],[Math.cos(p)*r*3.1,-.5,Math.sin(p)*r*3.1]],r*.42,6,6),"#7c654c","bark",[0,0,0],[0,0,0],1,(l,h)=>.5+.3*fe(0,3,h))}for(let d=0;d<4;d++){let p=d/4*It+f()*1.5,l=s*(.66+f()*.2);c.add(Wt([[o*.5,l,0],[o*.6+Math.cos(p)*1.9,l+1.7,Math.sin(p)*1.9],[o+Math.cos(p)*3.4,l+2.5,Math.sin(p)*3.4]],r*.34,5,6),"#7c654c","bark")}return c.geos().bark};for(let s=0;s<3;s++){let r=[12,15.5,10][s],a=[1,-1.2,.6][s],o=new vi,c=["#4f9a34","#3b8a3f","#6fae37"][s];La(o,a,r+1,0,4.1,2.7,44,i,c,3);for(let f=0;f<5;f++){let d=f/5*It+s;La(o,a+Math.cos(d)*3.6,r-.7+i()*1.6,Math.sin(d)*3.6,2.7,1.9,19,i,c,2.6)}for(let f=0;f<7;f++){let d=i()*It,p=2+i()*3.6,l=a+Math.cos(d)*p,h=Math.sin(d)*p,u=3+i()*5;o.strip([0,1,2,3].map(x=>[l+Math.sin(x)*.15,r-.5-u*x/3,h]),.75,6,"#5f9b3c",{side:[Math.cos(d+1.5),0,Math.sin(d+1.5)],nor:()=>[Math.cos(d)*.8,.6,Math.sin(d)*.8],sh:()=>.75})}t["boom"+s]=[["bark",e(r,[.62,.8,.5][s],s+3,a)],["leaf",o.geo()]]}for(let s=0;s<2;s++){let r=[8.5,11][s],a=new wt,o=new vi,c=[1.6,-1.9][s];a.add(Wt([[0,-.6,0],[c*.15,r*.4,0],[c*.55,r*.75,0],[c,r,0]],.27,12,8),"#a58a66","bark",[0,0,0],[0,0,0],1,(f,d)=>(.7+.3*fe(0,r,d))*(Math.sin(d*9)>.5?.72:1));for(let f=0;f<4;f++)a.add(q(8),"#8a5a2c","bark",[c+Math.cos(f*1.6)*.36,r-.35,Math.sin(f*1.6)*.36],[0,0,0],.26);for(let f=0;f<13;f++){let d=f/13*It+f%2*.1,p=f%2;o.strip(nc(d,4.6+i(),p?2.3:1.1,p?3.1:4.1,r,6).map(l=>[l[0]+c,l[1],l[2]]),2.5,7,f%3?"#63a83a":"#83bd46",{side:[-Math.sin(d),0,Math.cos(d)],nor:ic(d),fold:.25,sh:l=>.62+l*.45})}t["palm"+s]=[["bark",a.geos().bark],["leaf",o.geo()]]}let n=new vi;for(let s=0;s<11;s++){let r=s/11*It+i()*.3;n.strip(nc(r,1.9+i()*.6,1.5,.9,0,5),.95,1,s%2?"#5aa83c":"#3f9138",{side:[-Math.sin(r),0,Math.cos(r)],nor:ic(r),fold:.18,sh:a=>.4+a*.7})}t.varen=[["leaf",n.geo()]],n=new vi;for(let s=0;s<9;s++){let r=s/9*It+i()*.4;n.strip(nc(r,2.2+i()*.9,2.7+i()*.6,1.1,0,6),1.05,2,s%3?"#55ad3f":"#8cc63f",{side:[-Math.sin(r),0,Math.cos(r)],nor:ic(r),fold:.3,sh:a=>.38+a*.7})}t.blad=[["leaf",n.geo()]],n=new vi;for(let s=0;s<8;s++){let r=s/8*It+i()*.5,a=.7+i()*1.1,o=nc(r,1.5,a,.35,0,3,.3);n.strip([o[1],o[2],o[3]].map((c,f)=>[c[0]*(1+f*.25),c[1],c[2]*(1+f*.25)]),1.5,4,s%2?"#2f9a55":"#46ab4c",{side:[-Math.sin(r),0,Math.cos(r)],nor:ic(r),fold:.12,sh:c=>.55+c*.5})}t.gaten=[["leaf",n.geo()]],n=new vi,La(n,0,.8,0,1.5,1.1,26,i,"#4c9a3a",1.5),t.struik=[["leaf",n.geo()]],n=new vi,La(n,0,.7,0,1.3,1,20,i,"#3f8f3a",1.35);for(let s=0;s<11;s++){let r=s*2.4,a=.35+.65*(s*.37%1),o=Math.sqrt(1-a*a*.7),c=Math.cos(r)*1.5*o,f=Math.sin(r)*1.5*o,d=.7+a*1.15,p=.34;n.strip([[c-Math.sin(r)*p,d,f+Math.cos(r)*p],[c+Math.sin(r)*p,d,f-Math.cos(r)*p]],p*2,5,"#ffffff",{side:[-Math.cos(r)*.6,.8,-Math.sin(r)*.6],nor:()=>[Math.cos(r)*.6,.7,Math.sin(r)*.6],sh:()=>1.15})}t.bloem=[["leaf",n.geo()]],n=new vi;for(let s=0;s<3;s++){let r=s/3*Math.PI,a=.55,o=n.p.length/3;for(let[c,f]of[[-a,0],[a,0],[-a,.72],[a,.72]]){n.p.push(Math.cos(r)*c,f-.04,Math.sin(r)*c),n.n.push(0,1,0);let d=Le("#6bb040"),p=f?1.1:.45;n.c.push(d.r*p,d.g*p,d.b*p),n.u.push(.75+.004+(c/a*.5+.5)*.242,f?.01:.49)}n.i.push(o,o+1,o+2,o+1,o+3,o+2)}return t.gras=[["leaf",n.geo()]],n=new vi,La(n,0,0,0,6.5,4.6,40,i,"#3f8a37",6.2),t.ver=[["leaf",n.geo()]],t}function Jd(i,t,e){let n=new Ge,s=t,r=Ie(77),a=Pa(),o=[],c=[],f=new N(...s.dir).normalize(),d=C=>{C.vertexShader=`varying vec3 vW;varying vec3 vWN;
`+C.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vW=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);`),C.fragmentShader=`varying vec3 vW;varying vec3 vWN;uniform sampler2D uN;
`+C.fragmentShader,C.uniforms.uN={value:a.noise}},p=Uv(),l=tc(new ve({map:p,vertexColors:!0,side:_e,alphaTest:.42,roughness:.62,envMapIntensity:.8}),.035,!1);l.alphaToCoverage=!0;let h=l.onBeforeCompile;l.onBeforeCompile=C=>{h(C),C.uniforms.uSun={value:f},C.uniforms.uSC={value:Le(s.sun).multiplyScalar(s.sunI*.075)},C.fragmentShader=`uniform vec3 uSun,uSC;
`+C.fragmentShader.replace("#include <normal_fragment_begin>",re.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - 1\.0/,"1.0")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  {vec3 vs=normalize((viewMatrix*vec4(uSun,0.)).xyz);float bk=pow(max(dot(normalize(vViewPosition),-vs),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*uSC*(.35+bk*3.2);}`)},l.customProgramCacheKey=()=>"leaf";let u=new ve({vertexColors:!0,roughness:.95});u.onBeforeCompile=C=>{d(C),C.fragmentShader=C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float bn=texture2D(uN,vec2((vW.x+vW.z)*.42,vW.y*.07)).r;float ms=smoothstep(.42,.62,texture2D(uN,vW.xz*.05+vW.y*.06).r+max(vWN.y,0.)*.35);diffuseColor.rgb*=.5+bn*.95;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.19,.035)*(.5+bn),ms*.75);`)},u.customProgramCacheKey=()=>"bark";let x=new ve({vertexColors:!0,roughness:.9});x.onBeforeCompile=C=>{d(C),C.fragmentShader=C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec3 an=abs(vWN);vec2 su=an.y>.7?vW.xz:(an.x>an.z?vW.zy:vW.xy);vec2 gq=su/vec2(2.3,1.15);gq.x+=step(1.,mod(gq.y,2.))*.5;vec2 gf=abs(fract(gq)-.5);float jt=smoothstep(.5,.455,gf.x)*smoothstep(.5,.42,gf.y);
  float n1=texture2D(uN,su*.11).r,n2=texture2D(uN,su*.5).r,id=fract(sin(dot(floor(gq),vec2(12.9,78.2)))*437.5);diffuseColor.rgb*=(.62+.5*n2)*(.84+id*.3)*mix(.42,1.,jt);
  float ms=smoothstep(.40,.66,n1*.9+max(vWN.y,0.)*.34+(1.-jt)*.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.20,.035)*(.55+n2*.9),ms*.85);`)},x.customProgramCacheKey=()=>"stone";let m={leaf:l,bark:u,stone:x,matte:Ze.matte,glow:Ze.glow,paint:Ze.paint,metal:Ze.metal,flat:Ze.flat},g={},v=(C,U,D,V,z=1,J=0,$=null,K=1)=>(g[C]=g[C]||[]).push([U,D,V,z,J,$,K]),S=(C,U,D={})=>{let V={},z=D.cell||95;for(let k of g[C]||[]){let Y=Math.floor(k[0]/z)+"_"+Math.floor(k[2]/z);(V[Y]=V[Y]||[]).push(k)}let J=new jt,$=new we,K=new N(0,1,0),nt=new zt;for(let k of Object.values(V))for(let[Y,X]of U){let O=new sn(X,m[Y],k.length);k.forEach((H,st)=>{J.compose(new N(H[0],H[1],H[2]),$.setFromAxisAngle(K,H[4]),new N(H[3],H[3]*H[6],H[3])),O.setMatrixAt(st,J),(Y!=="bark"||D.tint)&&O.setColorAt(st,nt.set(H[5]||"#fff"))}),O.castShadow=D.cast!==!1,O.receiveShadow=D.recv!==!1,O.computeBoundingSphere(),n.add(O)}},y=(C,U)=>{let D=i.pos(C,U);return D.y=i.height(D.x,D.z),D};{let C=i.G+1,U=new Float32Array(C*C*3),D=new Float32Array(C*C*3),V=[],z=Le("#4f8a2c"),J=Le("#7fae3c"),$=Le("#8b5f38"),K=Le("#2f6128"),nt=Le("#8f8a78"),k=Le("#d8bf86"),Y=new zt,X=(lt,it)=>i.h[me(it,0,C-1)*C+me(lt,0,C-1)];for(let lt=0;lt<C;lt++)for(let it=0;it<C;it++){let gt=lt*C+it,Bt=i.ox+it*i.cell,Rt=i.oz+lt*i.cell,oe=i.h[gt];U[gt*3]=Bt,U[gt*3+1]=oe,U[gt*3+2]=Rt;let se=Math.abs(i.dist[gt]),Xe=Math.hypot(X(it+1,lt)-X(it-1,lt),X(it,lt+1)-X(it,lt-1))/(2*i.cell);Y.copy(z).lerp(J,ze(Bt*.05,Rt*.05,3)*1.1),Y.lerp(K,fe(20,60,se)*.55),Y.lerp($,.85*(1-fe(i.hw+.5,i.hw+3.6+gs(Bt*.2,Rt*.2)*3,se))),Y.lerp(nt,fe(.75,1.35,Xe)),Y.lerp(k,1-fe(.5,1.9,oe)),oe<0&&Y.multiplyScalar(Vt(1,.35,fe(0,-3,oe))),D[gt*3]=Y.r,D[gt*3+1]=Y.g,D[gt*3+2]=Y.b,it<C-1&&lt<C-1&&V.push(gt,gt+C,gt+1,gt+1,gt+C,gt+C+1)}let O=new de;O.setAttribute("position",new Be(U,3)),O.setAttribute("color",new Be(D,3)),O.setIndex(V),O.computeVertexNormals();let H=new ve({vertexColors:!0,roughness:.97,envMapIntensity:.7});H.onBeforeCompile=lt=>{d(lt),lt.fragmentShader=lt.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float st=smoothstep(.75,.5,vWN.y);float la=texture2D(uN,vec2((vW.x+vW.z)*.004,vW.y*.075)).r;float vi=smoothstep(.5,.62,texture2D(uN,vec2((vW.x+vW.z)*.05,vW.y*.012)).r)*st;vec2 cu=vec2(vW.x*.7+vW.z*.7,vW.y);float na=texture2D(uN,vW.xz*.021).r,nb=mix(texture2D(uN,vW.xz*.17).r,texture2D(uN,cu*vec2(.05,.11)).r,st),nc=mix(texture2D(uN,vW.xz*.9).r,texture2D(uN,cu*.35).r,st);
   diffuseColor.rgb*=(.55+nb*.8)*(.62+nc*.72)*(.8+na*.42);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,1.08,.6),smoothstep(.5,.75,na)*(1.-st)*.6);diffuseColor.rgb*=mix(1.,.45+la*1.05,st);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.17,.03)*(.5+nc),vi*.9);`)};let st=new Gt(O,H);st.receiveShadow=!0,n.add(st)}{let C=xn(1024,1024,(O,H,st)=>{let lt=Ie(3);O.fillStyle="#b67a4c",O.fillRect(0,0,H,st);for(let Bt=0;Bt<5200;Bt++){let Rt=lt()*H,oe=lt()*st,se=1+lt()*lt()*16;O.fillStyle=`rgba(${lt()>.5?"90,48,24":"226,172,118"},${.05+lt()*.1})`;for(let Xe of[-st,0,st])O.beginPath(),O.ellipse(Rt,oe+Xe,se*.8,se*1.6,0,0,It),O.fill()}for(let Bt of[.31,.43,.57,.69]){let Rt=O.createLinearGradient((Bt-.045)*H,0,(Bt+.045)*H,0);Rt.addColorStop(0,"rgba(84,44,24,0)"),Rt.addColorStop(.5,"rgba(84,44,24,.34)"),Rt.addColorStop(1,"rgba(84,44,24,0)"),O.fillStyle=Rt,O.fillRect((Bt-.045)*H,0,.09*H,st)}for(let Bt=0;Bt<420;Bt++){let Rt=lt()*H,oe=lt()*st,se=1.5+lt()*3.5;O.fillStyle=`rgba(${lt()>.4?"235,205,165":"110,74,48"},.55)`,O.beginPath(),O.arc(Rt,oe,se,0,It),O.fill(),O.fillStyle="rgba(50,24,12,.25)",O.beginPath(),O.arc(Rt+1.5,oe+2,se,0,It),O.fill(),O.fillStyle="rgba(236,208,170,.6)",O.beginPath(),O.arc(Rt,oe,se*.8,0,It),O.fill()}let it=H*.068,gt=16;for(let Bt of[0,1])for(let Rt=0;Rt<gt;Rt++){let oe=Rt*st/gt,se=Bt?H-it:0;O.fillStyle="#5a3a22",O.fillRect(se,oe,it,st/gt),O.fillStyle=Rt%2?"#f6ead0":"#12a391",O.beginPath(),O.roundRect(se+4,oe+4,it-8,st/gt-8,12),O.fill(),O.fillStyle="rgba(255,255,255,.28)",O.beginPath(),O.roundRect(se+8,oe+7,it-20,9,5),O.fill(),O.fillStyle="rgba(0,0,0,.16)",O.beginPath(),O.roundRect(se+6,oe+st/gt-15,it-12,9,5),O.fill()}for(let Bt of[0,1]){let Rt=O.createLinearGradient(Bt?H-it:it,0,Bt?H-it*1.9:it*1.9,0);Rt.addColorStop(0,"rgba(50,26,12,.5)"),Rt.addColorStop(1,"rgba(50,26,12,0)"),O.fillStyle=Rt,O.fillRect(Bt?H-it*1.9:it,0,it*.9,st)}}),U=[[-2,-1.3,0],[-1.05,0,0],[-.9,.17,.01],[-.12,.15,.066],[0,.02,.072],[2.6,.045,.25],[null,.06,.5]],D=[];for(let[O,H,st]of U)D.push(O===null?[0,H,.5]:[-i.hw+O,H,st]);for(let O=U.length-2;O>=0;O--)D.push([-D[O][0],D[O][1],1-D[O][2]]);let V=[],z=[],J=[],$=i.n,K=D.length,nt=Math.round(i.L/15);for(let O=0;O<=$;O++){let H=i.pos(O*i.ds,0),st=i.py[O%$];for(let[lt,it,gt]of D)V.push(H.x-H.tz*lt,st+it,H.z+H.tx*lt),z.push(gt,O/$*nt);if(O<$&&!i.bridge[O])for(let lt=0;lt<K-1;lt++){let it=O*K+lt;J.push(it,it+1,it+K,it+1,it+K+1,it+K)}}let k=new de;k.setAttribute("position",new Ut(V,3)),k.setAttribute("uv",new Ut(z,2)),k.setIndex(J),k.computeVertexNormals();let Y=a.normal.clone();Y.repeat.set(4,nt*4),Y.needsUpdate=!0;let X=new Gt(k,new ve({map:C,normalMap:Y,normalScale:new bt(.7,.7),roughness:.86,side:_e}));X.receiveShadow=!0,n.add(X)}{let C=new wt,U=new wt,D=[],V=Ie(9),z=["#a8774a","#96683f","#b58553","#8b5f3a"];for(let $=0;$<i.n;$++)if(i.bridge[$]){D.push($);for(let K=0;K<2;K++){let nt=($+K*.5)*i.ds,k=i.pos(nt,0),Y=i.at(i.py,nt),X=Math.atan2(k.tx,k.tz);U.add(Ht(i.hw*2+1.3,.2,.92,.04,1),z[V()*4|0],"matte",[k.x,Y-.06+V()*.03,k.z],[0,X+(V()-.5)*.025,0],1,(O,H,st,lt)=>.75+lt*.25)}}let J=[];for(let $ of D){if($%3)continue;let K=$*i.ds,nt=i.py[$],k=i.pos(K,0),Y=Math.atan2(k.tx,k.tz);C.add(dt(.2,.24,i.hw*2+1.4,8),"#6e4a2c","matte",[k.x,nt-.32,k.z],[0,Y,Math.PI/2]);for(let X of[-1,1]){let O=i.pos(K,X*(i.hw+.45)),H=Math.min(i.height(O.x,O.z),nt)-1,st=nt+1.25-H;C.add(dt(.17,.22,st,8),"#7b5433","matte",[O.x,H+st/2,O.z]),C.add(Pe(.3,.28,8),"#12a391","matte",[O.x,nt+1.38,O.z]),J.push([X,$,O.x,nt,O.z]),$%9===0&&(C.add(Ht(.36,.44,.36,.06,1),s.night?"#ffb648":"#ffd98a",s.night?"glow":"paint",[O.x,nt+1.75,O.z]),C.add(Pe(.36,.26,6),"#5a3a22","matte",[O.x,nt+2.1,O.z]))}}for(let $ of[-1,1]){let K=J.filter(nt=>nt[0]===$);for(let nt=0;nt<K.length-1;nt++){if(K[nt+1][1]-K[nt][1]>4)continue;let k=K[nt],Y=K[nt+1];for(let X of[1.05,.55])C.add(Wt([0,.25,.5,.75,1].map(O=>[Vt(k[2],Y[2],O),Vt(k[3],Y[3],O)+X-Math.sin(O*Math.PI)*.22,Vt(k[4],Y[4],O)]),.055,6,5),"#e0c184","matte")}}n.add(C.mesh(),U.mesh())}{let C=i.G+1,U=new Uint8Array(C*C*4);for(let $=0;$<C*C;$++)U[$*4]=me(-i.h[$]/5*255,0,255),U[$*4+3]=255;let D=Ql(U,C);D.wrapS=D.wrapT=In;let V=new ve({color:"#fff",roughness:.07,metalness:0,transparent:!0,envMapIntensity:1.5,normalMap:a.normal,normalScale:new bt(.35,.35)}),z=i.def.fall;V.onBeforeCompile=$=>{$.uniforms.uT=Me,$.uniforms.uD={value:D},$.uniforms.uO={value:new Re(i.ox,i.oz,i.size,0)},$.uniforms.uA={value:Le(s.water)},$.uniforms.uB={value:Le(s.deep)},$.uniforms.uF={value:new N(...z.slice(0,3))},$.uniforms.uN={value:a.noise},$.vertexShader=`varying vec3 vW;
`+$.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),$.fragmentShader=`varying vec3 vW;uniform float uT;uniform sampler2D uD,uN;uniform vec4 uO;uniform vec3 uA,uB,uF;
`+$.fragmentShader.replace("#include <normal_fragment_maps>","vec3 w1=texture2D(normalMap,vW.xz*.045+uT*vec2(.012,.018)).xyz*2.-1.,w2=texture2D(normalMap,vW.zx*.11+uT*vec2(-.02,.013)).xyz*2.-1.;vec3 wv=normalize(vec3((w1.xy+w2.xy)*.2,1.)).xzy;normal=normalize((viewMatrix*vec4(wv,0.)).xyz);").replace("#include <color_fragment>",`float dp=texture2D(uD,(vW.xz-uO.xy)/uO.z).r*5.;vec2 wb=(texture2D(uN,vW.xz*.05+uT*.015).rg-.5);float fn=texture2D(uN,vW.xz*.16+wb*.5+uT*vec2(.02,-.015)).r;
    float cau=pow(1.-abs(texture2D(uN,vW.xz*.09+wb+uT*.02).r-.5)*2.,9.);diffuseColor.rgb=mix(uA*1.5+vec3(.05,.07,.04),uB,smoothstep(.2,3.4,dp));diffuseColor.rgb+=cau*.16*(1.-smoothstep(.3,3.,dp));
    float sh=smoothstep(.55+.25*sin(uT*.9+vW.x*.2),.0,dp-fn*.35);float fd=length((vW.xz-uF.xy)*vec2(.62,1.));float ff=smoothstep(17.,2.,fd+fn*13.-3.)+smoothstep(.55,.9,sin(fd*.9-uT*3.2)*.5+.5)*smoothstep(30.,8.,fd)*smoothstep(.35,.6,fn)*.6;
    float fo=clamp(sh*.85+ff,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),fo);diffuseColor.a=mix(smoothstep(-.02,.9,dp)*.5+.44,1.,max(fo,smoothstep(.8,2.6,dp)));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.8,fo);")};let J=new Gt(new Ue(i.size*.98,i.size*.98).rotateX(-Math.PI/2),V);J.position.set(i.cx,0,i.cz),J.receiveShadow=!0,J.renderOrder=1,n.add(J)}{let[C,U,D,V]=i.def.fall,z=new Ue(D*2,1,24,30),J=z.attributes.position,$=z.attributes.uv;for(let H=0;H<J.count;H++){let st=1-$.getY(H),lt=J.getX(H),it=Math.sqrt(st);J.setXYZ(H,lt*(1+st*.12)+Math.sin(lt*.9)*.3,Vt(V+2.2,-.4,Math.max(0,st*1.1-.1)),st<.1?Vt(9,1,st/.1):-it*6-Math.cos(lt*.55)*1.1+1.5)}z.computeVertexNormals();let K=new Ee({transparent:!0,side:_e,depthWrite:!1,fog:!1,uniforms:{uT:Me,uN:{value:a.noise},a:{value:Le(s.water).lerp(Le("#dff6f5"),s.night?.25:.45)},l:{value:s.night?.42:1},su:{value:Le(s.sun)}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uT,l;uniform sampler2D uN;uniform vec3 a,su;void main(){float t=1.-v.y;float y=sqrt(t+.02)*2.2-uT*.62;float n=texture2D(uN,vec2(v.x*2.6,y*.34)).r,k=texture2D(uN,vec2(v.x*6.,y*.55+.3)).r,q=texture2D(uN,vec2(v.x*1.1,y*.12)).r;
   float f=smoothstep(.34,.72,n*.55+k*.5+t*.16);vec3 c=mix(a*.62,mix(vec3(1.),su,.18),f);float e=smoothstep(0.,.09,v.x+n*.07-.04)*smoothstep(0.,.09,1.-v.x+k*.07-.04);gl_FragColor=vec4(c*l,e*(.72+.28*f)*smoothstep(0.,.05,t+.02)*(.82+.3*q));}`}),nt=new Gt(z,K);nt.position.set(C,0,U-1.5),nt.renderOrder=2,n.add(nt);let k=26,Y=new Ue(1,1),X=new sn(Y,new Ee({transparent:!0,depthWrite:!1,uniforms:{uT:Me,l:{value:s.night?.3:.95}},vertexShader:"uniform float uT;varying vec2 v;varying float al;void main(){v=uv-.5;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);float ph=fract(uT*.16+o.x*.37+o.z*.71);al=sin(ph*3.1416);o.y+=ph*9.;o.z-=ph*5.;vec4 q=modelViewMatrix*o;q.xy+=position.xy*(7.+ph*13.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float al;uniform float l;void main(){float d=smoothstep(.5,.0,length(v));gl_FragColor=vec4(vec3(l),d*d*al*.3);}"}),k),O=new jt;for(let H=0;H<k;H++)X.setMatrixAt(H,O.makeTranslation(C+(H/k-.5)*D*2.3,0,U-8-r()*4));X.frustumCulled=!1,X.renderOrder=3,n.add(X);for(let H=0;H<58;H++){let st=H<30,lt=st?C+(r()<.5?-1:1)*(D+1+r()*9):Vt(70,232,r()),it=st?U-6+r()*6:U-3+r()*4,gt=st?-1+r()*V*.9:i.height(lt,it)-2;v("rots"+H%3,lt,gt,it,2.3+r()*3.6,r()*6,xs(r,["#9a927e","#857f70","#aaa08a"]),1.2)}for(let H=0;H<12;H++)v("rots"+H%3,C+(r()-.5)*D*2.4,-.6,U-9-r()*9,1.1+r()*1.9,r()*6,"#7f7a6c")}let w=(C,U,D)=>i.dst(C,U)>=0?!0:Math.hypot(C-i.def.temple[0],U-i.def.temple[1])>D,M=(C,U,D)=>i.height(C,U)>.9&&Math.hypot(C-i.def.temple[0],U-i.def.temple[1])>D&&!(Math.abs(C-i.def.fall[0])<20&&U>225)&&Math.hypot(C-15,U-36)>0,_=C=>{let U=i.wrap(C)/i.L;return U>i.def.log[0]-.006&&U<i.def.log[1]+.006},b=C=>i.wrap(C+45)<75,R=["#ffffff","#e6ffd0","#d2f0c8","#fff3c4","#c8e8d8"],E=["#ff4f86","#ff8a2b","#ffd23c","#c65bff","#ff5d4a"];{let C=Fv(),U=0,D=0,V=[];for(;D<330&&U++<9e3;){let z=r()*i.L,J=r()<.5?-1:1,$=J*(i.hw+9+Math.pow(r(),1.5)*48),K=y(z,$),nt=Math.abs(i.dst(K.x,K.z));if(nt<i.hw+8||!M(K.x,K.z,37)||b(z)&&nt<i.hw+15||V.some(Y=>(Y[0]-K.x)**2+(Y[1]-K.z)**2<30))continue;V.push([K.x,K.z]);let k=r()<.25;v(k?"palm"+(r()*2|0):"boom"+(r()*3|0),K.x,K.y-.3,K.z,.8+r()*.55,r()*6.3,xs(r,R),.9+r()*.3),D++}for(let z=0;z<1500;z++){let J=r()*It,$=60+r()*260,K=i.cx+Math.cos(J)*$,nt=i.cz+Math.sin(J)*$;i.dst(K,nt)<44||!M(K,nt,20)||Math.abs(K-i.cx)>i.size/2-8||Math.abs(nt-i.cz)>i.size/2-8||v("ver",K,i.height(K,nt)+3.6+r()*2.5,nt,.8+r()*.65,r()*6,xs(r,R))}for(let z=0;z<2300;z++){let J=r()*i.L,$=r()<.5?-1:1,K=r()<.62,nt=$*(i.hw+(K?6.3+r()*3:7+r()*26)),k=y(J,nt),Y=Math.abs(i.dst(k.x,k.z));if(Y<i.hw+5.9||!M(k.x,k.z,25)||_(J)&&Y<16||b(J)&&Y<i.hw+12)continue;let X=r(),O=X<.34?"varen":X<.56?"blad":X<.72?"gaten":X<.86?"struik":"bloem";v(O,k.x,k.y-.12,k.z,.75+r()*.7,r()*6.3,O==="bloem"?xs(r,E):xs(r,R))}for(let z=0;z<5200;z++){let J=r()*i.L,$=r()<.5?-1:1,K=$*(i.hw+1.5+Math.pow(r(),1.4)*13),nt=y(J,K);Math.abs(i.dst(nt.x,nt.z))<i.hw+.9||!M(nt.x,nt.z,23)||v("gras",nt.x,nt.y-.05,nt.z,.6+r()*.8,r()*3,xs(r,R))}for(let z in C)S(z,C[z],{cast:z!=="gras"&&z!=="ver",cell:z==="ver"?160:95});for(let z=0;z<90;z++){let J=r()*i.L,$=r()<.5?-1:1,K=y(J,$*(i.hw+6.5+r()*9));!M(K.x,K.z,26)||Math.abs(i.dst(K.x,K.z))<i.hw+6||b(J)||v("rots"+z%3,K.x,K.y,K.z,.6+r()*1.3,r()*6,xs(r,["#9a927e","#857f70","#aaa08a"]))}}for(let C=0;C<3;C++){let U=new wt;U.add(ji(C+1,2),"#fff","bark",[0,0,0],[0,0,0],1,(D,V)=>.7+.3*fe(-.6,.7,V)),S("rots"+C,[["bark",U.geos().bark]],{tint:!0})}let P=(C,...U)=>C.add(U[0],U[1],"stone",U[2],U[3],U[4]),B=C=>{let U=C.geos(),D=new Ge;for(let V in U){let z=new Gt(U[V],m[V]);z.castShadow=V!=="glow",z.receiveShadow=V!=="glow",D.add(z)}return D};{let C=new wt,[U,D]=i.def.temple,V=5,z="#cdbb96";for(let $=0;$<7;$++){let K=42-$*5;P(C,Ht(K,3.3,K,.18,1),z,[U,V+$*3.15+.4,D]),P(C,Ht(K+.9,.55,K+.9,.12,1),"#dccaa4",[U,V+$*3.15+2,D])}for(let $=0;$<4;$++){let K=$*Math.PI/2,nt=Math.cos(K),k=Math.sin(K);for(let Y=0;Y<30;Y++){let X=Y/29,O=Vt(23.2,6.4,X);P(C,Ht(nt?1.1:6.4,.95,nt?6.4:1.1,.05,1),"#d8c69f",[U+nt*O,V-.7+X*22.3,D+k*O])}for(let Y of[-1,1])P(C,Ht(18.6*Math.SQRT2*1,1.2,1.1,.1,1),"#e2d0a8",[U+nt*14.6-k*Y*3.8,V+11.2,D+k*14.6+nt*Y*3.8],[0,-K,-.925],1)}let J=V+22.1;for(let[$,K]of[[-4,-4],[4,-4],[-4,4],[4,4]])P(C,Ht(2.6,5,2.6,.1,1),"#d8c69f",[U+$,J+2.4,D+K]);P(C,Ht(12,1.6,12,.15,1),"#dccaa4",[U,J+5.6,D]),P(C,Ht(8.5,1.6,8.5,.15,1),"#cdbb96",[U,J+7.1,D]),C.add(q(20),s.night?"#39ffd0":"#ffcf3c",s.night?"glow":"paint",[U,J+3.1,D],[0,0,0],1.9),Zd(C,U,J+7.9,D,2.1,-Math.PI/2,s),n.add(B(C))}{let C=new wt;for(let K of i.def.arches){let nt=K*i.L,k=i.pos(nt,0),Y=i.at(i.py,nt),X=Math.atan2(k.tx,k.tz),O=(H,st,lt=0)=>{let it=i.pos(nt+lt,H);return[it.x,Y+st,it.z]};for(let H of[-1,1]){let st=H*(i.hw+2.4);for(let lt=0;lt<5;lt++)P(C,Ht(3.2-lt%2*.25,2.1,3-lt%2*.25,.14,1),lt%2?"#c9b78f":"#d8c69f",O(st,-.9+lt*2.05),[0,X+(lt%2?.03:-.02),0])}P(C,Ht(i.hw*2+10.5,1.9,3.4,.18,1),"#dccaa4",O(0,10.3),[0,X,0]),P(C,Ht(i.hw*2+6,1.3,2.8,.15,1),"#cdbb96",O(0,11.8),[0,X,0]),P(C,Ht(5.2,3.4,3.9,.2,1),"#dccaa4",O(0,10.9),[0,X,0]);for(let H of[-1,1]){let st=i.pos(nt-2.05,H*1.15);C.add(q(14),"#12a391","paint",[st.x,Y+11.5,st.z],[0,0,0],.62);let lt=i.pos(nt-2.55,H*1.15);C.add(q(10),s.night?"#eaffff":"#fff3c4",s.night?"glow":"paint",[lt.x,Y+11.5,lt.z],[0,0,0],.3)}}for(let[K,nt]of[[.2,1],[.25,-1],[.44,-1],[.488,1],[.985,-1],[.985,1]]){let k=K*i.L,Y=y(k,nt*(i.hw+8.6)),X=i.pos(k,0);P(C,Ht(5,2,5,.15,1),"#cdbb96",[Y.x,Y.y+.5,Y.z],[0,.2,0]),Zd(C,Y.x,Y.y+1.5,Y.z,1.75,Math.atan2(X.x-Y.x,X.z-Y.z),s)}n.add(B(C));let[U,D]=i.def.log.map(K=>K*i.L),V=26,z=Math.round((D-U)/2),J=(K,nt)=>{let k=[],Y=[],X=[];for(let H=0;H<=z;H++){let st=Vt(U,D,H/z),lt=i.at(i.py,st);for(let it=0;it<=V;it++){let gt=Vt(-.42,Math.PI+.42,it/V),Bt=H===0||H===z?ze(it*.9+H,3)*2.6-1.3:0,Rt=K*(1+.1*(ze(it*.55,H*.12+(nt?9:0))-.5)+(nt?0:.05*Math.sin(it*2.1))),oe=i.pos(st+Bt,Math.cos(gt)*Rt);k.push(oe.x,lt+Math.sin(gt)*Rt*.94,oe.z);let se=Le(nt?"#6b4426":"#8a6a48"),Xe=nt?.5+.25*gs(it,H*.3):.95;if(Y.push(se.r*Xe,se.g*Xe,se.b*Xe),H<z&&it<V){let Se=H*(V+1)+it;X.push(Se,Se+V+1,Se+1,Se+1,Se+V+1,Se+V+2)}}}let O=new de;return O.setAttribute("position",new Ut(k,3)),O.setAttribute("color",new Ut(Y,3)),O.setIndex(X),O.computeVertexNormals(),O},$=u.clone();$.side=_e,$.onBeforeCompile=u.onBeforeCompile,$.customProgramCacheKey=()=>"bark2";for(let[K,nt]of[[10.2,1],[11.7,0]]){let k=new Gt(J(K,nt),$);k.castShadow=k.receiveShadow=!0,n.add(k)}{let K=new wt;for(let k of[U,D])for(let Y=0;Y<22;Y++){let X=Vt(-.3,Math.PI+.3,Y/21),O=i.pos(k,Math.cos(X)*10.95);K.add(q(8),"#a98258","bark",[O.x,i.at(i.py,k)+Math.sin(X)*10.95*.94,O.z],[0,0,0],[1.1,1.1,1.1])}let nt=Ie(4);for(let k=0;k<34;k++){let Y=Vt(U+2,D-2,nt()),X=nt()<.5?-1:1,O=.05+nt()*.75,H=9.5,st=X*Math.cos(O)*H,lt=i.pos(Y,st),it=i.at(i.py,Y)+Math.sin(O)*H*.94,gt=.35+nt()*.5,Bt=xs(nt,["#36f0d0","#ff7ad0","#ffd34a"]);K.add(new On(1,14,8,0,It,0,1.5),Bt,"glow",[lt.x,it,lt.z],[0,0,0],[gt,gt*.7,gt],(Rt,oe,se,Xe)=>.5+.5*Xe),K.add(dt(gt*.22,gt*.3,gt*1.1,8),"#fff0d8","bark",[lt.x,it-gt*.4,lt.z])}n.add(B(K))}}{let C=new wt,U=i.py[0],D=i.pos(0,0),V=Math.atan2(D.tx,D.tz);for(let X of[-1,1]){let O=i.pos(0,X*(i.hw+2.1));for(let st=0;st<4;st++){let lt=[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]][st];C.add(dt(.26,.28,11.5,10),st%2?"#d9b75a":"#c8a347","paint",[O.x+lt[0],U+4.9,O.z+lt[1]],[0,0,0],1,(it,gt)=>Math.abs(((gt-U)%1.5+1.5)%1.5)<.1?.55:1)}for(let st of[1.5,5,8.4])C.add(Qt(.95,.13,16),"#e9d6a0","matte",[O.x,U+st,O.z],[Math.PI/2,0,0]);let H=i.pos(0,X*(i.hw+2.1));C.add(Pe(2.1,2,9),"#4f9a34","matte",[H.x,U+11.5,H.z]),C.add(Pe(1.5,1.6,9),"#7fbf45","matte",[H.x,U+12.6,H.z])}for(let X of[7.1,9.7])C.add(dt(.22,.22,i.hw*2+5,10),"#d9b75a","paint",[D.x,U+X,D.z],[0,V,Math.PI/2]);let z=[];for(let X of[-1,1])for(let O=0;O<2;O++){for(let H=0;H<3;H++){let st=-24+O*-0+(O?44:0),lt=i.pos(st,X*(i.hw+8+H*1.9)),it=i.at(i.py,st)-.4,gt=Math.atan2(i.at(i.tx,st),i.at(i.tz,st));C.add(Ht(1.9,1+H*.9,17,.08,1),H%2?"#a8774a":"#bb8855","matte",[lt.x,it+(1+H*.9)/2,lt.z],[0,gt,0]);for(let Bt=0;Bt<9;Bt++){if(r()<.14)continue;let Rt=i.pos(st-7.4+Bt*1.85,X*(i.hw+8+H*1.9));z.push([Rt.x,it+1+H*.9,Rt.z,Math.atan2(-X*-Rt.tz*-1,-X*Rt.tx),r()])}}for(let H of[-8.3,8.3]){let st=-24+(O?44:0),lt=i.pos(st+H,X*(i.hw+12.9));C.add(dt(.2,.2,8,8),"#d9b75a","paint",[lt.x,U+3.8,lt.z]);let it=i.pos(st+H,X*(i.hw+7));C.add(dt(.2,.2,6.4,8),"#d9b75a","paint",[it.x,U+3,it.z])}{let H=-24+(O?44:0);for(let st=0;st<9;st++){let lt=i.pos(H-8+st*2,X*(i.hw+10)),it=Math.atan2(i.at(i.tx,H),i.at(i.tz,H));C.add(Ht(7.4,.16,2.02,.05,1),st%2?"#fff3da":["#ff6a4d","#12a391"][O],"matte",[lt.x,U+7,lt.z],[0,it,X*-.24])}}}n.add(C.mesh());let J=xn(2048,360,(X,O,H)=>{let st=X.createLinearGradient(0,0,0,H);st.addColorStop(0,"#ff7d4d"),st.addColorStop(1,"#e8432f"),X.fillStyle=st,X.fillRect(0,0,O,H),X.fillStyle="#fff3da";for(let lt=0;lt<32;lt++)for(let it=0;it<2;it++)(lt+it)%2&&(X.fillRect(lt*O/32,it*22,O/32,22),X.fillRect(lt*O/32,H-44+it*22,O/32,22));X.font="700 232px Fredoka,sans-serif",X.textAlign="center",X.textBaseline="middle",X.lineJoin="round",X.lineWidth=34,X.strokeStyle="#5a1f2a",X.strokeText("TOETERTOER",O/2,H/2+8),X.fillStyle="#ffe15a",X.fillText("TOETERTOER",O/2,H/2+8)});J.wrapS=J.wrapT=In;for(let X of[0,1]){let O=new Gt(new Ue(i.hw*2+3,2.6,20,1),new ve({map:J,roughness:.8})),H=O.geometry.attributes.position;for(let lt=0;lt<H.count;lt++)H.setZ(lt,Math.cos(H.getX(lt)*1.3)*.1);let st=i.pos(X?.32:-.32,0);O.position.set(st.x,U+8.4,st.z),O.rotation.y=V+(X?0:Math.PI),O.castShadow=!X,n.add(O)}{let X=xn(512,64,(H,st,lt)=>{for(let it=0;it<16;it++)for(let gt=0;gt<2;gt++)H.fillStyle=(it+gt)%2?"#2a1c18":"#fff6e4",H.fillRect(it*32,gt*32,32,32)}),O=new Gt(new Ue(i.hw*2,1.9).rotateX(-Math.PI/2),new ve({map:X,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));O.position.set(D.x,U+.085,D.z),O.rotation.y=V,O.receiveShadow=!0,n.add(O)}let $=new wt;$.add(new Wn(.42,.5,3,9),"#ffffff","matte",[0,.62,0]),$.add(q(7),"#fffdf5","matte",[0,.72,.24],[0,0,0],[.3,.38,.24]);for(let X of[-1,1])$.add(q(7),"#ffffff","matte",[X*.17,1.16,.3],[0,0,0],.14),$.add(q(6),"#1c1420","matte",[X*.17,1.17,.41],[0,0,0],.075),$.add(q(6),"#ffffff","matte",[X*.33,1.45,0],[0,0,0],.16),$.add(new Wn(.1,.4,2,5),"#ffffff","matte",[X*.5,1,0],[0,0,X*-.7]);$.add(q(6),"#1c1420","matte",[0,1,.42],[0,0,0],[.09,.05,.05]);let K=new ve({vertexColors:!0,roughness:.7});K.onBeforeCompile=X=>{X.uniforms.uT=Me,X.vertexShader=`uniform float uT;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cp=instanceMatrix[3].x*2.7+instanceMatrix[3].z*1.9;float cj=abs(sin(uT*4.6+cp));transformed.y=transformed.y*(.92+.1*cj)+cj*.34;`)};let nt=new sn($.geos().matte,K,z.length),k=new jt,Y=["#ff8f4d","#ffcb3d","#57c26a","#4fb5e8","#b27be0","#ff7ba6","#a87950"];z.forEach((X,O)=>{k.makeRotationY(Math.atan2(D.x-X[0],0)+0).setPosition(X[0],X[1],X[2]),nt.setMatrixAt(O,k),nt.setColorAt(O,Le(Y[X[4]*99%7|0]))}),nt.castShadow=!0,nt.computeBoundingSphere(),n.add(nt)}{let C=[],U=[],D=new wt,V=["#ff6a4d","#ffd23c","#12a391","#fff3da","#4fa3e8"].map(Le),z=(Y,X)=>{let O=i.pos(Y,-(i.hw+2.4)),H=i.pos(Y,i.hw+2.4),st=i.at(i.py,Y)+X,lt=[];for(let it=0;it<=14;it++){let gt=it/14;lt.push([Vt(O.x,H.x,gt),st-Math.sin(gt*Math.PI)*1.5,Vt(O.z,H.z,gt)])}D.add(Wt(lt,.035,20,4),"#f2e2bd","matte");for(let it=0;it<14;it++){let gt=lt[it],Bt=lt[it+1],Rt=V[it%5];C.push(...gt,...Bt,(gt[0]+Bt[0])/2,(gt[1]+Bt[1])/2-.95,(gt[2]+Bt[2])/2);for(let oe=0;oe<3;oe++)U.push(Rt.r,Rt.g,Rt.b)}for(let it of[O,H])D.add(dt(.14,.18,X+1.5,8),"#d9b75a","paint",[it.x,st-X/2-.5,it.z])};for(let Y of[-50,-36,14,34,48])z(Y,7.6);let J=new de;J.setAttribute("position",new Ut(C,3)),J.setAttribute("color",new Ut(U,3)),J.computeVertexNormals(),n.add(new Gt(J,Ze.two));let $=xn(256,256,(Y,X)=>{Y.fillStyle="#fff3da",Y.fillRect(0,0,X,X),Y.fillStyle="#e8432f";for(let O=0;O<2;O++){Y.beginPath();let H=30+O*100;Y.moveTo(H,24),Y.lineTo(H+50,24),Y.lineTo(H+110,128),Y.lineTo(H+50,232),Y.lineTo(H,232),Y.lineTo(H+60,128),Y.fill()}}),K=new ve({map:$,roughness:.7}),nt=-99;for(let Y=0;Y<i.n;Y++){let X=Y*i.ds;if(Math.abs(i.ks[Y])<.021||i.bridge[Y]||X-nt<9||_(X)||i.def.arches.some(it=>Math.abs(it*i.L-X)<7))continue;nt=X;let O=-Math.sign(i.ks[Y]),H=y(X,O*(i.hw+6.1)),st=i.pos(X-16,0),lt=new Gt(Ov(),K);lt.position.set(H.x,H.y+1.75,H.z),lt.lookAt(st.x,H.y+1.75,st.z),O>0&&(lt.scale.x=-1),lt.castShadow=!0,n.add(lt),D.add(dt(.13,.15,2.6,8),"#6e4a2c","matte",[H.x,H.y+.6,H.z]),D.add(dt(.13,.15,2.6,8),"#6e4a2c","matte",[H.x,H.y+.6,H.z])}let k=[];for(let Y=20;Y<i.L-10;Y+=s.night?21:34){if(i.bridge[Math.floor(Y/i.ds)]||_(Y))continue;let X=(Y/21|0)%2?1:-1,O=y(Y,X*(i.hw+5.9));D.add(dt(.1,.14,3.2,8),"#6e4a2c","matte",[O.x,O.y+1.3,O.z]),D.add(dt(.42,.2,.5,9),"#3c2a20","matte",[O.x,O.y+3,O.z]),(s.night||s.name==="Zonsondergang")&&k.push([O.x,O.y+3.25,O.z])}if(k.length){let Y=new Ue(1,1),X=new sn(Y,new Ee({transparent:!0,depthWrite:!1,blending:Qe,uniforms:{uT:Me,uN:{value:a.noise}},vertexShader:"varying vec2 v;varying float ph;void main(){v=uv;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);ph=o.x;vec4 q=modelViewMatrix*o;q.xy+=vec2(position.x*2.6,(position.y+.32)*3.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph;uniform float uT;uniform sampler2D uN;void main(){vec2 p=v-vec2(.5,.18);float n=texture2D(uN,vec2(v.x*.35+ph,v.y*.3-uT*.75)).r-.5;p.x+=n*p.y*.7;float w=.17*(1.-smoothstep(0.,.62,p.y));float f=smoothstep(w,w*.2,abs(p.x))*smoothstep(-.1,.05,p.y)*smoothstep(.62,.1,p.y);float g=exp(-length(p-vec2(0.,.08))*6.5)*.42*smoothstep(.5,.3,length(v-.5));vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.82,.35),f);gl_FragColor=vec4(c*(f*3.+g),1.);}"}),k.length),O=new jt;k.forEach((H,st)=>X.setMatrixAt(st,O.makeTranslation(...H))),X.computeBoundingSphere(),X.boundingSphere.radius+=4,X.renderOrder=4,n.add(X)}if(k.length){let Y=new Ue(1,1).rotateX(-Math.PI/2),X=new Ee({transparent:!0,depthWrite:!1,blending:Qe,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{uT:Me,k:{value:s.night?.5:.16}},vertexShader:"varying vec2 v;varying float ph;void main(){v=uv-.5;ph=instanceMatrix[3].x;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying float ph;uniform float uT,k;void main(){float d=smoothstep(.5,0.,length(v));gl_FragColor=vec4(vec3(1.,.5,.16)*d*d*k*(.85+.15*sin(uT*9.+ph)),1.);}"}),O=new sn(Y,X,k.length),H=new jt;k.forEach((st,lt)=>{O.setMatrixAt(lt,H.makeScale(17,1,17).setPosition(st[0],st[1]-2.75,st[2]))}),O.computeBoundingSphere(),O.renderOrder=2,n.add(O)}n.add(D.mesh())}if(s.rays){let C=new Ue(1,1),U=new Ee({transparent:!0,depthWrite:!1,side:_e,blending:Qe,uniforms:{uT:Me,c:{value:Le(s.sun).multiplyScalar(s.rays*.3)}},vertexShader:"varying vec2 v;varying float ph,ds;void main(){v=uv;ph=instanceMatrix[3].x;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);ds=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph,ds;uniform float uT;uniform vec3 c;void main(){float a=smoothstep(0.,.4,v.x)*smoothstep(1.,.6,v.x)*smoothstep(0.,.35,v.y)*smoothstep(1.,.55,v.y);a*=.55+.45*sin(uT*.6+ph);a*=smoothstep(5.,18.,ds)*smoothstep(130.,60.,ds);gl_FragColor=vec4(c*a,1.);}"}),D=[];for(let nt=0;nt<34;nt++){let k=Vt(.05,.98,nt/34)*i.L+r()*8,Y=y(k,(r()<.5?-1:1)*(r()*i.hw*1.6+1));i.bridge[Math.floor(i.wrap(k)/i.ds)]||_(k)||D.push(Y)}let V=new sn(C,U,D.length),z=new jt,J=f.clone(),$=new N(1,0,0).cross(J).normalize(),K=J.clone().cross($).negate();D.forEach((nt,k)=>{let Y=2.5+r()*3.5,X=r()*Math.PI,O=$.clone().applyAxisAngle(J,X),H=O.clone().cross(J);z.makeBasis(O.multiplyScalar(Y),J.clone().multiplyScalar(26),H).setPosition(nt.x+J.x*10,nt.y+J.y*10,nt.z+J.z*10),V.setMatrixAt(k,z)}),V.frustumCulled=!1,V.renderOrder=5,n.add(V)}{let C=s.night?420:200,U=new de,D=new Float32Array(C*3);for(let J=0;J<C*3;J++)D[J]=r();U.setAttribute("position",new Be(D,3));let V=new Ee({transparent:!0,depthWrite:!1,blending:Qe,uniforms:{uT:Me,cam:{value:new N},px:{value:1},c:{value:s.night?new zt(1.5,2.6,.5):Le(s.sun).multiplyScalar(.5)},nt:{value:s.night?1:0}},vertexShader:"uniform float uT,px,nt;uniform vec3 cam;varying float al;void main(){vec3 b=vec3(70.,nt>.5?15.:24.,70.);vec3 p=position*b;p+=vec3(sin(uT*.5+position.y*40.)*2.,sin(uT*.7+position.x*50.)*1.2,cos(uT*.4+position.z*45.)*2.);p=mod(p-cam,b)-b*.5+cam;p.y=mod(position.y*b.y+sin(uT+position.x*30.),b.y)+cam.y-4.;vec4 q=viewMatrix*vec4(p,1.);al=(nt>.5?pow(sin(uT*1.6+position.x*80.)*.5+.5,2.):.5)*smoothstep(35.,20.,-q.z);gl_Position=projectionMatrix*q;gl_PointSize=px*(nt>.5?.34:.11)/-q.z;}",fragmentShader:"varying float al;uniform vec3 c;void main(){float d=smoothstep(.5,0.,length(gl_PointCoord-.5));gl_FragColor=vec4(c*(d*d)*al,1.);}"}),z=new Xi(U,V);z.frustumCulled=!1,z.renderOrder=6,n.add(z),o.push((J,$,K)=>{V.uniforms.cam.value.copy($.position),V.uniforms.px.value=K/(2*Math.tan($.fov*Math.PI/360))})}{let C=[];for(let D=0;D<3;D++)for(let V=0;V<5;V++){let z=["#ff4b3a","#2f9df0","#ffc62e"][(D+V)%3],J=["#2f7de0","#ffcf3c","#22a86b"][(D+V)%3],$=new wt;$.add(q(10),z,"matte",[0,0,0],[0,0,0],[.28,.26,.62]),$.add(q(10),z,"matte",[0,.14,.6],[0,0,0],.25),$.add(Pe(.12,.3,8),"#2a2024","matte",[0,.1,.9],[1.9,0,0]),$.add(Ht(.22,.05,1,.02,1),J,"matte",[0,0,-.95]);let K=$.mesh(!1),nt=[-1,1].map(k=>{let Y=new wt;Y.add(Ht(1,.05,.5,.02,1),J,"matte",[k*.5,0,0]),Y.add(Ht(.55,.05,.36,.02,1),z,"matte",[k*1.1,0,-.08]);let X=Y.mesh(!1);return K.add(X),[X,k]});n.add(K),C.push([K,nt,D,V])}let U=[[10,20,-40,34],[120,26,170,44],[120,34,-80,38]];o.push((D,V)=>{let z=Me.value;for(let[J,$,K,nt]of C){let[k,Y,X,O]=U[K],H=-z*.28+nt*.17+K*2,st=O+nt%2*3;J.position.set(k+Math.cos(H)*st,Y+Math.sin(z*.8+nt)*1.2+nt*.5,X+Math.sin(H)*st),J.rotation.set(0,-H+Math.PI,0),J.rotateZ(-.3);for(let[lt,it]of $)lt.rotation.z=it*Math.sin(z*9+nt*1.3)*.75}})}let L=new Ds(s.sun,s.sunI);L.castShadow=!0,L.shadow.mapSize.set(2048,2048),Object.assign(L.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:260}),L.shadow.bias=-6e-4,L.shadow.normalBias=.07,L.shadow.radius=1.6,n.add(L,L.target,new Ps(s.hemiS,s.hemiG,s.hemiI));let W=new N;return o.push((C,U,D,V)=>{V&&(W.set(Math.round(V.x/2)*2,V.y,Math.round(V.z/2)*2),L.target.position.copy(W),L.position.copy(W).addScaledVector(f,130))}),{group:n,update:(C,U,D,V)=>{for(let z of o)z(C,U,D,V)},sun:L,mats:m}}var xs=(i,t)=>t[i()*t.length|0],Yd,Ov=()=>Yd||(Yd=new Fn(2.1,2.1,.16));function Zd(i,t,e,n,s,r,a){let o=Math.cos(r),c=Math.sin(r),f=(l,h,u)=>[t+(l*o+u*c)*s,e+h*s,n+(-l*c+u*o)*s],d="#c8b88f",p=(l,h,u,x=d,m="stone",g=[0,r,0])=>i.add(l,x,m,f(...h),g,(Array.isArray(u)?u:[u,u,u]).map(v=>v*s));p(q(18),[0,.95,-.1],[1.15,1,1]),p(q(18),[0,1.85,.35],[1.05,.62,.85]);for(let l of[-1,1])p(q(14),[l*.6,2.4,.35],.38),p(q(12),[l*.66,2.45,.62],.2,a.night?"#39ffd0":"#ffcf3c",a.night?"glow":"paint"),p(q(12),[l*1.05,.5,.25],[.5,.55,.75]),p(Dn(.2,.7,8),[l*.72,.75,.85],1),p(q(10),[l*.78,.15,1.15],[.36,.16,.42]);i.add(Pe(.5,1.1,16),"#e0a93a","metal",f(0,1.62,1.75),Qi(-c,-.25,-o),[s,s,s]),i.add(Qt(.5,.07,20),"#f0c050","metal",f(0,1.76,2.28),Qi(c,.25,o).multiply(new we().setFromAxisAngle(new N(1,0,0),Math.PI/2)),[s,s,s])}var Ve=i=>new zt(i),We=(i,t)=>t[i()*t.length|0];function Bv(i){i.vertexShader=`varying vec3 vW;varying vec3 vWN;
`+i.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vW=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);`),i.fragmentShader=`varying vec3 vW;varying vec3 vWN;uniform sampler2D uN;uniform float uT;
`+i.fragmentShader,i.uniforms.uN={value:Pa().noise},i.uniforms.uT=Me}var zv=0;function ai(i,t="",e="",n=""){let s=new ve(i),r="wm"+(n||zv++);return s.onBeforeCompile=a=>{Bv(a),t&&(a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t)),e&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+e))},s.customProgramCacheKey=()=>r,s}var Hs="vec2 cq=vW.xz*.085+vW.y*.03;vec2 cw=(texture2D(uN,cq*.5+uT*.012).rg-.5)*.7;float c1=texture2D(uN,cq+cw+uT*vec2(.014,.01)).r,c2=texture2D(uN,cq*1.17-cw-uT*vec2(.011,.016)).r;float cau=pow(1.-abs(c1-c2)*2.2,11.)*clamp(vWN.y*1.2,0.,1.);",Ar=class{constructor(t,e,n){Object.assign(this,{T:t,m:e,W:new Ge,up:[],r:Ie(n),tx:Pa(),sunDir:new N(...e.dir).normalize(),inst:{},haz:[]}),this.mats={matte:Ze.matte,glow:Ze.glow,paint:Ze.paint,metal:Ze.metal,flat:Ze.flat,two:Ze.two}}add(...t){this.W.add(...t)}mesh(t,e=!0){let n=new Ge,s=t.geos();for(let r in s){let a=new Gt(s[r],this.mats[r]);a.castShadow=e&&r!=="glow",a.receiveShadow=r!=="glow",n.add(a)}return n}put(t,e,n,s,r=1,a=0,o=null,c=1){(this.inst[t]=this.inst[t]||[]).push([e,n,s,r,a,o,c])}flush(t,e,n={}){let s=e instanceof wt?Object.entries(e.geos()):e,r={},a=n.cell||95;for(let p of this.inst[t]||[]){let l=Math.floor(p[0]/a)+"_"+Math.floor(p[2]/a);(r[l]=r[l]||[]).push(p)}let o=new jt,c=new we,f=new N(0,1,0),d=new zt;for(let p of Object.values(r))for(let[l,h]of s){let u=new sn(h,this.mats[l],p.length),x=!n.tint||n.tint.includes(l);p.forEach((m,g)=>{o.compose(new N(m[0],m[1],m[2]),c.setFromAxisAngle(f,m[4]),new N(m[3],m[3]*m[6],m[3])),u.setMatrixAt(g,o),u.setColorAt(g,d.set(x&&m[5]||"#fff"))}),u.castShadow=n.cast!==!1&&l!=="glow",u.receiveShadow=n.recv!==!1&&l!=="glow",u.computeBoundingSphere(),this.W.add(u)}}place(t,e){let n=this.T.pos(t,e);return n.y=this.T.height(n.x,n.z),n}start(t,e=45,n=32){return this.T.wrap(t+e)<e+n}bridge(t){return this.T.bridge[Math.floor(this.T.wrap(t)/this.T.ds)%this.T.n]}inLog(t,e=.006){let n=this.T.wrap(t)/this.T.L;return n>this.T.def.log[0]-e&&n<this.T.def.log[1]+e}scatter(t,e,n,s,r,a={}){let{T:o,r:c}=this,f=[],d=0,p=0;for(;d<t&&p++<t*14;){let l=c()*o.L,h=c()<.5?-1:1,u=this.place(l,h*(o.hw+e+Math.pow(c(),s)*n)),x=Math.abs(o.dst(u.x,u.z));if(!(x<o.hw+e-.4||this.start(l)&&x<o.hw+(a.start||15)||a.low!=null&&u.y<a.low||this.blocked(u.x,u.z,a.size||1))){if(a.gap){if(f.some(m=>(m[0]-u.x)**2+(m[1]-u.z)**2<a.gap*a.gap))continue;f.push([u.x,u.z])}r(u.x,u.y,u.z,x,l,h),d++}}return d}block(t,e,n){(this.bl=this.bl||[]).push([t,e,n])}blocked(t,e,n){return(this.bl||[]).some(s=>(s[0]-t)**2+(s[1]-e)**2<(s[2]+n)**2)}spot(t,e,n){let s=this.place(t*this.T.L,e),r=Math.abs(this.T.dst(s.x,s.z));r<this.T.hw+n&&console.warn("decor te dicht bij de baan",t,e,r|0),this.block(s.x,s.z,n),s.a=Math.atan2(-s.tz*-Math.sign(e)*-1,s.tx*-Math.sign(e));let a=this.T.pos(t*this.T.L,0);return s.a=Math.atan2(a.x-s.x,a.z-s.z),s}terrain(t,e){let{T:n}=this,s=n.G+1,r=new Float32Array(s*s*3),a=new Float32Array(s*s*3),o=[],c=new zt,f=(l,h)=>n.h[me(h,0,s-1)*s+me(l,0,s-1)];for(let l=0;l<s;l++)for(let h=0;h<s;h++){let u=l*s+h,x=n.ox+h*n.cell,m=n.oz+l*n.cell,g=n.h[u];r[u*3]=x,r[u*3+1]=g,r[u*3+2]=m,t(c,x,m,g,Math.abs(n.dist[u]),Math.hypot(f(h+1,l)-f(h-1,l),f(h,l+1)-f(h,l-1))/(2*n.cell)),a[u*3]=c.r,a[u*3+1]=c.g,a[u*3+2]=c.b,h<s-1&&l<s-1&&o.push(u,u+s,u+1,u+1,u+s,u+s+1)}let d=new de;d.setAttribute("position",new Be(r,3)),d.setAttribute("color",new Be(a,3)),d.setIndex(o),d.computeVertexNormals();let p=new Gt(d,e);p.receiveShadow=!0,this.add(p)}ribbon(t,e,n,s={}){let{T:r}=this,a=[];for(let[u,x,m]of t)a.push(u===null?[0,x,m]:[-r.hw+u,x,m]);if(!s.open)for(let u=t.length-2;u>=0;u--)a.push([-a[u][0],a[u][1],1-a[u][2]]);let o=[],c=[],f=[],d=r.n,p=a.length;for(let u=0;u<=d;u++){let x=r.pos(u*r.ds,0),m=r.py[u%d];for(let[g,v,S]of a)o.push(x.x-x.tz*g,m+v,x.z+x.tx*g),c.push(S,u/d*n);if(u<d&&(s.all||!r.bridge[u]))for(let g=0;g<p-1;g++){let v=u*p+g;f.push(v,v+1,v+p,v+1,v+p+1,v+p)}}let l=new de;l.setAttribute("position",new Ut(o,3)),l.setAttribute("uv",new Ut(c,2)),l.setIndex(f),l.computeVertexNormals();let h=new Gt(l,e);return h.receiveShadow=!0,this.add(h),h}road(t,e={}){this.ribbon([[-2,-1.3,0],[-1.05,0,0],[-.9,.17,.01],[-.12,.15,.066],[0,.02,.072],[2.6,.045,.25],[null,.06,.5]],t,Math.round(this.T.L/(e.every||15)),e)}normal(t,e){let n=this.tx.normal.clone();return n.repeat.set(t,e),n.needsUpdate=!0,n}deck(t){let{T:e}=this,n=new wt,s=new wt,r=[],a=Ie(9);for(let c=0;c<e.n;c++)if(e.bridge[c]){r.push(c);for(let f=0;f<2;f++){let d=(c+f*.5)*e.ds,p=e.pos(d,0),l=e.at(e.py,d),h=Math.atan2(p.tx,p.tz);if(s.add(Ht(e.hw*2+1.3,.26,t.gap||.94,t.round||.05,t.round?2:1),t.deck[(c*2+f)%t.deck.length],t.mat||"matte",[p.x,l-.09+a()*.02,p.z],[0,h,0],1,(u,x,m,g)=>.75+g*.25),t.edge)for(let u of[-1,1]){let x=e.pos(d,u*(e.hw+.3));s.add(Ht(.3,.14,.8,.05,1),t.edge[(c*2+f)%t.edge.length],t.edgeMat||"paint",[x.x,l+.08,x.z],[0,h,0])}}}let o=[];for(let c of r){if(c%3)continue;let f=c*e.ds,d=e.py[c],p=e.pos(f,0),l=Math.atan2(p.tx,p.tz);n.add(dt(.22,.26,e.hw*2+1.4,8),t.beam,t.mat||"matte",[p.x,d-.4,p.z],[0,l,Math.PI/2]);for(let h of[-1,1]){let u=e.pos(f,h*(e.hw+.45)),x=1.5;if(n.add(dt(.15,.18,x,8),t.post,t.mat||"matte",[u.x,d+x/2-.3,u.z]),n.add(q(10),t.tip[(c/3|0)%t.tip.length],t.tipMat||"paint",[u.x,d+1.32,u.z],[0,0,0],.27),o.push([h,c,u.x,d,u.z]),c%12===0){let m=Math.max(1,d-e.height(u.x,u.z)+1);n.add(dt(.34,.5,m,10),t.post,t.mat||"matte",[u.x,d-.4-m/2,u.z])}}}for(let c of[-1,1]){let f=o.filter(d=>d[0]===c);for(let d=0;d<f.length-1;d++){if(f[d+1][1]-f[d][1]>4)continue;let p=f[d],l=f[d+1];for(let h of[1.05,.55])n.add(Wt([0,.25,.5,.75,1].map(u=>[Vt(p[2],l[2],u),Vt(p[3],l[3],u)+h-Math.sin(u*Math.PI)*(t.sag??.2),Vt(p[4],l[4],u)]),.07,6,5),t.rail,t.railMat||"matte")}}this.add(this.mesh(n),this.mesh(s))}gate(t){let{T:e,r:n}=this,s=new wt,r=e.py[0],a=e.pos(0,0),o=Math.atan2(a.tx,a.tz);for(let u of[-1,1]){let x=e.pos(0,u*(e.hw+2.1));t.post(s,x.x,r,x.z,u)}for(let u of[7.1,9.7])s.add(dt(.22,.22,e.hw*2+5,10),t.bar,t.barMat||"paint",[a.x,r+u,a.z],[0,o,Math.PI/2]);let c=[];for(let u of[-1,1])for(let x=0;x<2;x++){let m=-24+x*44,g=Math.atan2(e.at(e.tx,m),e.at(e.tz,m));for(let v=0;v<3;v++){let S=e.pos(m,u*(e.hw+8+v*1.9)),y=e.at(e.py,m)-.4;s.add(Ht(1.9,1+v*.9,17,.12,2),t.seat[v%t.seat.length],t.seatMat||"matte",[S.x,y+(1+v*.9)/2,S.z],[0,g,0]),t.trim&&s.add(Ht(.2,.16,17.1,.05,1),t.trim,t.trimMat||"glow",[S.x-Math.cos(g)*u*0,y+1+v*.9,S.z],[0,g,0]);for(let w=0;w<9;w++){if(n()<.14)continue;let M=e.pos(m-7.4+w*1.85,u*(e.hw+8+v*1.9));c.push([M.x,y+1+v*.9,M.z,n()])}}for(let v of[-8.3,8.3]){let S=e.pos(m+v,u*(e.hw+12.9));s.add(dt(.2,.2,8,8),t.bar,"paint",[S.x,r+3.8,S.z]);let y=e.pos(m+v,u*(e.hw+7));s.add(dt(.2,.2,6.4,8),t.bar,"paint",[y.x,r+3,y.z])}for(let v=0;v<9;v++){let S=e.pos(m-8+v*2,u*(e.hw+10));s.add(Ht(7.4,t.roofH||.2,2.02,t.roofH?.3:.06,t.roofH?3:1),t.roof[v%t.roof.length],t.roofMat||"matte",[S.x,r+7,S.z],[0,g,u*-.24])}}this.add(this.mesh(s));let f=xn(1024,180,(u,x,m)=>{u.scale(.5,.5),x*=2,m*=2;let g=u.createLinearGradient(0,0,0,m);g.addColorStop(0,t.ban[0]),g.addColorStop(1,t.ban[1]),u.fillStyle=g,u.fillRect(0,0,x,m),t.deco&&t.deco(u,x,m),u.font="700 232px Fredoka,sans-serif",u.textAlign="center",u.textBaseline="middle",u.lineJoin="round",u.lineWidth=34,u.strokeStyle=t.ban[2],u.strokeText("TOETERTOER",x/2,m/2+8),u.fillStyle=t.ban[3],u.fillText("TOETERTOER",x/2,m/2+8)});f.wrapS=f.wrapT=In;for(let u of[0,1]){let x=new Gt(new Ue(e.hw*2+3,2.6,20,1),new ve({map:f,roughness:.8,emissive:"#ffffff",emissiveMap:f,emissiveIntensity:t.lit||0})),m=x.geometry.attributes.position;for(let v=0;v<m.count;v++)m.setZ(v,Math.cos(m.getX(v)*1.3)*.1);let g=e.pos(u?.32:-.32,0);x.position.set(g.x,r+8.4,g.z),x.rotation.y=o+(u?0:Math.PI),x.castShadow=!u,this.add(x)}{let u=xn(512,64,(m,g,v)=>{for(let S=0;S<16;S++)for(let y=0;y<2;y++)m.fillStyle=(S+y)%2?t.line[0]:t.line[1],m.fillRect(S*32,y*32,32,32)}),x=new Gt(new Ue(e.hw*2,1.9).rotateX(-Math.PI/2),new ve({map:u,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));x.position.set(a.x,r+.085,a.z),x.rotation.y=o,x.receiveShadow=!0,this.add(x)}let d=new wt;d.add(new Wn(.42,.5,3,9),"#ffffff","matte",[0,.62,0]),d.add(q(7),"#fffdf5","matte",[0,.72,.24],[0,0,0],[.3,.38,.24]),t.fan(d);let p=new ve({vertexColors:!0,roughness:.7});p.onBeforeCompile=u=>{u.uniforms.uT=Me,u.vertexShader=`uniform float uT;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cp=instanceMatrix[3].x*2.7+instanceMatrix[3].z*1.9;float cj=abs(sin(uT*4.6+cp));transformed.y=transformed.y*(.92+.1*cj)+cj*.34;`)},p.customProgramCacheKey=()=>"fans";let l=new sn(d.geos().matte,p,c.length),h=new jt;c.forEach((u,x)=>{h.makeRotationY(Math.atan2(a.x-u[0],0)).setPosition(u[0],u[1],u[2]),l.setMatrixAt(x,h),l.setColorAt(x,Ve(t.fans[u[3]*99%t.fans.length|0]))}),l.castShadow=!0,l.computeBoundingSphere(),this.add(l)}flags(t,e,n,s="paint"){let{T:r}=this,a=[],o=[],c=new wt,f=t.map(Ve);for(let p of n){let h=r.pos(p,-(r.hw+2.4)),u=r.pos(p,r.hw+2.4),x=r.at(r.py,p)+7.6,m=[];for(let g=0;g<=14;g++){let v=g/14;m.push([Vt(h.x,u.x,v),x-Math.sin(v*Math.PI)*1.5,Vt(h.z,u.z,v)])}c.add(Wt(m,.035,20,4),"#f2e2bd","matte");for(let g=0;g<14;g++){let v=m[g],S=m[g+1],y=f[g%f.length];a.push(...v,...S,(v[0]+S[0])/2,(v[1]+S[1])/2-.95,(v[2]+S[2])/2);for(let w=0;w<3;w++)o.push(y.r,y.g,y.b)}for(let g of[h,u])c.add(dt(.14,.18,7.6+1.5,8),e,s,[g.x,x-7.6/2-.5,g.z])}let d=new de;d.setAttribute("position",new Ut(a,3)),d.setAttribute("color",new Ut(o,3)),d.computeVertexNormals(),this.add(new Gt(d,Ze.two),this.mesh(c))}signs(t,e,n,s=0){let{T:r}=this,a=new wt,o=xn(256,256,(p,l)=>{p.fillStyle=t,p.fillRect(0,0,l,l),p.fillStyle=e;for(let h=0;h<2;h++){p.beginPath();let u=30+h*100;p.moveTo(u,24),p.lineTo(u+50,24),p.lineTo(u+110,128),p.lineTo(u+50,232),p.lineTo(u,232),p.lineTo(u+60,128),p.fill()}}),c=new ve({map:o,roughness:.6,emissive:"#fff",emissiveMap:o,emissiveIntensity:s}),f=new Fn(2.1,2.1,.16),d=-99;for(let p=0;p<r.n;p++){let l=p*r.ds;if(Math.abs(r.ks[p])<.021||r.bridge[p]||l-d<9||this.inLog(l))continue;d=l;let h=-Math.sign(r.ks[p]),u=this.place(l,h*(r.hw+6.1)),x=r.pos(l-16,0),m=new Gt(f,c);m.position.set(u.x,u.y+1.75,u.z),m.lookAt(x.x,u.y+1.75,x.z),h>0&&(m.scale.x=-1),m.castShadow=!0,this.add(m),a.add(dt(.13,.15,2.6,8),n,"paint",[u.x,u.y+.6,u.z])}this.add(this.mesh(a))}motes(t){let{r:e,up:n}=this,s=t.n,r=new de,a=new Float32Array(s*3);for(let f=0;f<s*3;f++)a[f]=e();r.setAttribute("position",new Be(a,3));let o=new Ee({transparent:!0,depthWrite:!1,blending:Qe,uniforms:{uT:Me,cam:{value:new N},px:{value:1},c:{value:Ve(t.col).multiplyScalar(t.k||1)},sz:{value:t.size},rs:{value:t.rise||0},ring:{value:t.ring?1:0}},vertexShader:"uniform float uT,px,sz,rs;uniform vec3 cam;varying float al;varying float id;void main(){vec3 b=vec3(70.,26.,70.);vec3 p=position*b;p+=vec3(sin(uT*.5+position.y*40.)*1.6,uT*rs*(.6+position.x*.8),cos(uT*.4+position.z*45.)*1.6);p=mod(p-cam+vec3(0.,6.,0.),b)-vec3(b.x*.5,0.,b.z*.5)+cam-vec3(0.,6.,0.);vec4 q=viewMatrix*vec4(p,1.);al=smoothstep(35.,20.,-q.z)*smoothstep(.5,2.5,-q.z);id=fract(position.x*91.);gl_Position=projectionMatrix*q;gl_PointSize=min(px*sz*(.5+id)/-q.z,60.);}",fragmentShader:"varying float al,id;uniform vec3 c;uniform float ring;void main(){vec2 q=gl_PointCoord-.5;float l=length(q);float d=smoothstep(.5,0.,l);d*=d;if(ring>.5)d=smoothstep(.5,.44,l)*(.1+.9*smoothstep(.3,.47,l))+smoothstep(.12,.04,length(q+vec2(.16,.16)))*.9;gl_FragColor=vec4(c*d*al,1.);}"}),c=new Xi(r,o);c.frustumCulled=!1,c.renderOrder=6,this.add(c),n.push((f,d,p)=>{o.uniforms.cam.value.copy(d.position),o.uniforms.px.value=p/(2*Math.tan(d.fov*Math.PI/360))})}rays(t,e){let{T:n,r:s,sunDir:r}=this,a=new Ue(1,1),o=new Ee({transparent:!0,depthWrite:!1,side:_e,blending:Qe,uniforms:{uT:Me,c:{value:Ve(this.m.sun).multiplyScalar(t)}},vertexShader:"varying vec2 v;varying float ph,ds;void main(){v=uv;ph=instanceMatrix[3].x;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);ds=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph,ds;uniform float uT;uniform vec3 c;void main(){float a=smoothstep(0.,.4,v.x)*smoothstep(1.,.6,v.x)*smoothstep(0.,.35,v.y)*smoothstep(1.,.55,v.y);a*=.55+.45*sin(uT*.6+ph);a*=smoothstep(5.,18.,ds)*smoothstep(130.,60.,ds);gl_FragColor=vec4(c*a,1.);}"}),c=[];for(let h=0;h<e;h++)c.push(this.place(h/e*n.L+s()*8,(s()<.5?-1:1)*(s()*n.hw*2.6+1)));let f=new sn(a,o,c.length),d=new jt,p=r.clone(),l=new N(1,0,0).cross(p).normalize();c.forEach((h,u)=>{let x=2.5+s()*4.5,m=l.clone().applyAxisAngle(p,s()*Math.PI),g=m.clone().cross(p);d.makeBasis(m.multiplyScalar(x),p.clone().multiplyScalar(34),g).setPosition(h.x+p.x*13,h.y+p.y*13,h.z+p.z*13),f.setMatrixAt(u,d)}),f.frustumCulled=!1,f.renderOrder=5,this.add(f)}hazard(t,e,n={}){let s=this.mesh(e);this.add(s),this.haz.push({s:t*this.T.L,g:s,amp:this.T.hw-1.5,w:n.w||.8,ph:t*40,hop:n.hop||0,spin:n.spin||0,say:n.say||"Oei!",face:n.face})}done(){let{m:t,W:e,up:n,sunDir:s}=this,r=new Ds(t.sun,t.sunI);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:260}),r.shadow.bias=-6e-4,r.shadow.normalBias=.07,r.shadow.radius=1.6,e.add(r,r.target,new Ps(t.hemiS,t.hemiG,t.hemiI));let a=new N;return n.push((o,c,f,d)=>{d&&(a.set(Math.round(d.x/2)*2,d.y,Math.round(d.z/2)*2),r.target.position.copy(a),r.position.copy(a).addScaledVector(s,130))}),{group:e,update:(o,c,f,d)=>{for(let p of n)p(o,c,f,d)},sun:r,mats:this.mats,haz:this.haz}}};var ts=(i=20,t=1.571)=>new On(1,i,Math.round(i*.5),0,It,0,t),vs=(i,t,e)=>new we().setFromEuler(new un(i,t,e));function sc(i,t,e,n,s,r,a="paint",o=1){let c=new Ii(t.map(f=>new N(...f)));for(let f=0;f<n;f++){let d=[0,.5,1].map(p=>c.getPoint((f+p)/n).toArray());i.add(Wt(d,e,2,9),f%2?s:r,a)}for(let f of[0,1])i.add(q(9),f&&(n-1)%2?s:r,a,c.getPoint(f).toArray(),[0,0,0],e)}function $d(i,t){let e=new Ar(i,t,101),{r:n,up:s,mats:r}=e,a=r.cry=new ve({vertexColors:!0,roughness:.12,flatShading:!0,envMapIntensity:1.6});a.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*diffuseColor.rgb*1.15;`)},a.customProgramCacheKey=()=>"cry",r.moon=ai({vertexColors:!0,roughness:.95,flatShading:!0},"float n1=texture2D(uN,vW.xz*.09+vW.y*.07).r;diffuseColor.rgb*=.6+n1*.8;","","moonrock"),r.glass=new ni({color:"#bfe9ff",roughness:.03,transparent:!0,opacity:.24,envMapIntensity:3,clearcoat:1,depthWrite:!1,emissive:"#3fc8ff",emissiveIntensity:.16});{let p=Ve("#7d74ad"),l=Ve("#a79bd0"),h=Ve("#4f4680"),u=Ve("#d7cdf0"),x=Ve("#2a2258");e.terrain((m,g,v,S,y,w)=>{m.copy(p).lerp(l,ze(g*.03,v*.03,3)*1.3-.1),m.lerp(h,fe(.35,.9,w)*.8),m.lerp(u,fe(.55,.75,ze(g*.07+3,v*.07,3))*.5),m.lerp(h,fe(60,120,y)*.4),m.lerp(x,fe(-3,-14,S))},ai({vertexColors:!0,roughness:.96,envMapIntensity:.5},`float na=texture2D(uN,vW.xz*.03).r,nb=texture2D(uN,vW.xz*.14).r,nc=texture2D(uN,vW.xz*.7).r;diffuseColor.rgb*=(.55+nb*.75)*(.62+nc*.72);
   vec2 g=vW.xz*.16;vec2 ci=floor(g),cf=fract(g);float hh=fract(sin(dot(ci,vec2(12.9,78.2)))*4375.5);vec2 cc=vec2(.5)+(vec2(fract(hh*7.3),fract(hh*13.7))-.5)*.4;float cr=.10+.18*fract(hh*3.1),cd=length(cf-cc)/cr;float on=step(.45,hh)*smoothstep(.5,.9,vWN.y);diffuseColor.rgb*=mix(1.,cd<1.?.62+.25*dot(normalize(cf-cc+.001),vec2(-.7,-.7)):1.+.35*smoothstep(1.35,1.,cd),on);`,"float dp=smoothstep(-9.,-27.,vW.y);float vn=texture2D(uN,vW.xz*.045+uT*.004).r;totalEmissiveRadiance+=vec3(.02,.85,.95)*dp*pow(smoothstep(.35,.65,vn),2.)*1.6+vec3(.5,.05,.9)*dp*.35;","maan"))}{let p=l=>xn(512,1024,(h,u,x)=>{let m=Ie(4);if(h.fillStyle=l?"#000":"#39405f",h.fillRect(0,0,u,x),!l){for(let g=0;g<8;g++)for(let v=0;v<4;v++){let S=u*.07+v*u*.215,y=g*x/8;h.fillStyle=["#3f4769","#454e72","#3a4262","#414a6c"][m()*4|0],h.fillRect(S+2,y+2,u*.215-4,x/8-4),h.fillStyle="rgba(190,210,255,.13)",h.fillRect(S+2,y+2,u*.215-4,3),h.fillStyle="rgba(0,0,10,.35)",h.fillRect(S+2,y+x/8-5,u*.215-4,3);for(let[w,M]of[[9,9],[u*.215-12,9],[9,x/8-13],[u*.215-12,x/8-13]])h.fillStyle="#232842",h.beginPath(),h.arc(S+w,y+M,3.4,0,It),h.fill(),h.fillStyle="#8f9cc8",h.beginPath(),h.arc(S+w-1,y+M-1,1.6,0,It),h.fill()}for(let g=0;g<260;g++){h.strokeStyle=`rgba(${m()>.5?"200,215,255":"10,12,30"},.10)`;let v=m()*u,S=m()*x;h.beginPath(),h.moveTo(v,S),h.lineTo(v+(m()-.5)*16,S+20+m()*70),h.stroke()}}for(let g of[0,1]){let v=g?u*.934:0,S=u*.066;l||(h.fillStyle="#e9edfb",h.fillRect(v,0,S,x));for(let y=0;y<16;y++){let w=y*x/16;h.fillStyle=l?y%2?"#ff3fa8":"#21d8ff":y%2?"#ff5db6":"#45dcff",h.beginPath(),h.roundRect(v+6,w+5,S-12,x/16-10,7),h.fill()}h.fillStyle=l?"#2bd9ff":"#7be9ff",h.fillRect(g?u*.915:u*.078,0,u*.007,x)}for(let g=0;g<4;g++){let v=g*x/4+30;h.fillStyle=l?"#31406a":"#9fb0e6",h.beginPath(),h.moveTo(u*.5-26,v+50),h.lineTo(u*.5,v+20),h.lineTo(u*.5+26,v+50),h.lineTo(u*.5+26,v+66),h.lineTo(u*.5,v+36),h.lineTo(u*.5-26,v+66),h.fill()}});e.road(new ve({map:p(0),emissiveMap:p(1),emissive:"#ffffff",emissiveIntensity:1.15,normalMap:e.normal(4,140),normalScale:new bt(.16,.16),roughness:.66,metalness:.1,side:_e}))}e.deck({deck:["#4a5378","#3e4668"],gap:.9,round:.08,mat:"matte",edge:["#21d8ff","#ff3fa8"],edgeMat:"glow",beam:"#9aa6d0",post:"#c8d0ee",tip:["#21d8ff","#ff5db6"],tipMat:"glow",rail:"#d6def8",railMat:"metal",sag:0}),e.gate({post:(p,l,h,u,x)=>{p.add(dt(.55,.75,1.2,14),"#e9edfb","paint",[l,h+.2,u]),p.add(dt(.34,.34,11,14),"#dfe5fa","paint",[l,h+5.5,u]);for(let m=0;m<5;m++)p.add(Qt(.42,.1,18),m%2?"#ff3fa8":"#21d8ff","glow",[l,h+1.6+m*2.1,u],[Math.PI/2,0,0]);p.add(zn([[0,0],[.8,.1],[1.1,.9],[.8,1.9],[0,3]],18),"#ff5a4a","paint",[l,h+10.8,u]),p.add(q(12),"#ffe15a","glow",[l,h+13.9,u],[0,0,0],.28),p.add(Qt(1.5,.07,26),"#ffe15a","metal",[l,h+11.9,u],[1.3,.3,0])},bar:"#c9d2f2",barMat:"metal",seat:["#5a63a0","#6d77b8"],seatMat:"paint",trim:"#21d8ff",roof:["#e9edfb","#7a5ad0"],roofMat:"paint",ban:["#3a2a8a","#1a1650","#0a0830","#7df0ff"],lit:.5,deco:(p,l,h)=>{let u=Ie(8);for(let x=0;x<120;x++)p.fillStyle=We(u,["#fff","#ffe15a","#ff8fd0"]),p.beginPath(),p.arc(u()*l,u()*h,1+u()*4,0,It),p.fill()},line:["#10142c","#f2f6ff"],fans:["#8df05a","#4fd8e8","#ff8fd0","#ffcb3d","#b98cff","#ff9a4d"],fan:p=>{p.add(q(8),"#ffffff","matte",[0,1.2,.3],[0,0,0],.24),p.add(q(7),"#1c1420","matte",[0,1.22,.47],[0,0,0],.13);for(let l of[-1,1])p.add(dt(.03,.03,.5,5),"#ffffff","matte",[l*.16,1.62,0],[0,0,l*-.3]),p.add(q(6),"#ffffff","matte",[l*.24,1.9,0],[0,0,0],.1),p.add(new Wn(.09,.4,2,5),"#ffffff","matte",[l*.5,1,0],[0,0,l*-.7]);p.add(Ht(.3,.06,.06,.02,1),"#1c1420","matte",[0,.9,.42])}}),e.flags(["#21d8ff","#ff5db6","#ffe15a","#8df05a","#b98cff"],"#c9d2f2",[-50,-36,14,34,48],"metal"),e.signs("#16183a","#35e0ff","#9aa6d0",.9);{let p=new wt,[l,h]=i.def.log.map(_=>_*i.L),u=Math.round((h-l)/5),x=i.hw+3.3;for(let _=0;_<=u;_++){let b=Vt(l,h,_/u),R=i.pos(b,0),E=i.at(i.py,b),P=Math.atan2(R.tx,R.tz);p.add(Qt(x,.34,40),"#dfe5fa","paint",[R.x,E+.6,R.z],[0,P,0]),p.add(Qt(x-.36,.09,40),_%2?"#ff3fa8":"#21d8ff","glow",[R.x,E+.6,R.z],[0,P,0]),p.add(Qt(x+.2,.12,30),"#7a5ad0","metal",[R.x,E+.6,R.z],[0,P,0])}for(let _=0;_<7;_++){let b=Vt(.02,Math.PI-.02,_/6),R=[];for(let E=0;E<=u*2;E++){let P=Vt(l,h,E/u/2),B=i.pos(P,Math.cos(b)*(x+.1));R.push([B.x,i.at(i.py,P)+.6+Math.sin(b)*(x+.1),B.z])}p.add(Wt(R,_%2?.1:.2,u*4,7),_%2?"#9aa6d0":"#e9edfb","metal")}e.add(e.mesh(p));let m=[],g=[],v=Math.round((h-l)/3),S=16;for(let _=0;_<=v;_++){let b=Vt(l,h,_/v),R=i.at(i.py,b);for(let E=0;E<=S;E++){let P=Vt(.35,Math.PI-.35,E/S),B=i.pos(b,Math.cos(P)*x);if(m.push(B.x,R+.6+Math.sin(P)*x,B.z),_<v&&E<S){let L=_*(S+1)+E;g.push(L,L+S+1,L+1,L+1,L+S+1,L+S+2)}}}let y=new de;y.setAttribute("position",new Ut(m,3)),y.setIndex(g),y.computeVertexNormals();let w=r.glass.clone();w.side=_e,w.opacity=.13;let M=new Gt(y,w);M.renderOrder=4,e.add(M)}let o=(p,l,h,u)=>{let x=new Gt(ts(32),r.glass);x.position.set(p,l,h),x.scale.setScalar(u),x.renderOrder=4,e.add(x)},c=(p,l,h,u)=>{let x=e.spot(p,l,10*h),m=new wt,g=(S,y,w)=>{let M=Math.cos(x.a),_=Math.sin(x.a);return[x.x+(S*M+w*_)*h,x.y-.4+y*h,x.z+(-S*_+w*M)*h]},v=S=>[S*h,S*h,S*h];if(m.add(dt(6.2,6.6,1.6,32),"#dfe5fa","paint",g(0,.6,0),[0,0,0],v(1)),m.add(Qt(6.3,.18,40),"#21d8ff","glow",g(0,1.45,0),[Math.PI/2,0,0],v(1)),u===0){o(...g(0,1.3,0),5.9*h),m.add(dt(5.6,5.6,.3,28),"#3fae5a","matte",g(0,1.4,0),[0,0,0],v(1));for(let S=0;S<9;S++){let y=S*2.4,w=1+S*.45;m.add(dt(.14,.2,1.6,7),"#8a6a4a","matte",g(Math.cos(y)*w,2.2,Math.sin(y)*w),[0,0,0],v(1)),m.add(ji(S,1),We(n,["#5fd13e","#8de05a","#ff9ad0"]),"flat",g(Math.cos(y)*w,3.5,Math.sin(y)*w),[0,S,0],v(.95))}}else{m.add(ts(28),"#f4f6ff","paint",g(0,1.3,0),[0,0,0],v(5.4));for(let S=0;S<7;S++){let y=S/7*It;m.add(q(14),"#ffcf5a","glow",g(Math.cos(y)*4.72,3.6,Math.sin(y)*4.72),[0,0,0],[.75*h,.75*h,.75*h])}m.add(Qt(4.1,.28,34),"#ff5a4a","paint",g(0,4.8,0),[Math.PI/2,0,0],v(1)),m.add(dt(.09,.09,4,6),"#c9d2f2","metal",g(0,8.2,0),[0,0,0],v(1)),m.add(q(10),"#ff3fa8","glow",g(0,10.3,0),[0,0,0],v(.3))}for(let S of[-1,1]){m.add(dt(1.7,1.7,5.5,20),"#e9edfb","paint",g(S*8.2,1.2,0),[0,x.a,Math.PI/2],v(1));for(let y of[-1,1])m.add(Qt(1.75,.18,22),"#7a5ad0","metal",g(S*(8.2+y*1.5),1.2,0),[0,x.a+Math.PI/2,0],v(1));m.add(ts(20),"#f4f6ff","paint",g(S*11.6,.6,0),[0,0,0],v(2.9)),m.add(q(12),"#ffcf5a","glow",g(S*11.6,2,2.35),[0,0,0],v(.62))}m.add(dt(.25,.5,4,10),"#9aa6d0","metal",g(-6,1.8,-7),[0,0,0],v(1)),m.add(zn([[0,0],[1.3,.25],[2.3,1],[2.4,1.05],[1.3,.4],[0,.15]],26),"#f4f6ff","paint",g(-6,4,-7),[.9,x.a,0],v(1)),m.add(dt(.05,.05,2,5),"#ff5a4a","paint",g(-6,4.8,-6),[.9,x.a,0],v(1));for(let S=0;S<3;S++)m.add(dt(.12,.12,2.4,6),"#9aa6d0","metal",g(6+S*3.4,.9,-7),[0,0,0],v(1)),m.add(Ht(3,.12,2.1,.04,1),"#2338a8","paint",g(6+S*3.4,2.3,-7),[.7,x.a,0],v(1)),m.add(Ht(3.15,.08,2.25,.04,1),"#dfe5fa","metal",g(6+S*3.4,2.25,-7),[.7,x.a,0],v(1));e.add(e.mesh(m))};c(.035,38,1,0),c(.165,-34,1.1,1),c(.52,-36,1,1),c(.575,36,1.15,0),c(.7,38,1,1),c(.93,36,.9,0);{let p=e.spot(.36,40,15),l=new wt,h=p.y-.5;l.add(dt(8,9,1.6,8),"#9aa6d0","paint",[p.x,h+.6,p.z]),l.add(dt(5,5,.2,28),"#2a3052","matte",[p.x,h+1.5,p.z]),l.add(Qt(5.2,.16,36),"#ffe15a","glow",[p.x,h+1.5,p.z],[Math.PI/2,0,0]);for(let g=0;g<9;g++)for(let[v,S]of[[-1,-1],[1,-1],[-1,1],[1,1]])l.add(Ht(.28,2.8,.28,.03,1),"#ff5a4a","paint",[p.x-7.4+v,h+2.6+g*2.7,p.z+S]),v===S&&l.add(dt(.09,.09,3.4,5),"#ffd0c8","metal",[p.x-7.4,h+2.6+g*2.7,p.z+S],[0,0,.63*(g%2?1:-1)]);for(let g of[9,19])l.add(Ht(3.6,.3,1,.05,1),"#ffe15a","paint",[p.x-4.9,h+g,p.z]);e.add(e.mesh(l));let u=new wt;u.add(zn([[1.1,0],[1.9,2],[2.4,6],[2.5,11],[2.1,16],[1.2,20],[0,23.5]],30),"#f6f8ff","paint",[0,2.6,0]),u.add(zn([[2.14,0],[1.24,4.05],[0,7.6]],30),"#ff5a4a","paint",[0,18.6,0]);for(let g of[7,13.4])u.add(Qt(g>9?2.5:2.42,.16,34),"#21d8ff","glow",[0,g,0],[Math.PI/2,0,0]);for(let g=0;g<4;g++){let v=g/4*It+.4,S=Math.cos(v),y=Math.sin(v);u.add(Ht(2.4,4.4,.35,.14,2),"#ff5a4a","paint",[S*3,3.6,y*3],vs(0,-v,0).multiply(vs(0,0,.42))),u.add(q(16),"#ffcf5a","glow",[S*2.25,15.2,y*2.25],[0,0,0],.55),u.add(Qt(.62,.13,18),"#c9d2f2","metal",[S*2.28,15.2,y*2.28],[0,-v+Math.PI/2,0])}u.add(dt(1.1,1.7,1.5,20,!0),"#5a6080","metal",[0,2.2,0]);let x=e.mesh(u);x.position.set(p.x,h+.2,p.z),e.add(x);let m=new Gt(new Zi(1.5,9,16,5,!0).rotateX(Math.PI).translate(0,-4.5,0),new Ee({transparent:!0,depthWrite:!1,blending:Qe,side:_e,uniforms:{uT:Me},vertexShader:"varying float y;uniform float uT;void main(){y=-position.y/9.;vec3 p=position;p.xz*=1.+.2*sin(uT*40.+p.y*3.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float y;void main(){vec3 c=mix(vec3(1.5,2.,4.),vec3(4.,1.2,.2),smoothstep(0.,.4,y));gl_FragColor=vec4(c*(1.-y),1.);}"}));m.position.y=2,x.add(m),s.push(()=>{let g=(Me.value+9)%34,v=Math.max(0,g-10);m.visible=g>8.2,x.position.y=h+.2+v*v*3.2,x.visible=v<13,x.position.x=p.x+(g>8.2&&g<11?Math.sin(g*70)*.08:0),v>=13&&g<33&&(m.visible=!1)})}for(let p=0;p<3;p++){let l=new wt,h=Ie(p+40);for(let u=0;u<5+p;u++){let x=u*2.4+p,m=(u?1.1:2.6)+h()*1.5,g=u?.35+h()*.35:.06,v=.22+m*.12,S=Qi(Math.cos(x)*g,1,Math.sin(x)*g),y=new N(0,m*.5,0).applyQuaternion(S);l.add(dt(v,v*.75,m,6),"#ffffff","cry",[Math.cos(x)*g*1.2+y.x,y.y-.2,Math.sin(x)*g*1.2+y.z],S);let w=new N(0,m+v*.6,0).applyQuaternion(S);l.add(Pe(v,v*1.5,6),"#ffffff","cry",[Math.cos(x)*g*1.2+w.x,w.y-.2+v*.1,Math.sin(x)*g*1.2+w.z],S)}e["kr"+p]=l}let f=["#2fe0ff","#ff4fc0","#8f6bff","#5affb0","#ffb03a"];e.scatter(190,7.4,40,1.6,(p,l,h,u,x)=>e.put("kr"+(n()*3|0),p,l,h,.7+n()*1.1,n()*6,f[(x/i.L*9+n()*1.4|0)%5],.9+n()*.5),{gap:5,low:2});for(let p=0,l=0;p<900&&l<70;p++){let h=-112+(n()-.5)*92,u=224+(n()-.5)*92,x=i.height(h,u);x>-14||(l++,e.put("kr"+(n()*3|0),h,x-.3,u,2+n()*3.5,n()*6,We(n,["#2fe0ff","#5affb0","#8f6bff"]),1+n()*.7))}for(let p=0;p<3;p++){e.flush("kr"+p,e["kr"+p],{cast:!1});let l=new wt;l.add(ji(p+60,2),"#ffffff","moon"),e["ro"+p]=l}e.scatter(420,7,52,1.3,(p,l,h,u)=>e.put("ro"+(n()*3|0),p,l-.1,h,.35+n()*n()*(u>22?4.2:1.3),n()*6,We(n,["#8d83bd","#a79ad2","#6f659f","#b9aede"]),.6+n()*.6),{gap:2.5});for(let p=0;p<70;p++){let l=n()*It,h=90+n()*190;e.put("as"+p%3,i.cx+Math.cos(l)*h,34+n()*70,i.cz+Math.sin(l)*h,1.5+n()*n()*8,n()*6,We(n,["#8d83bd","#c9a0a8","#6f659f"]),.8)}for(let p=0;p<3;p++)e.flush("ro"+p,e["ro"+p]),e.flush("as"+p,e["ro"+p],{cast:!1,cell:190});{let p=new wt;p.add(dt(.11,.17,3,8),"#c9d2f2","metal",[0,1.4,0]),p.add(Qt(.5,.09,20),"#ffffff","glow",[0,3.4,0]),p.add(q(10),"#ffffff","glow",[0,3.4,0],[0,0,0],.2);for(let l=18,h=0;l<i.L-8;l+=22,h++){if(e.bridge(l)||e.inLog(l))continue;let u=h%2?1:-1,x=e.place(l,u*(i.hw+5.9));e.put("lamp",x.x,x.y,x.z,1,Math.atan2(x.tx,x.tz),f[h%5])}e.flush("lamp",p,{tint:["glow"]})}{let p=[];for(let h=0;h<4;h++){let u=new wt;u.add(zn([[0,-.5],[1.6,-.35],[3,.1],[1.7,.55],[0,.6]],32),We(n,["#c9d2f2","#b98cff","#8df0c0"]),"paint"),u.add(ts(22),"#9ff3ff","paint",[0,.5,0],[0,0,0],[1.25,1.1,1.25]),u.add(Qt(2.55,.1,30),"#5a63a0","metal",[0,.12,0],[Math.PI/2,0,0]);for(let m=0;m<9;m++){let g=m/9*It;u.add(q(8),f[m%5],"glow",[Math.cos(g)*2.45,-.12,Math.sin(g)*2.45],[0,0,0],.2)}let x=e.mesh(u,!1);e.add(x),p.push(x)}let l=[[40,26,-30,46],[-120,34,-60,50],[-130,30,170,48],[-20,38,210,52]];s.push(()=>{let h=Me.value;p.forEach((u,x)=>{let[m,g,v,S]=l[x],y=h*.22+x*2;u.position.set(m+Math.cos(y)*S,g+Math.sin(h*.9+x)*3,v+Math.sin(y*1.3)*S),u.rotation.set(Math.sin(h+x)*.16,h*1.4,Math.cos(h*.8+x)*.16)})})}{let l=new Ue(1,1),h=new Ee({transparent:!0,depthWrite:!1,side:_e,blending:Qe,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float a=pow(v.x,3.)*smoothstep(.5,0.,abs(v.y-.5));gl_FragColor=vec4(vec3(1.2,1.7,2.4)*a*2.,1.);}"}),u=[];for(let x=0;x<5;x++){let m=new Gt(l,h);m.scale.set(46,1.1,1),m.frustumCulled=!1,e.add(m),u.push(m)}s.push((x,m)=>{u.forEach((g,v)=>{let S=(Me.value*.55+v*1.37)%5.5,y=Math.floor((Me.value*.55+v*1.37)/5.5),w=y*2.4+v;g.visible=S<1,g.position.set(m.position.x+Math.cos(w)*220+S*120,130-S*60,m.position.z+Math.sin(w)*220),g.rotation.set(0,0,-.46)})})}let d=()=>{let p=new wt;p.add(dt(1.15,1.25,.55,26),"#f4f6ff","paint",[0,.45,0]),p.add(Qt(1.2,.12,28),"#ff5a4a","paint",[0,.35,0],[Math.PI/2,0,0]),p.add(ts(18),"#2a3052","paint",[0,.7,0],[0,0,0],[.7,.5,.7]);for(let l of[-1,1]){p.add(q(10),"#35e0ff","glow",[l*.24,.98,.52],[0,0,0],.13),p.add(dt(.5,.5,.08,14),"#ffe15a","matte",[l*.9,.12,.8]);for(let h=0;h<6;h++)p.add(Ht(.9,.04,.07,.02,1),"#ffb03a","matte",[l*.9,.09,.8],[0,h*.52,0])}return p.add(dt(.03,.03,.7,5),"#c9d2f2","metal",[0,1.4,-.2]),p.add(q(8),"#ff3fa8","glow",[0,1.8,-.2],[0,0,0],.13),p};for(let[p,l]of[[.2,.75],[.505,-.9],[.685,.8]])e.hazard(p,d(),{w:l,spin:1,say:"Biep biep!"});return e.motes({n:160,col:"#9fc8ff",size:.1,k:.7}),e.done()}var Hv="vec2 sq=vW.xz*SC;vec2 si=floor(sq),sf=fract(sq)-.5;float sh=fract(sin(dot(si,vec2(12.98,78.23)))*43758.5);float sa=sh*6.283;vec2 sd=vec2(cos(sa),sin(sa));sf+=(vec2(fract(sh*7.1),fract(sh*11.3))-.5)*.35;float sl=clamp(dot(sf,sd),-.2,.2);float sp=smoothstep(.085,.06,length(sf-sd*sl))*step(.42,fract(sh*5.7));vec3 sc2=.5+.5*cos(6.283*(fract(sh*9.3)+vec3(0.,.33,.67)));sc2=sc2*.75+.2;";function Kd(i,t){let e=new Ar(i,t,202),{r:n,up:s,mats:r}=e,a=["#ff5d8f","#ffcf3c","#57c9f0","#7fd858","#b98cff","#ff8f4d"];r.sugar=ai({vertexColors:!0,roughness:.55,envMapIntensity:1},"float g1=texture2D(uN,vW.xy*.9+vW.zz*.7).r,g2=fract(sin(dot(floor(vW*26.),vec3(12.9,78.2,37.7)))*437.5);diffuseColor.rgb=mix(diffuseColor.rgb*(.86+g1*.28),vec3(1.),step(.86,g2)*.55);","","suiker"),r.cake=ai({vertexColors:!0,roughness:.92},"float g1=texture2D(uN,vec2(vW.x+vW.z,vW.y*1.3)*.22).r,g2=texture2D(uN,vW.xz*.9+vW.y).r;diffuseColor.rgb*=.55+g1*.45+g2*.45;","","cake");{let l=Ve("#ff9cc4"),h=Ve("#a6e8b4"),u=Ve("#ffeccb"),x=Ve("#d7b8ff"),m=Ve("#7a4528"),g=Ve("#ff8fb8");e.terrain((v,S,y,w,M,_)=>{let b=ze(S*.018+2,y*.018+6,3);v.copy(h).lerp(l,fe(.38,.56,b)),v.lerp(x,fe(.56,.72,ze(S*.022+20,y*.022,3))*.8),v.lerp(u,1-fe(i.hw+1,i.hw+4+gs(S*.2,y*.2)*3,M)),v.lerp(m,fe(.75,1.2,_)*.85),w<1.2&&v.lerp(g,fe(1.2,.2,w))},ai({vertexColors:!0,roughness:.6,envMapIntensity:.9},`float na=texture2D(uN,vW.xz*.02).r,nb=texture2D(uN,vW.xz*.11).r;diffuseColor.rgb*=.80+nb*.36;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.1,1.02,.95),na);${Hv.replace("SC","1.05")}float flt=smoothstep(.75,.92,vWN.y)*smoothstep(95.,45.,-vViewPosition.z*-1.);diffuseColor.rgb=mix(diffuseColor.rgb,sc2,sp*flt);`,"","snoepgrond"))}{let l=xn(1024,1024,(h,u,x)=>{let m=Ie(6);h.fillStyle="#6f3f26",h.fillRect(0,0,u,x);let g=u*.075,v=u*.85,S=4,y=8;for(let M=0;M<y;M++)for(let _=0;_<S;_++){let b=g+_*v/S,R=M*x/y,E=v/S,P=x/y;h.fillStyle=["#74432a","#7a472c","#6f3f26","#7f4c30"][m()*4|0],h.fillRect(b,R,E,P),h.fillStyle="rgba(255,214,170,.20)",h.fillRect(b+6,R+6,E-12,7),h.fillRect(b+6,R+6,7,P-12),h.fillStyle="rgba(50,20,8,.38)",h.fillRect(b+6,R+P-13,E-12,7),h.fillRect(b+E-13,R+6,7,P-12),h.fillStyle="rgba(50,20,8,.5)",h.fillRect(b-2,R,4,P),h.fillRect(b,R-2,E,4)}for(let M=0;M<900;M++){let _=g+m()*v,b=m()*x;h.fillStyle=`rgba(255,240,220,${.1+m()*.25})`,h.beginPath(),h.arc(_,b,1+m()*2,0,It),h.fill()}let w=u*.068;for(let M of[0,1]){let _=M?u-w:0;h.save(),h.beginPath(),h.rect(_,0,w,x),h.clip(),h.fillStyle="#fffaf2",h.fillRect(_,0,w,x),h.fillStyle="#f0395f";for(let R=-2;R<18;R++){let E=R*x/16;h.beginPath(),h.moveTo(_,E),h.lineTo(_+w,E-44*(M?-1:1)),h.lineTo(_+w,E-44*(M?-1:1)+32),h.lineTo(_,E+32),h.fill()}h.fillStyle="rgba(255,255,255,.45)",h.fillRect(_+w*.25,0,w*.14,x),h.fillStyle="rgba(120,20,40,.18)",h.fillRect(_+w*.8,0,w*.2,x),h.restore();let b=h.createLinearGradient(M?u-w:w,0,M?u-w*1.8:w*1.8,0);b.addColorStop(0,"rgba(50,20,8,.45)"),b.addColorStop(1,"rgba(50,20,8,0)"),h.fillStyle=b,h.fillRect(M?u-w*1.8:w,0,w*.8,x)}});e.road(new ve({map:l,normalMap:e.normal(3,120),normalScale:new bt(.14,.14),roughness:.5,envMapIntensity:.55,side:_e}))}e.deck({deck:["#e9b06a","#dd9f57","#eeba78"],gap:.97,round:.12,edge:["#fff4e0","#ff8fb8"],beam:"#c98a48",post:"#fff4f0",tip:a,rail:"#f0395f",railMat:"paint",sag:.15});{let l=new ve({color:"#ffb3cf",roughness:.16,envMapIntensity:1.1,normalMap:e.tx.normal,normalScale:new bt(.3,.3)});l.onBeforeCompile=u=>{u.uniforms.uT=Me,u.uniforms.uN={value:e.tx.noise},u.vertexShader=`varying vec3 vW;
`+u.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),u.fragmentShader=`varying vec3 vW;uniform float uT;uniform sampler2D uN;
`+u.fragmentShader.replace("#include <normal_fragment_maps>","vec3 w1=texture2D(normalMap,vW.xz*.03+uT*vec2(.01,.016)).xyz*2.-1.,w2=texture2D(normalMap,vW.zx*.07+uT*vec2(-.016,.01)).xyz*2.-1.;vec3 wv=normalize(vec3((w1.xy+w2.xy)*.16,1.)).xzy;normal=normalize((viewMatrix*vec4(wv,0.)).xyz);").replace("#include <color_fragment>","vec2 wq=vW.xz*.035+(texture2D(uN,vW.xz*.012+uT*.006).rg-.5)*1.6;float sw=sin(wq.x*9.+sin(wq.y*7.+uT*.3)*1.6);diffuseColor.rgb=mix(vec3(1.,.38,.58),vec3(1.,.80,.88),smoothstep(-.2,.7,sw));")},l.customProgramCacheKey=()=>"melk";let h=new Gt(new Ue(i.size*.98,i.size*.98).rotateX(-Math.PI/2),l);h.position.set(i.cx,0,i.cz),h.receiveShadow=!0,e.add(h)}e.gate({post:(l,h,u,x,m)=>{sc(l,[[h,u-.6,x],[h,u+5.5,x],[h,u+11.6,x]],.5,15,"#f0395f","#fffaf2"),l.add(dt(1.5,1.05,1.5,18),"#57c9f0","paint",[h,u+12,x]);for(let g=0;g<3;g++)l.add(q(18),"#fff0f6","sugar",[h,u+13.1+g*.75,x],[0,0,0],[1.5-g*.42,.66,1.5-g*.42]);l.add(q(14),"#f0234a","paint",[h,u+15.2,x],[0,0,0],.5)},bar:"#fffaf2",seat:["#f6c489","#ffd9a8"],seatMat:"cake",trim:"#fff0f6",trimMat:"paint",roof:["#ff8fb8","#fffaf2","#8fd8f5","#fffaf2"],roofMat:"paint",roofH:.5,ban:["#ff8fc0","#f0498f","#7a1f4a","#fff6c8"],deco:(l,h,u)=>{let x=Ie(3);for(let m=0;m<160;m++)l.save(),l.translate(x()*h,x()*u),l.rotate(x()*6),l.fillStyle=We(x,a),l.beginPath(),l.roundRect(-16,-5,32,10,5),l.fill(),l.restore()},line:["#5a2f1c","#fff6e4"],fans:["#ff6a5a","#ffcb3d","#6ad85a","#57b9f0","#b98cff","#ff8fc8"],fan:l=>{for(let h of[-1,1])l.add(q(7),"#ffffff","matte",[h*.2,1.4,0],[0,0,0],.17),l.add(q(6),"#1c1420","matte",[h*.16,1.08,.37],[0,0,0],.07),l.add(new Wn(.12,.3,2,5),"#ffffff","matte",[h*.5,.9,0],[0,0,h*-.8]);l.add(q(6),"#1c1420","matte",[0,.95,.42],[0,0,0],[.1,.04,.05])}}),e.flags(["#ff5d8f","#fffaf2","#57c9f0","#ffcf3c","#7fd858"],"#fffaf2",[-50,-36,14,34,48]),e.signs("#fffaf2","#f0395f","#8a5232");{let[l,h]=i.def.log.map(m=>m*i.L),u=Math.round((h-l)/8.5),x=i.hw+5.6;for(let m=0;m<=u;m++){let g=new wt,v=Vt(l,h,m/u),S=i.pos(v,0),y=i.at(i.py,v)+1.2,w=Math.atan2(S.tx,S.tz),M=["#ff7fb0","#7a4528","#fff0f6","#8fd8f5","#c8a0ff"][m%5],_=Ie(m+5);g.add(Qt(x,2.35,44),"#e0a056","cake",[0,0,0]),g.add(new Is(x,2.42,12,60),M,"paint",[0,0,-.28],[0,0,0],[1,1,.94]);for(let R=0;R<90;R++){let E=_()*Math.PI*1.25-.4,P=Math.PI*(1+_()),B=x+Math.cos(P)*2.45,L=Math.sin(P)*2.32-.28;g.add(Dn(.1,.36,5),We(_,M==="#fff0f6"?a:[...a,"#ffffff"]),"paint",[Math.cos(E)*B,Math.sin(E)*B,L],[_()*6,_()*6,_()*6])}let b=e.mesh(g);b.position.set(S.x,y,S.z),b.rotation.y=w,e.add(b)}}let o=(l,h,u,x,m)=>{let g=e.spot(l,h,6*u),v=new wt;for(let M=0;M<22;M++){let _=M/22*It;v.add(dt(.62,.44,5,6),M%2?"#fffaf2":x,"paint",[Math.cos(_)*4.1,2.3,Math.sin(_)*4.1],vs(0,-_,0).multiply(vs(0,0,-.16)))}v.add(dt(4.5,3.6,4.9,26),"#c98a48","cake",[0,2.3,0]);let S=["#ff9cc8","#fff3dc","#b4f0d0","#c8a8ff"][m%4];for(let M=0;M<5;M++)v.add(Qt(4.1-M*.95,1.15-M*.08,34),S,"sugar",[0,5.3+M*1.28,0],[Math.PI/2+.05*(M%2?1:-1),0,M]);v.add(q(16),S,"sugar",[0,10.3,0],[0,0,0],[1.5,1.5,1.5]),v.add(q(18),"#f0234a","paint",[0,12.3,0],[0,0,0],1.1),v.add(Wt([[0,13.2,0],[.3,14.4,0],[1.1,15.1,0]],.08,6,5),"#3f8a3a","matte");let y=Ie(m);for(let M=0;M<46;M++){let _=y()*It,b=y()*.9,R=Vt(5.1,1.6,b);v.add(Dn(.13,.5,5),We(y,a),"paint",[Math.cos(_)*R,5.5+b*5.2,Math.sin(_)*R],[y()*6,y()*6,y()*6])}let w=e.mesh(v);w.position.set(g.x,g.y-.5,g.z),w.scale.setScalar(u),e.add(w)},c=(l,h,u,x)=>{let m=e.spot(l,h,5*u),g=new wt;g.add(Pe(3.2,10,26),"#e8ab60","cake",[0,4.4,0],[Math.PI,0,0]);for(let y=0;y<12;y++)for(let w of[-1,1]){let M=[];for(let _=0;_<=6;_++){let b=_/6,R=y/12*It+w*b*1.4,E=3.25*(1-b*.97);M.push([Math.cos(R)*E,9.3-b*9.6,Math.sin(R)*E])}g.add(Wt(M,.09,10,4),"#b8783a","matte")}x.forEach((y,w)=>{let M=10.6+w*3.6,_=3.5-w*.45;g.add(q(24),y,"sugar",[0,M,0],[0,0,0],[_,_*.95,_]);for(let b=0;b<12;b++){let R=b/12*It+w;g.add(q(10),y,"sugar",[Math.cos(R)*_*.86,M-_*.5-b%3*.18,Math.sin(R)*_*.86],[0,0,0],.85)}});let v=10.6+(x.length-1)*3.6+3;g.add(dt(.45,.45,6,14),"#d89a54","cake",[1.5,v,.3],[0,0,-.35]),g.add(q(14),"#f0234a","paint",[-.4,v+.5,0],[0,0,0],.85);let S=e.mesh(g);S.position.set(m.x,m.y+.2,m.z),S.scale.setScalar(u),S.rotation.y=n()*6,e.add(S)},f=(l,h,u)=>{let x=e.spot(l,h,10*u),m=new wt;[[9,5,"#ffb3d1"],[6.6,4.4,"#fff3dc"],[4.2,3.8,"#a8e8f5"]].reduce((v,[S,y,w],M)=>{m.add(dt(S,S,y,44),"#d99c5c","cake",[0,v+y/2,0]),m.add(dt(S+.12,S+.12,y*.34,44),"#fff6ea","paint",[0,v+y*.42,0]),m.add(dt(S+.22,S+.16,.9,44),w,"paint",[0,v+y-.2,0]);for(let _=0;_<Math.round(S*3.2);_++){let b=_/Math.round(S*3.2)*It,R=.7+_*7%5*.34;m.add(Dn(.5,R,7),w,"paint",[Math.cos(b)*(S+.06),v+y-.4-R/2,Math.sin(b)*(S+.06)]),_%2&&m.add(q(10),"#fffaf2","sugar",[Math.cos(b)*(S-.5),v+y+.5,Math.sin(b)*(S-.5)],[0,0,0],.62)}return v+y},0);for(let v=0;v<6;v++){let S=v/6*It;sc(m,[[Math.cos(S)*2.4,13,Math.sin(S)*2.4],[Math.cos(S)*2.4,14.2,Math.sin(S)*2.4],[Math.cos(S)*2.4,15.6,Math.sin(S)*2.4]],.22,7,a[v],"#fffaf2"),m.add(q(10),"#ffb03a","glow",[Math.cos(S)*2.4,16.2,Math.sin(S)*2.4],[0,0,0],[.2,.42,.2])}let g=e.mesh(m);g.position.set(x.x,x.y-.8,x.z),g.scale.setScalar(u),e.add(g)};f(.325,44,1.05),f(.8,-38,.85),o(.06,30,1,"#57c9f0",0),o(.115,-27,.85,"#ff5d8f",1),o(.28,28,.9,"#7fd858",2),o(.6,27,1.1,"#b98cff",3),o(.93,-26,.9,"#ffcf3c",0),c(.145,26,1,["#ffb3d1","#fff3dc","#8a5232"]),c(.43,26,1.15,["#a8e8c8","#ffb3d1"]),c(.455,-25,.9,["#8fd8f5","#fff3dc","#ff9cc8"]),c(.635,26,1.1,["#ffcf3c","#ff8f6a","#ffb3d1"]),c(.875,-27,1,["#c8a8ff","#fff3dc"]);for(let l=0;l<3;l++){let h=new wt,u=[["#ff5d8f","#fffaf2"],["#57c9f0","#ffe98a"],["#7fd858","#fffaf2"]][l],x=[5.2,6.6,4.4][l],m=[1.7,2,1.45][l];h.add(dt(.13,.13,x,8),"#fffdf6","paint",[0,x/2-.4,0]),h.add(dt(m,m,.42,34),u[0],"paint",[0,x+m*.7,0],[Math.PI/2,0,0]);for(let g of[-1,1]){let v=[];for(let S=0;S<=34;S++){let y=S/34,w=y*It*2.6;v.push([Math.cos(w)*m*(.06+.84*y),x+m*.7+Math.sin(w)*m*(.06+.84*y),g*.2])}h.add(Wt(v,m*.1,44,5),u[1],"paint")}h.add(Qt(m,.2,36),u[0],"paint",[0,x+m*.7,0]);for(let g of[-1,1])h.add(Pe(.34,.7,8),"#ff5d8f","paint",[g*.36,x-.75,.12],[0,0,g*1.57]);e["lo"+l]=h}for(let l=0;l<2;l++){let h=new wt,u=[6,4.6][l];sc(h,[[0,-.5,0],[0,u*.5,0],[0,u,0],[.5,u+1.1,0],[1.5,u+1.3,0],[2.1,u+.5,0],[2.1,u-.2,0]],.34,22,["#f0395f","#37b86a"][l],"#fffaf2"),e["zk"+l]=h}for(let l=0;l<3;l++){let h=new wt,u=Ie(l+30),x=[4,5.4,3.2][l];sc(h,[[0,-.5,0],[.15,x*.5,0],[0,x+1,0]],.34,10,["#57c9f0","#ffcf3c","#b98cff"][l],"#fffaf2");let m=[[0,x+1.9,0,2.2]];for(let g=0;g<11;g++){let v=g*2.4,S=(g/10-.45)*2.6;m.push([Math.cos(v)*1.7*(1-Math.abs(S)*.18),x+2+S,Math.sin(v)*1.7*(1-Math.abs(S)*.18),1.05+u()*.5])}for(let[g,v,S,y]of m)h.add(q(10),"#ffffff","matte",[g,v,S],[0,0,0],y,(w,M)=>.74+.3*fe(x,x+4,M));e["sp"+l]=h}{let l=new wt;l.add(zn([[0,0],[1,0],[1.02,.2],[.82,1],[.5,1.35],[0,1.45]],20),"#ffffff","sugar"),e.wg=l;let h=new wt;h.add(dt(1.5,1.5,.36,26),"#d99c5c","cake",[0,1.3,0],[1.35,0,0]);let u=Ie(2);for(let m=0;m<11;m++){let g=m*2.4,v=Math.sqrt(m/11)*1.3;h.add(q(8),m%3?"#5a2f1c":a[m%6],"paint",[Math.cos(g)*v,1.3+Math.sin(g)*v*.97,.2+Math.sin(g)*v*.2],[0,0,0],[.2,.2,.14])}e.ko=h;let x=new wt;for(let m of[0,1])x.add(ts(22),"#ffffff","matte",[0,.5+m*.55,0],[m?0:Math.PI,0,0],[1.3,.5,1.3]);x.add(dt(1.2,1.2,.5,22),"#fff6ea","sugar",[0,.78,0]),e.ma=x}let d=["lo0","lo1","lo2","zk0","zk1","sp0","sp1","sp2","sp0","sp1","sp2"];e.scatter(300,7.2,50,1.5,(l,h,u,x,m,g)=>{let v=We(n,d);e.put(v,l,h-.1,u,(.8+n()*.6)*(x>30?1.35:1),v[0]==="s"?n()*6:Math.atan2(i.at(i.tx,m),i.at(i.tz,m))+(n()-.5)*.8,v[0]==="s"?We(n,["#ffb0d4","#ffd0e6","#b8e0ff","#ffe9a8","#d8c0ff"]):"#fff")},{gap:5.2,low:1.4}),e.scatter(620,6.3,30,1.5,(l,h,u)=>{let x=n();e.put(x<.72?"wg":x<.86?"ko":"ma",l,h-.05,u,.5+n()*n()*1.1,n()*6,We(n,a))},{gap:1.8,low:1.2,start:12});for(let l of["lo0","lo1","lo2","zk0","zk1","sp0","sp1","sp2"])e.flush(l,e[l],{tint:["matte"]});e.flush("wg",e.wg,{cast:!1}),e.flush("ko",e.ko,{tint:[],cast:!1}),e.flush("ma",e.ma,{tint:["matte"],cast:!1});{let l=new wt;l.add(q(16),"#ffffff","sugar",[0,0,0],[0,0,0],[10,9,10]);for(let h=0;h<13;h++){let u=h/13*It;l.add(q(7),"#ffffff","sugar",[Math.cos(u)*9.2,-3.4-h%3*.5,Math.sin(u)*9.2],[0,0,0],2.6)}for(let h=0;h<220;h++){let u=n()*It,x=70+n()*230,m=i.cx+Math.cos(u)*x,g=i.cz+Math.sin(u)*x;i.dst(m,g)<70||Math.abs(m-i.cx)>i.size/2-10||Math.abs(g-i.cz)>i.size/2-10||e.put("berg",m,i.height(m,g)+3,g,.8+n()*1.1,n()*6,We(n,["#ffb3d1","#fff3dc","#b4f0d0","#c8b0ff","#a8dcf5","#9a6040"]),.9+n()*.5)}e.flush("berg",l,{cast:!1})}{let l=[];for(let u=0;u<6;u++){let x=new wt,m=a[u],g=a[(u+2)%6];for(let S=0;S<12;S++)x.add(new On(1,4,14,S/12*It,It/12),S%2?m:"#fffaf2","paint",[0,0,0],[0,0,0],[4,4.6,4]);x.add(Pe(2,2.2,16),m,"paint",[0,-4.6,0],[Math.PI,0,0]),x.add(Ht(1.7,1.3,1.7,.25,2),"#d99c5c","cake",[0,-7.8,0]);for(let[S,y]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])x.add(dt(.04,.04,2.4,4),"#fffaf2","matte",[S,-6.2,y]);let v=e.mesh(x,!1);e.add(v),l.push(v)}let h=[[40,40,-150],[70,46,60],[180,42,-60],[-60,44,20],[170,50,120],[10,42,200]];s.push(()=>l.forEach((u,x)=>{let m=Me.value*.05+x*2;u.position.set(h[x][0]+Math.cos(m)*22,h[x][1]+Math.sin(m*5)*2,h[x][2]+Math.sin(m)*22),u.rotation.y=m*2}))}let p=l=>{let h=new wt;h.add(dt(1.35,1.45,.14,24),"#fffaf2","paint",[0,.1,0]),h.add(zn([[0,0],[1.2,0],[1.15,.35],[.95,1.1],[.75,1.5],[.3,1.62],[0,1.62]],26),l,"paint",[0,.16,0]);for(let u=0;u<8;u++){let x=u/8*It;h.add(q(8),l,"paint",[Math.cos(x)*1.1,.42,Math.sin(x)*1.1],[0,0,0],[.28,.3,.28])}for(let u of[-1,1])h.add(q(12),"#ffffff","paint",[u*.34,1.05,.86],[0,0,0],.24),h.add(q(10),"#1b1320","paint",[u*.34,1.05,1.03],[0,0,0],.13);return h.add(Wt([[-.22,.72,1.03],[0,.62,1.1],[.22,.72,1.03]],.04,6,5),"#7a1f4a","matte"),h.add(q(12),"#fffaf2","sugar",[0,1.85,0],[0,0,0],[.5,.3,.5]),h.add(q(10),"#f0234a","paint",[0,2.15,0],[0,0,0],.24),h};for(let[l,h,u]of[[.085,.75,"#ff8a3c"],[.355,-.85,"#7fd858"],[.63,.8,"#ff5d8f"]])e.hazard(l,p(u),{w:h,hop:.9,say:"Blubber!"});return e.motes({n:170,col:"#fff0f8",size:.16,k:.5,rise:-1.1}),e.done()}function jd(i,t){let e=new Ar(i,t,303),{r:n,up:s,mats:r}=e,a=["#ff6a7a","#ff9a3c","#ffd23c","#c86bff","#ff7ac8","#39d8b8"];r.sway=tc(new ve({vertexColors:!0,roughness:.7,side:_e}),.07),r.coral=ai({vertexColors:!0,roughness:.75},"float g1=fract(sin(dot(floor(vW*7.),vec3(12.9,78.2,37.7)))*437.5);diffuseColor.rgb*=.82+.3*g1;"+Hs,"totalEmissiveRadiance+=diffuseColor.rgb*(cau*.8+.05);","koraal"),r.reef=ai({vertexColors:!0,roughness:.92,flatShading:!1},"float g1=texture2D(uN,vW.xz*.16+vW.y*.11).r,g2=texture2D(uN,vW.xz*.6+vW.y*.5).r;diffuseColor.rgb*=.5+g1*.6+g2*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.18,.42)*(.5+g2),smoothstep(.52,.68,g1)*.6);"+Hs,"totalEmissiveRadiance+=diffuseColor.rgb*cau*1.1;","rif"),r.bone=ai({vertexColors:!0,roughness:.7},"float g1=texture2D(uN,vW.xz*.2+vW.y*.16).r;diffuseColor.rgb*=.78+g1*.4;"+Hs,"totalEmissiveRadiance+=diffuseColor.rgb*(cau*.7+.16);","bot"),r.wood=ai({vertexColors:!0,roughness:.9,side:_e},"float g1=texture2D(uN,vec2((vW.x+vW.z)*.3,vW.y*.06)).r,g2=texture2D(uN,vW.xz*.1+vW.y*.1).r;diffuseColor.rgb*=.5+g1*.9;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.30,.20),smoothstep(.48,.66,g2)*.7);"+Hs,"totalEmissiveRadiance+=diffuseColor.rgb*cau*.8;","wrak");{let l=Ve("#f2dcb4"),h=Ve("#e0b890"),u=Ve("#6a6f8a"),x=Ve("#3f6a88"),m=Ve("#123a5a"),g=Ve("#a85a90");e.terrain((v,S,y,w,M,_)=>{v.copy(l).lerp(h,ze(S*.04,y*.04,3)*1.2-.1),v.lerp(x,fe(30,90,M)*.55),v.lerp(u,fe(.5,1,_)),v.lerp(g,fe(.55,.7,ze(S*.05+9,y*.05,3))*fe(14,26,M)*.5),v.lerp(m,fe(0,-10,w))},ai({vertexColors:!0,roughness:.95,envMapIntensity:.6},"float nb=texture2D(uN,vW.xz*.12).r,nc=texture2D(uN,vW.xz*.8).r;float rp=sin(vW.x*1.5+vW.z*.9+texture2D(uN,vW.xz*.035).r*16.)*.5+.5;float fl=smoothstep(.8,.95,vWN.y);diffuseColor.rgb*=(.66+nb*.5)*(.72+nc*.5)*mix(1.,.80+rp*.3,fl);"+Hs,"totalEmissiveRadiance+=diffuseColor.rgb*vec3(.8,.95,1.)*cau*1.15;float dp=smoothstep(-6.,-22.,vW.y);totalEmissiveRadiance+=vec3(.05,.5,.9)*dp*.25;","zeebodem"))}{let l=xn(1024,1024,(u,x,m)=>{let g=Ie(7);u.fillStyle="#c9805a",u.fillRect(0,0,x,m);for(let y=0;y<4200;y++){let w=g()*x,M=g()*m,_=1+g()*g()*12;u.fillStyle=`rgba(${g()>.5?"140,96,52":"255,236,196"},${.05+g()*.1})`;for(let b of[-m,0,m])u.beginPath(),u.ellipse(w,M+b,_*1.5,_*.7,0,0,It),u.fill()}for(let y of[.32,.44,.56,.68]){let w=u.createLinearGradient((y-.04)*x,0,(y+.04)*x,0);w.addColorStop(0,"rgba(130,86,46,0)"),w.addColorStop(.5,"rgba(130,86,46,.30)"),w.addColorStop(1,"rgba(130,86,46,0)"),u.fillStyle=w,u.fillRect((y-.04)*x,0,.08*x,m)}for(let y=0;y<46;y++){let w=x*(.12+g()*.76),M=40+g()*(m-80),_=9+g()*9;if(u.save(),u.translate(w,M),u.rotate(g()*6),u.fillStyle=We(g,["#fff4e0","#ffc8b0","#f6a8a0","#c8e8e0"]),u.strokeStyle="rgba(110,60,40,.45)",u.lineWidth=2,y%3){u.beginPath();for(let b=0;b<=10;b++){let R=Math.PI*(1+b/10);u.lineTo(Math.cos(R)*_,Math.sin(R)*_*(b%2?1:.9))}u.lineTo(0,_*.5),u.closePath(),u.fill(),u.stroke();for(let b=1;b<5;b++){let R=Math.PI*(1+b/5);u.beginPath(),u.moveTo(0,_*.4),u.lineTo(Math.cos(R)*_*.9,Math.sin(R)*_*.85),u.stroke()}}else{u.fillStyle="#ff8a5a",u.beginPath();for(let b=0;b<10;b++){let R=b/10*It,E=b%2?_*.45:_*1.15;u.lineTo(Math.cos(R)*E,Math.sin(R)*E)}u.closePath(),u.fill(),u.stroke()}u.restore()}let v=x*.068,S=14;for(let y of[0,1])for(let w=0;w<S;w++){let M=w*m/S,_=y?x-v:0,b=m/S;u.fillStyle="#8a6a58",u.fillRect(_,M,v,b),u.fillStyle=w%2?"#fff4e6":"#ff7a6a",u.beginPath(),u.ellipse(_+v/2,M+b/2,v*.46,b*.45,0,0,It),u.fill(),u.strokeStyle="rgba(120,60,50,.35)",u.lineWidth=3;for(let R=-2;R<=2;R++)u.beginPath(),u.moveTo(_+v/2,M+b*.9),u.lineTo(_+v/2+R*v*.17,M+b*.12),u.stroke();u.fillStyle="rgba(255,255,255,.35)",u.beginPath(),u.ellipse(_+v*.38,M+b*.3,v*.13,b*.1,0,0,It),u.fill()}}),h=ai({map:l,normalMap:e.normal(4,260),normalScale:new bt(.6,.6),roughness:.9,side:_e},Hs,"totalEmissiveRadiance+=diffuseColor.rgb*cau*.9;","zeeweg");e.road(h)}e.deck({deck:["#9a7450","#8a6644","#a98058"],gap:.86,mat:"wood",beam:"#6a4a30",post:"#8a6644",tip:["#fff6ee","#ffd0d8"],rail:"#e0c890",sag:.25}),e.gate({post:(l,h,u,x,m)=>{for(let g=0;g<7;g++){let v=1.25-g*.1;l.add(dt(v*.62,v*.78,1.7,12),g%2?"#ff8a7a":"#fff0e0","coral",[h,u+g*1.62+.4,x])}l.add(q(20),"#fff6f8","paint",[h,u+12.4,x],[0,0,0],1);for(let g of[-1,1])for(let v=-3;v<=3;v++)l.add(q(10),"#ff9ab0","coral",[h+v*.44,u+12.1+Math.cos(v*.42)*.9,x+g*.95],vs(g*.5,0,-v*.22),[.26,1.25,.14])},bar:"#e0b060",seat:["#c88a70","#e0a080"],seatMat:"coral",roof:["#ff8a7a","#fff0e0"],roofMat:"coral",ban:["#19c0c0","#0a7f9a","#083a50","#fff0b0"],lit:.12,deco:(l,h,u)=>{for(let x=0;x<70;x++)l.strokeStyle="rgba(255,255,255,.35)",l.lineWidth=4,l.beginPath(),l.arc(x*137%h,x*71%u,6+x%5*5,0,It),l.stroke()},line:["#123a4a","#f4fff8"],fans:["#ff8f4d","#ffcb3d","#57d89a","#4fc5f8","#c27be8","#ff7ba6"],fan:l=>{for(let h of[-1,1])l.add(q(7),"#ffffff","matte",[h*.2,1.34,.18],[0,0,0],.16),l.add(q(6),"#1c1420","matte",[h*.2,1.36,.31],[0,0,0],.085),l.add(Pe(.2,.5,6),"#ffffff","matte",[h*.52,.8,0],[0,0,h*1.9]);l.add(Pe(.16,.55,6),"#ffffff","matte",[0,1.62,-.1],[-.3,0,0]),l.add(q(6),"#ff8fa0","matte",[0,1.02,.44],[0,0,0],[.14,.08,.07])}}),e.flags(["#ff8a7a","#ffe08a","#39d8b8","#fff6ee","#c86bff"],"#d8a878",[-50,-36,14,34,48]),e.signs("#fff4e0","#ff6a5a","#8a6644");{let[l,h]=i.def.log.map(g=>g*i.L),u=new wt,x=Math.round((h-l)/5.4),m=[];for(let g=0;g<=x;g++){let v=Vt(l,h,g/x),S=i.at(i.py,v),y=.82+.26*Math.sin(g/x*Math.PI),w=i.hw+3.6,M=11.5*y;for(let b of[-1,1]){let R=[];for(let E=0;E<=8;E++){let P=E/8,B=-.12+P*1.69,L=i.pos(v+Math.sin(P*3)*1.1,b*Math.cos(B)*w*(1+.16*Math.sin(P*3.1)));R.push([L.x,S-.9+Math.sin(B)*M,L.z])}for(let E=0;E<4;E++)u.add(Wt(R.slice(E*2,E*2+3),.62-E*.07,5,9),"#f6ecd4","bone");u.add(q(10),"#f6ecd4","bone",R[0],[0,0,0],.8)}let _=i.pos(v,0);m.push([_.x,S-.7+M,_.z]),u.add(q(14),"#fff6e2","bone",[_.x,S-.5+M,_.z],[0,Math.atan2(_.tx,_.tz),0],[1.5,.8,1.25]),u.add(Pe(.5,1.7,8),"#fff6e2","bone",[_.x,S+.8+M,_.z])}u.add(Wt(m,.6,x*3,9),"#efe2c4","bone"),e.add(e.mesh(u))}let o=(l,h,u,x)=>{let m=e.spot(l,h,13*u),g=new Ge,v=new wt,S=E=>{let P=3.9*Math.pow(Math.sin(Math.PI*me(.1+E*.86,0,1)),.55),B=Math.pow(Math.abs(E-.45)*2,2.4);return[P,B*2.6]},y=18;for(let E=0;E<y;E++){let P=E/y,B=(P-.5)*25;for(let L of[-1,1])for(let W=0;W<7;W++){if(L>0&&E>6&&E<10&&W>1&&W<6||(E*7+W*5+(L>0?3:0))%19===0)continue;let C=W/7*1.5,U=(W+1)/7*1.5,[D,V]=S(P),[z,J]=S((E+1)/y),$=(C+U)/2,K=(D+z)/2*Math.sin($)*L,nt=(V+J)/2+5.2*(1-Math.cos($)),k=Math.cos($)*L,Y=Math.sin($);v.add(Ht(1.28,.2,1.5,.04,1),["#8a6040","#7a5236","#96694a"][(E+W)%3],"wood",[K,nt,B],vs(0,-(z-D)/1.4*L*.9,0).multiply(vs(0,0,L*$)))}if(E%3===0)for(let L of[-1,1]){let[W,C]=S(P);v.add(Wt([0,.35,.7,1.05,1.4,1.55].map(U=>[W*.97*Math.sin(U)*L,C+5.2*(1-Math.cos(U))+(U>1.5?1:0),B]),.2,10,6),"#5d3e28","wood")}}for(let E=0;E<7;E++)v.add(Ht(6.6,.16,1.3,.03,1),"#9a7450","wood",[0,4.3,-9+E*1.45]);v.add(dt(.34,.46,13,10),"#6a4a30","wood",[0,9.6,-2],[.16,0,.1]),v.add(dt(.16,.2,8.5,8),"#6a4a30","wood",[.6,12,-1.2],[0,.3,1.45]),v.add(Qt(.9,.14,20),"#d8a848","metal",[2.9,3.6,11],[0,.7,0]),v.add(Ht(5.6,3,4,.2,2),"#8a6040","wood",[0,6.2,-10.4]);for(let E of[-1,1])v.add(q(12),"#ffd060","glow",[E*1.4,6.6,-12.42],[0,0,0],[.6,.6,.12]),v.add(Qt(.7,.12,18),"#d8a848","metal",[E*1.4,6.6,-12.45]);g.add(e.mesh(v));let w=new Ue(7.6,5.6,12,10),M=w.attributes.position;for(let E=0;E<M.count;E++){let P=M.getX(E),B=M.getY(E);M.setZ(E,Math.cos(P*.4)*1.1*Math.cos(B*.3)+gs(P,B)*.4),gs(P*1.3+5,B*1.3)>.78&&B<1&&M.setXYZ(E,P*.9,B+.5,M.getZ(E))}w.computeVertexNormals();let _=new Gt(w,new ve({color:"#f0e2c4",side:_e,roughness:.9}));_.position.set(.5,9,-1),_.rotation.set(0,.2,-.1),_.castShadow=!0,g.add(_),g.position.set(m.x,m.y-1,m.z),g.rotation.set(-.1,x??m.a+1.2,.26),g.scale.setScalar(u),e.add(g);let b=new wt,R=e.place(l*i.L,h-Math.sign(h)*12);b.add(Ht(1.9,.95,1.2,.1,2),"#8a5232","paint",[R.x,R.y+.45,R.z],[0,.5,0]),b.add(dt(.6,.6,1.9,18),"#96603c","paint",[R.x-.2,R.y+1.35,R.z-.55],[0,.5,Math.PI/2]);for(let E=0;E<16;E++)b.add(q(8),E%4?"#ffd23c":c(E),E%4?"metal":"glow",[R.x+(n()-.5)*1.5,R.y+1+n()*.3,R.z+(n()-.5)*.8+.1],[0,0,0],.2);e.add(e.mesh(b))},c=l=>["#ff4f80","#39e8c8","#57a8ff"][l%3];o(.185,32,1.15),o(.66,-31,1,2.2);let f=(l,h,u,x,m,g,v,S,y,w,M,_)=>{let b=[h+m*S,u+g*S,x+v*S];if(l.add(dt(y*.72,y,S*1.06,5,!0),"#ffffff",_,[(h+b[0])/2,(u+b[1])/2,(x+b[2])/2],Qi(m,g,v)),!w){l.add(q(6),"#fff6f0",_,b,[0,0,0],y*1.05);return}for(let R=0;R<(w>1?3:2);R++){let E=M()*It,P=.55+M()*.35,B=new N(m+Math.cos(E)*P,g*.9+.25,v+Math.sin(E)*P).normalize();f(l,...b,B.x,B.y,B.z,S*(.68+M()*.2),y*.74,w-1,M,_)}};for(let l=0;l<2;l++){let h=new wt,u=Ie(l+70);for(let x=0;x<3+l;x++){let m=x/(3+l)*It;f(h,Math.cos(m)*.15,-.2,Math.sin(m)*.15,Math.cos(m)*.45,1,Math.sin(m)*.45,.95,.2,2,u,"coral")}e["ta"+l]=h}{let l=new wt;for(let x=0;x<7;x++){let m=x*2.4,g=x?.55+x%2*.3:0,v=1.1+x*5%4*.45;l.add(zn([[.22,0],[.3,v*.6],[.42,v],[.34,v],[.2,v*.55],[0,v*.5]],12),"#ffffff","coral",[Math.cos(m)*g,-.1,Math.sin(m)*g],[Math.sin(m)*.22,0,-Math.cos(m)*.22])}e.buis=l,l=new wt;let h=ji(9,2),u=h.attributes.position;for(let x=0;x<u.count;x++){let m=u.getX(x),g=u.getY(x),v=u.getZ(x),S=1+.07*Math.sin(m*13+Math.sin(v*9)*2)*Math.sin(g*12+Math.cos(m*8)*2);u.setXYZ(x,m*S*1.2,g*S,v*S*1.2)}h.computeVertexNormals(),l.add(h,"#ffffff","coral",[0,.3,0]),e.brein=l,l=new wt;for(let x=0;x<3;x++){let m=new aa(1.5,22,.25,Math.PI-.5),g=m.attributes.position;for(let v=0;v<g.count;v++){let S=Math.atan2(g.getY(v),g.getX(v)),y=Math.hypot(g.getX(v),g.getY(v))*(1+.09*Math.sin(S*16));g.setXYZ(v,Math.cos(S)*y,Math.sin(S)*y,Math.sin(S*5)*.14*y)}m.computeVertexNormals(),l.add(m,"#ffffff","sway",[0,0,x*.25-.25],[0,x*.9,0],[1-.16*x,1-.16*x,1]);for(let v=0;v<7;v++){let S=.45+v*.38;l.add(dt(.025,.06,1.4,4),"#fff0f0","sway",[Math.cos(S)*.7*(1-.16*x),Math.sin(S)*.7*(1-.16*x),x*.25-.22],[0,0,S-Math.PI/2])}}e.waaier=l,l=new wt,l.add(dt(.7,.85,.7,16),"#ffe8e0","coral",[0,.2,0]);for(let x=0;x<17;x++){let m=Math.sqrt(x/17)*.72,g=x*2.4,v=.9+x%3*.12;l.add(Wt([[Math.cos(g)*m,.5,Math.sin(g)*m],[Math.cos(g)*m*1.25,.5+v*.5,Math.sin(g)*m*1.25],[Math.cos(g)*m*1.7,.5+v,Math.sin(g)*m*1.7]],.075,4,5),"#ffffff","sway"),l.add(q(6),"#fff8d0","sway",[Math.cos(g)*m*1.7,.5+v,Math.sin(g)*m*1.7],[0,0,0],.12)}e.anem=l;for(let x=0;x<2;x++){let m=[],g=[],v=[],S=Ie(x+3);for(let w=0;w<7;w++){let M=S()*It,_=S()*.9,b=(x?8:4)*(.6+S()*.6),R=.24+S()*.12,E=Math.cos(M)*_,P=Math.sin(M)*_,B=S()*3,L=9,W=(C,U)=>{let D=C/L,V=R*(1-D*.75)*(1+.3*Math.sin(C*1.9));return[E+Math.cos(B+D*2)*V*U+Math.sin(D*5+B)*.25,D*b-.3,P+Math.sin(B+D*2)*V*U]};for(let C=0;C<L;C++){let U=W(C,-1),D=W(C,1),V=W(C+1,-1),z=W(C+1,1);m.push(...U,...D,...V,...D,...z,...V);for(let J of[C,C,C+1,C,C+1,C+1]){let $=.4+.75*J/L;v.push($,$,$),g.push(Math.cos(B)*.3,.9,Math.sin(B)*.3)}}}let y=new de;y.setAttribute("position",new Ut(m,3)),y.setAttribute("normal",new Ut(g,3)),y.setAttribute("color",new Ut(v,3)),e["wier"+x]=[["sway",y]]}l=new wt,l.add(ji(21,2),"#ffffff","reef"),e.st0=l,l=new wt,l.add(ji(23,2),"#ffffff","reef"),l.add(ji(24,2),"#ffffff","reef",[.9,.3,.3],[0,1,0],.7),e.st1=l}let d=["ta0","ta1","buis","brein","waaier","anem"];e.scatter(620,6.4,34,1.5,(l,h,u)=>{let x=We(n,d);e.put(x,l,h-.05,u,.7+n()*.85,n()*6,We(n,a),.85+n()*.4)},{gap:1.9,low:-.5,start:12}),e.scatter(70,11,26,1.2,(l,h,u)=>{let x=We(n,["ta0","ta1","waaier","buis"]);e.put(x,l,h-.2,u,2.4+n()*2.2,n()*6,We(n,a))},{gap:9,low:0,size:3}),e.scatter(420,6.8,44,1.4,(l,h,u,x)=>e.put(x>18&&n()<.7?"wier1":"wier0",l,h,u,.8+n()*.7,n()*6,We(n,["#3fae5a","#2f9a6a","#7fc04a","#a8c84a"])),{gap:2.2,low:-1}),e.scatter(230,8.5,50,1.1,(l,h,u,x)=>e.put("st"+(n()*2|0),l,h-.2,u,.5+n()*n()*(x>24?6.5:1.6),n()*6,We(n,["#8a90a8","#a89a90","#7a88a0"]),.7+n()*.9),{gap:3});for(let l=0,h=0;l<700&&h<46;l++){let u=-56+(n()-.5)*80,x=232+(n()-.5)*70,m=i.height(u,x);m>-12||(h++,e.put(We(n,["ta0","ta1","anem"]),u,m,x,2.5+n()*3,n()*6,We(n,["#39e8c8","#57a8ff","#c86bff"])))}for(let l of d)e.flush(l,e[l],{cast:l[0]==="t"||l==="buis"});for(let l of["wier0","wier1"])e.flush(l,e[l],{cast:!1});for(let l of["st0","st1"])e.flush(l,e[l]);{let l=new wt;l.add(ts(18),"#ffb0b8","coral",[0,.45,0],[Math.PI,0,0],[.75,.5,.75]),l.add(q(14),"#fff6e0","glow",[0,.6,0],[0,0,0],.26);for(let h=-3;h<=3;h++)l.add(q(8),"#ffc8cc","coral",[h*.2,1,-.5],vs(-.35,0,-h*.2),[.15,.62,.08]);for(let h=16,u=0;h<i.L-8;h+=24,u++){if(e.bridge(h)||e.inLog(h))continue;let x=e.place(h,(u%2?1:-1)*(i.hw+5.8));e.put("parel",x.x,x.y,x.z,1.25,Math.atan2(-x.tx,-x.tz))}e.flush("parel",l)}{let l=new wt;l.add(q(9),"#ffffff","matte",[0,0,0],[0,0,0],[.16,.3,.5]),l.add(Pe(.26,.42,4),"#ffffff","matte",[0,0,-.62],[Math.PI/2,0,0],[.3,1,1]),l.add(Pe(.16,.3,4),"#ffffff","matte",[0,.3,-.05],[-.5,0,0],[.3,1,1]);for(let y of[-1,1])l.add(q(5),"#1b1320","matte",[y*.14,.06,.3],[0,0,0],.06);let h=l.geos().matte,u=[];[[-10,12,-60,26,"#ffb03a"],[-130,24,-60,30,"#ff6a7a"],[-215,24,30,28,"#ffe15a"],[-110,14,90,24,"#57e0ff"],[-60,16,215,34,"#ff8fd0"],[10,15,150,24,"#8dff9a"],[8,13,40,22,"#ffb03a"]].forEach(([y,w,M,_,b],R)=>{let P=new sn(h,Ze.matte,26),B=[];for(let L=0;L<26;L++)B.push([n()*.9,(n()-.5)*4,(n()-.5)*7,.9+n()*.7]),P.setColorAt(L,Ve(b).offsetHSL((n()-.5)*.06,0,(n()-.5)*.1));P.frustumCulled=!1,e.add(P),u.push([P,y,w,M,_,B,R])});let x=new jt,m=new we,g=new N(0,1,0),v=new N,S=new N;s.push((y,w)=>{let M=Me.value;for(let[_,b,R,E,P,B,L]of u){let W=Math.hypot(w.position.x-b,w.position.z-E)<P+110;_.visible=W,W&&(B.forEach((C,U)=>{let D=M*.33*(L%2?1:-1)+C[0]+L,V=P+C[2];v.set(b+Math.cos(D)*V,R+C[1]+Math.sin(M*.8+U)*.4,E+Math.sin(D)*V),m.setFromAxisAngle(g,(L%2?-D:-D+Math.PI)+Math.sin(M*9+U*2)*.16),_.setMatrixAt(U,x.compose(v,m,S.setScalar(C[3])))}),_.instanceMatrix.needsUpdate=!0)}})}{let l=new ve({vertexColors:!0,roughness:.25,transparent:!0,opacity:.72,side:_e,depthWrite:!1,envMapIntensity:1.4});l.onBeforeCompile=S=>{S.uniforms.uT=Me,S.vertexShader=`uniform float uT;varying float vy;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float jp=instanceMatrix[3].x;float pu=sin(uT*2.2+jp);transformed.xz*=position.y>-.1?1.+.14*pu*(1.-position.y):1.+.25*sin(uT*2.+position.y*1.4+jp);transformed.x+=position.y<0.?sin(uT*1.5+position.y*1.3+jp)*.28:0.;vy=position.y;`),S.fragmentShader=`varying float vy;
`+S.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(.55+.5*smoothstep(-.2,.1,vy)*smoothstep(.5,0.,vy));`)},l.customProgramCacheKey=()=>"kwal",r.kwal=l;let h=new wt;h.add(ts(22,1.75),"#ffffff","kwal",[0,0,0],[0,0,0],[1,.85,1]),h.add(q(12),"#ffffff","kwal",[0,.2,0],[0,0,0],[.45,.35,.45]);for(let S=0;S<9;S++){let y=S/9*It,w=S%2?.72:.4;h.add(Wt([0,1,2,3].map(M=>[Math.cos(y)*w*(1-M*.1),-.1-M*(S%2?.55:.85),Math.sin(y)*w*(1-M*.1)]),S%2?.03:.075,8,4),"#ffffff","kwal")}let u=h.geos().kwal,x=30,m=new sn(u,l,x),g=[],v=new jt;for(let S=0;S<x;S++){let y=e.place(S/x*i.L+n()*20,(n()<.5?-1:1)*(n()*26+3));g.push([y.x,Math.max(y.y,i.py[0]*0)+9+n()*9,y.z,.9+n()*1.5]),m.setColorAt(S,Ve(We(n,["#ff8fe0","#8fd0ff","#c8a0ff","#8ff5d8","#ffb89a"])))}m.frustumCulled=!1,m.renderOrder=4,e.add(m),s.push(()=>{let S=Me.value;g.forEach((y,w)=>{v.makeScale(y[3],y[3],y[3]).setPosition(y[0],y[1]+Math.sin(S*.6+w)*1.3,y[2]),m.setMatrixAt(w,v)}),m.instanceMatrix.needsUpdate=!0})}{let l=new wt,h="#3f78b0",u="#e6f2f8";l.add(q(36),h,"paint",[0,0,0],[0,0,0],[3.4,3,8.4]),l.add(q(30),u,"matte",[0,-.9,1.4],[0,0,0],[3.05,2.5,7]);for(let y of[-1,1])l.add(q(14),"#ffffff","paint",[y*2.85,.1,5],[0,0,0],.42),l.add(q(12),"#1b1320","paint",[y*3.12,.12,5.16],[0,0,0],.27),l.add(q(16),h,"paint",[y*4.1,-1.3,2],[0,y*.5,y*-.45],[2.4,.28,1]);l.add(Wt([[-2.6,-.5,6],[0,-1.1,8.35],[2.6,-.5,6]],.09,12,5),"#2a4a70","matte");let x=e.mesh(l,!1),m=new wt;m.add(Pe(2.1,7,16),h,"paint",[0,0,-2.2],[-Math.PI/2,0,0],[1,1,.85]);for(let y of[-1,1])m.add(q(16),h,"paint",[y*1.9,0,-5.7],[0,y*-.5,0],[2.2,.24,1.1]);let g=e.mesh(m,!1);g.position.z=-5.6,x.add(g),e.add(x);let v=[];for(let y=0;y<4;y++){let w=new wt;w.add(ts(20),"#5a9a4a","paint",[0,0,0],[0,0,0],[1.2,.75,1.45]);for(let b=0;b<7;b++){let R=b/6*It;w.add(dt(.34,.4,.1,6),"#8ac85a","paint",b?[Math.cos(R)*.7,.55,Math.sin(R)*.85]:[0,.76,0],b?[Math.sin(R)*.5,0,-Math.cos(R)*.5]:[0,0,0])}w.add(q(16),"#f0dca0","matte",[0,-.05,0],[0,0,0],[1.1,.25,1.35]),w.add(q(14),"#a8d878","matte",[0,.12,1.75],[0,0,0],[.42,.38,.5]);for(let b of[-1,1])w.add(q(8),"#1b1320","paint",[b*.3,.22,2],[0,0,0],.1),w.add(q(10),"#a8d878","matte",[b*.85,-.1,-1.2],[0,b*.6,0],[.5,.1,.3]);let M=e.mesh(w,!1),_=[-1,1].map(b=>{let R=new wt;R.add(q(12),"#a8d878","matte",[b*.9,0,0],[0,b*-.45,0],[1,.1,.38]);let E=R.mesh(!1);return E.position.set(b*.85,0,.8),M.add(E),[E,b]});e.add(M),v.push([M,_])}let S=[[0,17,-20,32],[-150,27,-10,46],[-95,19,140,38],[-10,20,190,34]];s.push(()=>{let y=Me.value,w=y*.07;x.position.set(-105+Math.cos(w)*105,40+Math.sin(y*.3)*3,60+Math.sin(w)*120),x.rotation.set(Math.sin(y*.3)*.06,-w+0,0),x.rotation.y=Math.atan2(-Math.sin(w)*105,Math.cos(w)*120),g.rotation.x=Math.sin(y*1.1)*.3,v.forEach(([M,_],b)=>{let[R,E,P,B]=S[b],L=y*.16+b*2;M.position.set(R+Math.cos(L)*B,E+Math.sin(y*.5+b)*1.5,P+Math.sin(L)*B),M.rotation.set(0,-L,0),M.rotateZ(-.2);for(let[W,C]of _)W.rotation.z=C*Math.sin(y*2.4+b)*.5})})}let p=()=>{let l=new wt,h="#ff5a3c";l.add(q(22),h,"paint",[0,.75,0],[0,0,0],[1.15,.6,.85]),l.add(q(18),"#ffb89a","matte",[0,.6,.15],[0,0,0],[.95,.45,.76]);for(let u of[-1,1]){l.add(dt(.06,.06,.5,6),h,"paint",[u*.32,1.45,.4]),l.add(q(12),"#ffffff","paint",[u*.32,1.75,.42],[0,0,0],.22),l.add(q(10),"#1b1320","paint",[u*.32,1.77,.58],[0,0,0],.12),l.add(Wt([[u*1,.8,.4],[u*1.6,1.1,.7],[u*1.6,1.6,.9]],.13,8,6),h,"paint"),l.add(q(14),h,"paint",[u*1.55,1.95,.95],[0,0,u*.3],[.36,.48,.26]),l.add(Pe(.16,.5,8),"#ffd0c0","paint",[u*1.35,2.4,.98],[0,0,u*.3]);for(let x=0;x<3;x++)l.add(Wt([[u*.9,.65,-.3+x*.25],[u*1.5,.7,-.5+x*.35],[u*1.7,.05,-.6+x*.4]],.08,8,5),h,"paint")}return l.add(Wt([[-.2,.68,.9],[0,.6,.95],[.2,.68,.9]],.035,6,5),"#7a2018","matte"),l};for(let[l,h]of[[.1,.9],[.455,-.8],[.715,.95]])e.hazard(l,p(),{w:h,hop:.12,face:1,say:"Knip knap!"});return e.rays(t.rays*.34,46),e.motes({n:210,col:"#cff6ff",size:.34,k:.9,rise:2.1,ring:1}),e.done()}var rc=(i,t)=>new Ee({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+i}),ac=class{constructor(t){let e=this.r=new Zl({canvas:t,antialias:!1,alpha:!!globalThis.ALPHA,powerPreference:"high-performance",stencil:!1});e.shadowMap.enabled=!0,e.shadowMap.type=Ns,e.toneMapping=ii,e.info.autoReset=!1,this.q=new Gt(new Ue(2,2)),this.q.frustumCulled=!1,this.qs=new Gi,this.qs.add(this.q),this.qc=new Ls,this.scale=1,this.boost=0;let n=()=>({t:{value:null},p:{value:new bt}});this.pre=rc("uniform sampler2D t;uniform vec2 p;vec3 g(vec2 o){vec3 c=min(texture2D(t,v+o*p).rgb,vec3(12.));return c/(1.+max(c.r,max(c.g,c.b))*.25);}void main(){vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.5,l),1.);}",n()),this.dn=rc("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+vec2(-1.,-1.)*p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+p).rgb;gl_FragColor=vec4(c/8.,1.);}",n()),this.upm=rc("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v+vec2(-2.,0.)*p).rgb+texture2D(t,v+vec2(2.,0.)*p).rgb+texture2D(t,v+vec2(0.,2.)*p).rgb+texture2D(t,v+vec2(0.,-2.)*p).rgb+2.*(texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v-p).rgb);gl_FragColor=vec4(c/12.,1.);}",n()),this.upm.blending=Qe,this.upm.transparent=!0,this.fin=rc(`uniform sampler2D t,b;uniform float ex,bl,bo,sat,asp,fade;
  vec3 aces(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 d=v-vec2(.5,.45);vec3 c=texture2D(t,v).rgb;float r=dot(d,d);if(bo>.01){float w=smoothstep(.03,.3,r)*bo;vec3 s=c;for(int i=1;i<7;i++)s+=texture2D(t,v-d*w*.012*float(i)).rgb;c=s/7.;}
  c+=texture2D(b,v).rgb*bl;c=aces(c*ex);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,sat),0.);c*=1.-smoothstep(.16,.62,r)*.34;c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c*fade,1.);}`,{t:{value:null},b:{value:null},ex:{value:1},bl:{value:.4},bo:{value:0},sat:{value:1.1},asp:{value:1},fade:{value:1}})}size(t,e,n){this.w=t,this.h=e,this.dpr=n,this.r.setPixelRatio(1),this.r.setSize(Math.round(t*n),Math.round(e*n),!1),this.alloc()}alloc(){let t=Math.max(2,Math.round(this.w*this.dpr*this.scale)),e=Math.max(2,Math.round(this.h*this.dpr*this.scale));this.rt&&this.rt.dispose(),(this.mips||[]).forEach(r=>r.dispose()),this.rt=new wn(t,e,{type:En,samples:this.scale<.6?2:4}),this.mips=[];let n=t,s=e;for(let r=0;r<5;r++)n=Math.max(2,n>>1),s=Math.max(2,s>>1),this.mips.push(new wn(n,s,{type:En,depthBuffer:!1}))}setScale(t){this.scale=t,this.alloc()}pass(t,e,n,s=!0){t.uniforms.p&&(t.uniforms.t.value=e.texture,t.uniforms.p.value.set(1/e.width,1/e.height)),this.q.material=t,this.r.setRenderTarget(n);let r=this.r.autoClear;this.r.autoClear=s,this.r.render(this.qs,this.qc),this.r.autoClear=r}render(t,e){let n=this.r,s=this.mips;n.info.reset(),n.setRenderTarget(this.rt),n.render(t,e),this.stats={calls:n.info.render.calls,tris:n.info.render.triangles},this.pass(this.pre,this.rt,s[0]);for(let a=1;a<5;a++)this.pass(this.dn,s[a-1],s[a]);for(let a=4;a>0;a--)this.pass(this.upm,s[a],s[a-1],!1);let r=this.fin.uniforms;r.t.value=this.rt.texture,r.b.value=s[0].texture,r.bo.value=this.boost,this.q.material=this.fin,n.setRenderTarget(null),n.render(this.qs,this.qc)}mood(t){let e=this.fin.uniforms;e.ex.value=t.exp,e.bl.value=t.bloom*.5,e.sat.value=t.sat}};var Xn=[{id:"plons",name:"Plons",what:"de rivierotter",kart:"de Badkuip",col:"#2fb5e0"},{id:"sloom",name:"Sloom",what:"de luiaard met haast",kart:"de Boomstam",col:"#8ac63f"},{id:"kwebbel",name:"Kwebbel",what:"de toekan",kart:"de Fruitmand",col:"#ffb02e"},{id:"klieder",name:"Klieder",what:"de kameleon",kart:"de Verfpot",col:"#b45be0"},{id:"boing",name:"Boing",what:"de boomkikker",kart:"de Bloemkelk",col:"#ff5d8f"},{id:"vlek",name:"Vlek",what:"de jaguar",kart:"de Trommel",col:"#ff6a3a"}],af="#1b1320";function Rr(i,t,e,n,s,r,a=[0,0,1]){i.add(q(16),"#ffffff","paint",[t,e,n],[0,0,0],s);let o=Math.hypot(...a),c=a.map(d=>d/o),f=(d,p,l,h=[0,0])=>i.add(q(14),l,"paint",[t+c[0]*s*d+h[0]*s,e+c[1]*s*d+h[1]*s,n+c[2]*s*d],[0,0,0],s*p);f(.42,.68,r),f(.66,.47,af),i.add(q(8),"#ffffff","glow",[t+c[0]*s*1.05+s*.2,e+c[1]*s*1.02+s*.28,n+c[2]*s*1.02],[0,0,0],s*.15)}var oc=(i,t,e,n=.3)=>{i.add(Qt(n,.085,20),e,"matte",[0,t,0],[Math.PI/2,0,0])},lc=(i,t,e,n=.38,s=.34)=>{for(let r of[-1,1])i.add(Wt([[r*s,n,0],[r*(s+.13),n-.16,.28],[r*.2,n-.1,.55]],.095,8,8),t,"matte"),i.add(q(12),e,"matte",[r*.2,n-.09,.57],[0,0,0],.125)},kv=(i,t,e,n,s=.5,r=.2)=>{i.add(Qt(s,.05,28),"#3a2a24","matte",[0,t,0],[Math.PI/2-.12,0,0]);for(let a of[-1,1])i.add(dt(.16,.17,.12,18),n,"metal",[a*r,t+.06,e],[Math.PI/2-.3,0,0]),i.add(q(14),"#8fe6ff","paint",[a*r,t+.08,e+.05],[-.3,0,0],[.13,.13,.05])},Gv={plons(i,t){let e="#8a5a3a",n="#e9cfa6";i.add(Dn(.33,.4,16),e,"matte",[0,.28,0]),i.add(q(16),n,"matte",[0,.28,.12],[0,0,0],[.26,.36,.25]),lc(i,e,"#6e4429"),oc(i,.64,"#ffcf3c"),i.add(Wt([[0,.1,-.25],[.08,.35,-.48],[.25,.8,-.55]],.1,8,8),e,"matte"),t.add(q(24),e,"matte",[0,.36,0],[0,0,0],[.5,.44,.46]),t.add(q(18),n,"matte",[0,.24,.22],[0,0,0],[.36,.27,.3]);for(let s of[-1,1]){t.add(q(14),n,"matte",[s*.13,.25,.44],[0,0,0],[.17,.13,.13]),t.add(q(12),e,"matte",[s*.42,.68,-.05],[0,0,0],.13),t.add(q(10),"#5d3822","matte",[s*.43,.69,.04],[0,0,0],.08),Rr(t,s*.2,.47,.35,.125,"#5b3a1e");for(let r of[-1,0,1])t.add(dt(.008,.004,.34,4),"#fff6e6","matte",[s*.4,.24+r*.05,.45],[0,0,Math.PI/2+s*r*.2])}t.add(q(12),af,"paint",[0,.33,.55],[0,0,0],[.09,.065,.06]),t.add(Wt([[-.1,.17,.5],[0,.13,.53],[.1,.17,.5]],.014,6,5),"#5d2b20","matte"),kv(t,.7,.42,"#ffb52e",.415,.17)},sloom(i,t){let e="#a98f6c",n="#f3e2bf",s="#5b4331";i.add(Dn(.35,.36,16),e,"matte",[0,.28,0]),i.add(q(16),n,"matte",[0,.28,.13],[0,0,0],[.26,.34,.26]),lc(i,e,s,.4,.36);for(let r of[-1,1])for(let a of[-1,0,1])i.add(Pe(.03,.16,6),"#fff3da","paint",[r*.2+a*.05,.3,.7],[Math.PI/2+.5,0,0]);oc(i,.63,"#ff6a4d"),t.add(q(24),e,"matte",[0,.36,-.02],[0,0,0],[.52,.47,.46]),t.add(q(20),n,"matte",[0,.33,.16],[0,0,0],[.42,.36,.34]);for(let r of[-1,1])t.add(q(14),s,"matte",[r*.23,.35,.38],[0,0,r*.55],[.19,.115,.12]),Rr(t,r*.18,.39,.43,.105,"#4a2f1c"),t.add(Wt([[r*.28,.52,.44],[r*.18,.55,.47],[r*.09,.53,.47]],.02,6,5),s,"matte");t.add(q(12),af,"paint",[0,.27,.5],[0,0,0],[.1,.07,.06]),t.add(Wt([[-.17,.17,.45],[0,.09,.49],[.17,.17,.45]],.018,8,5),"#5d2b20","matte");for(let r=0;r<7;r++)t.add(Pe(.07,.3,6),r%2?"#8fbf4a":e,"matte",[(r-3)*.07,.82,-.05-Math.abs(r-3)*.02],[-.3,0,-(r-3)*.22]);t.add(Qt(.5,.06,28),"#e8432f","matte",[0,.6,-.02],[Math.PI/2-.18,0,0]),t.add(q(8),"#e8432f","matte",[-.5,.55,-.12],[0,0,0],.1)},kwebbel(i,t){let e="#26222e",n="#fff7e6";i.add(Dn(.34,.36,16),e,"paint",[0,.28,0]),i.add(q(16),n,"matte",[0,.4,.13],[0,0,0],[.25,.3,.25]);for(let r of[-1,1])i.add(q(14),e,"matte",[r*.36,.3,.18],[-.7,0,r*.25],[.1,.34,.18]),i.add(q(10),"#2f7de0","matte",[r*.33,.24,.45],[0,0,0],.12);for(let r of[-1,0,1])i.add(Ht(.12,.04,.55,.02,1),r?e:"#e8432f","matte",[r*.12,.1,-.5],[.45,r*.2,0]);t.add(q(24),e,"paint",[0,.38,-.02],[0,0,0],[.44,.44,.43]),t.add(q(18),n,"matte",[0,.26,.13],[0,0,0],[.34,.28,.32]);let s=(r,a,o)=>t.add(q(20),a,"paint",r,[o[3]||0,0,0],o.slice(0,3));s([0,.4,.62],"#ffb02e",[.17,.2,.42,.12]),s([0,.44,.86],"#ff7a2e",[.13,.155,.24,.35]),s([0,.37,1.02],"#26222e",[.075,.09,.12,.6]),s([0,.29,.58],"#ff8f3a",[.13,.08,.33,.16]),s([0,.55,.6],"#8fd44a",[.05,.06,.3,.16]);for(let r of[-1,1])t.add(q(16),"#39c2e8","matte",[r*.25,.46,.24],[0,0,0],[.17,.19,.16]),Rr(t,r*.29,.48,.3,.125,"#2b6b30",[r*.5,.05,1]);for(let r of[-1,0,1])t.add(q(8),r?"#e8432f":"#ffcf3c","matte",[r*.05,.85,-.1-Math.abs(r)*.04],[-.5,0,-r*.45],[.05,.2,.06])},klieder(i,t){let e="#4cc76a",n="#d9f2a0",s="#ffd23c";i.add(Dn(.32,.38,16),e,"paint",[0,.28,0]),i.add(q(16),n,"matte",[0,.28,.11],[0,0,0],[.24,.35,.25]),lc(i,e,"#35a653");let r=[];for(let a=0;a<26;a++){let o=a/26*It*1.7,c=.36*(1-a/30);r.push([0,.45+Math.sin(o-1.2)*c,-.62-Math.cos(o-1.2)*c+0])}i.add(Wt([[0,.05,-.2],[0,.02,-.45],...r],.07,50,8),e,"paint"),oc(i,.62,"#b45be0"),t.add(q(24),e,"paint",[0,.34,0],[0,0,0],[.44,.38,.5]),t.add(q(18),e,"paint",[0,.25,.34],[0,0,0],[.31,.22,.3]),t.add(q(16),n,"matte",[0,.14,.26],[0,0,0],[.28,.14,.33]),t.add(new On(1,18,10),"#ff8a3c","paint",[0,.6,-.2],[-.55,0,0],[.07,.3,.34]);for(let a=0;a<4;a++)t.add(q(8),s,"paint",[0,.98-a*.17,-.38-a*.09+(a===0?.06:0)],[0,0,0],.07);for(let a of[-1,1])t.add(q(18),"#62d67c","paint",[a*.31,.5,.17],[0,0,0],.215),t.add(Qt(.15,.05,18),s,"paint",[a*.4,.53,.3],[0,a*.4,0],1),Rr(t,a*.37,.53,.27,.155,"#8a3fd0",[a*.45,.1,1]),t.add(q(8),s,"paint",[a*.38,.25,.2],[0,0,0],[.05,.08,.1]),t.add(q(6),"#2a7a40","matte",[a*.08,.33,.62],[0,0,0],.022);t.add(Wt([[-.27,.2,.45],[0,.13,.64],[.27,.2,.45]],.017,10,5),"#23663a","matte")},boing(i,t){let e="#5fd13e",n="#fff3c9",s="#2c7fe0",r="#ff7a2e";i.add(q(18),e,"paint",[0,.3,0],[0,0,0],[.37,.42,.33]),i.add(q(16),n,"paint",[0,.28,.1],[0,0,0],[.28,.34,.27]);for(let a of[-1,1]){i.add(q(12),s,"paint",[a*.34,.2,.02],[0,0,0],[.08,.26,.2]),i.add(Wt([[a*.3,.42,.05],[a*.46,.25,.3],[a*.2,.28,.55]],.07,8,8),e,"paint");for(let o of[-1,0,1])i.add(q(8),r,"paint",[a*.2+o*.08,.3,.62],[0,0,0],.055)}t.add(q(24),e,"paint",[0,.3,.02],[0,0,0],[.54,.37,.44]),t.add(q(20),n,"paint",[0,.2,.1],[0,0,0],[.48,.24,.39]);for(let a of[-1,1])t.add(q(18),e,"paint",[a*.32,.58,.1],[0,0,0],.225),Rr(t,a*.335,.61,.175,.185,"#ff3b2e",[a*.25,.05,1]),t.add(q(10),"#ff9db5","matte",[a*.41,.27,.33],[0,0,0],[.07,.05,.04]),t.add(q(6),"#2c7a2a","matte",[a*.06,.4,.46],[0,0,0],.02);t.add(Wt([[-.37,.3,.3],[-.2,.2,.45],[0,.17,.5],[.2,.2,.45],[.37,.3,.3]],.018,14,5),"#23662a","matte"),t.add(q(16),"#ff5d8f","matte",[0,.72,-.12],[0,0,0],[.2,.11,.2]);for(let a=0;a<5;a++)t.add(q(10),"#ff7fa8","matte",[Math.cos(a*1.257)*.17,.74,-.12+Math.sin(a*1.257)*.17],[0,0,0],[.11,.05,.11]);t.add(q(10),"#ffd23c","matte",[0,.82,-.12],[0,0,0],.07)},vlek(i,t){let e="#f5a63a",n="#fff3dc",s="#4a2a1c";i.add(Dn(.34,.38,16),e,"matte",[0,.28,0]),i.add(q(16),n,"matte",[0,.28,.12],[0,0,0],[.25,.35,.26]),lc(i,e,n),oc(i,.63,"#2fb5a0"),i.add(Wt([[0,.1,-.25],[.1,.1,-.6],[.3,.4,-.8],[.25,.75,-.75]],.08,12,8),e,"matte"),i.add(q(10),s,"matte",[.25,.78,-.75],[0,0,0],.11),t.add(q(24),e,"matte",[0,.36,0],[0,0,0],[.52,.45,.46]),t.add(q(14),n,"matte",[0,.15,.3],[0,0,0],[.24,.14,.2]);let r=(a,o,c,f)=>{let d=new N(a/.52,(o-.36)/.45,c/.46).normalize();t.add(q(8),s,"matte",[d.x*.52,.36+d.y*.45,d.z*.46],Qi(d.x,d.y,d.z),[f,.014,f])};for(let a of[-1,1]){t.add(q(14),n,"matte",[a*.12,.23,.42],[0,0,0],[.16,.13,.12]),t.add(q(14),e,"matte",[a*.38,.72,-.04],[0,0,0],[.17,.19,.1]),t.add(q(12),"#ff9db5","matte",[a*.38,.71,.03],[0,0,0],[.1,.12,.06]),t.add(q(12),n,"matte",[a*.2,.5,.34],[0,0,0],[.16,.17,.1]),Rr(t,a*.2,.46,.37,.125,"#2f9a3c"),r(a*.45,.5,.15,.075),r(a*.48,.3,.1,.06),r(a*.3,.78,.15,.06),r(a*.42,.4,-.2,.09),r(a*.25,.65,-.35,.09);for(let o of[-1,0,1])t.add(dt(.008,.004,.32,4),"#ffffff","matte",[a*.4,.22+o*.05,.43],[0,0,Math.PI/2+a*o*.2])}r(0,.9,.12,.06),r(0,.7,-.45,.09),t.add(q(12),"#e8577a","paint",[0,.31,.53],[0,0,0],[.085,.06,.055]),t.add(Wt([[-.14,.16,.47],[-.06,.13,.51],[0,.18,.53],[.06,.13,.51],[.14,.16,.47]],.015,12,5),"#5d2b20","matte")}},Vv=(i,t)=>{i.add(Ht(1,.16,2.1,.07),"#3a3440","metal",[0,.3,0]);for(let e of[.82,-.78])i.add(dt(.06,.06,1.5,10),"#c9ccd6","metal",[0,.36,e],[0,0,Math.PI/2]);i.add(Wt([[-.62,.34,1.1],[-.35,.34,1.36],[.35,.34,1.36],[.62,.34,1.1]],.075,14,8),"#e9ecf2","metal"),i.add(Wt([[-.6,.36,-1.08],[-.35,.36,-1.22],[.35,.36,-1.22],[.6,.36,-1.08]],.065,14,8),"#e9ecf2","metal");for(let e of[-1,1])i.add(Wt([[e*.34,.5,-.75],[e*.42,.62,-1.05],[e*.42,.72,-1.36]],.085,10,10),"#d7dae3","metal"),i.add(dt(.12,.1,.12,12),"#8f93a0","metal",[e*.42,.735,-1.4],[-1.25,0,0]),i.add(Ht(.2,.1,.75,.05),t,"paint",[e*.72,.34,0]);i.add(Wt([[.72,.45,.1],[.86,.62,.15],[.86,.72,.3],[.86,.74,.5]],.035,10,8),"#e8b53a","metal"),i.add(Pe(.16,.34,18),"#e8b53a","metal",[.86,.75,.62],[-Math.PI/2,0,0]),i.add(Qt(.16,.022,20),"#f6cf66","metal",[.86,.75,.79]),i.add(q(14),"#2a2230","paint",[.86,.72,.16],[0,0,0],[.1,.1,.14]),i.add(dt(.035,.035,.5,8),"#8f93a0","metal",[0,.72,.55],[-.95,0,0])},Wv={plons(i){i.add(zn([[0,0],[.5,.02],[.66,.2],[.72,.48],[.8,.55],[.78,.6],[.68,.56],[.6,.3],[.4,.14],[0,.12]],30),"#fdfdff","paint",[0,.38,0],[0,0,0],[.92,1,1.48]),i.add(Qt(.75,.055,34),"#2fb5e0","paint",[0,.955,0],[Math.PI/2,0,0],[.92,1.48,1]);for(let[e,n]of[[.5,.75],[-.5,.75],[.5,-.75],[-.5,-.75]])i.add(q(12),"#e8b53a","metal",[e,.34,n],[0,0,0],[.11,.16,.13]);i.add(Wt([[0,.9,1],[0,1.3,1],[0,1.36,.84],[0,1.24,.74]],.055,14,10),"#e8b53a","metal");for(let e of[-1,1])i.add(dt(.03,.03,.24,8),"#e8b53a","metal",[e*.16,1.05,1],[0,0,Math.PI/2]),i.add(q(10),e>0?"#ff5040":"#3a8fff","paint",[e*.28,1.05,1],[0,0,0],.07);for(let[e,n,s,r]of[[.45,1.02,-.7,.17],[.2,1.08,-.85,.2],[-.1,1.06,-.9,.22],[-.38,1.03,-.78,.18],[.55,.98,-.45,.12],[-.56,.98,-.5,.13],[.05,1.22,-.88,.14]])i.add(q(14),"#ffffff","paint",[e,n,s],[0,0,0],r);i.add(q(14),"#ffd23c","paint",[.5,1.03,.72],[0,0,0],[.15,.11,.19]),i.add(q(12),"#ffd23c","paint",[.5,1.18,.83],[0,0,0],.1),i.add(Pe(.05,.1,8),"#ff7a2e","paint",[.5,1.17,.95],[1.57,0,0])},sloom(i){i.add(dt(.6,.64,2,22),"#8a5f3a","matte",[0,.66,0],[Math.PI/2,0,0],1,(t,e,n)=>.75+.35*Math.abs(Math.sin(Math.atan2(e-.66,t)*9)));for(let t of[1.005,-1.005])for(let e=0;e<4;e++)i.add(dt(.56-e*.14,.56-e*.14,.02+e*.012,22),e%2?"#c99559":"#eac88f","matte",[0,.66,t],[Math.PI/2,0,0]);i.add(Ht(.86,.3,.95,.14),"#5a3d26","matte",[0,1.16,-.15]),i.add(Ht(.9,.5,.16,.07),"#8ac63f","paint",[0,1.36,-.62],[-.15,0,0]);for(let[t,e,n]of[[.5,1.05,.6],[-.48,1.1,.3],[.55,.9,-.6],[-.5,1,-.75]])i.add(q(12),"#7fbf45","matte",[t,e,n],[0,0,0],[.2,.09,.24]);for(let[t,e,n]of[[.36,.75,.14],[.2,.88,.1],[-.4,-.85,.13]])i.add(dt(.04*n*8,.05*n*8,.2,8),"#fff3da","matte",[t,1.2,e]),i.add(new On(1,16,8,0,It,0,1.6),"#ff5040","paint",[t,1.28,e],[0,0,0],[n,n*.8,n]),i.add(q(6),"#fff","paint",[t+n*.4,1.28+n*.6,e+n*.3],[0,0,0],n*.18);i.add(Wt([[-.5,.95,.75],[-.75,1.2,.85],[-.72,1.45,.95]],.06,8,7),"#7b5433","matte"),i.add(q(10),"#8ac63f","matte",[-.72,1.55,.97],[.4,0,.3],[.14,.05,.24])},kwebbel(i){let t="#d79a4a";for(let n=0;n<5;n++)for(let s=0;s<22;s++){let r=s/22*It,a=(s+n)%2*.05;i.add(Ht(.235,.13,.1,.04,1),(s+n)%2?t:"#b97a34","matte",[Math.cos(r)*(.66+n*.03+a),.46+n*.115,Math.sin(r)*(.98+n*.035+a)],[0,-r+Math.PI/2,0])}i.add(Qt(.83,.07,30),"#e6b15f","matte",[0,1,0],[Math.PI/2,0,0],[.97,1.4,1]),i.add(dt(.6,.55,.1,20),"#8a5a2c","matte",[0,.45,0],[0,0,0],[1,1,1.5]);let e=[["#ff4b3a",.3,1.06,.95,.2],["#ffb02e",-.05,1.1,1,.22],["#8fd44a",-.38,1.05,.88,.19],["#8a3fd0",.5,1.02,.7,.13],["#8a3fd0",.56,1.1,.6,.12],["#ff4b3a",-.3,1.08,-.95,.2],["#ffb02e",.08,1.12,-1.02,.22],["#8fd44a",.42,1.06,-.9,.19]];for(let[n,s,r,a,o]of e)i.add(q(16),n,"paint",[s,r,a],[0,0,0],o),i.add(dt(.012,.016,.1,5),"#5a3a22","matte",[s,r+o,a]),i.add(q(8),"#4f9a34","matte",[s+.06,r+o+.03,a],[0,0,.4],[.07,.015,.035]);i.add(Wt([[-.8,1,-.3],[-.78,1.5,-.5],[0,1.95,-.62],[.78,1.5,-.5],[.8,1,-.3]],.05,24,8),"#e6b15f","matte")},klieder(i){i.add(dt(.68,.68,.78,30),"#e9ecf4","metal",[0,.74,-.05],[0,0,0],[1,1,1.25]),i.add(dt(.69,.69,.46,30),"#b45be0","paint",[0,.72,-.05],[0,0,0],[1,1,1.25]);for(let e of[.38,1.13])i.add(Qt(.69,.045,30),"#cfd3de","metal",[0,e,-.05],[Math.PI/2,0,0],[1,1.25,1]);let t=["#ff4b3a","#ffd23c","#2fb5e0","#5fd13e","#ff7ab8"];for(let e=0;e<15;e++){let n=e/15*It+.2,s=.14+e*7%5*.08,r=Math.cos(n)*.7,a=Math.sin(n)*.875-.05;i.add(Dn(.065,s,8),t[e%5],"paint",[r,1.1-s/2,a]),i.add(q(10),t[e%5],"paint",[r,1.13,a],[0,0,0],[.1,.07,.1])}i.add(dt(.5,.5,.07,30),"#e9ecf4","metal",[0,.66,.93],[.42,0,0]),i.add(Qt(.5,.04,30),"#cfd3de","metal",[0,.67,.93],[Math.PI/2+.42,0,0]),i.add(q(20),"#ffd23c","paint",[0,.69,.94],[.42,0,0],[.4,.07,.4]);for(let[e,n]of[[-.2,.2],[.02,.3],[.22,.16]])i.add(Dn(.06,n,8),"#ffd23c","paint",[e,.5-n/2,1.36]);for(let e of[-1,1])i.add(dt(.035,.045,.8,8),"#e0a45a","paint",[e*.42,1.35,-.95],[-.5,0,-e*.15]),i.add(dt(.08,.07,.16,10),"#d7dae3","metal",[e*.48,1.72,-1.15],[-.5,0,-e*.15]),i.add(Pe(.09,.28,10),e>0?"#ff4b3a":"#2fb5e0","matte",[e*.51,1.92,-1.26],[-.5,0,-e*.15])},boing(i){let t="#ff5d8f";i.add(zn([[0,0],[.45,.03],[.62,.22],[.66,.5],[.6,.5],[.5,.25],[0,.15]],26),"#58b947","paint",[0,.36,0],[0,0,0],[1,1,1.4]);for(let e=0;e<9;e++){let n=e/9*It+.35;if(Math.abs(Math.sin(n)-.95)<.02)continue;let s=Math.cos(n),r=Math.sin(n);i.add(q(16),e%2?t:"#ff85ab","paint",[s*.7,.88,r*1],new we().setFromEuler(new un(0,-n,0)).multiply(new we().setFromEuler(new un(0,0,-.5))),[.07,.42,.36],(a,o)=>.72+.35*me((o-.5)/.7,0,1))}for(let e of[-1,1])i.add(q(14),"#7fd05a","paint",[e*.78,.5,-.35],[0,e*.3,e*.5],[.3,.05,.55]),i.add(Wt([[e*.15,.8,1.05],[e*.25,1.25,1.3],[e*.3,1.35,1.5]],.028,10,6),"#ffd23c","paint"),i.add(q(10),"#ffb02e","paint",[e*.3,1.37,1.53],[0,0,0],.085);for(let e=0;e<6;e++)i.add(q(10),"#bff2ff","paint",[Math.cos(e*2.1)*.72,.72+e%3*.13,Math.sin(e*2.1)*1.12],[0,0,0],.05)},vlek(i){i.add(dt(.66,.56,.62,28),"#d8432f","paint",[0,.7,0],[0,0,0],[1,1,1.42]);for(let t of[.42,.99])i.add(Qt(t>.6?.67:.58,.06,30),"#ffcf3c","metal",[0,t,0],[Math.PI/2,0,0],[1,1.42,1]);for(let t=0;t<14;t++){let e=t/14*It,n=(t+.5)/14*It;for(let[s,r]of[[e,n],[n,e+It/14]])i.add(Wt([[Math.cos(s)*.685,s===e?.97:.45,Math.sin(s)*.97],[Math.cos(r)*.66,s===e?.45:.97,Math.sin(r)*.94]].map((a,o)=>{let c=a[1]<.6;return[a[0]*(c?.9:1),a[1],a[2]*(c?.9:1)]}),.022,2,5),"#fff3da","matte")}i.add(q(20),"#2fb5a0","paint",[0,.6,1.02],[.3,0,0],[.5,.14,.34]);for(let t of[-1,0,1])i.add(q(12),t?"#fff3da":"#ffcf3c","paint",[t*.24,.72,1.06+(t?0:.06)],[.3,0,0],[.09,.04,.09]);for(let t of[-1,1])i.add(dt(.2,.17,.3,18),"#2fb5a0","paint",[t*.58,1.12,-.72]),i.add(dt(.205,.205,.04,18),"#fff3da","matte",[t*.58,1.28,-.72]),i.add(dt(.035,.035,.75,8),"#e0a45a","paint",[t*.3,1.35,-1],[-.5,0,t*.5]),i.add(q(10),"#fff3da","paint",[t*.13,1.65,-1.18],[0,0,0],.1)}},qv={plons:.5,sloom:1.02,kwebbel:.62,klieder:.85,boing:.62,vlek:.82},Qd={plons:"#fdfdff",sloom:"#f3e2bf",kwebbel:"#26222e",klieder:"#ffd23c",boing:"#5fd13e",vlek:"#ffcf3c"};function tp(i,t,e,n){let s=(a,o,c,f,d=q(10),p="paint")=>{let l=n(o);i.add(d,f,p,[Math.cos(a)*l,e+Math.sin(a)*l*.9,o],Qi(Math.cos(a),Math.sin(a),0),[c,c*.35,c])},r=[-.5,-.05,.4,.85];for(let a of[0,Math.PI])r.forEach((o,c)=>{let f=a?Math.PI-.1-c%2*.35:.1+c%2*.35;if(t==="plons")s(f,o,.13,"#bdf0ff");else if(t==="sloom")s(f,o,.17,"#7fbf45"),s(f+.2,o+.14,.09,"#5f9b3c");else if(t==="kwebbel")s(f,o,.15,["#ff4b3a","#ffb02e","#8fd44a","#8a3fd0"][c]);else if(t==="klieder")s(f,o,.16,["#ff4b3a","#2fb5e0","#5fd13e","#ff7ab8"][c]),s(f-.25,o+.1,.07,["#ff4b3a","#2fb5e0","#5fd13e","#ff7ab8"][c]);else if(t==="boing"){for(let d=0;d<5;d++){let p=d*It/5;s(f+Math.sin(p)*.17,o+Math.cos(p)*.11,.07,"#fff3da")}s(f,o,.07,"#ffd23c")}else s(f,o,.15,"#4a2a1c"),s(f,o+.01,.08,"#f5a63a")})}var Xv={raket(i,t,e){let n=Qd[t],s=a=>a<-.5?.56+.16*(a+1.3)/.8:a<.2?.72:.72-.5*Math.pow((a-.2)/1.7,1.6),r=[];for(let a=0;a<=16;a++){let o=-1.3+a/16*3.2;r.push([Math.max(.001,s(o)),o])}i.add(zn(r,30),e,"paint",[0,.72,0],[Math.PI/2,0,0],[1,1,.9]),i.add(zn([[.5,1.12],[.43,1.36],[.3,1.64],[.14,1.86],[0,1.98]].map(([a,o])=>[a*1.02,o]),26),n,"paint",[0,.72,0],[Math.PI/2,0,0],[1,1,.92]),i.add(q(12),"#ffcf3c","metal",[0,.72,2],[0,0,0],.1);for(let a of[-.95,1.08])i.add(Qt(s(a)+.015,.05,30),"#e9ecf2","metal",[0,.72,a],[0,0,0],[1,.92,1]);i.add(Qt(.5,.1,28),"#e9ecf2","metal",[0,1.3,-.2],[Math.PI/2,0,0],[1,1.15,1]),i.add(dt(.5,.42,.3,22),"#3a2a44","matte",[0,1.22,-.2],[0,0,0],[1,1,1.15]),i.add(Ht(.72,.62,.14,.07),n,"matte",[0,1.55,-.74],[-.22,0,0]);for(let a of[-1,1])i.add(Ht(.9,.1,.95,.05),n,"paint",[a*1,.6,-.72],[0,a*.5,a*-.18]),i.add(Dn(.2,.75,12),"#f4f6ff","paint",[a*1.36,.58,-.78],[Math.PI/2,0,0]),i.add(q(12),e,"paint",[a*1.36,.58,-.34],[0,0,0],[.2,.2,.34]),i.add(dt(.15,.22,.22,14,!0),"#8f93a0","metal",[a*1.36,.58,-1.36],[-Math.PI/2,0,0]),i.add(Wt([[a*.5,.34,.75],[a*.62,.12,.5],[a*.62,.12,-.6],[a*.5,.34,-.85]],.05,12,7),"#c9ccd6","metal"),i.add(q(10),"#8ff0ff","glow",[a*.36,.86,1.3],[0,0,0],[.11,.09,.1]);i.add(Ht(.1,1,.8,.05),n,"paint",[0,1.5,-1.12],[-.5,0,0]),i.add(dt(.36,.52,.34,20,!0),"#8f93a0","metal",[0,.72,-1.42],[Math.PI/2*-1,0,0]),i.add(dt(.3,.3,.04,18),"#ffb648","glow",[0,.72,-1.34],[Math.PI/2,0,0]),i.add(dt(.035,.035,.5,8),"#8f93a0","metal",[0,1.3,.42],[-.95,0,0]),tp(i,t,.72,s)},duik(i,t,e){let n=Qd[t],s=r=>.86*Math.sqrt(Math.max(0,1-Math.pow((r-.1)/1.65,2)));i.add(q(34),e,"paint",[0,.78,.1],[0,0,0],[.86,.74,1.65]),i.add(Qt(.865,.055,36),n,"paint",[0,.78,.1],[Math.PI/2,0,0],[1,1.91,1]),i.add(q(22),"#9fe9ff","paint",[0,.82,1.28],[0,0,0],[.5,.4,.46]),i.add(Qt(.5,.075,28),"#e8b53a","metal",[0,.82,1.42],[0,0,0],[1,.82,1]);for(let r=0;r<10;r++){let a=r/10*It;i.add(q(7),"#f6cf66","metal",[Math.cos(a)*.5,.82+Math.sin(a)*.41,1.49],[0,0,0],.045)}i.add(Qt(.52,.11,28),"#e8b53a","metal",[0,1.42,-.2],[Math.PI/2,0,0],[1,1.15,1]),i.add(dt(.52,.44,.34,22),"#3a2a44","matte",[0,1.3,-.2],[0,0,0],[1,1,1.15]),i.add(Ht(.72,.62,.14,.07),n,"matte",[0,1.62,-.74],[-.22,0,0]);for(let r of[-1,1])i.add(q(16),n,"paint",[r*.98,.62,-.15],[0,r*.4,r*-.25],[.42,.07,.38]),i.add(q(16),n,"paint",[r*.55,.82,-1.38],[0,r*-.35,0],[.42,.06,.24]),i.add(dt(.13,.16,.2,14),"#e9ecf2","metal",[r*.62,1.16,.82],[Math.PI/2-.1,0,0]),i.add(q(10),"#fff2b0","glow",[r*.62,1.17,.92],[0,0,0],[.11,.11,.05]),i.add(Qt(.24,.05,20),"#e8b53a","metal",[r*.83,.84,.3],[0,Math.PI/2,0]),i.add(q(14),"#9fe9ff","paint",[r*.8,.84,.3],[0,0,0],[.07,.22,.22]),i.add(Wt([[r*.45,.2,.7],[r*.5,.06,.5],[r*.5,.06,-.5],[r*.45,.2,-.7]],.05,12,7),"#c9ccd6","metal");i.add(q(14),n,"paint",[0,1.28,-1.3],[-.35,0,0],[.06,.42,.3]),i.add(Wt([[.62,1.1,-.5],[.66,1.9,-.5],[.66,2.02,-.4],[.66,2.04,-.2]],.06,12,8),"#e9ecf2","metal"),i.add(q(10),"#8ff0ff","glow",[.66,2.04,-.16],[0,0,0],[.07,.07,.03]),i.add(Qt(.4,.05,26),"#e9ecf2","metal",[0,.78,-1.72]),i.add(dt(.035,.035,.5,8),"#8f93a0","metal",[0,1.42,.42],[-.95,0,0]),tp(i,t,.76,r=>s(r)*.98)}},nf=null,sf=null,rf=null,cc=null;function Yv(){if(sf)return sf;let i=new wt;i.add(Qt(.27,.125,26),"#26222a","matte",[0,0,0],[0,Math.PI/2,0],[1,1,1.25]);for(let t=0;t<14;t++){let e=t/14*It;i.add(new Fn(.26,.07,.07),"#1b181f","matte",[0,Math.sin(e)*.385,Math.cos(e)*.385],[-e,0,0])}i.add(dt(.2,.2,.2,20),"#f6ead0","paint",[0,0,0],[0,0,Math.PI/2]);for(let t of[-1,1]){i.add(Qt(.19,.03,20),"#ffcf3c","metal",[t*.1,0,0],[0,Math.PI/2,0]),i.add(q(12),"#ffcf3c","metal",[t*.1,0,0],[0,0,0],[.06,.07,.07]);for(let e=0;e<5;e++){let n=e/5*It;i.add(q(8),"#12a391","paint",[t*.1,Math.sin(n)*.125,Math.cos(n)*.125],[0,0,0],[.02,.035,.035])}}return sf=i}function ep(i,t){let e=Xn[i],n=new Ge,s=new Ge,r=new wt,a=t?.9+(t==="duik"?.1:0):qv[e.id];t?Xv[t](r,e.id,e.col):(Vv(r,e.col),Wv[e.id](r)),s.add(r.mesh());let o=new Ge,c=new wt,f=new wt;Gv[e.id](c,f);let d=f.mesh();d.position.set(0,.62,.02);let p=c.mesh();o.add(p,d),o.position.set(0,a,-.2),s.add(o);let l=new wt;l.add(Qt(.19,.035,20),"#3a2a24","matte"),l.add(q(10),e.col,"paint",[0,0,0],[0,0,0],[.06,.06,.03]);for(let y=0;y<3;y++)l.add(dt(.015,.015,.19,6),"#c9ccd6","metal",[Math.sin(y*2.09)*.09,Math.cos(y*2.09)*.09,0],[0,0,-y*2.09]);let h=l.mesh(!1);h.position.set(0,a+(t?.5:.27),.42),h.rotation.x=-.55,s.add(h);let u=[];if(t){nf||(nf=new ni({color:"#dff8ff",roughness:.02,transparent:!0,opacity:.2,envMapIntensity:3,clearcoat:1,depthWrite:!1}));let y=new Gt(q(28),nf),w=e.id==="kwebbel";y.scale.set(.74,.74,w?.98:.74),y.position.set(0,.42,w?.3:.06),y.renderOrder=5,d.add(y);let M=new Gt(new wt().add(Qt(.44,.06,24),"#e9ecf2","metal",[0,0,0],[Math.PI/2,0,0]).geos().metal,Ze.metal);M.position.y=-.14,d.add(M)}let x=null;if(t==="duik"){let y=new wt;for(let w=0;w<4;w++)y.add(q(10),"#f6cf66","metal",[Math.cos(w*1.571)*.19,Math.sin(w*1.571)*.19,0],new we().setFromEuler(new un(0,0,w*1.571)).multiply(new we().setFromEuler(new un(.6,0,0))),[.19,.09,.03]);y.add(q(10),"#e8b53a","metal",[0,0,0],[0,0,0],.09),x=y.mesh(!1),x.position.set(0,.78,-1.72),s.add(x)}if(!t)for(let[y,w]of[[-.78,.82],[.78,.82],[-.8,-.78],[.8,-.78]]){let M=new Ge,_=Yv().mesh(),b=w<0?1.06:.92;_.scale.setScalar(b),M.position.set(y,.385*b+.03,w),M.add(_),n.add(M),u.push([M,_])}cc||(cc=new Ee({transparent:!0,depthWrite:!1,blending:Qe,uniforms:{uT:{value:0}},vertexShader:"varying float y;uniform float uT;void main(){y=position.y;vec3 p=position;p.xz*=1.+.18*sin(uT*50.+p.y*9.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float y;void main(){float t=clamp(y,0.,1.);vec3 c=mix(vec3(1.2,1.5,3.),vec3(3.2,1.1,.18),smoothstep(0.,.45,t));gl_FragColor=vec4(c*(1.-t)*1.3,1.);}"}));let m=(t==="raket"?[-1,1,0]:[-1,1]).map(y=>{let w=new Gt(new Zi(.17,1,12,4,!0).translate(0,.5,0),cc);return t==="raket"?(w.position.set(y*1.36,y?.58:.72,-1.42),w.rotation.x=-1.571,w.scale.x=w.scale.z=y?.9:1.9,w.userData.main=!y):(w.position.set(y*.42,.75,-1.42),w.rotation.x=-1.38),w.visible=!1,s.add(w),w});rf||(rf=xn(64,64,y=>{let w=y.createRadialGradient(32,32,4,32,32,32);w.addColorStop(0,"rgba(0,0,0,.62)"),w.addColorStop(.55,"rgba(0,0,0,.4)"),w.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=w,y.fillRect(0,0,64,64)}));let g=new Gt(new Ue(2.5,3.6).rotateX(-Math.PI/2),new Ci({map:rf,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));g.renderOrder=1;let v=new Gt(q(32),new ni({color:"#dff8ff",roughness:.02,transparent:!0,opacity:.15,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessMinimum:150,iridescenceThicknessMaximum:600,envMapIntensity:2.6,clearcoat:1,depthWrite:!1,emissive:"#4fc4ff",emissiveIntensity:.12}));v.scale.setScalar(1.9),v.position.y=1.05,v.visible=!1,v.renderOrder=7,n.add(v),n.add(s);let S={roll:0,pitch:0,spin:0,hr:0};return t&&g.scale.setScalar(1),{root:n,blob:g,ch:e,i,bub:v,veh:t,anim(y,w){S.roll=An(S.roll,w.steer*.1+w.slip*.16,9,y),S.pitch=An(S.pitch,w.boost?-.11:w.air?-.09:0,8,y),s.rotation.set(S.pitch,0,S.roll),s.position.y=t?.2+Math.sin(w.t*2.6+i*1.7)*.07:(w.air?0:Math.sin(w.t*38+i)*.011*me(w.v/15,0,1))+(w.v<.5?Math.sin(w.t*26)*.008:0),t&&(s.rotation.z+=w.steer*.14+w.slip*.1),x&&(x.rotation.z+=(4+w.v*1.2+(w.boost?20:0))*y);for(let M=0;M<u.length;M++){let[_,b]=u[M];b.rotation.x+=w.v*y/.4,M<2&&(_.rotation.y=An(_.rotation.y,-w.steer*.45+w.slip*.35,12,y))}h.rotation.z=An(h.rotation.z,w.steer*.9,12,y),S.hr=An(S.hr,-w.steer*.42-w.slip*.25,8,y),d.rotation.set(w.spin?0:Math.sin(w.t*9+i)*.02,S.hr+(w.look||0),w.steer*.13+(w.spin?Math.sin(w.t*22)*.35:0)),o.rotation.z=An(o.rotation.z,-w.steer*.12,8,y),o.position.y=a+(w.happy?Math.abs(Math.sin(w.t*7+i))*.22:0),d.scale.y=1+Math.sin(w.t*17+i*2)*.012,cc.uniforms.uT.value=w.t;for(let M of m)if(t==="raket"){let _=M.userData.main,b=(_?1.9:.9)*(w.boost?1.25:1);M.visible=!0,M.scale.set(b,(w.boost?2.3:_?.4+w.v*.02:.2+w.v*.012)+Math.random()*.22,b)}else M.visible=!!w.boost,M.scale.set(1,1.1+Math.random()*.5,1);v.visible=!!w.shield,w.shield&&v.scale.setScalar(1.86+Math.sin(w.t*6)*.05)}}}var hc=class{constructor(t=700){this.n=t,this.i=0,this.d=[];for(let s=0;s<t;s++)this.d.push({l:0});let e=this.g=new de;this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t);let n=(s,r,a)=>{let o=new Be(r,a);o.setUsage(Th),e.setAttribute(s,o)};n("position",this.p,3),n("c",this.c,4),n("s",this.s,1),this.m=new Ee({transparent:!0,depthWrite:!1,blending:nl,blendSrc:il,blendDst:xa,uniforms:{px:{value:500}},vertexShader:"attribute vec4 c;attribute float s;uniform float px;varying vec4 q;void main(){q=c;vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;gl_PointSize=min(s*px/-e.z,300.);}",fragmentShader:"varying vec4 q;void main(){float d=smoothstep(.5,.12,length(gl_PointCoord-.5));gl_FragColor=q*d;}"}),this.o=new Xi(e,this.m),this.o.frustumCulled=!1,this.o.renderOrder=8}add(t,e,n,s,r,a,o,c,f,d,p=1,l=!1,h=0,u=0){let x=this.d[this.i=(this.i+1)%this.n];Object.assign(x,{x:t,y:e,z:n,vx:s,vy:r,vz:a,l:o,L:o,s0:c,s1:f,r:d[0],gg:d[1],b:d[2],a:p,add:l,gr:h,drag:u})}burst(t,e,n,s,r,a,o={}){for(let c=0;c<s;c++){let f=Math.random()*It,d=Math.random()*1.4-.2,p=r*(.4+Math.random()*.8);this.add(t,e,n,Math.cos(f)*p*Math.cos(d),Math.sin(d)*p+(o.up||2),Math.sin(f)*p*Math.cos(d),(o.life||.9)*(.6+Math.random()*.7),o.s||.2,o.s1??.08,a[c%a.length],o.a??1,o.add,o.gr??-9,o.drag||0)}}step(t,e){this.m.uniforms.px.value=e;for(let n=0;n<this.n;n++){let s=this.d[n];if(s.l<=0){this.s[n]=0;continue}s.l-=t,s.vy+=s.gr*t;let r=1-s.drag*t;s.vx*=r,s.vz*=r,s.vy*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let a=Math.max(0,s.l/s.L),o=s.a*Math.min(1,a*2);this.p[n*3]=s.x,this.p[n*3+1]=s.y,this.p[n*3+2]=s.z,this.c[n*4]=s.r*o,this.c[n*4+1]=s.gg*o,this.c[n*4+2]=s.b*o,this.c[n*4+3]=s.add?0:o,this.s[n]=s.s1+(s.s0-s.s1)*a}for(let n of["position","c","s"])this.g.attributes[n].needsUpdate=!0}},_i=i=>{let t=new zt(i);return[t.r,t.g,t.b]},Zv={jungle:[["#b98450","#a87340","#c59160","#9c6a3b"],"#ffd23c","#12a391","#7b5433"],ruimte:[["#4a5378","#444d72","#515b84","#3e4668"],"#2fe0ff","#ff5db6","#c9d2f2"],snoep:[["#e9b06a","#dd9f57","#eeba78","#d99850"],"#ff5d8f","#57c9f0","#fffaf2"],zee:[["#9a7450","#8a6644","#a98058","#7f5c3c"],"#39d8b8","#ff8a7a","#8a6644"]};function np(i,t){let e=Zv[i.def.id],n=new Ge,s=Ie(21),r=[],a=[],o=["#ff5d8f","#ffb02e","#2fb5e0","#8a5be0"];for(let M of i.def.boxes)[-4.6,-1.55,1.55,4.6].forEach((_,b)=>{let R=M*i.L,E=i.pos(R,_),P=new wt,B=o[b];P.add(Ht(1.25,1.15,1.25,.16,3),B,"paint"),P.add(Ht(1.32,.3,.34,.06,2),"#fff3da","paint",[0,.5,0]),P.add(Ht(.34,.3,1.32,.06,2),"#fff3da","paint",[0,.5,0]);for(let W of[[.33,0],[0,.33]])P.add(Ht(W[0]?.34:1.31,1.18,W[0]?1.31:.34,.05,2),"#fff3da","paint");for(let W of[-1,1])P.add(Qt(.22,.075,16),"#ffe15a","paint",[W*.24,.82,0],[.2,0,W*.5]);P.add(q(10),"#ffe15a","paint",[0,.72,0],[0,0,0],.12);let L=P.mesh();L.position.set(E.x,i.at(i.py,R)+1.15,E.z),n.add(L),a.push({s:R,d:_,g:L,t:0,y:L.position.y})});let c=[],f=["#39d0ff","#ff6ab0","#8fe85a","#ffb13a"];for(let[M,_,b]of[[.045,0,2],[.17,-3,0],[.2,3,0],[.31,0,3],[.375,-3.5,0],[.43,2,0],[.5,0,-3],[.56,3,0],[.675,-3,0],[.72,0,3],[.78,2,0],[.86,-2,3],[.965,0,-2]])for(let R=0;R<6;R++){let E=M*i.L+R*3.1,P=_+Math.sin(R/5*Math.PI)*b;c.push({s:E,d:P,t:0,c:R%4})}let d=new wt;d.add(q(20),"#ffffff","paint",[0,0,0],[0,0,0],.42);let p=new ni({vertexColors:!0,roughness:.04,clearcoat:1,envMapIntensity:1.9,emissiveIntensity:t?.9:.35,emissive:"#ffffff"});p.onBeforeCompile=M=>{M.uniforms.uT=Me,M.vertexShader=`varying vec3 oP;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),M.fragmentShader=`varying vec3 oP;uniform float uT;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float sw=sin(atan(oP.z,oP.x)*2.+oP.y*13.);float sm=smoothstep(.25,.5,sw);vec3 bc=diffuseColor.rgb;diffuseColor.rgb=mix(bc,vec3(1.),sm*.85);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=mix(bc,vec3(1.),sm*.5)*.6;")};let l=new sn(d.geos().paint,p,c.length),h=new jt,u=new we,x=new N(.2,1,.1).normalize(),m=new N,g=new N;c.forEach((M,_)=>{let b=i.pos(M.s,M.d);M.x=b.x,M.z=b.z,M.y=i.ground(M.s,M.d)+.75,l.setColorAt(_,new zt(f[M.c]))}),l.castShadow=!0,l.frustumCulled=!1,n.add(l),r.push((M,_)=>{for(let b of a)b.t>0?(b.t-=M,b.g.visible=b.t<=0,b.pop=0):(b.pop=Math.min(1,(b.pop??1)+M*3),b.g.scale.setScalar(.25+.75*b.pop),b.g.rotation.set(Math.sin(_*1.3+b.d)*.14,_*1.1+b.d,0),b.g.position.y=b.y+Math.sin(_*2.4+b.d)*.15);c.forEach((b,R)=>{b.t>0&&(b.t-=M);let E=b.t>0?1e-4:1;l.setMatrixAt(R,h.compose(m.set(b.x,b.y+Math.sin(_*3+R)*.09,b.z),u.setFromAxisAngle(x,_*2.2+R*.5),g.set(E,E,E)))}),l.instanceMatrix.needsUpdate=!0});let v=new Ee({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{uT:Me},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uT;void main(){vec2 p=v;float y=fract(p.y*3.-abs(p.x-.5)*1.5-uT*1.9);float a=smoothstep(.02,.1,y)*smoothstep(.62,.5,y);float e=smoothstep(0.,.05,p.x)*smoothstep(1.,.95,p.x)*smoothstep(0.,.04,p.y)*smoothstep(1.,.96,p.y);float br=1.-smoothstep(.0,.045,min(p.x,1.-p.x))*1.;vec3 c=mix(vec3(.02,.20,.17),vec3(1.9,1.35,.12),a);c=mix(c,vec3(.15,1.5,1.2),br);gl_FragColor=vec4(c,(.82+.18*a)*max(e,br));}"}),S=i.def.pads.map(([M,_])=>({s:M*i.L,d:_,w:1.9,len:7})),y=(M,_,b,R,E,P=8)=>{let B=[],L=[],W=[];for(let U=0;U<=P;U++){let D=M+_*U/P;for(let V of[-1,0,1]){let z=i.pos(D,b+V*R);B.push(z.x,E(D,b+V*R),z.z),L.push((V+1)/2,U/P)}if(U<P)for(let V=0;V<2;V++){let z=U*3+V;W.push(z,z+1,z+3,z+1,z+4,z+3)}}let C=new de;return C.setAttribute("position",new Ut(B,3)),C.setAttribute("uv",new Ut(L,2)),C.setIndex(W),C.computeVertexNormals(),C};v.side=_e;for(let M of S){let _=new Gt(y(M.s,M.len,M.d,M.w,(b,R)=>i.at(i.py,b)+.1),v);_.renderOrder=1,n.add(_)}let w=xn(512,512,(M,_)=>{for(let b=0;b<8;b++){M.fillStyle=e[0][b%4],M.fillRect(0,b*64,_,64),M.fillStyle="rgba(40,20,8,.5)",M.fillRect(0,b*64,_,4),M.fillStyle="rgba(255,255,255,.1)",M.fillRect(0,b*64+5,_,5);for(let R=0;R<14;R++)M.fillStyle="rgba(60,32,14,.18)",M.fillRect(s()*_,b*64+10+s()*48,40+s()*160,2)}M.strokeStyle=e[1],M.lineWidth=44,M.lineJoin="miter";for(let b=0;b<2;b++)M.beginPath(),M.moveTo(90,300+b*170),M.lineTo(256,150+b*170),M.lineTo(422,300+b*170),M.stroke()});for(let M of i.ramps){let _=(P,B)=>i.at(i.py,P)+Math.pow(Math.max(0,i.wrap(P-M.s)>M.len+1?0:i.wrap(P-M.s))/M.len,1.35)*M.h+.06,b=new Gt(y(M.s,M.len,M.d,M.w,_,10),new ve({map:w,roughness:.7,side:_e}));b.castShadow=b.receiveShadow=!0,n.add(b);let R=new wt,E=P=>i.at(i.py,P);for(let P of[-1,1]){let B=[];for(let L=0;L<=8;L++){let W=M.s+M.len*L/8,C=i.pos(W,M.d+P*M.w);B.push([C.x,_(W)+.05,C.z]),L>1&&L%2===0&&R.add(dt(.1,.1,_(W)-E(W),8),e[3],"matte",[C.x,(_(W)+E(W))/2,C.z])}R.add(Wt(B,.11,12,8),e[2],"paint")}for(let P=0;P<5;P++){let B=i.pos(M.s+M.len-.05,M.d+(P-2)*M.w*.42);R.add(Ht(.18,M.h,.18,.03,1),e[3],"matte",[B.x,E(M.s+M.len)+M.h/2,B.z])}n.add(R.mesh())}return{group:n,boxes:a,mar:c,pads:S,step:(M,_)=>r.forEach(b=>b(M,_))}}function ip(){let i=new wt,t=Ie(3);i.add(q(22),"#d3123f","paint",[0,0,0],[0,0,0],[1.15,.13,1.05]);for(let e=0;e<9;e++){let n=e/9*It;i.add(q(12),"#d3123f","paint",[Math.cos(n)*1.05,0,Math.sin(n)*1],[0,0,0],[.28+t()*.25,.1,.26+t()*.22])}for(let e=0;e<7;e++)i.add(q(10),"#ff5470","paint",[(t()-.5)*1.3,.1,(t()-.5)*1.3],[0,0,0],[.13,.1,.13]);return i.mesh()}function sp(i){let t=new wt;return t.add(q(22),i,"paint",[0,0,0],[0,0,0],[.5,.5,.6]),t.add(Pe(.12,.16,10),i,"paint",[0,0,-.64],[Math.PI/2,0,0]),t.add(q(10),"#ffffff","glow",[.18,.26,.3],[0,0,0],[.1,.06,.08]),t.mesh()}function rp(){let i=new Gt(new fa(.72,1,48).rotateX(-Math.PI/2),new Ci({color:new zt(3,2.1,.5),transparent:!0,depthWrite:!1,blending:Qe,side:_e}));return i.renderOrder=6,i}var Jv=["boost","toet","pak","bel","tol","coin","splash","pop","hit","jump","drop","win","lose"],$v={boost:.7,toet:.6,pak:.6,bel:.7,tol:.6,coin:.38,splash:.8,pop:.5,hit:.5,drop:.5,jump:.3,win:.8,lose:.6},of=!0,lf=null,cf=[1,1],ie,oi,Cr,_s,Da=!0,hf=null,Hn=null,ks=null,Ua={},ff={},ap={},$t={unlock(){if(!ie){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;ie=new i,oi=ie.createGain(),oi.gain.value=Da?1:0;let t=ie.createDynamicsCompressor();oi.connect(t),t.connect(ie.destination),Cr=ie.createGain(),Cr.gain.value=.5,Cr.connect(oi),Jv.forEach(Na),Na("sfeer").then(l=>{if(!l)return;ks=ie.createBufferSource(),ks.buffer=l,ks.loop=!0,ks.loopStart=.15,ks.loopEnd=l.duration-.15;let h=ie.createGain();h.gain.value=of?.16:0,lf=h,ks.connect(h),h.connect(oi),ks.start()});let e=ie.createOscillator(),n=ie.createOscillator(),s=ie.createBiquadFilter(),r=ie.createGain();e.type="sawtooth",n.type="square",e.frequency.value=n.frequency.value=40,s.type="lowpass",s.frequency.value=300,r.gain.value=0;let a=ie.createGain();a.gain.value=.35,e.connect(s),n.connect(a),a.connect(s),s.connect(r),r.connect(oi),e.start(),n.start();let o=ie.createBuffer(1,ie.sampleRate,ie.sampleRate),c=o.getChannelData(0);for(let l=0;l<c.length;l++)c[l]=Math.random()*2-1;let f=ie.createBufferSource();f.buffer=o,f.loop=!0;let d=ie.createBiquadFilter();d.type="bandpass",d.frequency.value=900,d.Q.value=.8;let p=ie.createGain();p.gain.value=0,f.connect(d),d.connect(p),p.connect(oi),f.start(),_s={o1:e,o2:n,f:s,g:r,nf:d,ng:p}}ie.state!=="running"&&ie.resume().catch(()=>{})},set(i){Da=i,oi&&(oi.gain.value=i?1:0)},play(i,t=1,e=1){if(!ie||!Da)return;let n=ie.currentTime;if(n-(ap[i]||-1)<.05)return;if(ap[i]=n,!Ua[i])return void Na(i);let s=ie.createBufferSource(),r=ie.createGain();return s.buffer=Ua[i],s.playbackRate.value=e,r.gain.value=($v[i]||.8)*t,s.connect(r),r.connect(oi),s.start(),s},say(i){!ie||!Da||Na(i).then(t=>{if(!t)return;let e=ie.createBufferSource(),n=ie.createGain();e.buffer=t,n.gain.value=1.05,e.connect(n),n.connect(oi),Cr.gain.setTargetAtTime(.2,ie.currentTime,.05),Cr.gain.setTargetAtTime(.5,ie.currentTime+t.duration,.25),e.start()})},world(i,t){of=i==="jungle",lf&&(lf.gain.value=of?.16:0),cf=t==="raket"?[1.7,5]:t==="duik"?[.62,1.6]:[1,1]},beep(i,t=.16,e=.25){if(!ie||!Da)return;let n=ie.currentTime,s=ie.createOscillator(),r=ie.createGain();s.type="triangle",s.frequency.value=i,r.gain.setValueAtTime(e,n),r.gain.exponentialRampToValueAtTime(1e-4,n+t),s.connect(r),r.connect(oi),s.start(n),s.stop(n+t+.02)},music(i,t=1){if(hf===i&&Hn){Hn.playbackRate.value=t;return}if(Hn){try{Hn.stop()}catch{}Hn=null}hf=i,!(!i||!ie)&&Na("m_"+i).then(e=>{!e||hf!==i||Hn||(Hn=ie.createBufferSource(),Hn.buffer=e,Hn.loop=!0,Hn.loopStart=.06,Hn.loopEnd=e.duration-.06,Hn.playbackRate.value=t,Hn.connect(Cr),Hn.start(0,.06))})},engine(i,t,e,n,s){if(!_s)return;let r=ie.currentTime,a=(38+i*3.1+(t?26:0))*cf[0];_s.o1.frequency.setTargetAtTime(a,r,.05),_s.o2.frequency.setTargetAtTime(a*.503,r,.05),_s.f.frequency.setTargetAtTime(220+i*26+(t?500:0),r,.08),_s.g.gain.setTargetAtTime(s?.075+i*.0012:0,r,.08),_s.nf.frequency.setTargetAtTime(n?420:1300,r,.05),_s.ng.gain.setTargetAtTime(s?e?.09:n?.1:.012*cf[1]:0,r,.06)},pause(i){ie&&(i?ie.suspend():ie.resume()).catch(()=>{})},get ready(){return!!ie}};function Na(i){return Ua[i]?Promise.resolve(Ua[i]):ie?ff[i]||(ff[i]=(async()=>{try{let t,e=window.TT_ASSETS&&window.TT_ASSETS[i];if(e){let n=atob(e),s=new Uint8Array(n.length);for(let r=0;r<s.length;r++)s[r]=n.charCodeAt(r);t=s.buffer}else{let n=await fetch("audio/"+i+".mp3");if(!n.ok)throw 0;t=await n.arrayBuffer()}return Ua[i]=await new Promise((n,s)=>ie.decodeAudioData(t,n,s))}catch{return delete ff[i],null}})()):Promise.resolve(null)}var Ur=i=>document.querySelector(i),Mi=Ur("#ui"),ne=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.innerHTML=e),n},on=(i,t="")=>`<svg viewBox="0 0 64 64" ${t}>${i}</svg>`,yi='stroke="#0d2f28" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',hn={pepper:on(`<path ${yi} fill="#ff4b2e" d="M44 18c10 8 8 34-22 40-8 1-14-3-14-7 14 0 20-10 20-20 0-9 8-18 16-13z"/><path ${yi} fill="#5fc13e" d="M34 20c2-7 12-9 15 1-5-3-9 2-15-1zM43 14c0-5 3-8 8-8"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M42 27c2 8-1 15-7 20"/>`),jam:on(`<path ${yi} fill="#e0184a" d="M14 24h36l3 8v20a7 7 0 0 1-7 7H18a7 7 0 0 1-7-7V32z"/><path ${yi} fill="#ffb02e" d="M12 10h40v13H12z"/><path ${yi} fill="#fff3da" d="M18 36h28v14H18z"/><circle cx="32" cy="43" r="4.500" fill="#e0184a"/>`),ballon:on(`<path ${yi} fill="#2fb5e0" d="M32 50C10 40 12 7 32 7s22 33 0 43z"/><path ${yi} fill="#2fb5e0" d="m27 57 5-7 5 7z"/><path fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" d="M23 27c0-6 3-10 7-11"/>`),bel:on(`<circle ${yi} cx="32" cy="32" r="25" fill="#bdf0ff"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M17 30c1-7 6-12 12-13"/><circle cx="45" cy="44" r="3.500" fill="#ff9fd0"/><circle cx="38" cy="49" r="2" fill="#fff"/>`),toet:on(`<path ${yi} fill="#ffc02e" d="M24 26 54 10v44L24 38z"/><path ${yi} fill="#e8432f" d="M8 25h10a6 6 0 0 1 6 6v2a6 6 0 0 1-6 6H8a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z"/><path ${yi} fill="#ffe07a" d="M54 10c6 6 6 38 0 44-4-8-4-36 0-44z"/>`),drift:on('<path fill="none" stroke="#fff3da" stroke-width="6" stroke-linecap="round" d="M12 54c0-26 12-36 34-36M26 56c0-18 8-24 22-24"/><path fill="#fff3da" d="m42 6 18 12-18 12z"/>'),l:on('<path fill="#fff3da" d="M44 10v44L12 32z"/>'),r:on('<path fill="#fff3da" d="M20 10v44l32-22z"/>'),back:on('<path fill="none" stroke="#fff3da" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M40 12 20 32l20 20"/>'),pause:on('<path stroke="#fff3da" stroke-width="10" stroke-linecap="round" d="M22 14v36M42 14v36"/>'),on:on('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M10 24h11l13-11v38L21 40H10z"/><path fill="none" stroke="#fff3da" stroke-width="5" stroke-linecap="round" d="M43 24q5 8 0 16M51 17q10 15 0 30"/>'),off:on('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M10 24h11l13-11v38L21 40H10z"/><path stroke="#fff3da" stroke-width="5" stroke-linecap="round" d="m44 24 14 16M58 24 44 40"/>'),full:on('<path fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M10 24V10h14M40 10h14v14M54 40v14H40M24 54H10V40"/>'),small:on('<path fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M24 10v14H10M54 24H40V10M40 54V40h14M10 40h14v14"/>'),home:on('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M32 10 8 32h7v20h12V38h10v14h12V32h7z"/>'),star:i=>on(`<path fill="${i?"#ffc02e":"#dcc79a"}" stroke="#0d2f28" stroke-width="4" stroke-linejoin="round" d="m32 5 8 17 19 2-14 13 4 19-17-10-17 10 4-19L5 24l19-2z"/>`),mar:on('<circle cx="32" cy="32" r="26" fill="#39d0ff"/><path fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" d="M16 40c8 4 10-18 18-16s8 12 14 8"/>')},gp={pepper:"Turbopeper!",jam:"Plakjam!",ballon:"Waterballon!",bel:"Zeepbel!",toet:"Megatoeter!"},xp=[{id:"rustig",n:"Rustig",top:20,ai:.915,rub:.36},{id:"vlot",n:"Vlot",top:25,ai:.985,rub:.24},{id:"turbo",n:"Turbo",top:30,ai:1.005,rub:.15}],Ef={dag:"jungle",avond:"woud",nacht:"pool",ruimte:"ruimte",snoep:"snoep",zee:"zee"},Oa=3,vp="toetertoer-v1",qt={ch:0,mood:"dag",sp:0,help:!0,snd:!0,st:{},best:{},n:0};try{Object.assign(qt,JSON.parse(localStorage.getItem(vp)||"{}"))}catch{}var Ws=()=>{try{localStorage.setItem(vp,JSON.stringify(qt))}catch{}};tf[qt.mood]||(qt.mood="dag");$t.set(qt.snd);var Un=new ac(Ur("#gl")),$e=new bn(58,1,.25,900),Pt,Je,Rn,Ui,ln,Dr=[],vn="menu",ns=1,es=1,Gs=!1,ys=0,Ae=null,vf=null,Si=[],he=null,xc={jungle:{def:Qh,mk:Jd,veh:"",n:"Jungle",load:"De jungle wordt geplant...",dust:["#b98a5e","#6f9a3a"],leaf:["#7fbf45","#d6b23c","#4f9a34"]},ruimte:{def:Wd,mk:$d,veh:"raket",n:"Ruimte",load:"De raketten worden volgetankt...",dust:["#a9a0d8","#c9c0ea"],leaf:["#2fe0ff","#ff5db6","#d7cdf0"]},snoep:{def:qd,mk:Kd,veh:"",n:"Snoepland",load:"De taarten komen uit de oven...",dust:["#c9986e","#ffe3ef"],leaf:["#ff5d8f","#ffcf3c","#57c9f0"]},zee:{def:Xd,mk:jd,veh:"duik",n:"Onderwater",load:"De duikboten gaan te water...",dust:["#e8c8a0","#f2e4c8"],leaf:["#ffd8b0","#fff0d8","#ff9a8a"]}},_p=i=>xc[i]?i:"jungle",op={},_f={},Yn=null,Tf,Af,Rf,yf=_i("#ffffff"),yp=["#ff5d8f","#ffd23c","#2fb5e0","#5fd13e","#ff6a3a"].map(_i),Kv=[[3,1.6,.3],[.5,1.7,3.2],[3.2,.6,2.6]],uf=i=>{let t=new Set;Object.values(_f).flat().forEach(e=>{e.m.root.traverse(n=>{t.add(n.geometry),t.add(n.material)})}),i.traverse(e=>{e.geometry&&!t.has(e.geometry)&&e.geometry.dispose(),(e.isInstancedMesh||e.isLight)&&e.dispose?.();let n=e.material;if(n&&!t.has(n)&&!Object.values(Mp).includes(n)){for(let s of["map","emissiveMap","normalMap"])n[s]?.dispose();for(let s of Object.values(n.uniforms||{}))s?.value?.isTexture&&s.value.dispose();n.dispose()}})},Mp={},lp=[];function Mf(i){if(vf===i)return;let t=tf[i],e=Un.r;Je&&(uf(Rn.group),uf(Ui.group),uf(ln.o),lp.forEach(c=>c.dispose())),Je=new Gi;let n=ef(e,t,!0),s=ef(e,t,!1),r=new br(e);Je.background=n.texture;let a=r.fromCubemap(s.texture);Je.environment=a.texture,lp=[n,a],r.dispose(),Je.environmentIntensity=t.env,s.dispose(),Je.fog=new Qr(t.fog,t.fogD),Un.mood(t);let o=_p(i);if(Yn=xc[o],Pt=op[o]=op[o]||new ec(Yn.def),Ba=null,[Tf,Af]=Yn.dust.map(_i),Rf=Yn.leaf.map(_i),$t.world(o,Yn.veh),Rn=Yn.mk(Pt,t,e),Mp=Ze,Ui=np(Pt,t.night),Je.add(Rn.group,Ui.group),Dr=_f[Yn.veh]=_f[Yn.veh]||Xn.map((c,f)=>({m:ep(f,Yn.veh)})),Dr.forEach(c=>Je.add(c.m.root,c.m.blob)),ln=new hc,Je.add(ln.o),t.night){let c=new ma("#ffe2b0",260,48,.52,.75,1.5);Je.add(c,c.target),Rn.lamp=c}Si=[],vf=i,$e.position.set(0,8,40),jv(-10,$e),Un.r.compile(Je,$e)}var jv=(i,t)=>{let e=Pt.pos(i,0);t.position.set(e.x,Pt.at(Pt.py,i)+3,e.z)};function Qv(i,t){let e=Ur("#load");e.querySelector("p").textContent=i,e.classList.remove("off"),setTimeout(()=>requestAnimationFrame(()=>{t(),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("off")))}),window.TT_TEST?0:480)}var pe=(i,t)=>i+Math.random()*(t-i);function t_(i,t,e,n){return{...Dr[i],i,me:n,D:t,d:e,phi:0,v:0,y:Pt.ground(t,e),vy:0,gvy:0,air:!1,steer:0,drift:0,ch:0,slip:0,boost:0,spin:0,inv:0,shield:0,item:null,roul:0,mar:0,ai:{lane:pe(-2.5,2.5),t:pe(1,3),use:0,sk:pe(-.025,.02)},rank:0,done:0,top:0,jmp:0}}function Sf(i,t,e){let n=Pt.wrap(i.D),s=Pt.at(Pt.k,n),r=Pt.lim(n),a=i.top*(1+.011*i.mar),o=Math.abs(i.d)>Pt.hw+.4&&!i.air;i.boost>0?(i.boost-=e,a*=1.4):o&&(a*=.68),i.spin>0&&(i.spin-=e,a*=.22),i.inv>0&&(i.inv-=e),i.shield>0&&(i.shield-=e),i.v+=(a-i.v)*(1-Math.exp(-e*(i.v>a?i.spin>0?4:1.6:i.boost>0?4.5:.95))),i.steer=An(i.steer,i.spin>0?0:t.steer,t.ana?18:9,e);let c=i.steer;if(t.drift&&!i.drift&&!i.air&&i.spin<=0&&i.v>9&&Math.abs(c)>.28&&(i.drift=Math.sign(c),i.ch=0,i.vy=3.1*Math.sqrt((Pt.def.grav||23)/23),i.air=!0,i.me&&$t.play("jump")),i.drift)if(!t.drift||i.spin>0||i.v<7){let l=i.ch>2.1?1.45:i.ch>.85?.75:0;l&&i.spin<=0&&(i.boost=Math.max(i.boost,l),i.me&&($t.play("boost",.8,l>1?1:1.2),Ys(l>1?"Superdrift!":"Drift!"))),i.drift=0}else i.ch+=e*(.75+.5*Math.max(0,c*i.drift));i.slip=An(i.slip,i.drift*.42,8,e);let f=i.v*Math.cos(i.phi)/Math.max(.45,1-s*i.d)*e;if(t.help){let l=i.drift?i.drift*.26+c*.36:c*.5;i.phi+=(l-i.phi)*(1-Math.exp(-5*e))-s*f*.24;let h=Math.abs(i.d)-(Pt.hw-1);h>0&&Math.abs(c)<.9&&(i.phi-=Math.sign(i.d)*Math.min(h,2)*.5*e*(1-Math.abs(c)*.5))}else i.phi+=(i.drift?i.drift*.62+c*1.05:c*1.5)*me(i.v/9,0,1)*e-s*f;if(i.phi=me(i.phi,-.95,.95),i.d+=i.v*Math.sin(i.phi)*e,Math.abs(i.d)>r){let l=Math.sign(i.d);if(i.d=l*r,i.phi*l>.12&&i.v>8){i.me&&$t.play("hit",me(i.phi*l,0,1)*1.5);let h=i.p;ln.burst(h.x,h.y+.5,h.z,6,4,Rf,{s:.3,drag:1})}i.phi*l>0&&(i.phi=-l*.1),i.v*=1-1.1*e}i.D+=f;let d=Pt.ground(i.D,i.d);if(i.air)i.vy-=(Pt.def.grav||23)*e,i.y+=i.vy*e,i.jmp+=e,i.y<=d&&i.vy<=Math.max(0,i.gvy)+.01&&(i.y=d,i.air=!1,i.jmp>.42&&(e_(i,9),i.me&&$t.play("drop",.6),i.boost=Math.max(i.boost,.5)),i.vy=0),i.gvy=0;else{let l=(d-i.y)/e;i.y-d>.55?(i.air=!0,i.jmp=0,i.vy=me(i.gvy,0,7.5),i.me&&i.vy>3&&(Ys("Hoppa!"),$t.play("jump"))):(i.gvy=An(i.gvy,l,20,e),i.y=l<0?Math.max(d,i.y-Math.max(9,-l)*e):d),i.air===!1&&(i.jmp=0)}let p=Pt.pos(i.D,i.d);i.p={x:p.x,y:i.y,z:p.z},i.yaw=Math.atan2(p.tx,p.tz)-i.phi}var e_=(i,t)=>{let e=Math.abs(i.d)>Pt.hw?Af:Tf;for(let n=0;n<t;n++)ln.add(i.p.x+pe(-.9,.9),i.p.y+.15,i.p.z+pe(-.9,.9),pe(-2,2),pe(.6,2.4),pe(-2,2),pe(.4,.9),.35,1.5,e,.42,!1,-1,2)};function n_(i,t){let e=Math.sin(i.yaw-i.slip*1),n=Math.cos(i.yaw-i.slip),s=Math.abs(i.d)>Pt.hw+.3;if(!(i.me||Math.abs(i.D-Ae.D)<45))return;let a=(o,c)=>[i.p.x-e*c-n*o*-1*-1,i.p.y+.14,i.p.z-n*c+e*o];if(!i.air&&i.v>6){let o=i.drift||s?.9:.28;if(Math.random()<o){let c=Math.random()<.5?-1:1,[f,d,p]=a(c*.8,1);ln.add(f,d,p,-e*2+pe(-.8,.8),pe(.5,1.7),-n*2+pe(-.8,.8),pe(.35,.75),.3,s||i.drift?1.5:1,s?Af:Tf,i.drift||s?.42:.26,!1,-.5,1.5)}if(s&&Math.random()<.3){let[c,f,d]=a(pe(-.8,.8),.9);ln.add(c,f,d,pe(-2,2),pe(2,5),pe(-2,2),.7,.16,.12,Rf[Math.random()*3|0],1,!1,-9)}}if(i.drift&&!i.air){let o=Kv[i.ch>2.1?2:i.ch>.85?1:0];if(i.ch>.25)for(let c of[-1,1]){let[f,d,p]=a(c*.82,.95);ln.add(f,d,p,-e*3+pe(-2.5,2.5),pe(1,4.5),-n*3+pe(-2.5,2.5),pe(.15,.38),.2,.05,o,1,!0,-9)}}if(i.boost>0&&Math.random()<.8){let[o,c,f]=a(pe(-.4,.4),1.7);ln.add(o,c+.5,f,-e*4+pe(-1,1),pe(0,1.4),-n*4+pe(-1,1),.3,.42,.08,[2.6,.9,.2],.8,!0,0)}if(Yn.veh==="duik"&&Math.random()<(i.boost>0?.9:.35)){let[o,c,f]=a(pe(-.5,.5),1.8);ln.add(o,c+.5,f,pe(-.6,.6),pe(1,2.6),pe(-.6,.6),pe(.5,1.1),.16,.26,[.8,1,1.1],.55,!0,2)}Yn.def===Qh&&Pt.bridge[Math.floor(Pt.wrap(i.D)/Pt.ds)%Pt.n]&&i.me&&Math.random()<.05&&ln.burst(i.p.x+n*6,1,i.p.z-e*6,4,2,[yf],{s:.2})}function i_(i){let t=i.rank/5,e={pepper:1+t*3,jam:1.6-t,ballon:i.rank?1.2+t*.6:0,bel:1.3-t*.6,toet:i.rank?.5+t*1.1:.35},n=Object.values(e).reduce((s,r)=>s+Math.max(0,r),0)*Math.random();for(let s in e)if(n-=Math.max(0,e[s]),n<=0)return s;return"pepper"}function za(i,t){if(i.shield>0){i.shield=0,i.inv=.8,$t.play("pop",Vs(i)),ln.burst(i.p.x,i.p.y+1,i.p.z,16,5,[_i("#bdf0ff"),yf],{s:.22,gr:-3});return}if(i.inv>0||i.done)return;i.spin=t==="toet"?.7:1.05,i.inv=2.6,i.boost=0,i.drift=0;let e=Math.min(i.mar,2);i.mar-=e,$t.play(t==="ballon"?"splash":"tol",Vs(i)),i.me&&(Ys(t.say||(t==="ballon"?"Kletsnat!":t==="jam"?"Plak plak!":"Toet! Schrik!")),Xs()),ln.burst(i.p.x,i.p.y+.8,i.p.z,t==="ballon"?34:14,t==="ballon"?6:4,t==="ballon"?[_i("#7fdcff"),yf]:t==="jam"?[_i("#e0184a")]:[_i("#ffe15a")],{s:.3})}var Vs=i=>i.me?1:me(1-Math.abs(i.D-Ae.D)/55,0,1)*.7;function Cf(i){if(!he||!he.go||i.spin>0||i.done)return;if(!i.item){i.me&&($t.play("toet",.8,1.1),i.toot=.5);return}let t=i.item;if(i.item=null,i.me&&(Ys(gp[t]),Xs()),t==="pepper")i.boost=1.9,$t.play("boost",Vs(i));else if(t==="bel")i.shield=7,$t.play("bel",Vs(i));else if(t==="jam"){let e=i.D-3.2,n=i.d,s=Pt.pos(e,n),r=ip();r.position.set(s.x,Pt.ground(e,n)+.06,s.z),Je.add(r),Si.push({k:"jam",D:e,d:n,m:r,own:i,t:45,age:0}),$t.play("drop",Vs(i))}else if(t==="ballon"){let e=sp(Xn[i.i].col);Je.add(e);let n=null,s=150;for(let r of he.ks){let a=r.D-i.D;r!==i&&!r.done&&a>1&&a<s&&(s=a,n=r)}Si.push({k:"ballon",D:i.D+2.2,d:i.d,m:e,own:i,tg:n,t:5,age:0}),$t.play("jump",Vs(i))}else{$t.play("toet",Math.max(Vs(i),.25),.72);let e=rp();e.position.set(i.p.x,i.p.y+.7,i.p.z),Je.add(e),Si.push({k:"ring",m:e,t:.55,T:.55}),i.toot=.8;for(let n of he.ks)n!==i&&Math.abs(n.D-i.D)<24&&za(n,"toet")}}function s_(i){Si=Si.filter(t=>{t.t-=i,t.age=(t.age||0)+i;let e=t.t<=0;if(t.k==="ring"){let n=1-t.t/t.T;t.m.scale.setScalar(2+n*24),t.m.material.opacity=1-n}else{if(t.k==="ballon"){t.D+=i*(Math.max(t.own.v,he.sp.top)+17),t.tg&&(t.d=An(t.d,t.tg.d,5,i));let n=Pt.pos(t.D,t.d);t.m.position.set(n.x,Pt.ground(t.D,t.d)+1+Math.sin(t.age*9)*.12,n.z),t.m.rotation.set(0,Math.atan2(n.tx,n.tz),t.age*6),Math.random()<.5&&ln.add(n.x,t.m.position.y,n.z,pe(-1,1),pe(0,1),pe(-1,1),.5,.16,.04,_i("#9fe6ff"),.9,!1,-6),t.tg&&t.D>t.tg.D+4&&(e=!0)}else{let n=Math.min(1,t.age*4);t.m.scale.set(n,n,n)}for(let n of he.ks)!(n===t.own&&t.age<(t.k==="jam"?1.2:9))&&!e&&Math.abs(n.D-t.D-(t.k==="jam"?Math.round((n.D-t.D)/Pt.L)*Pt.L:0))<1.5&&Math.abs(n.d-t.d)<1.5&&n.y-Pt.at(Pt.py,n.D)<1.6&&(za(n,t.k),e=!0);e&&t.k==="ballon"&&t.t>0&&ln.burst(t.m.position.x,t.m.position.y,t.m.position.z,12,4,[_i("#9fe6ff")],{s:.2})}return e&&(Je.remove(t.m),t.m.traverse(n=>n.geometry&&n.geometry.dispose())),!e})}var Sp=(i,t)=>Math.sin(t*i.w+i.ph)*i.amp;function r_(){for(let i of Rn.haz||[]){let t=i.d=Sp(i,ys),e=Pt.pos(i.s,t),n=Math.abs(Math.sin(ys*(i.hop>.5?3.4:9)+i.ph)),s=Pt.ground(i.s,t);if(i.y=s+i.hop*n,i.g.position.set(e.x,i.y,e.z),i.g.rotation.y=i.spin?ys*2.5:Math.atan2(-e.tx,-e.tz),i.hop>.5&&i.g.scale.set(1.12-.2*n,.82+.3*n,1.12-.2*n),he&&he.go)for(let r of he.ks){let a=Pt.wrap(r.D)-i.s;Math.abs(a)<1.9&&Math.abs(r.d-t)<(he.sp.id==="rustig"&&r.me?1.15:1.6)&&r.y-s<1.5&&r.inv<=0&&!r.done&&(i.n=(i.n||0)+(r.me?1:0),za(r,i),he.sp.id==="rustig"&&r.spin>0&&(r.spin=Math.min(r.spin,.6)))}}}function a_(i){let t=Pt.wrap(i.D);if(i.y-Pt.at(Pt.py,t)>2.4)return;let e=n=>{let s=Math.abs(n-t);return Math.min(s,Pt.L-s)};for(let n of Ui.mar)if(n.t<=0&&Math.abs(n.d-i.d)<1.35&&e(n.s)<1.3){if(!i.me&&i.mar>5)continue;n.t=9,i.mar<10&&i.mar++,i.me&&($t.play("coin",1,1+i.mar*.05),ln.burst(n.x,n.y,n.z,7,3,[[1.5,2.4,3]],{s:.16,add:!0,life:.5,up:1}),Xs())}for(let n of Ui.boxes)if(n.t<=0&&Math.abs(n.d-i.d)<1.6&&e(n.s)<1.5){n.t=3.5;let s=n.g.position;Math.abs(i.D-Ae.D)<60&&ln.burst(s.x,s.y,s.z,22,5,yp,{s:.22,gr:-7,drag:1}),!i.item&&i.roul<=0&&(i.roul=i.me?1:.5,i.me&&$t.play("pak"))}for(let n of Ui.pads)Pt.wrap(t-n.s)<n.len&&Math.abs(i.d-n.d)<n.w+.3&&!i.air&&(i.boost<.3&&i.me&&$t.play("boost"),i.boost=Math.max(i.boost,.95))}function o_(i,t){let e=i.ai,n=Pt.wrap(i.D),s=Pt.at(Pt.ks,n+14);e.t-=t,e.t<0&&(e.t=pe(1.5,4),e.lane=pe(-3.2,3.2));let r=me(s*95,-1,1)*(Pt.hw-2.6)*.75+e.lane*.6;if(!i.item){for(let c of Ui.boxes)if(Pt.wrap(c.s-n)<34&&c.t<=0&&Math.abs(c.d-i.d)<2.6){r=c.d;break}}for(let c of Si)if(c.k==="jam"){let f=c.D-i.D;f>0&&f<20&&Math.abs(c.d-i.d)<2.2&&(i.i+(c.age*.2|0))%4&&(r=c.d+(i.d>=c.d?3:-3))}for(let c of he.ks)if(c!==i){let f=c.D-i.D;f>0&&f<7&&Math.abs(c.d-i.d)<1.7&&(r+=(i.d>=c.d?1:-1)*2.4)}for(let c of Rn.haz||[]){let f=Pt.wrap(c.s-n);if(f<26&&f>.5){let d=Sp(c,ys+f/Math.max(i.v,8));Math.abs(d-i.d)<2.9&&(i.i+Math.floor(i.D/Pt.L))%4&&(r=d+(i.d>=d?3.4:-3.4)),Math.abs(r)>Pt.hw-1.3&&(r=d-Math.sign(r)*3.6)}}r=me(r,-(Pt.hw-1.3),Pt.hw-1.3);let a=he.sp,o=i.D-Ae.D;if(i.top=a.top*(a.ai+e.sk-me(o/95,-.6,.75)*a.rub),i.done&&(i.top=a.top*.8),i.item&&he.go){e.use+=t;let c=-o;if(e.use>2.2+i.i*.5){let f=i.item==="ballon"&&c>0&&c<60;(!(a.id==="rustig"&&(f||i.item==="toet"&&Math.abs(o)<26))||e.use>9)&&(a.id==="rustig"&&f?i.item=null:Cf(i),e.use=0)}}return{steer:me((r-i.d)*.34-i.phi*.6,-1,1),drift:Math.abs(s)>.026&&i.v>14,help:!0}}function l_(){let i=he.ks;for(let t=0;t<i.length;t++)for(let e=t+1;e<i.length;e++){let n=i[t],s=i[e],r=n.D-s.D,a=n.d-s.d;if(Math.abs(r)<2.5&&Math.abs(a)<1.65&&Math.abs(n.y-s.y)<1.3){let o=1.65-Math.abs(a),c=2.5-Math.abs(r);if(o<c){let f=(a>=0?1:-1)*o*.5;n.d+=f,s.d-=f,n.phi+=Math.sign(f)*.05,s.phi-=Math.sign(f)*.05}else{let f=r>=0?1:-1;n.D+=f*c*.5,s.D-=f*c*.5;let d=(n.v+s.v)/2;n.v=Vt(n.v,d+f*.8,.5),s.v=Vt(s.v,d-f*.8,.5)}(n.me||s.me)&&$t.play("hit",.45),n.shield>0&&s.shield<=0?za(s,"bel"):s.shield>0&&n.shield<=0&&za(n,"bel")}}}function c_(){Mi.replaceChildren(),Qv(xc[_p(qt.mood)].load,()=>{Mf(qt.mood),$t.music(Ef[qt.mood]),vc()})}function vc(){Si.forEach(s=>Je.remove(s.m)),Si=[],Ui.mar.forEach(s=>s.t=0),Ui.boxes.forEach(s=>{s.t=0,s.g.visible=!0});let i=xp[qt.sp],t=Xn.map((s,r)=>r).filter(s=>s!==qt.ch).sort(()=>Math.random()-.5),n=[t[0],t[1],t[2],qt.ch,t[3],t[4]].map((s,r)=>t_(s,-5.5-r*3.5,r%2?2.6:-2.6,s===qt.ch));he={ks:n,sp:i,t:-4.3,go:!1,n:4,time:0,res:null},Ae=n.find(s=>s.me),n.forEach(s=>{s.top=i.top,s.m.root.visible=s.m.blob.visible=!0,Sf(s,{steer:0,help:!0},1e-4),s.v=0}),vn="race",Nn=null,y_(),If(!0)}var Ni={steer:0,drift:!1,ana:!1},Lr={},De={};function If(i){[...he.ks].sort((e,n)=>e.done&&n.done?e.done-n.done:e.done?-1:n.done?1:n.D-e.D).forEach((e,n)=>e.rank=n),(i||he.pr!==Ae.rank)&&(he.pr=Ae.rank,Xs(!0))}function bp(i){if(ys+=i,Me.value+=i,vn==="race"||vn==="done"){let e=he;if(e.t+=i,e.go)e.clock=(e.clock||0)+i,vn==="race"&&(e.time=e.clock);else{let a=Math.ceil(-e.t);a!==e.n&&a<=3&&(e.n=a,a>0&&(pp(a),$t.beep(523))),e.t>=0&&(e.go=!0,pp("Toet!","go"),$t.beep(1046,.45,.3),$t.play("toet",.6,1.15),e.early!=null&&e.early>-.45&&(Ae.boost=1.2,Ys("Raketstart!"),$t.play("boost")),he.ks.forEach(o=>{!o.me&&Math.random()<.3&&(o.boost=.5)}))}let n=Math.max(1,Math.ceil(i/.0168)),s=i/n;for(let a=0;a<n;a++)for(let o of e.ks){if(!e.go){o.m.hold=1;continue}o.me&&!o.done?(o.top=e.sp.top,Sf(o,{...Ni,help:qt.help},s)):Sf(o,o_(o,s),s),a_(o),o.roul>0&&(o.roul-=s,o.me&&(o.roul*12|0)!==o.rq&&(o.rq=o.roul*12|0,Cp(Object.keys(gp)[Math.random()*5|0])),o.roul<=0&&(o.item=i_(o),o.me&&(Xs(),$t.play("pop")))),!o.done&&o.D>=Oa*Pt.L&&(o.done=e.clock+1e-4-Math.min(.016,(o.D-Oa*Pt.L)/Math.max(o.v,1)*.5),o.me&&p_())}e.go&&(l_(),s_(i),If());let r=me(Math.floor(Ae.D/Pt.L)+1,1,Oa);r!==e.lap&&(r===Oa&&e.lap&&($t.say("v_laatste"),$t.music(Ef[qt.mood],1.07),Ys("Laatste ronde!")),e.lap=r,Xs());for(let a of e.ks)n_(a,i),f_(a,i);$t.engine(Ae.v,Ae.boost>0,Ae.drift&&!Ae.air,Math.abs(Ae.d)>Pt.hw+.4,vn==="race"&&!e.res),M_(),u_(i)}else v_(i);r_(),Ui.step(i,ys),ln.step(i,Un.rt.height/(2*Math.tan($e.fov*Math.PI/360)));let t=Ae&&vn!=="menu"?Ae.p:Zn;if(Rn.update(i,$e,Un.rt.height,t),Rn.lamp&&Ae&&vn!=="menu"){let e=Ae,n=Math.sin(e.yaw),s=Math.cos(e.yaw);Rn.lamp.intensity=130,Rn.lamp.position.set(e.p.x+n*1.4,e.p.y+1.5,e.p.z+s*1.4),Rn.lamp.target.position.set(e.p.x+n*14,e.p.y-.2,e.p.z+s*14)}else Rn.lamp&&(Rn.lamp.intensity=45,Rn.lamp.position.set(Zn.x,Zn.y+6,Zn.z+2),Rn.lamp.target.position.copy(Zn))}var bf=new N,cS=new N,cp=new we,hp=new we,h_=new N(0,1,0);function f_(i,t){let e=i.m.root,n=Pt.at(Pt.py,i.D+1.3)+Pt.ramp(i.D+1.3,i.d),s=Pt.at(Pt.py,i.D-1.3)+Pt.ramp(i.D-1.3,i.d);e.position.set(i.p.x,i.y+.02,i.p.z);let r=i.spin>0?i.spin/1.05*It*2:0;i.pt=An(i.pt||0,i.air?me(-i.vy*.035,-.2,.25):-Math.atan2(n-s,2.6),10,t),cp.setFromAxisAngle(h_,i.yaw-i.slip+r),hp.setFromAxisAngle(bf.set(1,0,0),i.pt),e.quaternion.copy(cp).multiply(hp);let a=Pt.ground(i.D,i.d);i.m.blob.position.set(i.p.x,a+.07,i.p.z),i.m.blob.rotation.set(0,i.yaw-i.slip+r,0),i.m.blob.scale.setScalar(me(1-(i.y-a)*.13,.4,1)),i.m.anim(t,{steer:i.steer,v:he.go?i.v:.2,slip:i.slip,boost:i.boost>0,spin:i.spin>0,air:i.air,shield:i.shield>0,t:ys,happy:i.done&&i.rank<3})}var Nn=null;function u_(i){let t=Ae,e=he,n=t.yaw-t.slip*.35,s=6.3,r=3.45,a=58;t.done&&(e.orb=(e.orb||0)+i*.55,n+=Math.PI-.55+Math.sin(e.orb)*.5,s=5.2,r=1.7,a=44);let o=!e.go&&e.t<-3?d_((-3-e.t)/1.3):0;Nn||(Nn={yaw:n,y:t.p.y,fov:a});let c=((n-Nn.yaw+Math.PI)%It+It)%It-Math.PI;Nn.yaw+=c*(1-Math.exp(-i*(t.done?2.4:6.5))),Nn.y=An(Nn.y,t.p.y,t.air?4:11,i),Nn.fov=An(Nn.fov,a+(t.boost>0?13:0),t.boost>0?6:3,i),Un.boost=An(Un.boost,t.boost>0&&!t.done?1:0,7,i);let f=Nn.yaw+o*1.9,d=s+o*3,p=t.p.x-Math.sin(f)*d,l=t.p.z-Math.cos(f)*d;$e.position.set(p,Math.max(Nn.y+r-o*.8,Pt.height(p,l)+.7),l),$e.fov=Nn.fov;let h=t.done?0:7;bf.set(t.p.x+Math.sin(Nn.yaw)*h*(1-o),Nn.y+(t.done?.9:1.25),t.p.z+Math.cos(Nn.yaw)*h*(1-o)),$e.lookAt(bf),$e.rotateZ(-t.steer*.018),wp(t.done&&e.res?[.2,0]:[0,0])}var d_=i=>(i=me(i,0,1),i*i*(3-2*i)),fc=0,uc=0;function wp([i,t]){fc=Vt(fc,i,.08),uc=Vt(uc,t,.08),Math.abs(fc)+Math.abs(uc)>.002?$e.setViewOffset(ns,es,fc*ns,uc*es,ns,es):$e.clearViewOffset(),$e.updateProjectionMatrix()}function p_(){vn="done";let i=Ae.rank;$t.engine(0,0,0,0,!1),$t.play("win"),setTimeout(()=>$t.say(i===0?"v_eerste":"v_klaar"),500),Ys(i===0?"Eerste!":"Finish!");let t=qt.mood+qt.sp,e=[3,2,1][i]||0;he.stars=e,qt.st[qt.mood]=Math.max(qt.st[qt.mood]||0,e),he.rec=!qt.best[t]||he.time<qt.best[t],he.rec&&(qt.best[t]=he.time),qt.n++,Ws(),De.ctl?.forEach(r=>r.remove());let n=0,s=setInterval(()=>{if(!he||n++>9||vn!=="done")return clearInterval(s);let r=Ae.p;ln.burst(r.x+pe(-3,3),r.y+4+pe(0,2),r.z+pe(-3,3),22,4,yp,{s:.24,gr:-3,drag:1.2,life:2})},260);setTimeout(()=>vn==="done"&&Ip(),window.TT_TEST?1e9:2700)}var cn=(i,t,e,n)=>{let s=ne("button",i,t);return n&&s.setAttribute("aria-label",n),s.onclick=()=>{$t.unlock(),$t.play("pop"),e(s)},s},wf=document.documentElement,pc=()=>document.fullscreenElement||document.webkitFullscreenElement,Ep=wf.requestFullscreen||wf.webkitRequestFullscreen,fp=!!Ep&&!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),m_=()=>navigator.standalone===!0||matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches,Tp=/iPhone|iPod/.test(navigator.userAgent);function g_(){return m_()&&!pc()||!fp&&!Tp?"":cn("rnd fs",pc()?hn.small:hn.full,async()=>{if(!fp)return up();try{if(pc())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{await Ep.call(wf,{navigationUI:"hide"});try{await screen.orientation.lock("landscape")}catch{}}}catch{up()}},"Volledig scherm")}function up(){let i=ne("div","ov"),t=ne("div","box");t.append(ne("h2","","Volledig scherm"),ne("p","",Tp?window.TT_PREVIEW?"Op een iPhone kan dit niet in de proefversie. Zet Speelkist op je beginscherm en open Toetertoer van daaruit.":"Tik in Safari op Deel en kies \u201CZet op beginscherm\u201D. Open Speelkist daarna vanaf het beginscherm: dan vult de race het hele scherm.":"Deze browser laat hier geen volledig scherm toe."),cn("big","Ok\xE9",()=>i.remove())),i.append(t),Mi.append(i)}for(let i of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(i,()=>{document.querySelectorAll(".fs").forEach(t=>t.innerHTML=pc()?hn.small:hn.full),Fr()});var Ap=()=>cn("rnd",qt.snd?hn.on:hn.off,i=>{qt.snd=!qt.snd,Ws(),$t.set(qt.snd),i.innerHTML=qt.snd?hn.on:hn.off},"Geluid aan of uit"),x_=i=>`${i/60|0}:${(i%60).toFixed(1).padStart(4,"0").replace(".",",")}`,Pf=(i,t)=>window.TT_IMG&&window.TT_IMG[t]||`img/${t}.${i}`,Zn=new N,df=0,Ir=1;function Nr(){vn="menu",he=null,Ae=null,Un.boost=0,$t.engine(0,0,0,0,!1),Si.forEach(c=>Je.remove(c.m)),Si=[],dp(qt.ch);let i=ne("div","gar"),t=ne("h1"),e=ne("p"),n=ne("div","por"),s=c=>{qt.ch=c,Ws(),dp(c),t.textContent=Xn[c].name,e.textContent=`${Xn[c].what}, ${{raket:"in een raket",duik:"in een duikboot"}[Yn.veh]||"met "+Xn[c].kart}`,[...n.children].forEach((f,d)=>f.className=d===c?"on":"")};Xn.forEach((c,f)=>{let d=cn("",`<img alt="" src="${Pf("png","p_"+c.id)}">`,()=>{s(f),$t.play("toet",.4,.9+f*.08)},c.name);d.style.setProperty("--c",c.col),n.append(d)}),i.append(t,e,n,cn("big","Kies een race",Lf));let r=ne("div","top");!window.TT_PREVIEW&&r.append(cn("rnd",hn.home,()=>location.href="../index.html","Terug naar Speelkist")),r.append(ne("div","logo","Toetertoer"),ne("i"),g_(),Ap()),r.querySelector(".logo").style.fontSize="clamp(30px,8.5vmin,58px)",Mi.replaceChildren(r,i),s(qt.ch);let o=Ef[vf]||"jungle";if($t.ready)$t.music(o);else{let c=()=>{$t.unlock(),vn==="menu"&&($t.music(o),$t.say("v_welkom"))};addEventListener("pointerup",c,{once:!0})}}function dp(i){Ir=0;let t=-9,e=Pt.pos(t,0),n=Pt.ground(t,0);Zn.set(e.x,n,e.z),Dr.forEach((s,r)=>{let a=i===r;s.m.root.visible=s.m.blob.visible=a,a&&(s.m.root.position.copy(Zn),s.m.root.rotation.set(0,Math.atan2(e.tx,e.tz),0),s.m.blob.position.set(e.x,n+.07,e.z),s.m.blob.rotation.set(0,s.m.root.rotation.y,0),s.m.blob.scale.setScalar(1))})}function v_(i){let t=Yn.veh?1:0;df+=i,Ir=Math.min(1,Ir+i*2.4);let e=Dr[qt.ch].m,n=e.root.rotation.y+.55+Math.sin(df*.35)*.38,s=5.5+t*1.1,r=1+2.2*Math.pow(1-Ir,2)*Math.sin(Ir*9)*.12;$e.fov=38,$e.position.set(Zn.x+Math.sin(n)*s,Zn.y+1.65,Zn.z+Math.cos(n)*s),$e.lookAt(Zn.x,Zn.y+1+t*.3,Zn.z),e.root.scale.set(1/Math.sqrt(r),r,1/Math.sqrt(r)),e.anim(i,{steer:Math.sin(df*.9)*.5,v:0,slip:0,t:ys,happy:Ir<1,look:0}),wp([.2,0])}var Pr={dag:["Ochtend",'<circle cx="32" cy="32" r="12" fill="#ffc02e"/><path stroke="#ffc02e" stroke-width="5" stroke-linecap="round" d="M32 6v7M32 51v7M6 32h7M51 32h7M14 14l5 5M45 45l5 5M50 14l-5 5M19 45l-5 5"/>'],avond:["Zonsondergang",'<path fill="#ff8a3c" d="M14 42a18 18 0 0 1 36 0z"/><path stroke="#ff8a3c" stroke-width="5" stroke-linecap="round" d="M6 51h52M32 10v8M10 24l6 5M54 24l-6 5"/>'],nacht:["Vuurvliegnacht",'<path fill="#8fb4ff" d="M40 8a24 24 0 1 0 16 36A22 22 0 0 1 40 8z"/>']},__=Object.keys(Pr);function Lf(){let i=ne("div","pick"),t=ne("div","cards"),e=ne("div","opt"),n=()=>Pr[qt.mood]?qt.mood:Pr[qt.jm]?qt.jm:"dag",s=ne("div","seg jm"),r=()=>{t.replaceChildren();for(let f of["ruimte","snoep","zee","jungle"]){let d=f==="jungle"?n():f,p=qt.st[d]||0;t.append(cn(d===qt.mood?"on":"",`<img alt="" src="${Pf("jpg","m_"+d)}"><b>${xc[f].n}</b><span>${[1,2,3].map(l=>hn.star(l<=p)).join("")}</span>`,()=>{qt.mood=d,Ws(),r()}))}s.style.display=Pr[qt.mood]?"":"none",s.replaceChildren(...__.map(f=>cn(f===qt.mood?"on":"",on(Pr[f][1]),()=>{qt.mood=qt.jm=f,Ws(),r()},Pr[f][0])))};r();let a=ne("div","seg");xp.forEach((f,d)=>{let p=cn(d===qt.sp?"on":"",f.n,()=>{qt.sp=d,Ws(),[...a.children].forEach((l,h)=>l.className=h===d?"on":"")});a.append(p)});let o=ne("div","seg");[["Stuurhulp",!0],["Zelf sturen",!1]].forEach(([f,d])=>{let p=cn(d===qt.help?"on":"",f,()=>{qt.help=d,Ws(),[...o.children].forEach(l=>l.className=l===p?"on":"")});o.append(p)}),e.append(s,a,o);let c=ne("div","top");c.append(cn("rnd",hn.back,Nr,"Terug"),ne("i"),Ap()),i.append(t,e,cn("big","Racen!",c_)),Mi.replaceChildren(i,c)}function y_(){Mi.replaceChildren(),De={};let i=De.pos=ne("div","pos"),t=De.inf=ne("div","info"),e=ne("div","rt"),n=De.map=ne("canvas");n.id="map",n.width=n.height=208,e.append(n,cn("rnd",hn.pause,Df,"Pauze"));let s=ne("div","zone",`<i></i><i></i><b class="l">${hn.l}</b><b class="r">${hn.r}</b>`),r=ne("div","act"),a=ne("div","act lft"),o=()=>{let m=ne("button","dr",hn.drift+"<em>Drift</em>");return m.setAttribute("aria-label","Driften"),m},c=o(),f=o(),d=De.it=ne("button","it");d.setAttribute("aria-label","Voorwerp gebruiken of toeteren"),r.append(c,d),a.append(f),De.ctl=[s,r,a];let p=new Map,l=m=>(Gs?m.clientY:m.clientX)<ns/2?-1:1,h=()=>{let m=0;for(let v of p.values())m=v;Ni.steer=m||(Lr.ArrowRight||Lr.d?1:0)-(Lr.ArrowLeft||Lr.a?1:0);let g=s.children;for(let v of[0,2])g[v].classList.toggle("on",Ni.steer<0);for(let v of[1,3])g[v].classList.toggle("on",Ni.steer>0)};De.upd=h,De.rel=()=>{p.clear(),h()},s.addEventListener("pointerdown",m=>{m.preventDefault(),$t.unlock(),p.delete(m.pointerId),p.set(m.pointerId,l(m));try{s.setPointerCapture(m.pointerId)}catch{}h()}),s.addEventListener("pointermove",m=>{p.has(m.pointerId)&&p.get(m.pointerId)!==l(m)&&(p.set(m.pointerId,l(m)),h())});for(let m of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(m,g=>{p.delete(g.pointerId),h()});let u=(m,g,v)=>{m.addEventListener("pointerdown",S=>{S.preventDefault(),$t.unlock();try{m.setPointerCapture(S.pointerId)}catch{}m.classList.add("on"),g()});for(let S of["pointerup","pointercancel"])m.addEventListener(S,()=>{m.classList.remove("on"),v&&v()})},x=0;for(let m of[c,f])u(m,()=>{x++,Ni.drift=!0},()=>{x=Math.max(0,x-1),Ni.drift=x>0});if(u(d,Rp),Mi.append(s,i,t,e,a,r),Ni={steer:0,drift:!1},h(),Xs(),qt.n<3){let m=ne("div","hint","<div>Tik hier<br>voor links</div><div>Tik hier<br>voor rechts</div>"),g=ne("div","tip","<span>Gas geven gaat vanzelf. Houd vast om te blijven sturen.</span>");Mi.append(m,g),setTimeout(()=>{m.remove(),g.remove()},5600)}}function Rp(){if(he){if(!he.go){he.early=he.t,$t.play("toet",.8,1.1);return}Cf(Ae)}}function Xs(i){!De.pos||!he||(De.pos.innerHTML=`${Ae.rank+1}<small>e van 6</small>`,i&&(De.pos.classList.remove("ch"),De.pos.offsetWidth,De.pos.classList.add("ch")),De.inf.innerHTML=`<span>Ronde ${he.lap||1}/${Oa}</span><span>${hn.mar}${Ae.mar}</span>`,Ae.roul<=0&&Cp(Ae.item))}function Cp(i){De.it.innerHTML=(i?hn[i]:on(hn.toet.replace(/<\/?svg[^>]*>/g,""),'style="opacity:.55"'))+`<em>${i?"Gebruik":"Toeter"}</em>`,De.it.classList.toggle("has",!!i)}function pp(i,t=""){let e=ne("div","cd",`<b class="${t}">${i}</b>`);Mi.append(e),setTimeout(()=>e.remove(),950)}var pf=null;function Ys(i){pf&&pf.remove();let t=pf=ne("div","say",i);Mi.append(t),setTimeout(()=>t.remove(),1500)}var Ba=null;function M_(){let i=De.map;if(!i||!i.isConnected)return;let t=i.getContext("2d");if(!Ba){let e=1e9,n=-1e9,s=1e9,r=-1e9;for(let o=0;o<Pt.n;o++)e=Math.min(e,Pt.px[o]),n=Math.max(n,Pt.px[o]),s=Math.min(s,Pt.pz[o]),r=Math.max(r,Pt.pz[o]);let a=176/Math.max(n-e,r-s);Ba=(o,c)=>[104+(o-(e+n)/2)*a,104+(c-(s+r)/2)*a]}t.clearRect(0,0,208,208),t.lineJoin="round";for(let[e,n]of[[20,"#0d2f28"],[11,"#fff3da"]]){t.beginPath();for(let s=0;s<Pt.n;s+=4)t.lineTo(...Ba(Pt.px[s],Pt.pz[s]));t.closePath(),t.lineWidth=e,t.strokeStyle=n,t.stroke()}for(let e of[...he.ks.filter(n=>!n.me),Ae]){let[n,s]=Ba(e.p.x,e.p.z);t.beginPath(),t.arc(n,s,e.me?14:9,0,It),t.fillStyle=Xn[e.i].col,t.fill(),t.lineWidth=e.me?6:3,t.strokeStyle=e.me?"#fff":"#0d2f28",t.stroke()}}var qs=!1;function Df(){if(vn!=="race"||qs)return;qs=!0,$t.pause(!0);let i=ne("div","ov"),t=ne("div","box"),e=n=>()=>{qs=!1,i.remove(),$t.pause(!1),n&&n()};t.append(ne("h2","","Pauze"),cn("big","Verder racen",e()),cn("sm","Opnieuw beginnen",e(vc)),cn("sm","Stoppen",e(Nr))),i.append(t),Mi.append(i)}function Ip(){let i=he;i.res=1,De.pos.remove(),De.inf.remove(),De.map.parentNode.remove(),If(!0);let t=ne("div","ov res"),e=ne("div","box"),n=[...i.ks].sort((r,a)=>r.rank-a.rank).map(r=>`<li class="${r.me?"me":""}">${r.rank+1}<img alt="" src="${Pf("png","p_"+Xn[r.i].id)}">${Xn[r.i].name}</li>`).join("");e.append(ne("h2","",["Gewonnen!","Knap, tweede!","Goed, derde!"][Ae.rank]||"Goed gereden!"),ne("div","sts",[1,2,3].map(r=>hn.star(r<=i.stars)).join("")),ne("div","",`Jouw tijd: <b>${x_(i.time)}</b>${i.rec?", een nieuw record!":""}`),ne("ol","rank",n),cn("big","Nog een keer",()=>{vc()}));let s=ne("div","row");s.append(cn("sm","Andere race",()=>{Nr(),Lf()}),cn("sm","Ander dier",Nr)),e.append(s),t.append(e),Mi.append(t)}addEventListener("keydown",i=>{Lr[i.key]=1,vn==="race"&&!qs&&(i.key===" "&&!i.repeat&&(i.preventDefault(),Rp()),i.key==="Shift"&&(Ni.drift=!0),i.key==="Escape"&&Df(),De.upd&&De.upd())});addEventListener("keyup",i=>{delete Lr[i.key],i.key==="Shift"&&(Ni.drift=!1),vn==="race"&&De.upd&&De.upd()});document.addEventListener("visibilitychange",()=>{document.hidden?(Df(),$t.pause(!0)):(qs||$t.pause(!1),Fr()),mc=0});for(let i of["gesturestart","dblclick","contextmenu"])document.addEventListener(i,t=>t.preventDefault());Ur("#gl").addEventListener("webglcontextlost",i=>{i.preventDefault(),setTimeout(()=>location.reload(),300)});var gc=document.body.appendChild(ne("div"));gc.style.cssText="position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1";var Pp="";function Lp(){let i=gc.clientWidth,t=gc.clientHeight,e=innerWidth,n=innerHeight;(!e||!n||i&&t&&n>e!=t>i)&&(e=i,n=t);let s=screen.orientation?.type||(typeof window.orientation=="number"?Math.abs(window.orientation)===90?"landscape":"portrait":"");return[e,n,n>e&&!s.startsWith("landscape")]}function Dp(){let i=Lp(),[t,e,n]=i,s=Ur("#stage"),r=n!==Gs;!t||!e||(Pp=i.join(),Gs=n,ns=Gs?e:t,es=Gs?t:e,s.style.width=ns+"px",s.style.height=es+"px",s.style.transform=Gs?`translateX(${t}px) rotate(90deg)`:"none",s.style.setProperty("--w",ns+"px"),document.body.classList.toggle("rot",Gs),document.body.classList.toggle("low",es<=430),document.body.classList.toggle("tiny",es<=345),Un.size(ns,es,window.TT_TEST?1:Math.min(2,devicePixelRatio||1)),$e.aspect=ns/es,$e.updateProjectionMatrix(),r&&De.rel&&De.rel(),qs&&Je&&Un.render(Je,$e))}var Fr=()=>{Lp().join()!==Pp&&Dp()};for(let i of["resize","orientationchange","pageshow"])addEventListener(i,Fr);screen.orientation?.addEventListener?.("change",Fr);window.ResizeObserver&&new ResizeObserver(Fr).observe(gc);setInterval(Fr,250);var mc=0,mf=0,gf=0,Fa=0,dc=0,mp=!1,xf=[1,.85,.72,.6,.5];function S_(i){if(mp||vn!=="race"||!he.go||i>.2||(mf+=i,++gf<80))return;let t=mf/gf;if(mf=gf=0,dc&&t>dc*.93){Fa=Math.max(0,Fa-1),Un.setScale(xf[Fa]),mp=!0;return}t>1/50&&Fa<xf.length-1?(dc=t,Un.setScale(xf[++Fa])):dc=0}function Np(i){requestAnimationFrame(Np);let t=Math.min(.05,(i-mc)/1e3||.016),e=(i-mc)/1e3;mc=i,!(qs||document.hidden)&&(bp(t),Un.render(Je,$e),S_(e))}Dp();(document.fonts?document.fonts.load("700 40px Fredoka"):Promise.resolve()).catch(()=>{}).then(()=>setTimeout(()=>{Mf(window.TT_TEST?.mood||qt.mood),Nr(),window.TT_TEST||requestAnimationFrame(Np),Ur("#load").classList.add("off"),window.TT={tick:bp,render:()=>Un.render(Je,$e),mem:qt,get inp(){return Ni},T:Pt,grid:vc,setMood:Mf,menu:Nr,pickTrack:Lf,results:Ip,use:Cf,pipe:Un,CHARS:Xn,get race(){return he},get cur(){return Ae},get state(){return vn},get haz(){return Rn.haz},get cam(){return $e},get sc(){return Je},karts:Dr}},60));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
