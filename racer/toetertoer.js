(()=>{var $u=0,Gc=1,Ku=2;var ys=1,ju=2,sr=3,es=0,rn=1,Oe=2,Ms=0,rr=1,wn=2,Vc=3,kc=4,Bo=5;var Ss=100,Qu=101,td=102,ed=103,nd=104,id=200,zo=201,sd=202,rd=203,Wc=204,ea=205,ad=206,od=207,ld=208,cd=209,hd=210,ud=211,dd=212,fd=213,pd=214,to=0,eo=1,no=2,Zs=3,io=4,so=5,ro=6,ao=7,Xc=0,md=1,gd=2,Xn=0,qc=1,Yc=2,Zc=3,Jc=4,$c=5,Kc=6,jc=7;var Qc=300,Bi=301,ns=302,na=303,ia=304,gs=1e3,Ln=1001,oo=1002,De=1003,Ho=1004;var th=1005;var Xe=1006,xd=1007;var qn=1008;var Tn=1009,eh=1010,nh=1011,ar=1012,Go=1013,ri=1014,yn=1015,pn=1016,Vo=1017,ko=1018,bs=1020,ih=35902,sh=35899,rh=1021,ah=1022,ai=1023,gi=1026,yi=1027,Wo=1028,Xo=1029,is=1030,qo=1031;var Yo=1033,sa=33776,ra=33777,aa=33778,oa=33779,Zo=35840,Jo=35841,$o=35842,Ko=35843,jo=36196,Qo=37492,tl=37496,el=37488,nl=37489,la=37490,il=37491,sl=37808,rl=37809,al=37810,ol=37811,ll=37812,cl=37813,hl=37814,ul=37815,dl=37816,fl=37817,pl=37818,ml=37819,gl=37820,xl=37821,_l=36492,vl=36494,yl=36495,Ml=36283,Sl=36284,ca=36285,bl=36286;var Rr=2300,lo=2301,ja=2302,Lc=2303,Dc=2400,Nc=2401,Uc=2402;var _d=3200;var El=0,vd=1,zi="",nn="srgb",Cr="srgb-linear",Ir="linear",ge="srgb";var Qa=7680;var yd=519,Md=512,Sd=513,bd=514,oh=515,Ed=516,wd=517,lh=518,ch=519,Td=35044,hh=35048;var uh="300 es",Hn=2e3,Js=2001;function fp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var pp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pp.Float16Array=Float16Array);function mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=Pr("canvas");return i.style.display="block",i}var xu={},$s=null;function dh(...i){let t="THREE."+i.shift();$s?$s("log",t,...i):console.log(t,...i)}function Rd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=Rd(i);let t="THREE."+i.shift();if($s)$s("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=Rd(i);let t="THREE."+i.shift();if($s)$s("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gn(...i){let t=i.join(" ");t in xu||(xu[t]=!0,Ht(...i))}function Cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Id={[to]:to,[no]:ro,[io]:io,[Zs]:so,[eo]:eo,[ro]:no,[ao]:ao,[so]:Zs},xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rc=Math.PI/180,Lr=180/Math.PI;function ha(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function gp(i,t){return(i%t+t)%t}function ac(i,t,e){return(1-e)*i+e*t}function wl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _p(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vh=class vh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vh.prototype.isVector2=!0;var At=vh,Pe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],x=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==x){let g=l*d+c*f+h*x+u*v;g<0&&(d=-d,f=-f,x=-x,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),T=Math.sin(_);m=Math.sin(m*_)/T,o=Math.sin(o*_)/T,l=l*m+d*o,c=c*m+f*o,h=h*m+x*o,u=u*m+v*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+x*o,u=u*m+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yh=class yh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yh.prototype.isVector3=!0;var L=yh,oc=new L,_u=new Pe,Mh=class Mh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],v=s[0],g=s[3],m=s[6],_=s[1],T=s[4],w=s[7],b=s[2],y=s[5],p=s[8];return r[0]=a*v+o*_+l*b,r[3]=a*g+o*T+l*y,r[6]=a*m+o*w+l*p,r[1]=c*v+h*_+u*b,r[4]=c*g+h*T+u*y,r[7]=c*m+h*w+u*p,r[2]=d*v+f*_+x*b,r[5]=d*g+f*T+x*y,r[8]=d*m+f*w+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Mh.prototype.isMatrix3=!0;var Wt=Mh,lc=new Wt,vu=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vp(){let i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var oe=vp();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=Pr("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yp=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ha(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Mp=0,hc=new L,vn=class i extends xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=Xe,a=qn,o=ai,l=Tn,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ha(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Qc;vn.DEFAULT_ANISOTROPY=1;var Sh=class Sh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,w=(f+1)/2,b=(m+1)/2,y=(h+d)/4,p=(u+v)/4,M=(x+g)/4;return T>w&&T>b?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=p/n):w>b?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=y/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=p/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-x)*(g-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-x)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sh.prototype.isVector4=!0;var ve=Sh,ho=class extends xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends ho{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Dr=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oo=class Oo{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,x,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,x,v,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,x,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=x,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),a=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,v=c*u;e[0]=d+v*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,bp)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Wi.crossVectors(n,In),Wi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Wi.crossVectors(n,In)),Wi.normalize(),Ea.crossVectors(In,Wi),s[0]=Wi.x,s[4]=Ea.x,s[8]=In.x,s[1]=Wi.y,s[5]=Ea.y,s[9]=In.y,s[2]=Wi.z,s[6]=Ea.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],v=n[6],g=n[10],m=n[14],_=n[3],T=n[7],w=n[11],b=n[15],y=s[0],p=s[4],M=s[8],I=s[12],A=s[1],z=s[5],X=s[9],U=s[13],Z=s[2],C=s[6],O=s[10],P=s[14],V=s[3],H=s[7],Y=s[11],J=s[15];return r[0]=a*y+o*A+l*Z+c*V,r[4]=a*p+o*z+l*C+c*H,r[8]=a*M+o*X+l*O+c*Y,r[12]=a*I+o*U+l*P+c*J,r[1]=h*y+u*A+d*Z+f*V,r[5]=h*p+u*z+d*C+f*H,r[9]=h*M+u*X+d*O+f*Y,r[13]=h*I+u*U+d*P+f*J,r[2]=x*y+v*A+g*Z+m*V,r[6]=x*p+v*z+g*C+m*H,r[10]=x*M+v*X+g*O+m*Y,r[14]=x*I+v*U+g*P+m*J,r[3]=_*y+T*A+w*Z+b*V,r[7]=_*p+T*z+w*C+b*H,r[11]=_*M+T*X+w*O+b*Y,r[15]=_*I+T*U+w*P+b*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],v=t[7],g=t[11],m=t[15],_=l*f-c*d,T=o*f-c*u,w=o*d-l*u,b=a*f-c*h,y=a*d-l*h,p=a*u-o*h;return e*(v*_-g*T+m*w)-n*(x*_-g*b+m*y)+s*(x*T-v*b+m*p)-r*(x*w-v*y+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],v=t[13],g=t[14],m=t[15],_=e*o-n*a,T=e*l-s*a,w=e*c-r*a,b=n*l-s*o,y=n*c-r*o,p=s*c-r*l,M=h*v-u*x,I=h*g-d*x,A=h*m-f*x,z=u*g-d*v,X=u*m-f*v,U=d*m-f*g,Z=_*U-T*X+w*z+b*A-y*I+p*M;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/Z;return t[0]=(o*U-l*X+c*z)*C,t[1]=(s*X-n*U-r*z)*C,t[2]=(v*p-g*y+m*b)*C,t[3]=(d*y-u*p-f*b)*C,t[4]=(l*A-a*U-c*I)*C,t[5]=(e*U-s*A+r*I)*C,t[6]=(g*w-x*p-m*T)*C,t[7]=(h*p-d*w+f*T)*C,t[8]=(a*X-o*A+c*M)*C,t[9]=(n*A-e*X-r*M)*C,t[10]=(x*y-v*w+m*_)*C,t[11]=(u*w-h*y-f*_)*C,t[12]=(o*I-a*z-l*M)*C,t[13]=(e*z-n*I+s*M)*C,t[14]=(v*T-x*b-g*_)*C,t[15]=(h*b-u*T+d*_)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,v=a*h,g=a*u,m=o*u,_=l*c,T=l*h,w=l*u,b=n.x,y=n.y,p=n.z;return s[0]=(1-(v+m))*b,s[1]=(f+w)*b,s[2]=(x-T)*b,s[3]=0,s[4]=(f-w)*y,s[5]=(1-(d+m))*y,s[6]=(g+_)*y,s[7]=0,s[8]=(x+T)*p,s[9]=(g-_)*p,s[10]=(1-(d+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,h=1/o,u=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===Hn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Js)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===Hn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===Js)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Oo.prototype.isMatrix4=!0;var ee=Oo,Ns=new L,Qn=new ee,Sp=new L(0,0,0),bp=new L(1,1,1),Wi=new L,Ea=new L,In=new L,Mu=new ee,Su=new Pe,En=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ep=0,bu=new L,Us=new Pe,Ti=new ee,wa=new L,yr=new L,wp=new L,Tp=new Pe,Eu=new L(1,0,0),wu=new L(0,1,0),Tu=new L(0,0,1),Au={type:"added"},Ap={type:"removed"},Fs={type:"childadded",child:null},uc={type:"childremoved",child:null},dc=!0,fc=!0,sn=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new En,n=new Pe,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Wt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=dc,this.matrixWorldAutoUpdate=fc,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(yr,wa,this.up):Ti.lookAt(wa,yr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Ti),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Au),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ap),uc.child=t,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Au),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc=t}};sn.DEFAULT_UP=new L(0,1,0);var We=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},us={h:0,s:0,l:0};function pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=gp(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=pc(a,r,t+1/3),this.g=pc(a,r,t),this.b=pc(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=Pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return oe.workingToColorSpace(un.copy(this),t),Math.round(te(un.r*255,0,255))*65536+Math.round(te(un.g*255,0,255))*256+Math.round(te(un.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=nn){oe.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(us),ti.s===0&&(ti.h=us.h),us.s===0&&(us.h=ti.h);let n=ac(ti.h,us.h,e),s=ac(ti.s,us.s,e),r=ac(ti.l,us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Ft;Ft.NAMES=Pd;var Ur=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Li=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new L,Ai=new L,mc=new L,Ri=new L,Os=new L,Bs=new L,Ru=new L,gc=new L,xc=new L,_c=new L,vc=new ve,yc=new ve,Mc=new ve,Fr=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ai.subVectors(n,e),mc.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Ai),l=ei.dot(mc),c=Ai.dot(Ai),h=Ai.dot(mc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return vc.setScalar(0),yc.setScalar(0),Mc.setScalar(0),vc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,n),Mc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(Mc,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ai.subVectors(t,e),ei.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ei.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,n),Bs.subVectors(r,n),gc.subVectors(t,n);let l=Os.dot(gc),c=Bs.dot(gc);if(l<=0&&c<=0)return e.copy(n);xc.subVectors(t,s);let h=Os.dot(xc),u=Bs.dot(xc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Os,a);_c.subVectors(t,r);let f=Os.dot(_c),x=Bs.dot(_c);if(x>=0&&f<=x)return e.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Bs,o);let g=h*x-f*u;if(g<=0&&u-h>=0&&f-x>=0)return Ru.subVectors(r,s),o=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Ru,o);let m=1/(g+v+d);return a=v*m,o=d*m,e.copy(n).addScaledVector(Os,a).addScaledVector(Bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_i=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Mr),Aa.subVectors(this.max,Mr),zs.subVectors(t.a,Mr),Hs.subVectors(t.b,Mr),Gs.subVectors(t.c,Mr),!Sc(Cp,zs,Hs,Gs,Aa)))return!1;Xi.subVectors(Hs,zs),qi.subVectors(Gs,Hs),ds.subVectors(zs,Gs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ds.z,ds.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ds.z,0,-ds.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ds.y,ds.x,0];return Sc(e,zs,Hs,Gs,Aa)?(Ra.crossVectors(Xi,qi),e=[Ra.x,Ra.y,Ra.z],Sc(e,zs,Hs,Gs,Aa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new L,new L,new L,new L,new L,new L,new L,new L],ni=new L,Ta=new _i,zs=new L,Hs=new L,Gs=new L,Xi=new L,qi=new L,ds=new L,Mr=new L,Aa=new L,Ra=new L,fs=new L,Cp=[1,0,0,0,1,0,0,0,1];function Sc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ge=new L,Ca=new At,Ip=0,Be=class extends xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Td,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ca.fromBufferAttribute(this,e),Ca.applyMatrix3(t),this.setXY(e,Ca.x,Ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_p(t,this.array)}};var Qs=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tr=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pp=new _i,Sr=new L,bc=new L,Di=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(bc)),this.expandByPoint(Sr.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lp=0,zn=new ee,Ec=new sn,Vs=new L,Pn=new _i,br=new _i,pi=new L,Ia=new L,Pa=new L,ye=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fp(t)?tr:Qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return Ec.lookAt(t),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ia.addVectors(this.boundingBox.min,Pn.min),Pa.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Ia),this.boundingBox.expandByPoint(Pa)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];br.setFromBufferAttribute(o),this.morphTargetsRelative?(Ia.addVectors(Pn.min,br.min),Pa.addVectors(Pn.max,br.max),Pn.expandByPoint(Ia),Pn.expandByPoint(Pa)):(Pn.expandByPoint(br.min),Pn.expandByPoint(br.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pi.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(t,c),pi.add(Vs)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new L,l[I]=new L;let h=new L,u=new L,d=new L,f=new At,x=new At,v=new At,g=new L,m=new L;function _(I,A,z){c[I]=c[A]=c[z]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,z),f.fromBufferAttribute(r,I),x.fromBufferAttribute(r,A),v.fromBufferAttribute(r,z),u.sub(h),d.sub(h),x.sub(f),v.sub(f);let X=1/(x.x*v.y-v.x*x.y);isFinite(X)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(X),m.copy(d).multiplyScalar(x.x).addScaledVector(u,-v.x).multiplyScalar(X),o[I].add(g),o[A].add(g),o[z].add(g),l[I].add(m),l[A].add(m),l[z].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,A=T.length;I<A;++I){let z=T[I],X=z.start,U=z.count;for(let Z=X,C=Math.min(t.count,X+U);Z<C;Z+=3)_(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let w=new L,b=new L,y=new L,p=new L;function M(I){y.fromBufferAttribute(s,I),p.copy(y);let A=o[I];w.copy(A),w.sub(y.multiplyScalar(y.dot(A))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),b.crossVectors(p,A);let X=b.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,X)}for(let I=0,A=n.count;I<A;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)d[x++]=c[f++]}return new Be(d,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wc=new L,Dp=new L,Np=new Wt,ii=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wc.subVectors(n,e).cross(Dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Np.getNormalMatrix(t),s=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Up=0,Ni=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ha(),this.name="",this.type="Material",this.blending=rr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=ea,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ii=new L,Tc=new L,La=new L,Da=new L,Or=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Da.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(La),o=Da.dot(this.direction),l=-Da.dot(La),c=Da.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(La,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,x=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,T=n.z-a.z,w=Math.abs(l),b=Math.abs(c),y=Math.abs(h),p,M,I,A,z,X,U,Z,C,O,P,V;if(w>=b&&w>=y?(I=l,X=u,C=x,V=m,l>=0?(p=c,M=h,A=d,z=f,U=v,Z=g,O=_,P=T):(p=h,M=c,A=f,z=d,U=g,Z=v,O=T,P=_)):b>=y?(I=c,X=d,C=v,V=_,c>=0?(p=h,M=l,A=f,z=u,U=g,Z=x,O=T,P=m):(p=l,M=h,A=u,z=f,U=x,Z=g,O=m,P=T)):(I=h,X=f,C=g,V=T,h>=0?(p=l,M=c,A=u,z=d,U=x,Z=v,O=m,P=_):(p=c,M=l,A=d,z=u,U=v,Z=x,O=_,P=m)),I===0)return null;let H=p/I,Y=M/I,J=1/I,j=A-H*X,nt=z-Y*X,B=U-H*C,q=Z-Y*C,k=O-H*V,N=P-Y*V,F=k*q-N*B,it=j*N-nt*k,ot=B*nt-q*j;if(s){if(F<0||it<0||ot<0)return null}else if((F<0||it<0||ot<0)&&(F>0||it>0||ot>0))return null;let et=F+it+ot;if(et===0)return null;let mt=J*(F*X+it*C+ot*V);return(et>0?mt<0:mt>0)?null:this.at(mt/et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cu=new ee,ps=new Or,Na=new Di,Iu=new L,Ua=new L,Fa=new L,Oa=new L,Pu=new L,Lu=new L,Du=new L,Ba=new At,za=new At,Ha=new At,Ac=new ve,Ga=new ve,Nu=new L,Va=new L,le=class extends sn{constructor(t=new ye,e=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ga.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ac.fromBufferAttribute(a[c],e),o?Ga.addScaledVector(Ac,u):Ga.addScaledVector(Ac.sub(n),u))}n.add(Ga)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(Na.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Na,Iu)===null||ps.origin.distanceToSquared(Iu)>(t.far-t.near)**2))&&(Cu.copy(r).invert(),ps.copy(t.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let g=d[x],m=a[g.materialIndex],_=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let w=_,b=T;w<b;w+=3){let y=o.getX(w),p=o.getX(w+1),M=o.getX(w+2);s=ka(this,m,t,n,c,h,u,y,p,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=x,m=v;g<m;g+=3){let _=o.getX(g),T=o.getX(g+1),w=o.getX(g+2);s=ka(this,a,t,n,c,h,u,_,T,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let g=d[x],m=a[g.materialIndex],_=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=_,b=T;w<b;w+=3){let y=w,p=w+1,M=w+2;s=ka(this,m,t,n,c,h,u,y,p,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=x,m=v;g<m;g+=3){let _=g,T=g+1,w=g+2;s=ka(this,a,t,n,c,h,u,_,T,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Fp(i,t,e,n,s,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===es,o),l===null)return null;Va.copy(o),Va.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Va);return c<e.near||c>e.far?null:{distance:c,point:Va.clone(),object:i}}function ka(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ua),i.getVertexAttribute("position",l,Fa),i.getVertexAttribute("position",c,Oa);let h=Fp(i,t,e,n,Ua,Fa,Oa,Nu);if(h){let u=new L;Fr.getBarycoord(Nu,Ua,Fa,Oa,u),s&&(i.getVertexAttribute("uv",o,Ba),i.getVertexAttribute("uv",l,za),i.getVertexAttribute("uv",c,Ha),h.uv=new At().addScaledVector(Ba,u.x).addScaledVector(za,u.y).addScaledVector(Ha,u.z)),r&&(i.getVertexAttribute("uv1",o,Ba),i.getVertexAttribute("uv1",l,za),i.getVertexAttribute("uv1",c,Ha),h.uv1=new At().addScaledVector(Ba,u.x).addScaledVector(za,u.y).addScaledVector(Ha,u.z)),a&&(i.getVertexAttribute("normal",o,Pu),i.getVertexAttribute("normal",l,Lu),i.getVertexAttribute("normal",c,Du),h.normal=new L().addScaledVector(Pu,u.x).addScaledVector(Lu,u.y).addScaledVector(Du,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Fr.getNormal(Ua,Fa,Oa,d.normal),h.face=d,h.barycoord=u}return h}var Ui=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=De,h=De,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new ee,Uu=new ee,Wa=[],Fu=new _i,Op=new ee,Er=new le,wr=new Di,Vn=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),Fu.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(Fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),wr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),Uu.multiplyMatrices(n,ks),Er.matrixWorld=Uu,Er.raycast(t,Wa);for(let a=0,o=Wa.length;a<o;a++){let l=Wa[a];l.instanceId=r,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(s*this.count),s,this.count,Wo,yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ms=new Di,Bp=new At(.5,.5),Xa=new L,Zi=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],v=r[9],g=r[10],m=r[11],_=r[12],T=r[13],w=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,m-x,b-_).normalize(),s[1].setComponents(c+a,f+h,m+x,b+_).normalize(),s[2].setComponents(c+o,f+u,m+v,b+T).normalize(),s[3].setComponents(c-o,f-u,m-v,b-T).normalize(),n)s[4].setComponents(l,d,g,w).normalize(),s[5].setComponents(c-l,f-d,m-g,b-w).normalize();else if(s[4].setComponents(c-l,f-d,m-g,b-w).normalize(),e===Hn)s[5].setComponents(c+l,f+d,m+g,b+w).normalize();else if(e===Js)s[5].setComponents(l,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=Bp.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ou=new ee,fo=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(Ou,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var po=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bu=new ee,Fc=new Or,qa=new Di,Ya=new L,xs=class extends sn{constructor(t=new ye,e=new po){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,t.ray.intersectsSphere(qa)===!1)return;Bu.copy(s).invert(),Fc.copy(t.ray).applyMatrix4(Bu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,v=f;x<v;x++){let g=c.getX(x);Ya.fromBufferAttribute(u,g),zu(Ya,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,v=f;x<v;x++)Ya.fromBufferAttribute(u,x),zu(Ya,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zu(i,t,e,n,s,r,a){let o=Fc.distanceSqToPoint(i);if(o<e){let l=new L;Fc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Br=class extends vn{constructor(t=[],e=Bi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zr=class extends vn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends vn{constructor(t,e,n=ri,s,r,a,o=De,l=De,c,h=gi,u=1){if(h!==gi&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hr=class extends Fi{constructor(t,e=ri,n=Bi,s,r,a=De,o=De,l,c=gi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function x(v,g,m,_,T,w,b,y,p,M,I){let A=w/p,z=b/M,X=w/2,U=b/2,Z=y/2,C=p+1,O=M+1,P=0,V=0,H=new L;for(let Y=0;Y<O;Y++){let J=Y*z-U;for(let j=0;j<C;j++){let nt=j*A-X;H[v]=nt*_,H[g]=J*T,H[m]=Z,c.push(H.x,H.y,H.z),H[v]=0,H[g]=0,H[m]=y>0?1:-1,h.push(H.x,H.y,H.z),u.push(j/p),u.push(1-Y/M),P+=1}}for(let Y=0;Y<M;Y++)for(let J=0;J<p;J++){let j=d+J+C*Y,nt=d+J+C*(Y+1),B=d+(J+1)+C*(Y+1),q=d+(J+1)+C*Y;l.push(j,nt,q),l.push(nt,B,q),V+=6}o.addGroup(f,V,I),f+=V,d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ji=class i extends ye{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,x=n*2+r,v=s+1,g=new L,m=new L;for(let _=0;_<=x;_++){let T=0,w=0,b=0,y=0;if(_<=n){let I=_/n,A=I*Math.PI/2;w=-h-t*Math.cos(A),b=t*Math.sin(A),y=-t*Math.cos(A),T=I*u}else if(_<=n+r){let I=(_-n)/r;w=-h+I*e,b=t,y=0,T=u+I*d}else{let I=(_-n-r)/n,A=I*Math.PI/2;w=h+t*Math.sin(A),b=t*Math.cos(A),y=t*Math.sin(A),T=u+d+I*u}let p=Math.max(0,Math.min(1,T/f)),M=0;_===0?M=-.5/s:_===x&&(M=.5/s);for(let I=0;I<=s;I++){let A=I/s,z=A*Math.PI*2,X=Math.sin(z),U=Math.cos(z);m.x=-b*U,m.y=w,m.z=b*X,o.push(m.x,m.y,m.z),g.set(-b*U,y,b*X),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+M,p)}if(_>0){let I=(_-1)*v;for(let A=0;A<s;A++){let z=I+A,X=I+A+1,U=_*v+A,Z=_*v+A+1;a.push(z,X,U),a.push(X,Z,U)}}}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var nr=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,v=[],g=n/2,m=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function _(){let w=new L,b=new L,y=0,p=(e-t)/n;for(let M=0;M<=r;M++){let I=[],A=M/r,z=A*(e-t)+t;for(let X=0;X<=s;X++){let U=X/s,Z=U*l+o,C=Math.sin(Z),O=Math.cos(Z);b.x=z*C,b.y=-A*n+g,b.z=z*O,u.push(b.x,b.y,b.z),w.set(C,p,O).normalize(),d.push(w.x,w.y,w.z),f.push(U,1-A),I.push(x++)}v.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let A=v[I][M],z=v[I+1][M],X=v[I+1][M+1],U=v[I][M+1];(t>0||I!==0)&&(h.push(A,z,U),y+=3),(e>0||I!==r-1)&&(h.push(z,X,U),y+=3)}c.addGroup(m,y,0),m+=y}function T(w){let b=x,y=new At,p=new L,M=0,I=w===!0?t:e,A=w===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),x++;let z=x;for(let X=0;X<=s;X++){let Z=X/s*l+o,C=Math.cos(Z),O=Math.sin(Z);p.x=I*O,p.y=g*A,p.z=I*C,u.push(p.x,p.y,p.z),d.push(0,A,0),y.x=C*.5+.5,y.y=O*.5*A+.5,f.push(y.x,y.y),x++}for(let X=0;X<s;X++){let U=b+X,Z=z+X;w===!0?h.push(Z,Z+1,U):h.push(Z+1,Z,U),M+=3}c.addGroup(m,M,w===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_s=class i extends nr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mo=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new L,w=new L,b=new L;for(let y=0;y<e.length;y+=3)f(e[y+0],T),f(e[y+1],w),f(e[y+2],b),l(T,w,b,_)}function l(_,T,w,b){let y=b+1,p=[];for(let M=0;M<=y;M++){p[M]=[];let I=_.clone().lerp(w,M/y),A=T.clone().lerp(w,M/y),z=y-M;for(let X=0;X<=z;X++)X===0&&M===y?p[M][X]=I:p[M][X]=I.clone().lerp(A,X/z)}for(let M=0;M<y;M++)for(let I=0;I<2*(y-M)-1;I++){let A=Math.floor(I/2);I%2===0?(d(p[M][A+1]),d(p[M+1][A]),d(p[M][A])):(d(p[M][A+1]),d(p[M+1][A+1]),d(p[M+1][A]))}}function c(_){let T=new L;for(let w=0;w<r.length;w+=3)T.x=r[w+0],T.y=r[w+1],T.z=r[w+2],T.normalize().multiplyScalar(_),r[w+0]=T.x,r[w+1]=T.y,r[w+2]=T.z}function h(){let _=new L;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let w=g(_)/2/Math.PI+.5,b=m(_)/Math.PI+.5;a.push(w,1-b)}x(),u()}function u(){for(let _=0;_<a.length;_+=6){let T=a[_+0],w=a[_+2],b=a[_+4],y=Math.max(T,w,b),p=Math.min(T,w,b);y>.9&&p<.1&&(T<.2&&(a[_+0]+=1),w<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,T){let w=_*3;T.x=t[w+0],T.y=t[w+1],T.z=t[w+2]}function x(){let _=new L,T=new L,w=new L,b=new L,y=new At,p=new At,M=new At;for(let I=0,A=0;I<r.length;I+=9,A+=6){_.set(r[I+0],r[I+1],r[I+2]),T.set(r[I+3],r[I+4],r[I+5]),w.set(r[I+6],r[I+7],r[I+8]),y.set(a[A+0],a[A+1]),p.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),b.copy(_).add(T).add(w).divideScalar(3);let z=g(b);v(y,A+0,_,z),v(p,A+2,T,z),v(M,A+4,w,z)}}function v(_,T,w,b){b<0&&_.x===1&&(a[T]=_.x-1),w.x===0&&w.z===0&&(a[T]=b/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new At:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new ee;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},go=class extends Vr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Hu=new L,Gu=new L,Rc=new ph,Cc=new ph,Ic=new ph,$i=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gu.subVectors(s[0],s[1]).add(s[0]),c=Gu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),Rc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,v,g),Cc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,v,g),Ic.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,v,g)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Cc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ic.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Rc.calc(l),Cc.calc(l),Ic.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function zp(i,t){let e=1-i;return e*e*t}function Hp(i,t){return 2*(1-i)*i*t}function Gp(i,t){return i*i*t}function Tr(i,t,e,n){return zp(i,t)+Hp(i,e)+Gp(i,n)}function Vp(i,t){let e=1-i;return e*e*e*t}function kp(i,t){let e=1-i;return 3*e*e*i*t}function Wp(i,t){return 3*(1-i)*i*i*t}function Xp(i,t){return i*i*i*t}function Ar(i,t,e,n,s){return Vp(i,t)+kp(i,e)+Wp(i,n)+Xp(i,s)}var xo=class extends Wn{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ar(t,s.x,r.x,a.x,o.x),Ar(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends Wn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ar(t,s.x,r.x,a.x,o.x),Ar(t,s.y,r.y,a.y,o.y),Ar(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends Wn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Wn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends Wn{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Tr(t,s.x,r.x,a.x),Tr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Wn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Tr(t,s.x,r.x,a.x),Tr(t,s.y,r.y,a.y),Tr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Vu(o,l.x,c.x,h.x,u.x),Vu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},qp=Object.freeze({__proto__:null,ArcCurve:go,CatmullRomCurve3:$i,CubicBezierCurve:xo,CubicBezierCurve3:_o,EllipseCurve:Vr,LineCurve:vo,LineCurve3:yo,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:kr,SplineCurve:So});var Wr=class i extends mo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Xr=class i extends ye{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,d=new At,f=new L,x=new L,v=new L,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(x)}for(let _=0;_<=e;_++){let T=n+_*h*s,w=Math.sin(T),b=Math.cos(T);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*w,u.y=t[y].y,u.z=t[y].x*b,a.push(u.x,u.y,u.z),d.x=_/e,d.y=y/(t.length-1),o.push(d.x,d.y);let p=l[3*y+0]*w,M=l[3*y+1],I=l[3*y+0]*b;c.push(p,M,I)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){let w=T+_*t.length,b=w,y=w+t.length,p=w+t.length+1,M=w+1;r.push(b,y,M),r.push(p,M,y)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var je=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*d-a;for(let T=0;T<c;T++){let w=T*u-r;x.push(w,-_,0),v.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let T=_+c*m,w=_+c*(m+1),b=_+1+c*(m+1),y=_+1+c*m;f.push(T,w,y),f.push(w,b,y)}this.setIndex(f),this.setAttribute("position",new Vt(x,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qr=class i extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new L,x=new At;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,T=_,w=_+n+1,b=_+n+2,y=_+1;o.push(T,w,y),o.push(w,b,y)}}this.setIndex(o),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var si=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],x=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],T=m/n,w=a+T*o,b=t*Math.cos(w),y=Math.sqrt(t*t-b*b),p=0;m===0&&a===0?p=.5/e:m===n&&l===Math.PI&&(p=-.5/e);for(let M=0;M<=e;M++){let I=M/e,A=s+I*r;u.x=-y*Math.cos(A),u.y=b,u.z=y*Math.sin(A),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(I+p,1-T),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let T=h[m][_+1],w=h[m][_],b=h[m+1][_],y=h[m+1][_+1];(m!==0||a>0)&&f.push(T,w,y),(m!==n-1||l<Math.PI)&&f.push(w,b,y)}this.setIndex(f),this.setAttribute("position",new Vt(x,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yr=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new L,f=new L,x=new L;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,T=(s+1)*(v-1)+g,w=(s+1)*v+g;l.push(m,_,w),l.push(_,T,w)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Zr=class i extends ye{constructor(t=new kr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new At,h=new L,u=[],d=[],f=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function v(){for(let T=0;T<e;T++)g(T);g(r===!1?e:0),_(),m()}function g(T){h=t.getPointAt(T/e,h);let w=a.normals[T],b=a.binormals[T];for(let y=0;y<=s;y++){let p=y/s*Math.PI*2,M=Math.sin(p),I=-Math.cos(p);l.x=I*w.x+M*b.x,l.y=I*w.y+M*b.y,l.z=I*w.z+M*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=e;T++)for(let w=1;w<=s;w++){let b=(s+1)*(T-1)+(w-1),y=(s+1)*T+(w-1),p=(s+1)*T+w,M=(s+1)*(T-1)+w;x.push(b,y,M),x.push(y,p,M)}}function _(){for(let T=0;T<=e;T++)for(let w=0;w<=s;w++)c.x=T/e,c.y=w/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new qp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ku(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ku(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Ld={clone:Es,merge:mn},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bo=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oi=class extends Fe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Eo=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wo=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ws(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},To=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,o=2*e-n;break;case Uc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:a=t,l=2*n-e;break;case Uc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),v=x*x,g=v*x,m=-d*g+2*d*v-d*x,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*x+1,T=(-1-f)*g+(1.5+f)*v+.5*x,w=f*g-f*v;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+_*a[c+b]+T*a[l+b]+w*a[u+b];return r}},Ao=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ro=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Co=class extends Ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),v=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*x;return r}let d=o*2,f=t-1;for(let x=0;x!==o;++x){let v=a[c+x],g=a[l+x],m=f*d+x*2,_=u[m],T=u[m+1],w=t*d+x*2,b=h[w],y=h[w+1],p=Kp(n,e,_,b,s);r[x]=Dd(p,v,T,y,g)}return r}};function Dd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $p(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Kp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Dd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=$p(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Za(t.settings)&&(n.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case lo:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break;case Lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Za(this.settings)&&(Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Za(this.settings)&&(Xu(this.settings.inTangents,t),Xu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&mp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let v=e[u+x];if(v!==e[d+x]||v!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=lo;var ji=class extends Dn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Rr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Io.prototype.ValueTypeName="color";var Po=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Po.prototype.ValueTypeName="number";var Lo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jr=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Rr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="vector";var No=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nd=new No,Uo=class{constructor(t){this.manager=t!==void 0?t:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$r=class extends ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pc=new ee,qu=new L,Yu=new L,Kr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(qu),Yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Pc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ja=new L,$a=new Pe,mi=new L,vs=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ja,$a,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,$a,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ja,$a,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,$a,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new L,Zu=new At,Ju=new At,dn=class extends vs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Zu,Ju),e.subVectors(Ju,Zu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Oc=class extends Kr{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Lr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},jr=class extends ir{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Oc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Qr=class extends vs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bc=class extends Kr{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Bc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xs=-90,qs=1,ts=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Xs,qs,t,e);s.layers=this.layers,this.add(s);let r=new dn(Xs,qs,t,e);r.layers=this.layers,this.add(r);let a=new dn(Xs,qs,t,e);a.layers=this.layers,this.add(a);let o=new dn(Xs,qs,t,e);o.layers=this.layers,this.add(o);let l=new dn(Xs,qs,t,e);l.layers=this.layers,this.add(l);let c=new dn(Xs,qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Fo=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gh="\\[\\]\\.:\\/",jp=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",Qp="[^"+gh.replace("\\.","")+"]",tm=/((?:WC+[\/:])*)/.source.replace("WC",xh),em=/(WCOD+)?/.source.replace("WCOD",Qp),nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),sm=new RegExp("^"+tm+em+nm+im+"$"),rm=["material","materials","bones","map"],Ka=["__proto__","constructor","prototype"],zc=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jp,"")}static parseTrackName(t){let e=sm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ka.includes(n)||Ka.includes(e.objectIndex)||Ka.includes(s)||Ka.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=zc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gv=new Float32Array(1);var bh=class bh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};bh.prototype.isMatrix2=!0;var Hc=bh;function _h(i,t,e,n){let s=am(n);switch(e){case rh:return i*t;case Wo:return i*t/s.components*s.byteLength;case Xo:return i*t/s.components*s.byteLength;case is:return i*t*2/s.components*s.byteLength;case qo:return i*t*2/s.components*s.byteLength;case ah:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case Yo:return i*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case Ko:return Math.max(i,16)*Math.max(t,8)/4;case Zo:case $o:return Math.max(i,8)*Math.max(t,8)/2;case jo:case Qo:case el:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:case la:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _l:case vl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ml:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ca:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function am(i){switch(i){case Tn:case eh:return{byteLength:1,components:1};case ar:case nh:case pn:return{byteLength:2,components:1};case Vo:case ko:return{byteLength:2,components:4};case ri:case Go:case yn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pm(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let v=d[f],g=d[x];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let x=0,v=d.length;x<v;x++){let g=d[x];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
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
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a0=`#ifdef USE_ANISOTROPY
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,d0=`uniform sampler2D dfgLUT;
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
}`,f0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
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
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform float backgroundBlurriness;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:xm,alphamap_pars_fragment:_m,alphatest_fragment:vm,alphatest_pars_fragment:ym,aomap_fragment:Mm,aomap_pars_fragment:Sm,batching_pars_vertex:bm,batching_vertex:Em,begin_vertex:wm,beginnormal_vertex:Tm,bsdfs:Am,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Dm,color_fragment:Nm,color_pars_fragment:Um,color_pars_vertex:Fm,color_vertex:Om,common:Bm,defaultnormal_vertex:zm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Gm,emissivemap_fragment:Vm,emissivemap_pars_fragment:km,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Zm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:a0,envmap_vertex:$m,fog_vertex:Km,fog_pars_vertex:jm,fog_fragment:Qm,fog_pars_fragment:t0,gradientmap_pars_fragment:e0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:o0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:d0,lights_fragment_begin:f0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:y0,map_fragment:M0,map_pars_fragment:S0,map_particle_fragment:b0,map_particle_pars_fragment:E0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:T0,morphinstance_vertex:A0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:I0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:D0,normal_pars_fragment:N0,normal_pars_vertex:U0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:G0,opaque_fragment:V0,packing:k0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:K0,shadowmap_vertex:j0,shadowmask_pars_fragment:Q0,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:ag,tonemapping_pars_fragment:og,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:dg,worldpos_vertex:fg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:xg,cube_vert:_g,cube_frag:vg,depth_vert:yg,depth_frag:Mg,distance_vert:Sg,distance_frag:bg,equirect_vert:Eg,equirect_frag:wg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Rg,meshbasic_frag:Cg,meshlambert_vert:Ig,meshlambert_frag:Pg,meshmatcap_vert:Lg,meshmatcap_frag:Dg,meshnormal_vert:Ng,meshnormal_frag:Ug,meshphong_vert:Fg,meshphong_frag:Og,meshphysical_vert:Bg,meshphysical_frag:zg,meshtoon_vert:Hg,meshtoon_frag:Gg,points_vert:Vg,points_frag:kg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:qg,sprite_frag:Yg},ws=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ms});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===qn&&(e.minFilter=Xe),new ts(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Rl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ts(1,10,null),this._boxMesh=new le(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ud(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cl(i,t,e){return new ws(i,{minFilter:qn,generateMipmaps:t,type:pn,colorSpace:Cr,depthBuffer:e})}function cr(i,t,e){return new Re({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:rn,blending:Ms,depthTest:!1,depthWrite:!1})}function Ud(i){return cr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fd(i){return cr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zg=256,Od=256,Jg=512,Th=class{constructor(t){this._cubeMapGenerator=new Rl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wl(6/r),16),Zg),o=Math.min(2*a,Od),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cl(a,!1,!1),n.texture.minFilter=Xe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$g());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wl(s),Od),Jg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $g(){return cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Si={basic:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:mn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:mn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:mn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:mn([Et.points,Et.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:mn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:mn([Et.common,Et.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:mn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:mn([Et.sprite,Et.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:mn([Et.common,Et.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:mn([Et.lights,Et.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Si.physical={uniforms:mn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Tl={r:0,b:0,g:0},Kg=new ee,sf=new Wt;sf.set(-1,0,0,0,1,0,0,0,1);function jg(i,t,e,n,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,x=null;function v(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let p=y.mapping;(p===Bi||p===ns||p===na||p===ia)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(b):y=t.get(y)}return y}function g(b){let y=b.background,p=f.get(b);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(b,p));let M=b.backgroundBlurriness;if(p.texture!==y||p.version!==y.pmremVersion||p.blurriness!==M){let I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new Th(i)),p.renderTarget=x.fromTexture(y,M,p.renderTarget),p.texture!==y&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),y.addEventListener("dispose",p.onTextureDispose),p.texture=y),p.version=y.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function m(b){let y=!1,p=v(b);p===null?T(a,o):p&&p.isColor&&(T(p,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,y){let p=v(y);p&&p.isCubeTexture?(c===void 0&&(c=new le(new kn(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Es(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(y.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sf),c.material.toneMapped=oe.getTransfer(p.colorSpace)!==ge,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new le(new je(2,2),new Re({name:"BackgroundMaterial",uniforms:Es(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=oe.getTransfer(p.colorSpace)!==ge,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function T(b,y){b.getRGB(Tl,mh(i)),e.buffers.color.setClear(Tl.r,Tl.g,Tl.b,y,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,T(a,o)},render:m,addToRenderList:_,dispose:w}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(z,X,U,Z,C){let O=!1,P=u(z,Z,U,X);r!==P&&(r=P,c(r.object)),O=f(z,Z,U,C),O&&x(z,Z,U,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,w(z,X,U,Z),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function u(z,X,U,Z){let C=Z.wireframe===!0,O=n[X.id];O===void 0&&(O={},n[X.id]=O);let P=z.isInstancedMesh===!0?z.id:0,V=O[P];V===void 0&&(V={},O[P]=V);let H=V[U.id];H===void 0&&(H={},V[U.id]=H);let Y=H[C];return Y===void 0&&(Y=d(l()),H[C]=Y),Y}function d(z){let X=[],U=[],Z=[];for(let C=0;C<e;C++)X[C]=0,U[C]=0,Z[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:U,attributeDivisors:Z,object:z,attributes:{},index:null}}function f(z,X,U,Z){let C=r.attributes,O=X.attributes,P=0,V=U.getAttributes();for(let H in V)if(V[H].location>=0){let J=C[H],j=O[H];if(j===void 0&&(H==="instanceMatrix"&&z.instanceMatrix&&(j=z.instanceMatrix),H==="instanceColor"&&z.instanceColor&&(j=z.instanceColor)),J===void 0||J.attribute!==j||j&&J.data!==j.data)return!0;P++}return r.attributesNum!==P||r.index!==Z}function x(z,X,U,Z){let C={},O=X.attributes,P=0,V=U.getAttributes();for(let H in V)if(V[H].location>=0){let J=O[H];J===void 0&&(H==="instanceMatrix"&&z.instanceMatrix&&(J=z.instanceMatrix),H==="instanceColor"&&z.instanceColor&&(J=z.instanceColor));let j={};j.attribute=J,J&&J.data&&(j.data=J.data),C[H]=j,P++}r.attributes=C,r.attributesNum=P,r.index=Z}function v(){let z=r.newAttributes;for(let X=0,U=z.length;X<U;X++)z[X]=0}function g(z){m(z,0)}function m(z,X){let U=r.newAttributes,Z=r.enabledAttributes,C=r.attributeDivisors;U[z]=1,Z[z]===0&&(i.enableVertexAttribArray(z),Z[z]=1),C[z]!==X&&(i.vertexAttribDivisor(z,X),C[z]=X)}function _(){let z=r.newAttributes,X=r.enabledAttributes;for(let U=0,Z=X.length;U<Z;U++)X[U]!==z[U]&&(i.disableVertexAttribArray(U),X[U]=0)}function T(z,X,U,Z,C,O,P){P===!0?i.vertexAttribIPointer(z,X,U,C,O):i.vertexAttribPointer(z,X,U,Z,C,O)}function w(z,X,U,Z){v();let C=Z.attributes,O=U.getAttributes(),P=X.defaultAttributeValues;for(let V in O){let H=O[V];if(H.location>=0){let Y=C[V];if(Y===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(Y=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(Y=z.instanceColor)),Y!==void 0){let J=Y.normalized,j=Y.itemSize,nt=t.get(Y);if(nt===void 0)continue;let B=nt.buffer,q=nt.type,k=nt.bytesPerElement,N=q===i.INT||q===i.UNSIGNED_INT||Y.gpuType===Go;if(Y.isInterleavedBufferAttribute){let F=Y.data,it=F.isInterleavedBuffer===!0?F.stride:F.itemSize,ot=Y.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let et=0;et<H.locationSize;et++)m(H.location+et,F.meshPerAttribute);z.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let et=0;et<H.locationSize;et++)g(H.location+et);i.bindBuffer(i.ARRAY_BUFFER,B);for(let et=0;et<H.locationSize;et++)T(H.location+et,j/H.locationSize,q,J,it*k,(ot+j/H.locationSize*et)*k,N)}else{if(Y.isInstancedBufferAttribute){for(let F=0;F<H.locationSize;F++)m(H.location+F,Y.meshPerAttribute);z.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let F=0;F<H.locationSize;F++)g(H.location+F);i.bindBuffer(i.ARRAY_BUFFER,B);for(let F=0;F<H.locationSize;F++)T(H.location+F,j/H.locationSize,q,J,j*k,j/H.locationSize*F*k,N)}}else if(P!==void 0){let J=P[V];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(H.location,J);break;case 3:i.vertexAttrib3fv(H.location,J);break;case 4:i.vertexAttrib4fv(H.location,J);break;default:i.vertexAttrib1fv(H.location,J)}}}}_()}function b(){I();for(let z in n){let X=n[z];for(let U in X){let Z=X[U];for(let C in Z){let O=Z[C];for(let P in O)h(O[P].object),delete O[P];delete Z[C]}}delete n[z]}}function y(z){if(n[z.id]===void 0)return;let X=n[z.id];for(let U in X){let Z=X[U];for(let C in Z){let O=Z[C];for(let P in O)h(O[P].object),delete O[P];delete Z[C]}}delete n[z.id]}function p(z){for(let X in n){let U=n[X];for(let Z in U){let C=U[Z];if(C[z.id]===void 0)continue;let O=C[z.id];for(let P in O)h(O[P].object),delete O[P];delete C[z.id]}}}function M(z){for(let X in n){let U=n[X],Z=z.isInstancedMesh===!0?z.id:0,C=U[Z];if(C!==void 0){for(let O in C){let P=C[O];for(let V in P)h(P[V].object),delete P[V];delete C[O]}delete U[Z],Object.keys(U).length===0&&delete n[X]}}}function I(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function tx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ex(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==ai&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Tn&&p!==yn&&!M&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:w,maxSamples:b,samples:y}}function nx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ii,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,T=_*4,w=m.clippingState||null;l.value=w,w=h(x,d,T,f);for(let b=0;b!==T;++b)w[b]=e[b];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let m=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,w=f;T!==v;++T,w+=4)a.copy(u[T]).applyMatrix4(_,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Bd=256,ix=3,sx=20,rf=256,af=16,rx=3,ax=new L,ox=new Ft,lr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ax}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(ox));let g=new ts(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bd,wl(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===ns?this._setSize(t.image.length===0?Bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cl(t,!1,!1),n=Math.log2(t)-ix;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lx(),this._integrationMaterial=cx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/af);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-rx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(rf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function lx(){return cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rf}u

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
	`)}function cx(){return cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:af}},`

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
	`)}function hx(){return cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sx}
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
	`)}function ux(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===na||f===ia)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let v=new ws(x.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===na||f===ia,v=f===Bi||f===ns;if(x||v){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new lr(i)),g=x?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return x&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new lr(i)),g=x?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===na?d.mapping=Bi:f===ia&&(d.mapping=ns),d}function l(d){let f=0,x=6;for(let v=0;v<x;v++)d[v]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function dx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gn("WebGLRenderer: "+n+" extension not supported."),s}}}function fx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(x){let v=x.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function u(x){let v=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,T=g.count>=65535?tr:Qs,w=new T(Math.ceil(_/3)*6,1),b=w.array;if(v!==null){let p=v.array;m=v.version;for(let M=0,I=0;M<_;M+=3){let A=p[M+0],z=p[M+1],X=p[M+2];b[I++]=A,b[I++]=z,b[I++]=z,b[I++]=X,b[I++]=X,b[I++]=A}}else{m=g.version;for(let p=0,M=0;p<_;p+=3){let I=p+0,A=p+1,z=p+2;b[M++]=I,b[M++]=A,b[M++]=A,b[M++]=z,b[M++]=z,b[M++]=I}}w.version=m;let y=r.get(x);y&&t.remove(y),r.set(x,w)}function d(x){let v=r.get(x);if(v){let g=x.index;g!==null&&v.version<g.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function px(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function mx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gx(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;f===!0&&(T=1),x===!0&&(T=2),v===!0&&(T=3);let w=o.attributes.position.count*T,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let y=new Float32Array(w*b*4*u),p=new Dr(y,w,b,u);p.type=yn,p.needsUpdate=!0;let M=T*4;for(let A=0;A<u;A++){let z=g[A],X=m[A],U=_[A],Z=w*b*4*A;for(let C=0;C<z.count;C++){let O=C*M;f===!0&&(s.fromBufferAttribute(z,C),y[Z+O+0]=s.x,y[Z+O+1]=s.y,y[Z+O+2]=s.z,y[Z+O+3]=0),x===!0&&(s.fromBufferAttribute(X,C),y[Z+O+4]=s.x,y[Z+O+5]=s.y,y[Z+O+6]=s.z,y[Z+O+7]=0),v===!0&&(s.fromBufferAttribute(U,C),y[Z+O+8]=s.x,y[Z+O+9]=s.y,y[Z+O+10]=s.z,y[Z+O+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new At(w,b)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function xx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var _x={[qc]:"LINEAR_TONE_MAPPING",[Yc]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[Jc]:"ACES_FILMIC_TONE_MAPPING",[Kc]:"AGX_TONE_MAPPING",[jc]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function vx(i,t,e,n,s,r){let a=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new le(h,u),f=new Qr(-1,1,1,-1,0,1),x=null,v=null,g=!1,m,_=null,T=[],w=!1,b=performance.now();this.setSize=function(y,p){a.setSize(y,p),o!==null&&o.setSize(y,p),l!==null&&l.setSize(y,p);for(let M=0;M<T.length;M++){let I=T[M];I.setSize&&I.setSize(y,p)}},this.setEffects=function(y){T=y,w=T.length>0&&T[0].isRenderPass===!0;let p=a.width,M=a.height;T.length>0&&o===null&&(o=new fn(p,M,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(p,M,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Fi(p,M),r===!0&&(c.format=yi,c.type=bs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<T.length;A++){let z=T[A];z.setSize&&z.setSize(p,M),I&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(y,p){if(g||y.toneMapping===Xn&&T.length===0)return!1;if(_=p,p!==null){let M=p.width,I=p.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return w===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Xn,!0},this.hasRenderPass=function(){return w},this.end=function(y){y.toneMapping=m,g=!0;let p=performance.now(),M=(p-b)/1e3;b=p;let I=a,A=o;for(let z=0;z<T.length;z++){let X=T[z];X.enabled!==!1&&(X.render(y,A,I,M),X.needsSwap!==!1&&(I=A,A=A===o?l:o))}if(x!==y.outputColorSpace||v!==y.toneMapping){x=y.outputColorSpace,v=y.toneMapping,u.defines={},oe.getTransfer(x)===ge&&(u.defines.SRGB_TRANSFER="");let z=_x[v];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(_),y.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var of=new vn,lf=new Fi(1,1),cf=new Hr(1),hf=new Dr,uf=new uo,df=new Br,zd=[],Hd=[],Gd=new Float32Array(16),Vd=new Float32Array(9),kd=new Float32Array(4);function hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zd[s];if(r===void 0&&(r=new Float32Array(s),zd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pl(i,t){let e=Hd[t];e===void 0&&(e=new Int32Array(t),Hd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function Ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),Ye(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Vd.set(n),i.uniformMatrix3fv(this.addr,!1,Vd),Ye(e,n)}}function Tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Gd.set(n),i.uniformMatrix4fv(this.addr,!1,Gd),Ye(e,n)}}function Ax(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Ll(i){return i.version===0&&(i.compareFunction=ch,i.needsUpdate=!0),i}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ll(lf):r=of,e.setTexture2D(t||r,s)}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uf,s)}function Ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ll(cf):r=df,e.setTextureCube(t||r,s)}function Bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hf,s)}function zx(i){switch(i){case 5126:return yx;case 35664:return Mx;case 35665:return Sx;case 35666:return bx;case 35674:return Ex;case 35675:return wx;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Ix;case 5125:return Px;case 36294:return Lx;case 36295:return Dx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}function Hx(i,t){i.uniform1fv(this.addr,t)}function Gx(i,t){let e=hr(t,this.size,2);i.uniform2fv(this.addr,e)}function Vx(i,t){let e=hr(t,this.size,3);i.uniform3fv(this.addr,e)}function kx(i,t){let e=hr(t,this.size,4);i.uniform4fv(this.addr,e)}function Wx(i,t){let e=hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xx(i,t){let e=hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qx(i,t){let e=hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yx(i,t){i.uniform1iv(this.addr,t)}function Zx(i,t){i.uniform2iv(this.addr,t)}function Jx(i,t){i.uniform3iv(this.addr,t)}function $x(i,t){i.uniform4iv(this.addr,t)}function Kx(i,t){i.uniform1uiv(this.addr,t)}function jx(i,t){i.uniform2uiv(this.addr,t)}function Qx(i,t){i.uniform3uiv(this.addr,t)}function t_(i,t){i.uniform4uiv(this.addr,t)}function e_(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ll(lf):a=of;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function n_(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uf,r[a])}function i_(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ll(cf):a=df;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function s_(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hf,r[a])}function r_(i){switch(i){case 5126:return Hx;case 35664:return Gx;case 35665:return Vx;case 35666:return kx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return $x;case 5125:return Kx;case 36294:return jx;case 36295:return Qx;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}var Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zx(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r_(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Wd(i,t){i.seq.push(t),i.map[t.id]=t}function a_(i,t,e){let n=i.name,s=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),a=Eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wd(e,c===void 0?new Ah(o,i,t):new Rh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ch(o),Wd(e,u)),e=u}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);a_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var o_=37297,l_=0;function c_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qd=new Wt;function h_(i){oe._getMatrix(qd,oe.workingColorSpace,i);let t=`mat3( ${qd.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+c_(i.getShaderSource(t),o)}else return r}function u_(i,t){let e=h_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d_={[qc]:"Linear",[Yc]:"Reinhard",[Zc]:"Cineon",[Jc]:"ACESFilmic",[Kc]:"AgX",[jc]:"Neutral",[$c]:"Custom"};function f_(i,t){let e=d_[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Al=new L;function p_(){oe.getLuminanceCoefficients(Al);let i=Al.x.toFixed(4),t=Al.y.toFixed(4),e=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function g_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function da(i){return i!==""}function Zd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(__,v_)}function v_(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ih(e)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(i){return i.replace(y_,M_)}function M_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var S_={[ys]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function b_(i){return S_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E_={[ns]:"ENVMAP_MODE_REFRACTION"};function w_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":E_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var T_={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function A_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":T_[i.combine]||"ENVMAP_BLENDING_NONE"}function R_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=b_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=w_(e),u=A_(e),d=m_(e),f=g_(r),x=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(da).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(da).join(`
`),g.length>0&&(g+=`
`)):(v=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),g=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?f_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,u_("linearToOutputTexel",e.outputColorSpace),p_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),a=Ih(a),a=Zd(a,e),a=Jd(a,e),o=Ih(o),o=Zd(o,e),o=Jd(o,e),a=$d(a),o=$d(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,T=m+g+o,w=Xd(s,s.VERTEX_SHADER,_),b=Xd(s,s.FRAGMENT_SHADER,T);s.attachShader(x,w),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(A){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(b)||"",Z=z.trim(),C=X.trim(),O=U.trim(),P=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,b);else{let H=Yd(s,w,"vertex"),Y=Yd(s,b,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+Z+`
`+H+`
`+Y)}else Z!==""?Ht("WebGLProgram: Program Info Log:",Z):(C===""||O==="")&&(V=!1);V&&(A.diagnostics={runnable:P,programLog:Z,vertexShader:{log:C,prefix:v},fragmentShader:{log:O,prefix:g}})}s.deleteShader(w),s.deleteShader(b),p=new or(s,x),M=x_(s,x)}let p;this.getUniforms=function(){return p===void 0&&y(this),p};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,o_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var C_=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lh(t),e.set(t,n)),n}},Lh=class{constructor(t){this.id=C_++,this.code=t,this.usedTimes=0}};function I_(i){return i===is||i===la||i===ca}function P_(i,t,e,n,s,r){let a=new Nr,o=new Ph,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,M,I,A,z,X){let U=A.fog,Z=z.geometry,C=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,P=t.get(p.envMap||C,O),V=d[p.type],H=n.precision;p.precision!==null&&(H=n.getMaxPrecision(p.precision),H!==p.precision&&Ht("WebGLProgram.getParameters:",p.precision,"not supported, using",H,"instead."));let Y=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,J=Y!==void 0?Y.length:0,j=0;Z.morphAttributes.position!==void 0&&(j=1),Z.morphAttributes.normal!==void 0&&(j=2),Z.morphAttributes.color!==void 0&&(j=3);let nt,B,q,k;if(V){let bt=Si[V];nt=bt.vertexShader,B=bt.fragmentShader}else{nt=p.vertexShader,B=p.fragmentShader;let bt=o.getVertexShaderStage(p),Qt=o.getFragmentShaderStage(p);o.update(p,bt,Qt),q=bt.id,k=Qt.id}let N=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),it=z.isInstancedMesh===!0,ot=z.isBatchedMesh===!0,et=!!p.map,mt=!!p.matcap,Nt=!!P,wt=Nt&&P.isPMREMTexture===!0,jt=!!p.aoMap,Zt=!!p.lightMap,Ne=!!p.bumpMap&&p.wireframe===!1,pe=!!p.normalMap,$n=!!p.displacementMap,en=!!p.emissiveMap,Cn=!!p.metalnessMap,Fn=!!p.roughnessMap,On=p.anisotropy>0,W=p.clearcoat>0,Bn=p.diffuseRoughness>0,Ce=p.dispersion>0,Ie=p.retroreflectivity>0,xt=p.iridescence>0,Ve=p.sheen>0,Ot=p.transmission>0,Xt=On&&!!p.anisotropyMap,R=W&&!!p.clearcoatMap,S=W&&!!p.clearcoatNormalMap,$=W&&!!p.clearcoatRoughnessMap,ht=Bn&&!!p.diffuseRoughnessMap,lt=xt&&!!p.iridescenceMap,pt=xt&&!!p.iridescenceThicknessMap,_t=Ve&&!!p.sheenColorMap,rt=Ve&&!!p.sheenRoughnessMap,at=!!p.specularMap,gt=!!p.specularColorMap,Rt=!!p.specularIntensityMap,D=Ot&&!!p.transmissionMap,st=Ot&&!!p.thicknessMap,ut=!!p.gradientMap,ft=!!p.alphaMap,Mt=p.alphaTest>0,St=!!p.alphaHash,Bt=!!p.extensions,dt=Xn;p.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Kt=wt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Dt={shaderID:V,shaderType:p.type,shaderName:p.name,vertexShader:nt,fragmentShader:B,defines:p.defines,customVertexShaderID:q,customFragmentShaderID:k,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:H,batching:ot,batchingColor:ot&&z._colorsTexture!==null,instancing:it,instancingColor:it&&z.instanceColor!==null,instancingMorph:it&&z.morphTexture!==null,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:et,matcap:mt,envMap:Nt,envMapMode:Nt&&P.mapping,envMapPMREM:wt,envMapMaxLod:wt?Kt.length-1:null,envMapSize:wt?Kt[0].width:null,aoMap:jt,lightMap:Zt,bumpMap:Ne,normalMap:pe,displacementMap:$n,emissiveMap:en,normalMapObjectSpace:pe&&p.normalMapType===vd,normalMapTangentSpace:pe&&p.normalMapType===El,packedNormalMap:pe&&p.normalMapType===El&&I_(p.normalMap.format),metalnessMap:Cn,roughnessMap:Fn,anisotropy:On,anisotropyMap:Xt,clearcoat:W,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:$,diffuseRoughness:Bn,diffuseRoughnessMap:ht,dispersion:Ce,retroreflection:Ie,iridescence:xt,iridescenceMap:lt,iridescenceThicknessMap:pt,sheen:Ve,sheenColorMap:_t,sheenRoughnessMap:rt,specularMap:at,specularColorMap:gt,specularIntensityMap:Rt,transmission:Ot,transmissionMap:D,thicknessMap:st,gradientMap:ut,opaque:p.transparent===!1&&p.blending===rr&&p.alphaToCoverage===!1,alphaMap:ft,alphaTest:Mt,alphaHash:St,combine:p.combine,mapUv:et&&f(p.map.channel),aoMapUv:jt&&f(p.aoMap.channel),lightMapUv:Zt&&f(p.lightMap.channel),bumpMapUv:Ne&&f(p.bumpMap.channel),normalMapUv:pe&&f(p.normalMap.channel),displacementMapUv:$n&&f(p.displacementMap.channel),emissiveMapUv:en&&f(p.emissiveMap.channel),metalnessMapUv:Cn&&f(p.metalnessMap.channel),roughnessMapUv:Fn&&f(p.roughnessMap.channel),anisotropyMapUv:Xt&&f(p.anisotropyMap.channel),clearcoatMapUv:R&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(p.sheenRoughnessMap.channel),specularMapUv:at&&f(p.specularMap.channel),specularColorMapUv:gt&&f(p.specularColorMap.channel),specularIntensityMapUv:Rt&&f(p.specularIntensityMap.channel),transmissionMapUv:D&&f(p.transmissionMap.channel),thicknessMapUv:st&&f(p.thicknessMap.channel),alphaMapUv:ft&&f(p.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(pe||On),vertexNormals:!!Z.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(et||ft),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||Z.attributes.normal===void 0&&pe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:F,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:j,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:et&&p.map.isVideoTexture===!0&&oe.getTransfer(p.map.colorSpace)===ge,decodeVideoTextureEmissive:en&&p.emissiveMap.isVideoTexture===!0&&oe.getTransfer(p.emissiveMap.colorSpace)===ge,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Oe,flipSided:p.side===rn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Bt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&p.extensions.multiDraw===!0||ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function v(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let I in p.defines)M.push(I),M.push(p.defines[I]);return p.isRawShaderMaterial===!1&&(g(M,p),m(M,p)),M.push(p.customProgramCacheKey),M.join()}function g(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function m(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let M=d[p.type],I;if(M){let A=Si[M];I=Ld.clone(A.uniforms)}else I=p.uniforms;return I}function T(p,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new R_(i,M,p,s),c.push(I),h.set(M,I)),I}function w(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function b(p){o.remove(p)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:y}}function L_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function D_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,v,g,m){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},i[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=x,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=g,_.group=m),t++,_}function l(d,f,x,v,g,m,_){_.reversedDepth===!0&&(g=-g);let T=o(d,f,x,v,g,m);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):e.push(T)}function c(d,f,x,v,g,m){let _=o(d,f,x,v,g,m);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||D_),n.length>1&&n.sort(f||jd),s.length>1&&s.sort(f||jd)}function u(){for(let d=t,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function N_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Qd,i.set(n,[a])):s>=r.length?(a=new Qd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function U_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Ft};break;case"SpotLight":e={position:new L,direction:new L,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function F_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var O_=0;function B_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function z_(i){let t=new U_,e=F_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ee,a=new ee;function o(c){let h=0,u=0,d=0,f=0,x=0,v=0,g=0,m=0,_=0,T=0,w=0,b=0,y=0,p=0,M=0,I=0;c.sort(B_);for(let z=0,X=c.length;z<X;z++){let U=c[z],Z=U.color,C=U.intensity,O=U.distance,P=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===is?P=U.shadow.map.texture:P=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=Z.r*C,u+=Z.g*C,d+=Z.b*C;else if(U.isSunLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,Y=e.get(U);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[x]=Y,n.sunShadowMap[x]=P;let J=H.getViewportCount();for(let j=0;j<J;j++)n.sunShadowMatrix[v+j]=H.getMatrix(j),n.sunShadowCascade[v+j]=H._cascadeData[j];v+=J,x++}n.sun[f]=V,f++}else if(U.isDirectionalLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,Y=e.get(U);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=P,n.directionalShadowMatrix[g]=U.shadow.matrix,b++}n.directional[g]=V,g++}else if(U.isSpotLight){let V=t.get(U);V.position.setFromMatrixPosition(U.matrixWorld),V.color.copy(Z).multiplyScalar(C),V.distance=O,V.coneCos=Math.cos(U.angle),V.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),V.decay=U.decay,n.spot[_]=V;let H=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,H.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[_]=H.matrix,U.castShadow){let Y=e.get(U);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=P,p++}_++}else if(U.isRectAreaLight){let V=t.get(U);V.color.copy(Z).multiplyScalar(C),V.halfWidth.set(U.width*.5,0,0),V.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=V,T++}else if(U.isPointLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),V.distance=U.distance,V.decay=U.decay,U.castShadow){let H=U.shadow,Y=e.get(U);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=U.shadow.matrix,y++}n.point[m]=V,m++}else if(U.isHemisphereLight){let V=t.get(U);V.skyColor.copy(U.color).multiplyScalar(C),V.groundColor.copy(U.groundColor).multiplyScalar(C),n.hemi[w]=V,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==T||A.hemiLength!==w||A.numSunShadows!==x||A.numDirectionalShadows!==b||A.numPointShadows!==y||A.numSpotShadows!==p||A.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=T,n.point.length=m,n.hemi.length=w,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=_,A.rectAreaLength=T,A.hemiLength=w,A.numSunShadows=x,A.numDirectionalShadows=b,A.numPointShadows=y,A.numSpotShadows=p,A.numSpotMaps=M,n.version=O_++)}function l(c,h){let u=0,d=0,f=0,x=0,v=0,g=0,m=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let w=c[_];if(w.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),u++}else if(w.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(w.isSpotLight){let b=n.spot[x];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),x++}else if(w.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function tf(i){let t=new z_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function H_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tf(i),t.set(s,[o])):r>=a.length?(o=new tf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V_=`uniform sampler2D shadow_pass;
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
}`,k_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],W_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],ef=new ee,ua=new L,wh=new L;function X_(i,t,e){let n=new Zi,s=new At,r=new At,a=new ve,o=new Eo,l=new wo,c={},h=e.maxTextureSize,u={[es]:rn,[rn]:es,[Oe]:Oe},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:G_,fragmentShader:V_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new ye;x.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new le(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ys;let m=this.type;this.render=function(y,p,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===ju&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ys);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ms),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let U=m!==this.type;U&&p.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(C=>C.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,C=y.length;Z<C;Z++){let O=y[Z],P=O.shadow;if(P===void 0){Ht("WebGLShadowMap:",O,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let V=P.getFrameExtents();s.multiply(V),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,P.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=H,P.map===null||U===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===sr){if(O.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new fn(s.x,s.y,{format:is,type:pn,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),P.map.texture.name=O.name+".shadowMap",P.map.depthTexture=new Fi(s.x,s.y,yn),P.map.depthTexture.name=O.name+".shadowMapDepth",P.map.depthTexture.format=gi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=De,P.map.depthTexture.magFilter=De}else O.isPointLight?(P.map=new ws(s.x),P.map.depthTexture=new Hr(s.x,ri)):(P.map=new fn(s.x,s.y),P.map.depthTexture=new Fi(s.x,s.y,ri)),P.map.depthTexture.name=O.name+".shadowMap",P.map.depthTexture.format=gi,this.type===ys?(P.map.depthTexture.compareFunction=H?lh:oh,P.map.depthTexture.minFilter=Xe,P.map.depthTexture.magFilter=Xe):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=De,P.map.depthTexture.magFilter=De);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let Y=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();O.isPointLight!==!0&&P.updateMatrices(O,M);let J=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:M.layers;for(let j=0;j<Y;j++){let nt=P.getCamera(j);if(O.isPointLight){let B=P.camera,q=P.matrix,k=O.distance||B.far;k!==B.far&&(B.far=k,B.updateProjectionMatrix()),ua.setFromMatrixPosition(O.matrixWorld),B.position.copy(ua),wh.copy(B.position),wh.add(k_[j]),B.up.copy(W_[j]),B.lookAt(wh),B.updateMatrixWorld(),q.makeTranslation(-ua.x,-ua.y,-ua.z),ef.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),P._frustum.setFromProjectionMatrix(ef,B.coordinateSystem,B.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,j),i.clear();else{j===0&&(i.setRenderTarget(P.map),i.clear());let B=P.getViewport(j);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),X.viewport(a)}n=P.getFrustum(j),w(p,M,nt,O,J,this.type)}P.isPointLightShadow!==!0&&this.type===sr&&_(P,M),P.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,A,z)};function _(y,p){let M=t.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new fn(s.x,s.y,{format:is,type:pn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(p,null,M,d,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(p,null,M,f,v,null)}function T(y,p,M,I){let A=null,z=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(z!==void 0)A=z;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let X=A.uuid,U=p.uuid,Z=c[X];Z===void 0&&(Z={},c[X]=Z);let C=Z[U];C===void 0&&(C=A.clone(),Z[U]=C,p.addEventListener("dispose",b)),A=C}if(A.visible=p.visible,A.wireframe=p.wireframe,I===sr?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:u[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let X=i.properties.get(A);X.light=M}return A}function w(y,p,M,I,A,z){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&z===sr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let Z=t.update(y),C=y.material;if(Array.isArray(C)){let O=Z.groups;for(let P=0,V=O.length;P<V;P++){let H=O[P],Y=C[H.materialIndex];if(Y&&Y.visible){let J=T(y,Y,I,z);y.onBeforeShadow(i,y,p,M,Z,J,H),i.renderBufferDirect(M,null,Z,J,y,H),y.onAfterShadow(i,y,p,M,Z,J,H)}}}else if(C.visible){let O=T(y,C,I,z);y.onBeforeShadow(i,y,p,M,Z,O,null),i.renderBufferDirect(M,null,Z,O,y,null),y.onAfterShadow(i,y,p,M,Z,O,null)}}let U=y.children;for(let Z=0,C=U.length;Z<C;Z++)w(U[Z],p,M,I,A,z)}function b(y){y.target.removeEventListener("dispose",b);for(let M in c){let I=c[M],A=y.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function q_(i,t){function e(){let D=!1,st=new ve,ut=null,ft=new ve(0,0,0,0);return{setMask:function(Mt){ut!==Mt&&!D&&(i.colorMask(Mt,Mt,Mt,Mt),ut=Mt)},setLocked:function(Mt){D=Mt},setClear:function(Mt,St,Bt,dt,Kt){Kt===!0&&(Mt*=dt,St*=dt,Bt*=dt),st.set(Mt,St,Bt,dt),ft.equals(st)===!1&&(i.clearColor(Mt,St,Bt,dt),ft.copy(st))},reset:function(){D=!1,ut=null,ft.set(-1,0,0,0)}}}function n(){let D=!1,st=!1,ut=null,ft=null,Mt=null;return{setReversed:function(St){if(st!==St){let Bt=t.get("EXT_clip_control");St?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),st=St;let dt=Mt;Mt=null,this.setClear(dt)}},getReversed:function(){return st},setTest:function(St){St?F(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(St){ut!==St&&!D&&(i.depthMask(St),ut=St)},setFunc:function(St){if(st&&(St=Id[St]),ft!==St){switch(St){case to:i.depthFunc(i.NEVER);break;case eo:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case so:i.depthFunc(i.GEQUAL);break;case ro:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=St}},setLocked:function(St){D=St},setClear:function(St){Mt!==St&&(Mt=St,st&&(St=1-St),i.clearDepth(St))},reset:function(){D=!1,ut=null,ft=null,Mt=null,st=!1}}}function s(){let D=!1,st=null,ut=null,ft=null,Mt=null,St=null,Bt=null,dt=null,Kt=null;return{setTest:function(Dt){D||(Dt?F(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(Dt){st!==Dt&&!D&&(i.stencilMask(Dt),st=Dt)},setFunc:function(Dt,bt,Qt){(ut!==Dt||ft!==bt||Mt!==Qt)&&(i.stencilFunc(Dt,bt,Qt),ut=Dt,ft=bt,Mt=Qt)},setOp:function(Dt,bt,Qt){(St!==Dt||Bt!==bt||dt!==Qt)&&(i.stencilOp(Dt,bt,Qt),St=Dt,Bt=bt,dt=Qt)},setLocked:function(Dt){D=Dt},setClear:function(Dt){Kt!==Dt&&(i.clearStencil(Dt),Kt=Dt)},reset:function(){D=!1,st=null,ut=null,ft=null,Mt=null,St=null,Bt=null,dt=null,Kt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],v=null,g=!1,m=null,_=null,T=null,w=null,b=null,y=null,p=null,M=new Ft(0,0,0),I=0,A=!1,z=null,X=null,U=null,Z=null,C=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,V=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),P=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),P=V>=2);let Y=null,J={},j=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),B=new ve().fromArray(j),q=new ve().fromArray(nt);function k(D,st,ut,ft){let Mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(D,St),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<ut;Bt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(st+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return St}let N={};N[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),N[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),N[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),F(i.DEPTH_TEST),a.setFunc(Zs),pe(!1),$n(Gc),F(i.CULL_FACE),Zt(Ms);function F(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function it(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ot(D,st){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===st&&d[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),d[i.DRAW_FRAMEBUFFER]=st,d[i.READ_FRAMEBUFFER]=st,!0):d[D]===st?!1:(i.bindFramebuffer(D,st),d[D]=st,!0)}function et(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function mt(D,st){let ut=x,ft=!1;if(D){ut=f.get(st),ut===void 0&&(ut=[],f.set(st,ut));let Mt=D.textures;if(ut.length!==Mt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Bt=Mt.length;St<Bt;St++)ut[St]=i.COLOR_ATTACHMENT0+St;ut.length=Mt.length,ft=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ut)}function Nt(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let wt={[Ss]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};wt[ed]=i.MIN,wt[nd]=i.MAX;let jt={[id]:i.ZERO,[zo]:i.ONE,[sd]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[hd]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[ad]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[ea]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[od]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[fd]:i.CONSTANT_ALPHA,[pd]:i.ONE_MINUS_CONSTANT_ALPHA};function Zt(D,st,ut,ft,Mt,St,Bt,dt,Kt,Dt){if(D===Ms){g===!0&&(it(i.BLEND),g=!1);return}if(g===!1&&(F(i.BLEND),g=!0),D!==Bo){if(D!==m||Dt!==A){if((_!==Ss||b!==Ss)&&(i.blendEquation(i.FUNC_ADD),_=Ss,b=Ss),Dt)switch(D){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wn:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",D);break}else switch(D){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",D);break}T=null,w=null,y=null,p=null,M.set(0,0,0),I=0,m=D,A=Dt}return}Mt=Mt||st,St=St||ut,Bt=Bt||ft,(st!==_||Mt!==b)&&(i.blendEquationSeparate(wt[st],wt[Mt]),_=st,b=Mt),(ut!==T||ft!==w||St!==y||Bt!==p)&&(i.blendFuncSeparate(jt[ut],jt[ft],jt[St],jt[Bt]),T=ut,w=ft,y=St,p=Bt),(dt.equals(M)===!1||Kt!==I)&&(i.blendColor(dt.r,dt.g,dt.b,Kt),M.copy(dt),I=Kt),m=D,A=!1}function Ne(D,st){D.side===Oe?it(i.CULL_FACE):F(i.CULL_FACE);let ut=D.side===rn;st&&(ut=!ut),pe(ut),D.blending===rr&&D.transparent===!1?Zt(Ms):Zt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ft=D.stencilWrite;o.setTest(ft),ft&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Cn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(D){z!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),z=D)}function $n(D){D!==$u?(F(i.CULL_FACE),D!==X&&(D===Gc?i.cullFace(i.BACK):D===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),X=D}function en(D){D!==U&&(P&&i.lineWidth(D),U=D)}function Cn(D,st,ut){D?(F(i.POLYGON_OFFSET_FILL),(Z!==st||C!==ut)&&(Z=st,C=ut,a.getReversed()&&(st=-st,ut=-ut),i.polygonOffset(st,ut))):it(i.POLYGON_OFFSET_FILL)}function Fn(D){D?F(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function On(D){D===void 0&&(D=i.TEXTURE0+O-1),Y!==D&&(i.activeTexture(D),Y=D)}function W(D,st,ut){ut===void 0&&(Y===null?ut=i.TEXTURE0+O-1:ut=Y);let ft=J[ut];ft===void 0&&(ft={type:void 0,texture:void 0},J[ut]=ft),(ft.type!==D||ft.texture!==st)&&(Y!==ut&&(i.activeTexture(ut),Y=ut),i.bindTexture(D,st||N[D]),ft.type=D,ft.texture=st)}function Bn(){let D=J[Y];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function xt(){try{i.texSubImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function S(){try{i.texStorage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function $(){try{i.texImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function ht(){try{i.texImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function lt(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function pt(D,st){u[D]!==st&&(i.pixelStorei(D,st),u[D]=st)}function _t(D){B.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),B.copy(D))}function rt(D){q.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function at(D,st){let ut=c.get(st);ut===void 0&&(ut=new WeakMap,c.set(st,ut));let ft=ut.get(D);ft===void 0&&(ft=i.getUniformBlockIndex(st,D.name),i.uniformBlockBinding(st,ft,ft),ut.set(D,ft))}function gt(D,st,ut){let Mt=c.get(st).get(D);l[Mt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,ut),l[Mt]=ut)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,J={},d={},l={},f=new WeakMap,x=[],v=null,g=!1,m=null,_=null,T=null,w=null,b=null,y=null,p=null,M=new Ft(0,0,0),I=0,A=!1,z=null,X=null,U=null,Z=null,C=null,B.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:F,disable:it,bindFramebuffer:ot,getBoundFramebuffer:et,drawBuffers:mt,useProgram:Nt,setBlending:Zt,setMaterial:Ne,setFlipSided:pe,setCullFace:$n,setLineWidth:en,setPolygonOffset:Cn,setScissorTest:Fn,activeTexture:On,bindTexture:W,unbindTexture:Bn,compressedTexImage2D:Ce,compressedTexImage3D:Ie,texImage2D:$,texImage3D:ht,pixelStorei:pt,getParameter:lt,updateUBOMapping:at,uniformBlockBinding:gt,texStorage2D:R,texStorage3D:S,texSubImage2D:xt,texSubImage3D:Ve,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Xt,scissor:_t,viewport:rt,reset:Rt}}function Y_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,v=new FinalizationRegistry(R=>x.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return g?new OffscreenCanvas(R,S):Pr("canvas")}function _(R,S,$){let ht=1,lt=Xt(R);if((lt.width>$||lt.height>$)&&(ht=$/Math.max(lt.width,lt.height)),ht<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let pt=Math.floor(ht*lt.width),_t=Math.floor(ht*lt.height);d===void 0&&(d=m(pt,_t));let rt=S?m(pt,_t):d;return rt.width=pt,rt.height=_t,rt.getContext("2d").drawImage(R,0,0,pt,_t),Ht("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+pt+"x"+_t+")."),rt}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),R;return R}function T(R){return R.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function w(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,S,$,ht,lt,pt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _t;ht&&(_t=t.get("EXT_texture_norm16"),_t||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=S;if(S===i.RED&&($===i.FLOAT&&(rt=i.R32F),$===i.HALF_FLOAT&&(rt=i.R16F),$===i.UNSIGNED_BYTE&&(rt=i.R8),$===i.UNSIGNED_SHORT&&_t&&(rt=_t.R16_EXT),$===i.SHORT&&_t&&(rt=_t.R16_SNORM_EXT)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.R8UI),$===i.UNSIGNED_SHORT&&(rt=i.R16UI),$===i.UNSIGNED_INT&&(rt=i.R32UI),$===i.BYTE&&(rt=i.R8I),$===i.SHORT&&(rt=i.R16I),$===i.INT&&(rt=i.R32I)),S===i.RG&&($===i.FLOAT&&(rt=i.RG32F),$===i.HALF_FLOAT&&(rt=i.RG16F),$===i.UNSIGNED_BYTE&&(rt=i.RG8),$===i.UNSIGNED_SHORT&&_t&&(rt=_t.RG16_EXT),$===i.SHORT&&_t&&(rt=_t.RG16_SNORM_EXT)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RG8UI),$===i.UNSIGNED_SHORT&&(rt=i.RG16UI),$===i.UNSIGNED_INT&&(rt=i.RG32UI),$===i.BYTE&&(rt=i.RG8I),$===i.SHORT&&(rt=i.RG16I),$===i.INT&&(rt=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),$===i.UNSIGNED_INT&&(rt=i.RGB32UI),$===i.BYTE&&(rt=i.RGB8I),$===i.SHORT&&(rt=i.RGB16I),$===i.INT&&(rt=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),$===i.UNSIGNED_INT&&(rt=i.RGBA32UI),$===i.BYTE&&(rt=i.RGBA8I),$===i.SHORT&&(rt=i.RGBA16I),$===i.INT&&(rt=i.RGBA32I)),S===i.RGB&&($===i.UNSIGNED_SHORT&&_t&&(rt=_t.RGB16_EXT),$===i.SHORT&&_t&&(rt=_t.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),S===i.RGBA){let at=pt?Ir:oe.getTransfer(lt);$===i.FLOAT&&(rt=i.RGBA32F),$===i.HALF_FLOAT&&(rt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(rt=at===ge?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&_t&&(rt=_t.RGBA16_EXT),$===i.SHORT&&_t&&(rt=_t.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function p(R,S){let $;return R?S===null||S===ri||S===bs?$=i.DEPTH24_STENCIL8:S===yn?$=i.DEPTH32F_STENCIL8:S===ar&&($=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ri||S===bs?$=i.DEPTH_COMPONENT24:S===yn?$=i.DEPTH_COMPONENT32F:S===ar&&($=i.DEPTH_COMPONENT16),$}function M(R,S){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==De&&R.minFilter!==Xe?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=new WeakRef(R);n.get(R).__ref=S,x.add(S),v.register(R,S,S)}function A(R){let S=n.get(R).__ref;S!==void 0&&(x.delete(S),v.unregister(S))}function z(R){U(R.target)}function X(R){Z(R.target)}function U(R){R.removeEventListener("dispose",z),A(R),O(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function Z(R){R.removeEventListener("dispose",X),A(R),V(R)}function C(){for(let R of x){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?Z(S):U(S))}x.clear(),u.clear()}function O(R){let S=n.get(R);if(S.__webglInit===void 0)return;let $=R.source,ht=f.get($);if(ht){let lt=ht[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&P(R),Object.keys(ht).length===0&&f.delete($)}n.remove(R)}function P(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let $=R.source,ht=f.get($);delete ht[S.__cacheKey],a.memory.textures--}function V(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let $=R.depthTexture;if($&&$.renderTarget===R&&U($),R.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(S.__webglFramebuffer[lt]))for(let pt=0;pt<S.__webglFramebuffer[lt].length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[lt][pt]);else i.deleteFramebuffer(S.__webglFramebuffer[lt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[lt])}else{if(Array.isArray(S.__webglFramebuffer))for(let lt=0;lt<S.__webglFramebuffer.length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[lt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let lt=0;lt<S.__webglColorRenderbuffer.length;lt++)S.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[lt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ht=R.textures;for(let lt=0,pt=ht.length;lt<pt;lt++){let _t=n.get(ht[lt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(ht[lt])}n.remove(R)}let H=0;function Y(){H=0}function J(){return H}function j(R){H=R}function nt(){let R=H;return R>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function B(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function q(R,S){let $=n.get(R);if(R.isVideoTexture&&Ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let ht=R.image;if(ht===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt($,R,S);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function k(R,S){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Zt($,R,S);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function N(R,S){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Zt($,R,S);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function F(R,S){let $=n.get(R);if(R.version>0&&$.__version!==R.version){Ne($,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}let it={[gs]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},ot={[De]:i.NEAREST,[Ho]:i.NEAREST_MIPMAP_NEAREST,[th]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[xd]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},et={[Md]:i.NEVER,[ch]:i.ALWAYS,[Sd]:i.LESS,[oh]:i.LEQUAL,[bd]:i.EQUAL,[lh]:i.GEQUAL,[Ed]:i.GREATER,[wd]:i.NOTEQUAL};function mt(R,S){let $=S.magFilter,ht=S.minFilter;if(S.type===yn&&S.format!==gi&&S.format!==yi&&t.has("OES_texture_float_linear")===!1&&(($!==De||ht!==De&&ht!==Ho)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=De,ht=ht!==De&&ht!==Xe&&S.mipmaps.length>0?Ho:De),i.texParameteri(R,i.TEXTURE_WRAP_S,it[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,it[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,it[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ot[$]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ot[ht]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===De||S.minFilter!==th&&S.minFilter!==qn||S.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Nt(R,S){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",z),I(S));let ht=S.source,lt=f.get(ht);lt===void 0&&(lt={},f.set(ht,lt));let pt=B(S);if(pt!==R.__cacheKey){lt[pt]===void 0&&(lt[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),lt[pt].usedTimes++;let _t=lt[R.__cacheKey];_t!==void 0&&(lt[R.__cacheKey].usedTimes--,_t.usedTimes===0&&P(S)),R.__cacheKey=pt,R.__webglTexture=lt[pt].texture}return $}function wt(R,S,$){return Math.floor(Math.floor(R/$)/S)}function jt(R,S,$,ht){let pt=R.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,$,ht,S.data);else{pt.sort((Rt,D)=>Rt.start-D.start);let _t=0;for(let Rt=1;Rt<pt.length;Rt++){let D=pt[_t],st=pt[Rt],ut=D.start+D.count,ft=wt(st.start,S.width,4),Mt=wt(D.start,S.width,4);st.start<=ut+1&&ft===Mt&&wt(st.start+st.count-1,S.width,4)===ft?D.count=Math.max(D.count,st.start+st.count-D.start):(++_t,pt[_t]=st)}pt.length=_t+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Rt=0,D=pt.length;Rt<D;Rt++){let st=pt[Rt],ut=Math.floor(st.start/4),ft=Math.ceil(st.count/4),Mt=ut%S.width,St=Math.floor(ut/S.width),Bt=ft,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Mt,St,Bt,dt,$,ht,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function Zt(R,S,$){let ht=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ht=i.TEXTURE_3D);let lt=Nt(R,S),pt=S.source;e.bindTexture(ht,R.__webglTexture,i.TEXTURE0+$);let _t=n.get(pt);if(pt.version!==_t.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let dt=oe.getPrimaries(oe.workingColorSpace),Kt=S.colorSpace===zi?null:oe.getPrimaries(S.colorSpace),Dt=S.colorSpace===zi||dt===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let at=_(S.image,!1,s.maxTextureSize);at=Ot(S,at);let gt=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),D=y(S.internalFormat,gt,Rt,S.normalized,S.colorSpace,S.isVideoTexture);mt(ht,S);let st,ut=S.mipmaps,ft=S.isVideoTexture!==!0,Mt=_t.__version===void 0||lt===!0,St=pt.dataReady,Bt=M(S,at);if(S.isDepthTexture)D=p(S.format===yi,S.type),Mt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,D,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,D,at.width,at.height,0,gt,Rt,null));else if(S.isDataTexture)if(ut.length>0){ft&&Mt&&e.texStorage2D(i.TEXTURE_2D,Bt,D,ut[0].width,ut[0].height);for(let dt=0,Kt=ut.length;dt<Kt;dt++)st=ut[dt],ft?St&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,gt,Rt,st.data):e.texImage2D(i.TEXTURE_2D,dt,D,st.width,st.height,0,gt,Rt,st.data);S.generateMipmaps=!1}else ft?(Mt&&e.texStorage2D(i.TEXTURE_2D,Bt,D,at.width,at.height),St&&jt(S,at,gt,Rt)):e.texImage2D(i.TEXTURE_2D,0,D,at.width,at.height,0,gt,Rt,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ft&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,D,ut[0].width,ut[0].height,at.depth);for(let dt=0,Kt=ut.length;dt<Kt;dt++)if(st=ut[dt],S.format!==ai)if(gt!==null)if(ft){if(St)if(S.layerUpdates.size>0){let Dt=_h(st.width,st.height,S.format,S.type);for(let bt of S.layerUpdates){let Qt=st.data.subarray(bt*Dt/st.data.BYTES_PER_ELEMENT,(bt+1)*Dt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,bt,st.width,st.height,1,gt,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,at.depth,gt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,D,st.width,st.height,at.depth,0,st.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,at.depth,gt,Rt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,D,st.width,st.height,at.depth,0,gt,Rt,st.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ft&&Mt&&e.texStorage2D(i.TEXTURE_2D,Bt,D,ut[0].width,ut[0].height);for(let dt=0,Kt=ut.length;dt<Kt;dt++)st=ut[dt],S.format!==ai?gt!==null?ft?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,gt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,D,st.width,st.height,0,st.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?St&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,gt,Rt,st.data):e.texImage2D(i.TEXTURE_2D,dt,D,st.width,st.height,0,gt,Rt,st.data)}else if(S.isDataArrayTexture)if(ft){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,D,at.width,at.height,at.depth),St)if(S.layerUpdates.size>0){let dt=_h(at.width,at.height,S.format,S.type);for(let Kt of S.layerUpdates){let Dt=at.data.subarray(Kt*dt/at.data.BYTES_PER_ELEMENT,(Kt+1)*dt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,at.width,at.height,1,gt,Rt,Dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,gt,Rt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,at.width,at.height,at.depth,0,gt,Rt,at.data);else if(S.isData3DTexture)ft?(Mt&&e.texStorage3D(i.TEXTURE_3D,Bt,D,at.width,at.height,at.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,gt,Rt,at.data)):e.texImage3D(i.TEXTURE_3D,0,D,at.width,at.height,at.depth,0,gt,Rt,at.data);else if(S.isFramebufferTexture){if(Mt)if(ft)e.texStorage2D(i.TEXTURE_2D,Bt,D,at.width,at.height);else{let dt=at.width,Kt=at.height;for(let Dt=0;Dt<Bt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,D,dt,Kt,0,gt,Rt,null),dt>>=1,Kt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==dt){dt.appendChild(at),u.add(S),dt.onpaint=Qt=>{let He=Qt.changedElements;for(let Kn of u)He.includes(Kn.image)&&(Kn.needsUpdate=!0)},dt.requestPaint();return}let Kt;try{Kt=dt.getElementImageDefaultSize(at)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;dt.requestPaint();return}let Dt=Math.ceil(Kt.width),bt=Math.ceil(Kt.height);if(Dt===0||bt===0)return;(Mt||R.__width!==Dt||R.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Dt,R.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,at,{width:Dt,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ft&&Mt){let dt=Xt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Bt,D,dt.width,dt.height)}for(let dt=0,Kt=ut.length;dt<Kt;dt++)st=ut[dt],ft?St&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,gt,Rt,st):e.texImage2D(i.TEXTURE_2D,dt,D,gt,Rt,st);S.generateMipmaps=!1}else if(ft){if(Mt){let dt=Xt(at);e.texStorage2D(i.TEXTURE_2D,Bt,D,dt.width,dt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Rt,at)}else e.texImage2D(i.TEXTURE_2D,0,D,gt,Rt,at);T(S)&&S.mipmapsAutoUpdate===!0&&w(ht),_t.__version=pt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ne(R,S,$){if(S.image.length!==6)return;let ht=Nt(R,S),lt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let pt=n.get(lt);if(lt.version!==pt.__version||ht===!0){e.activeTexture(i.TEXTURE0+$);let _t=oe.getPrimaries(oe.workingColorSpace),rt=S.colorSpace===zi?null:oe.getPrimaries(S.colorSpace),at=S.colorSpace===zi||_t===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let gt=S.isCompressedTexture||S.image[0].isCompressedTexture,Rt=S.image[0]&&S.image[0].isDataTexture,D=[];for(let bt=0;bt<6;bt++)!gt&&!Rt?D[bt]=_(S.image[bt],!0,s.maxCubemapSize):D[bt]=Rt?S.image[bt].image:S.image[bt],D[bt]=Ot(S,D[bt]);let st=D[0],ut=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),Mt=y(S.internalFormat,ut,ft,S.normalized,S.colorSpace),St=S.isVideoTexture!==!0,Bt=pt.__version===void 0||ht===!0,dt=lt.dataReady,Kt=M(S,st);mt(i.TEXTURE_CUBE_MAP,S);let Dt;if(S.isDepthTexture){if(Mt=p(S.format===yi,S.type),Bt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,st.width,st.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,st.width,st.height,0,ut,ft,null)}else if(gt){St&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,Mt,st.width,st.height);for(let bt=0;bt<6;bt++){Dt=D[bt].mipmaps;for(let Qt=0;Qt<Dt.length;Qt++){let He=Dt[Qt];S.format!==ai?ut!==null?St?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,0,0,He.width,He.height,ut,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,Mt,He.width,He.height,0,He.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,0,0,He.width,He.height,ut,ft,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,Mt,He.width,He.height,0,ut,ft,He.data)}}}else{if(Dt=S.mipmaps,St&&Bt){Dt.length>0&&Kt++;let bt=Xt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,Mt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Rt){St?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,D[bt].width,D[bt].height,ut,ft,D[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,D[bt].width,D[bt].height,0,ut,ft,D[bt].data);for(let Qt=0;Qt<Dt.length;Qt++){let Kn=Dt[Qt].image[bt].image;St?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,0,0,Kn.width,Kn.height,ut,ft,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,Mt,Kn.width,Kn.height,0,ut,ft,Kn.data)}}else{St?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ut,ft,D[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,ut,ft,D[bt]);for(let Qt=0;Qt<Dt.length;Qt++){let He=Dt[Qt];St?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,0,0,ut,ft,He.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,Mt,ut,ft,He.image[bt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),pt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function pe(R,S,$,ht,lt,pt){let _t=r.convert($.format,$.colorSpace),rt=r.convert($.type),at=y($.internalFormat,_t,rt,$.normalized,$.colorSpace),gt=n.get(S),Rt=n.get($);if(Rt.__renderTarget=S,!gt.__hasExternalTextures){let D=Math.max(1,S.width>>pt),st=Math.max(1,S.height>>pt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,pt,at,D,st,S.depth,0,_t,rt,null):e.texImage2D(lt,pt,at,D,st,0,_t,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,lt,Rt.__webglTexture,0,Ie(S)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,lt,Rt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $n(R,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let ht=S.depthTexture,lt=ht&&ht.isDepthTexture?ht.type:null,pt=p(S.stencilBuffer,lt),_t=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(S),pt,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(S),pt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,R)}else{let ht=S.textures;for(let lt=0;lt<ht.length;lt++){let pt=ht[lt],_t=r.convert(pt.format,pt.colorSpace),rt=r.convert(pt.type),at=y(pt.internalFormat,_t,rt,pt.normalized,pt.colorSpace);xt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(S),at,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(S),at,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,at,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function en(R,S,$){let ht=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(S.depthTexture);lt.__renderTarget=S;let pt=ht?S.depthTexture.image[0]:S.depthTexture.image;(!lt.__webglTexture||pt.width!==S.width||pt.height!==S.height)&&(pt.width=S.width,pt.height=S.height,S.depthTexture.needsUpdate=!0),ht?F(S.depthTexture,0):q(S.depthTexture,0);let _t=lt.__webglTexture,rt=Ie(S),at=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,gt=S.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===gi)xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,at,_t,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,gt,at,_t,0);else if(S.depthTexture.format===yi)xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,at,_t,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,gt,at,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Cn(R){let S=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ht=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ht){let lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ht.removeEventListener("dispose",lt)};ht.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=ht}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if($)for(let ht=0;ht<6;ht++)en(S.__webglFramebuffer[ht],R,ht);else R.texture.mipmaps.length>0?en(S.__webglFramebuffer[0],R,0):en(S.__webglFramebuffer,R,0);else if($){S.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ht]),S.__webglDepthbuffer[ht]===void 0)S.__webglDepthbuffer[ht]=i.createRenderbuffer(),$n(S.__webglDepthbuffer[ht],R,!1);else{let lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,pt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),$n(S.__webglDepthbuffer,R,!1);else{let lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fn(R,S,$){let ht=n.get(R);S!==void 0&&pe(ht.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Cn(R)}function On(R){let S=R.texture,$=n.get(R),ht=n.get(S);R.addEventListener("dispose",X),I(R);let lt=R.textures,pt=R.isWebGLCubeRenderTarget===!0,_t=lt.length>1;if(_t||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=S.version,a.memory.textures++),pt){$.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(S.mipmaps.length>0){$.__webglFramebuffer[rt]=[];for(let at=0;at<S.mipmaps.length;at++)$.__webglFramebuffer[rt][at]=i.createFramebuffer()}else $.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){$.__webglFramebuffer=[];for(let rt=0;rt<S.mipmaps.length;rt++)$.__webglFramebuffer[rt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(_t)for(let rt=0,at=lt.length;rt<at;rt++){let gt=n.get(lt[rt]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&xt(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let rt=0;rt<lt.length;rt++){let at=lt[rt];$.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[rt]);let gt=r.convert(at.format,at.colorSpace),Rt=r.convert(at.type),D=y(at.internalFormat,gt,Rt,at.normalized,at.colorSpace,R.isXRRenderTarget===!0),st=Ie(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,$.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),$n($.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),mt(i.TEXTURE_CUBE_MAP,S);for(let rt=0;rt<6;rt++)if(S.mipmaps.length>0)for(let at=0;at<S.mipmaps.length;at++)pe($.__webglFramebuffer[rt][at],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else pe($.__webglFramebuffer[rt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);T(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let rt=0,at=lt.length;rt<at;rt++){let gt=lt[rt],Rt=n.get(gt),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Rt.__webglTexture),mt(D,gt),pe($.__webglFramebuffer,R,gt,i.COLOR_ATTACHMENT0+rt,D,0),T(gt)&&w(D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(rt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,ht.__webglTexture),mt(rt,S),S.mipmaps.length>0)for(let at=0;at<S.mipmaps.length;at++)pe($.__webglFramebuffer[at],R,S,i.COLOR_ATTACHMENT0,rt,at);else pe($.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,rt,0);T(S)?w(rt):S.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Cn(R)}function W(R){let S=R.textures;for(let $=0,ht=S.length;$<ht;$++){let lt=S[$];if(T(lt)&&lt.mipmapsAutoUpdate===!0){let pt=b(R),_t=n.get(lt).__webglTexture;e.bindTexture(pt,_t),w(pt),e.unbindTexture()}}}let Bn=[];function Ce(R){if(R.samples>0){if(xt(R)===!1){let S=R.textures,$=R.width,ht=R.height,lt=i.COLOR_BUFFER_BIT,pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(R),rt=S.length>1;if(rt)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let Rt=n.get(S[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,$,ht,0,0,$,ht,lt,i.NEAREST),l===!0&&(Bn.length=0,Bn.push(i.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Bn.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let Rt=n.get(S[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ie(R){return Math.min(s.maxSamples,R.samples)}function xt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ve(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ot(R,S){let $=R.colorSpace,ht=R.format,lt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==Cr&&$!==zi&&(oe.getTransfer($)===ge?(ht!==ai||lt!==Tn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",$)),S}function Xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=Y,this.getTextureUnits=J,this.setTextureUnits=j,this.setTexture2D=q,this.setTexture2DArray=k,this.setTexture3D=N,this.setTextureCube=F,this.rebindTextures=Fn,this.setupRenderTarget=On,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Cn,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=xt,this.dispose=C}function Z_(i,t){function e(n,s=zi){let r,a=oe.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===nh)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===rh)return i.ALPHA;if(n===ah)return i.RGB;if(n===ai)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===is)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===sa||n===ra||n===aa||n===oa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===Jo||n===$o||n===Ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Qo||n===tl||n===el||n===nl||n===la||n===il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jo||n===Qo)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===el)return r.COMPRESSED_R11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===la)return r.COMPRESSED_RG11_EAC;if(n===il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===vl||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ml||n===Sl||n===ca||n===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var J_=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Re({vertexShader:J_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends xi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,v=typeof XRWebGLBinding<"u",g=new Dh,m={},_=e.getContextAttributes(),T=null,w=null,b=[],y=[],p=new At,M=null,I=null,A=new dn;A.viewport=new ve;let z=new dn;z.viewport=new ve;let X=[A,z],U=new Fo,Z=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let q=b[B];return q===void 0&&(q=new js,b[B]=q),q.getTargetRaySpace()},this.getControllerGrip=function(B){let q=b[B];return q===void 0&&(q=new js,b[B]=q),q.getGripSpace()},this.getHand=function(B){let q=b[B];return q===void 0&&(q=new js,b[B]=q),q.getHandSpace()};function O(B){let q=y.indexOf(B.inputSource);if(q===-1)return;let k=b[q];k!==void 0&&(k.update(B.inputSource,B.frame,c||a),k.dispatchEvent({type:B.type,data:B.inputSource}))}function P(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",V);for(let B=0;B<b.length;B++){let q=y[B];q!==null&&(y[B]=null,b[B].disconnect(q))}Z=null,C=null,g.reset();for(let B in m)delete m[B];if(t.setRenderTarget(T),f=null,d=null,u=null,s=null,w=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(p.width,p.height,!1),I!==null){let B=I.camera;B.fov=I.fov,B.zoom=I.zoom,B.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",P),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,N=null,F=null;_.depth&&(F=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=_.stencil?yi:gi,N=_.stencil?bs:ri);let it={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(it),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new fn(d.textureWidth,d.textureHeight,{format:ai,type:Tn,depthTexture:new Fi(d.textureWidth,d.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let k={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,k),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new fn(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(B){for(let q=0;q<B.removed.length;q++){let k=B.removed[q],N=y.indexOf(k);N>=0&&(y[N]=null,b[N].disconnect(k))}for(let q=0;q<B.added.length;q++){let k=B.added[q],N=y.indexOf(k);if(N===-1){for(let it=0;it<b.length;it++)if(it>=y.length){y.push(k),N=it;break}else if(y[it]===null){y[it]=k,N=it;break}if(N===-1)break}let F=b[N];F&&F.connect(k)}}function H(B,q){q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let q=B.near,k=B.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(k=g.depthFar)),U.near=z.near=A.near=q,U.far=z.far=A.far=k,(Z!==U.near||C!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),Z=U.near,C=U.far),U.layers.mask=B.layers.mask|6,A.layers.mask=U.layers.mask&-5,z.layers.mask=U.layers.mask&-3;let N=B.parent,F=U.cameras;H(U,N);for(let it=0;it<F.length;it++)H(F[it],N);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&B.isPerspectiveCamera&&(I={camera:B,fov:B.fov,zoom:B.zoom}),Y(B,U,N)};function Y(B,q,k){k===null?B.matrix.copy(q.matrixWorld):(B.matrix.copy(k.matrixWorld),B.matrix.invert(),B.matrix.multiply(q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Lr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(B){return m[B]};let J=null;function j(B,q){if(h=q.getViewerPose(c||a),x=q,h!==null){let k=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let N=!1;k.length!==U.cameras.length&&(U.cameras.length=0,N=!0);for(let et=0;et<k.length;et++){let mt=k[et],Nt=null;if(f!==null)Nt=f.getViewport(mt);else{let jt=u.getViewSubImage(d,mt);Nt=jt.viewport,et===0&&(t.setRenderTargetTextures(w,jt.colorTexture,jt.depthStencilTexture),t.setRenderTarget(w))}let wt=X[et];wt===void 0&&(wt=new dn,wt.layers.enable(et),wt.viewport=new ve,X[et]=wt),wt.matrix.fromArray(mt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(mt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),et===0&&(U.matrix.copy(wt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),N===!0&&U.cameras.push(wt)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let et=u.getDepthInformation(k[0]);et&&et.isValid&&et.texture&&g.init(et,s.renderState)}if(F&&F.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let et=0;et<k.length;et++){let mt=k[et].camera;if(mt){let Nt=m[mt];Nt||(Nt=new Gr,m[mt]=Nt);let wt=u.getCameraImage(mt);Nt.sourceTexture=wt}}}}for(let k=0;k<b.length;k++){let N=y[k],F=b[k];N!==null&&F!==void 0&&F.update(N,q,c||a)}J&&J(B,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),x=null}let nt=new nf;nt.setAnimationLoop(j),this.setAnimationLoop=function(B){J=B},this.dispose=function(){}}},K_=new ee,ff=new Wt;ff.set(-1,0,0,0,1,0,0,0,1);function j_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,mh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,T,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,w)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),T=_.envMap,w=_.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(K_.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ff),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q_(i,t,e,n){let s={},r={};function a(_,T){let w=T.program;n.uniformBlockBinding(_,w,s[_.id])}function o(_,T){let w=s[_.id];w===void 0&&(x(_),w=l(_),s[_.id]=w,_.addEventListener("dispose",g));let b=T.program;n.updateUBOMapping(_,b);let y=t.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function l(_){let T=i.createBuffer(),w=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],w=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,p=w.length;y<p;y++){let M=w[y];if(Array.isArray(M))for(let I=0,A=M.length;I<A;I++)h(M[I],y,I,b);else h(M,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,T,w,b){if(d(_,T,w,b)===!0){let y=_.__offset,p=_.value;if(Array.isArray(p)){let M=0;for(let I=0;I<p.length;I++){let A=p[I],z=v(A,!0);u(A,_.__data,M),M+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function u(_,T,w){typeof _=="number"||typeof _=="boolean"?T[w]=_:_.isMatrix3?(T[w]=_.elements[0],T[w+1]=_.elements[1],T[w+2]=_.elements[2],T[w+3]=0,T[w+4]=_.elements[3],T[w+5]=_.elements[4],T[w+6]=_.elements[5],T[w+7]=0,T[w+8]=_.elements[6],T[w+9]=_.elements[7],T[w+10]=_.elements[8],T[w+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-w),w):_.toArray(T,w)}function d(_,T,w,b){let y=_.value,p=T+"_"+w;if(Array.isArray(y)){b[p]===void 0&&(b[p]=[]);let M=b[p],I=!1;for(let A=0;A<y.length;A++)f(y[A],M,A)===!0&&(I=!0);return I}return f(y,b,p)}function f(_,T,w){if(T[w]===void 0)return typeof _=="number"||typeof _=="boolean"?T[w]=_:ArrayBuffer.isView(_)?T[w]=_.slice():T[w]=_.clone(),!0;{let b=T[w];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return T[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function x(_){let T=_.uniforms,w=0,b=16;for(let p=0,M=T.length;p<M;p++){let I=Array.isArray(T[p])?T[p]:[T[p]];for(let A=0,z=I.length;A<z;A++){let X=I[A],U=Array.isArray(X.value)?X.value:[X.value],Z=Array.isArray(T[p])||Array.isArray(X.value),C=w;for(let P=0,V=U.length;P<V;P++){let H=U[P],Y=v(H,Z),J=w%b,j=J%Y.boundary,nt=J+j;w+=j,nt!==0&&b-nt<Y.storage&&(w+=b-nt),P===0&&(C=w),w+=Y.storage}let O=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new O((w-C)/Float32Array.BYTES_PER_ELEMENT),X.__offset=C}}let y=w%b;return y>0&&(w+=b-y),_.__size=w,_.__cache={},this}function v(_,T){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(_){let T=_.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function ev(){return Mi===null&&(Mi=new Ui(tv,16,16,is,pn),Mi.name="DFG_LUT",Mi.minFilter=Xe,Mi.magFilter=Xe,Mi.wrapS=Ln,Mi.wrapT=Ln,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Il=class{constructor(t={}){let{canvas:e=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Tn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=f,g=new Set([Yo,qo,Xo]),m=new Set([Tn,ri,ar,bs,Vo,ko]),_=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,p=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,z=!1,X=null,U=null,Z=null,C=null;this._outputColorSpace=nn;let O=0,P=0,V=null,H=-1,Y=null,J=new ve,j=new ve,nt=null,B=new Ft(0),q=0,k=e.width,N=e.height,F=1,it=null,ot=null,et=new ve(0,0,k,N),mt=new ve(0,0,k,N),Nt=!1,wt=new Zi,jt=new fo,Zt=!1,Ne=!1,pe=new ee,$n=new L,en=new ve,Cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fn=!1;function On(){return V===null?F:1}let W=n;function Bn(E,G){return e.getContext(E,G)}let Ce,Ie,xt,Ve,Ot,Xt,R,S,$,ht,lt,pt,_t,rt,at,gt,Rt,D,st,ut,ft,Mt,St;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),W===null){let G="webgl2";if(W=Bn(G,E),W===null)throw Bn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(E){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),zt("WebGLRenderer: "+E.message),E}function Bt(){Ce=new dx(W),Ce.init(),ft=new Z_(W,Ce),Ie=new ex(W,Ce,t,ft),xt=new q_(W,Ce),Ie.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),U=W.createFramebuffer(),Z=W.createFramebuffer(),C=W.createFramebuffer(),Ve=new mx(W),Ot=new L_,Xt=new Y_(W,Ce,xt,Ot,Ie,ft,Ve),R=new ux(A),S=new pm(W),Mt=new Qg(W,S),$=new fx(W,S,Ve,Mt),ht=new xx(W,$,S,Mt,Ve),D=new gx(W,Ie,Xt),at=new nx(Ot),lt=new P_(A,R,Ce,Ie,Mt,at),pt=new j_(A,Ot),_t=new N_,rt=new H_(Ce),Rt=new jg(A,R,xt,ht,x,l),gt=new X_(A,ht,Ie),St=new Q_(W,Ve,Ie,xt),st=new tx(W,Ce,Ve),ut=new px(W,Ce,Ve),Ve.programs=lt.programs,A.capabilities=Ie,A.extensions=Ce,A.properties=Ot,A.renderLists=_t,A.shadowMap=gt,A.state=xt,A.info=Ve}v!==Tn&&(I=new vx(v,e.width,e.height,o,s,r));let dt=new Nh(A,W);this.xr=dt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=Ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E===void 0||E===F||(F=E,this.setSize(k,N,!1))},this.getSize=function(E){return E.set(k,N)},this.setSize=function(E,G,tt=!0){if(dt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,N=G,e.width=Math.floor(E*F),e.height=Math.floor(G*F),tt===!0&&(e.style.width=E+"px",e.style.height=G+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(k*F,N*F).floor()},this.setDrawingBufferSize=function(E,G,tt){k=E,N=G,F=tt,e.width=Math.floor(E*tt),e.height=Math.floor(G*tt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(v===Tn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(J)},this.getViewport=function(E){return E.copy(et)},this.setViewport=function(E,G,tt,K){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,G,tt,K),xt.viewport(J.copy(et).multiplyScalar(On()).round())},this.getScissor=function(E){return E.copy(mt)},this.setScissor=function(E,G,tt,K){E.isVector4?mt.set(E.x,E.y,E.z,E.w):mt.set(E,G,tt,K),xt.scissor(j.copy(mt).multiplyScalar(On()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(E){xt.setScissorTest(Nt=E)},this.setOpaqueSort=function(E){it=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,tt=!0){let K=0;if(E){let Q=!1;if(V!==null){let vt=V.texture.format;Q=g.has(vt)}if(Q){let vt=V.texture.type,Ct=m.has(vt),yt=Rt.getClearColor(),Tt=Rt.getClearAlpha(),Ut=yt.r,Gt=yt.g,ae=yt.b;Ct?(_[0]=Ut,_[1]=Gt,_[2]=ae,_[3]=Tt,W.clearBufferuiv(W.COLOR,0,_)):(T[0]=Ut,T[1]=Gt,T[2]=ae,T[3]=Tt,W.clearBufferiv(W.COLOR,0,T))}else K|=W.COLOR_BUFFER_BIT}G&&(K|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(K|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&W.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),X=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),I!==null&&I.dispose(),Rt.dispose(),_t.dispose(),rt.dispose(),Xt.dispose(),Ot.dispose(),R.dispose(),ht.dispose(),$.dispose(),Mt.dispose(),St.dispose(),lt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",ou),dt.removeEventListener("sessionend",lu),ls.stop()};function Kt(E){E.preventDefault(),dh("WebGLRenderer: Context Lost."),z=!0}function Dt(){dh("WebGLRenderer: Context Restored."),z=!1;let E=Ve.autoReset,G=gt.enabled,tt=gt.autoUpdate,K=gt.needsUpdate,Q=gt.type;Bt(),Ve.autoReset=E,gt.enabled=G,gt.autoUpdate=tt,gt.needsUpdate=K,gt.type=Q}function bt(E){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Qt(E){let G=E.target;G.removeEventListener("dispose",Qt),He(G)}function He(E){Kn(E),Ot.remove(E)}function Kn(E){let G=Ot.get(E).programs;G!==void 0&&(G.forEach(function(tt){lt.releaseProgram(tt)}),(E.isShaderMaterial||E.isNodeMaterial)&&lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,tt,K,Q,vt){G===null&&(G=Cn);let Ct=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,yt=hp(E,G,tt,K,Q);xt.setMaterial(K,Ct);let Tt=tt.index,Ut=1;if(K.wireframe===!0){if(Tt=$.getWireframeAttribute(tt),Tt===void 0)return;Ut=2}let Gt=tt.drawRange,ae=tt.attributes.position,Lt=Gt.start*Ut,se=(Gt.start+Gt.count)*Ut;vt!==null&&(Lt=Math.max(Lt,vt.start*Ut),se=Math.min(se,(vt.start+vt.count)*Ut)),Tt!==null?(Lt=Math.max(Lt,0),se=Math.min(se,Tt.count)):ae!=null&&(Lt=Math.max(Lt,0),se=Math.min(se,ae.count));let Ue=se-Lt;if(Ue<0||Ue===1/0)return;Mt.setup(Q,K,yt,tt,Tt);let we,Se=st;if(Tt!==null&&(we=S.get(Tt),Se=ut,Se.setIndex(we)),Q.isMesh)K.wireframe===!0?(xt.setLineWidth(K.wireframeLinewidth*On()),Se.setMode(W.LINES)):Se.setMode(W.TRIANGLES);else if(Q.isLine){let ln=K.linewidth;ln===void 0&&(ln=1),xt.setLineWidth(ln*On()),Q.isLineSegments?Se.setMode(W.LINES):Q.isLineLoop?Se.setMode(W.LINE_LOOP):Se.setMode(W.LINE_STRIP)}else Q.isPoints?Se.setMode(W.POINTS):Q.isSprite&&Se.setMode(W.TRIANGLES);if(Q.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Se.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ln=Q._multiDrawStarts,It=Q._multiDrawCounts,_n=Q._multiDrawCount,me=Tt?S.get(Tt).bytesPerElement:1,cs=Ot.get(K).currentProgram.getUniforms();for(let cn=0;cn<_n;cn++)cs.setValue(W,"_gl_DrawID",cn),Se.render(ln[cn]/me,It[cn])}else if(Q.isInstancedMesh)Se.renderInstances(Lt,Ue,Q.count);else if(tt.isInstancedBufferGeometry){let ln=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,It=Math.min(tt.instanceCount,ln);Se.renderInstances(Lt,Ue,It)}else Se.render(Lt,Ue)};function au(E,G,tt,K){X!==null&&E.isNodeMaterial&&X.setObject(K,E),Zt===!0&&at.setState(E,tt,!1),E.transparent===!0&&E.side===Oe&&E.forceSinglePass===!1?(E.side=rn,E.needsUpdate=!0,vr(E,G,K),E.side=es,E.needsUpdate=!0,vr(E,G,K),E.side=Oe):vr(E,G,K)}this.compile=function(E,G,tt=null){tt===null&&(tt=E),X!==null&&X.renderStart(E,G,tt),y=rt.get(tt),y.init(G),M.push(y),tt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),E!==tt&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights(),X!==null&&X.updateLights(y.state.lightsArray),Ne=this.localClippingEnabled,Zt=at.init(this.clippingPlanes,Ne),Zt===!0&&at.setGlobalState(this.clippingPlanes,G),X!==null&&gt.render(y.state.shadowsArray,tt,G);let K=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let vt=Q.material;if(vt)if(Array.isArray(vt))for(let Ct=0;Ct<vt.length;Ct++){let yt=vt[Ct];au(yt,tt,G,Q),K.add(yt)}else au(vt,tt,G,Q),K.add(vt)}),y=M.pop(),X!==null&&X.renderEnd(),K},this.compileAsync=function(E,G,tt=null){let K=this.compile(E,G,tt);return new Promise(Q=>{function vt(){if(K.forEach(function(Ct){let Tt=Ot.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&K.delete(Ct)}),K.size===0){Q(E);return}setTimeout(vt,10)}Ce.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ic=null;function lp(E){ic&&ic(E)}function ou(){ls.stop()}function lu(){ls.start()}let ls=new nf;ls.setAnimationLoop(lp),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(E){ic=E,dt.setAnimationLoop(E),E===null?ls.stop():ls.start()},dt.addEventListener("sessionstart",ou),dt.addEventListener("sessionend",lu),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;X!==null&&X.renderStart(E,G);let tt=dt.enabled===!0&&dt.isPresenting===!0,K=I!==null&&(V===null||tt)&&I.begin(A,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(G),G=dt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,G,V),y=rt.get(E,M.length),y.init(G),y.state.textureUnits=Xt.getTextureUnits(),M.push(y),pe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?jt.setFromArrayCamera(G):wt.setFromProjectionMatrix(pe,Hn,G.reversedDepth),Ne=this.localClippingEnabled,Zt=at.init(this.clippingPlanes,Ne),b=_t.get(E,p.length),b.init(),p.push(b),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&sc(Ct,G,-1/0,A.sortObjects)}sc(E,G,0,A.sortObjects),b.finish(),X!==null&&X.updateLights(y.state.lightsArray),A.sortObjects===!0&&b.sort(it,ot),Fn=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Fn&&Rt.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&at.beginShadows();let Q=y.state.shadowsArray;if(gt.render(Q,E,G),Zt===!0&&at.endShadows(),(K&&I.hasRenderPass())===!1){let Ct=b.opaque,yt=b.transmissive;if(y.setupLights(),G.isArrayCamera){let Tt=G.cameras;if(yt.length>0)for(let Ut=0,Gt=Tt.length;Ut<Gt;Ut++){let ae=Tt[Ut];hu(Ct,yt,E,ae)}Fn&&Rt.render(E);for(let Ut=0,Gt=Tt.length;Ut<Gt;Ut++){let ae=Tt[Ut];cu(b,E,ae,ae.viewport)}}else yt.length>0&&hu(Ct,yt,E,G),Fn&&Rt.render(E),cu(b,E,G)}V!==null&&P===0&&(Xt.updateMultisampleRenderTarget(V),Xt.updateRenderTargetMipmap(V)),K&&I.end(A),E.isScene===!0&&E.onAfterRender(A,E,G),Mt.resetDefaultState(),H=-1,Y=null,M.pop(),M.length>0?(y=M[M.length-1],Xt.setTextureUnits(y.state.textureUnits),Zt===!0&&at.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,p.pop(),p.length>0?b=p[p.length-1]:b=null,X!==null&&X.renderEnd()};function sc(E,G,tt,K){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let Ct=G.isArrayCamera?jt:wt;if(!E.frustumCulled||E.intersectsFrustum(Ct)){K&&en.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pe);let yt=ht.update(E),Tt=E.material;Tt.visible&&b.push(E,yt,Tt,tt,en.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let Ct=G.isArrayCamera?jt:wt;if(!E.frustumCulled||E.intersectsFrustum(Ct)){let yt=ht.update(E),Tt=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),en.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),en.copy(yt.boundingSphere.center)),en.applyMatrix4(E.matrixWorld).applyMatrix4(pe)),Array.isArray(Tt)){let Ut=yt.groups;for(let Gt=0,ae=Ut.length;Gt<ae;Gt++){let Lt=Ut[Gt],se=Tt[Lt.materialIndex];se&&se.visible&&b.push(E,yt,se,tt,en.z,Lt,G)}}else Tt.visible&&b.push(E,yt,Tt,tt,en.z,null,G)}}}let vt=E.children;for(let Ct=0,yt=vt.length;Ct<yt;Ct++)sc(vt[Ct],G,tt,K)}function cu(E,G,tt,K){let{opaque:Q,transmissive:vt,transparent:Ct}=E;y.setupLightsView(tt),Zt===!0&&at.setGlobalState(A.clippingPlanes,tt),K&&xt.viewport(J.copy(K)),Q.length>0&&Sa(Q,G,tt),vt.length>0&&Sa(vt,G,tt),Ct.length>0&&Sa(Ct,G,tt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function hu(E,G,tt,K){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[K.id]===void 0){let Lt=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[K.id]=new fn(1,1,{generateMipmaps:!0,type:Lt?pn:Tn,minFilter:qn,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let vt=y.state.transmissionRenderTarget[K.id],Ct=K.viewport||J;vt.setSize(Ct.z*A.transmissionResolutionScale,Ct.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),Tt=A.getActiveCubeFace(),Ut=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(B),q=A.getClearAlpha(),q<1&&A.setClearColor(16777215,.5),A.clear(),Fn&&Rt.render(tt);let Gt=A.toneMapping;A.toneMapping=Xn;let ae=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),Zt===!0&&at.setGlobalState(A.clippingPlanes,K),Sa(E,tt,K),Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let se=0,Ue=G.length;se<Ue;se++){let we=G[se],{object:Se,geometry:ln,material:It,group:_n}=we;if(It.side===Oe&&Se.layers.test(K.layers)){let me=It.side;It.side=rn,It.needsUpdate=!0,uu(Se,tt,K,ln,It,_n),It.side=me,It.needsUpdate=!0,Lt=!0}}Lt===!0&&(Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt))}A.setRenderTarget(yt,Tt,Ut),A.setClearColor(B,q),ae!==void 0&&(K.viewport=ae),A.toneMapping=Gt}function Sa(E,G,tt){let K=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,vt=E.length;Q<vt;Q++){let Ct=E[Q],{object:yt,geometry:Tt,group:Ut}=Ct,Gt=Ct.material;Gt.allowOverride===!0&&K!==null&&(Gt=K),yt.layers.test(tt.layers)&&uu(yt,G,tt,Tt,Gt,Ut)}}function uu(E,G,tt,K,Q,vt){X!==null&&Q.isNodeMaterial&&X.setObject(E,Q),E.onBeforeRender(A,G,tt,K,Q,vt),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(A,G,tt,K,E,vt),Q.transparent===!0&&Q.side===Oe&&Q.forceSinglePass===!1?(Q.side=rn,Q.needsUpdate=!0,A.renderBufferDirect(tt,G,K,Q,E,vt),Q.side=es,Q.needsUpdate=!0,A.renderBufferDirect(tt,G,K,Q,E,vt),Q.side=Oe):A.renderBufferDirect(tt,G,K,Q,E,vt),E.onAfterRender(A,G,tt,K,Q,vt)}function du(E){let G=0;for(let tt of E)tt.texture!==null&&G++;return G}function vr(E,G,tt){G.isScene!==!0&&(G=Cn);let K=Ot.get(E),Q=y.state.lights,vt=y.state.shadowsArray,Ct=Q.state.version,yt=lt.getParameters(E,Q.state,vt,G,tt,y.state.lightProbeGridArray),Tt=lt.getProgramCacheKey(yt),Ut=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;let Gt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=R.get(E.envMap||K.environment,Gt),K.envMapRotation=K.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Ut===void 0&&(E.addEventListener("dispose",Qt),Ut=new Map,K.programs=Ut,K.programVariants=new Map);let ae=Ut.get(Tt);if(ae!==void 0){if(K.currentProgram===ae&&K.lightsStateVersion===Ct)return pu(E,yt),ae}else yt.uniforms=lt.getUniforms(E),X!==null&&E.isNodeMaterial&&X.build(E,tt,yt),E.onBeforeCompile(yt,A),ae=lt.acquireProgram(yt,Tt),Ut.set(Tt,ae),K.uniforms=yt.uniforms;let Lt=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=at.uniform),pu(E,yt),K.needsLights=dp(E),K.lightsStateVersion=Ct,K.needsLights&&(Lt.ambientLightColor.value=Q.state.ambient,Lt.sunLights.value=Q.state.sun,Lt.sunLightShadows.value=Q.state.sunShadow,Lt.directionalLights.value=Q.state.directional,Lt.directionalLightShadows.value=Q.state.directionalShadow,Lt.spotLights.value=Q.state.spot,Lt.spotLightShadows.value=Q.state.spotShadow,Lt.rectAreaLights.value=Q.state.rectArea,Lt.ltc_1.value=Q.state.rectAreaLTC1,Lt.ltc_2.value=Q.state.rectAreaLTC2,Lt.pointLights.value=Q.state.point,Lt.pointLightShadows.value=Q.state.pointShadow,Lt.hemisphereLights.value=Q.state.hemi,Lt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Lt.sunShadowCascade.value=Q.state.sunShadowCascade,Lt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Lt.spotLightMatrix.value=Q.state.spotLightMatrix,Lt.spotLightMap.value=Q.state.spotLightMap,Lt.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=du(y.state.lightProbeGridArray),K.currentProgram=ae,K.uniformsList=null,ae}function cp(E,G,tt,K,Q){let vt=Ot.get(E),Ct=vt.currentProgram.id+","+K+","+Q,yt=vt.programVariants.get(Ct);return yt===void 0?(yt=vr(E,G,tt),vt.programVariants.set(Ct,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=K,vt.toneMapping=Q),yt}function fu(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=or.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function pu(E,G){let tt=Ot.get(E);tt.outputColorSpace=G.outputColorSpace,tt.batching=G.batching,tt.batchingColor=G.batchingColor,tt.instancing=G.instancing,tt.instancingColor=G.instancingColor,tt.instancingMorph=G.instancingMorph,tt.skinning=G.skinning,tt.morphTargets=G.morphTargets,tt.morphNormals=G.morphNormals,tt.morphColors=G.morphColors,tt.morphTargetsCount=G.morphTargetsCount,tt.numClippingPlanes=G.numClippingPlanes,tt.numIntersection=G.numClipIntersection,tt.vertexAlphas=G.vertexAlphas,tt.vertexTangents=G.vertexTangents,tt.toneMapping=G.toneMapping}function hp(E,G,tt,K,Q){G.isScene!==!0&&(G=Cn),Xt.resetTextureUnits();let vt=G.fog,Ct=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,yt=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:oe.workingColorSpace,Tt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ut=R.get(K.envMap||Ct,Tt),Gt=K.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ae=!!tt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Lt=!!tt.morphAttributes.position,se=!!tt.morphAttributes.normal,Ue=!!tt.morphAttributes.color,we=Xn;K.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(we=A.toneMapping);let Se=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ln=Se!==void 0?Se.length:0,It=Ot.get(K),_n=y.state.lights;if(Zt===!0&&(Ne===!0||E!==Y)){let Te=E===Y&&K.id===H;at.setState(K,E,Te)}let me=!1,cs=!1;K.version===It.__version?It.needsLights&&It.lightsStateVersion!==_n.state.version||Q.isBatchedMesh&&It.batching===!1||!Q.isBatchedMesh&&It.batching===!0||Q.isBatchedMesh&&It.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&It.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&It.instancing===!1||!Q.isInstancedMesh&&It.instancing===!0||Q.isSkinnedMesh&&It.skinning===!1||!Q.isSkinnedMesh&&It.skinning===!0||Q.isInstancedMesh&&It.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&It.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&It.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&It.instancingMorph===!1&&Q.morphTexture!==null||It.envMap!==Ut||K.fog===!0&&It.fog!==vt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==at.numPlanes||It.numIntersection!==at.numIntersection)||It.vertexAlphas!==Gt||It.vertexTangents!==ae||It.morphTargets!==Lt||It.morphNormals!==se||It.morphColors!==Ue||It.morphTargetsCount!==ln||It.numLightProbeGrids!==du(y.state.lightProbeGridArray)?me=!0:(It.outputColorSpace!==yt||It.toneMapping!==we)&&(cs=!0):(me=!0,It.__version=K.version);let cn=It.currentProgram;(me===!0||cs===!0)&&(cn=cs===!0?cp(K,G,Q,yt,we):vr(K,G,Q),X&&K.isNodeMaterial&&X.onUpdateProgram(K,cn,It));let ba=!1,ki=!1,hs=!1,he=cn.getUniforms(),Ke=It.uniforms;if(xt.useProgram(cn.program)&&(ba=!0,ki=!0,hs=!0),K.id!==H&&(H=K.id,ki=!0),ba||Y!==E){xt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),he.setValue(W,"projectionMatrix",E.projectionMatrix),he.setValue(W,"viewMatrix",E.matrixWorldInverse);let ke=he.map.cameraPosition;ke!==void 0&&ke.setValue(W,$n.setFromMatrixPosition(E.matrixWorld)),Ie.logarithmicDepthBuffer&&he.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&he.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),Y!==E&&(Y=E,ki=!0,hs=!0)}if(It.needsLights&&(_n.state.sunShadowMap.length>0&&he.setValue(W,"sunShadowMap",_n.state.sunShadowMap,Xt),_n.state.directionalShadowMap.length>0&&he.setValue(W,"directionalShadowMap",_n.state.directionalShadowMap,Xt),_n.state.spotShadowMap.length>0&&he.setValue(W,"spotShadowMap",_n.state.spotShadowMap,Xt),_n.state.pointShadowMap.length>0&&he.setValue(W,"pointShadowMap",_n.state.pointShadowMap,Xt)),Q.isSkinnedMesh){he.setOptional(W,Q,"bindMatrix"),he.setOptional(W,Q,"bindMatrixInverse");let Te=Q.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),he.setValue(W,"boneTexture",Te.boneTexture,Xt))}Q.isBatchedMesh&&(he.setOptional(W,Q,"batchingTexture"),he.setValue(W,"batchingTexture",Q._matricesTexture,Xt),he.setOptional(W,Q,"batchingIdTexture"),he.setValue(W,"batchingIdTexture",Q._indirectTexture,Xt),he.setOptional(W,Q,"batchingColorTexture"),Q._colorsTexture!==null&&he.setValue(W,"batchingColorTexture",Q._colorsTexture,Xt));let jn=tt.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&D.update(Q,tt,cn),(ki||It.receiveShadow!==Q.receiveShadow)&&(It.receiveShadow=Q.receiveShadow,he.setValue(W,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(Ke.envMapIntensity.value=G.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=ev()),ki){if(he.setValue(W,"toneMappingExposure",A.toneMappingExposure),It.needsLights&&up(Ke,hs),vt&&K.fog===!0&&pt.refreshFogUniforms(Ke,vt),pt.refreshMaterialUniforms(Ke,K,F,N,y.state.transmissionRenderTarget[E.id]),It.needsLights&&It.numLightProbeGrids>0){let Te=w,ke=0;for(let fi of y.state.lightProbeGridArray)fi.texture!==null&&(Te.textures[ke]=fi.texture,Te.min[ke]=fi.boundingBox.min,Te.max[ke]=fi.boundingBox.max,Te.resolution[ke]=fi.resolution,Te.intensity[ke]=fi.intensity,ke++);for(let fi in Te)Te[fi].length=ke;Ke.probesSH.value=Te.textures,Ke.probesMin.value=Te.min,Ke.probesMax.value=Te.max,Ke.probesResolution.value=Te.resolution,Ke.probesIntensity.value=Te.intensity}or.upload(W,fu(It),Ke,Xt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(or.upload(W,fu(It),Ke,Xt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&he.setValue(W,"center",Q.center),he.setValue(W,"modelViewMatrix",Q.modelViewMatrix),he.setValue(W,"normalMatrix",Q.normalMatrix),he.setValue(W,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let Te=K.uniformsGroups;for(let ke=0,fi=Te.length;ke<fi;ke++){let gu=Te[ke];St.update(gu,cn),St.bind(gu,cn)}}return cn}function up(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function dp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,G,tt){let K=Ot.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ot.get(E.texture).__webglTexture=G,Ot.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:tt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let tt=Ot.get(E);tt.__webglFramebuffer=G,tt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,tt=0){V=E,O=G,P=tt;let K=null,Q=!1,vt=!1;if(E){let yt=Ot.get(E);if(yt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(W.FRAMEBUFFER,yt.__webglFramebuffer),J.copy(E.viewport),j.copy(E.scissor),nt=E.scissorTest,xt.viewport(J),xt.scissor(j),xt.setScissorTest(nt),H=-1;return}else if(yt.__webglFramebuffer===void 0)Xt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Xt.rebindTextures(E,Ot.get(E.texture).__webglTexture,Ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Gt=E.depthTexture;if(yt.__boundDepthTexture!==Gt){if(Gt!==null&&Ot.has(Gt)&&(E.width!==Gt.image.width||E.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(E)}}let Tt=E.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(vt=!0);let Ut=Ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ut[G])?K=Ut[G][tt]:K=Ut[G],Q=!0):E.samples>0&&Xt.useMultisampledRTT(E)===!1?K=Ot.get(E).__webglMultisampledFramebuffer:Array.isArray(Ut)?K=Ut[tt]:K=Ut,J.copy(E.viewport),j.copy(E.scissor),nt=E.scissorTest}else J.copy(et).multiplyScalar(F).round(),j.copy(mt).multiplyScalar(F).round(),nt=Nt;if(tt!==0&&(K=U),xt.bindFramebuffer(W.FRAMEBUFFER,K)&&xt.drawBuffers(E,K),xt.viewport(J),xt.scissor(j),xt.setScissorTest(nt),Q){let yt=Ot.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,yt.__webglTexture,tt)}else if(vt){let yt=G;for(let Tt=0;Tt<E.textures.length;Tt++){let Ut=Ot.get(E.textures[Tt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Tt,Ut.__webglTexture,tt,yt)}}else if(E!==null&&tt!==0){let yt=Ot.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,yt.__webglTexture,tt)}H=-1};function mu(E){let G=Ot.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=Ie.textureFormatReadable(E.format),G.__typeReadable=Ie.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,tt,K,Q,vt,Ct,yt=0){if(!(E&&E.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ut=xt.getBoundFramebuffer(W.READ_FRAMEBUFFER);xt.bindFramebuffer(W.READ_FRAMEBUFFER,Tt);try{let Gt=E.textures[yt],ae=Gt.format,Lt=Gt.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+yt);let se=mu(Gt);if(se.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-K&&tt>=0&&tt<=E.height-Q&&W.readPixels(G,tt,K,Q,ft.convert(ae),ft.convert(Lt),vt)}finally{xt.bindFramebuffer(W.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(E,G,tt,K,Q,vt,Ct,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(G>=0&&G<=E.width-K&&tt>=0&&tt<=E.height-Q){let Ut=xt.getBoundFramebuffer(W.READ_FRAMEBUFFER);xt.bindFramebuffer(W.READ_FRAMEBUFFER,Tt);let Gt=E.textures[yt],ae=Gt.format,Lt=Gt.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+yt);let se=mu(Gt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ue),W.bufferData(W.PIXEL_PACK_BUFFER,vt.byteLength,W.STREAM_READ),W.readPixels(G,tt,K,Q,ft.convert(ae),ft.convert(Lt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(W.READ_FRAMEBUFFER,Ut);let we=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Cd(W,we,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ue),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,vt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ue),W.deleteSync(we),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,tt=0){let K=Math.pow(2,-tt),Q=Math.floor(E.image.width*K),vt=Math.floor(E.image.height*K),Ct=G!==null?G.x:0,yt=G!==null?G.y:0;Xt.setTexture2D(E,0),xt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,tt,0,0,Ct,yt,Q,vt),xt.unbindTexture()},this.copyTextureToTexture=function(E,G,tt=null,K=null,Q=0,vt=0){let Ct,yt,Tt,Ut,Gt,ae,Lt,se,Ue,we=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(tt!==null)Ct=tt.max.x-tt.min.x,yt=tt.max.y-tt.min.y,Tt=tt.isBox3?tt.max.z-tt.min.z:1,Ut=tt.min.x,Gt=tt.min.y,ae=tt.isBox3?tt.min.z:0;else{let he=Math.pow(2,-Q);Ct=Math.floor(E.width*he),yt=Math.floor(E.height*he),E.isDataArrayTexture?Tt=we.depth:E.isData3DTexture?Tt=Math.floor(we.depth*he):Tt=1,Ut=0,Gt=0,ae=0}K!==null?(Lt=K.x,se=K.y,Ue=K.z):(Lt=0,se=0,Ue=0);let Se=ft.convert(G.format),ln=ft.convert(G.type),It;G.isData3DTexture?(Xt.setTexture3D(G,0),It=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Xt.setTexture2DArray(G,0),It=W.TEXTURE_2D_ARRAY):(Xt.setTexture2D(G,0),It=W.TEXTURE_2D),xt.activeTexture(W.TEXTURE0),xt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),xt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),xt.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);let _n=xt.getParameter(W.UNPACK_ROW_LENGTH),me=xt.getParameter(W.UNPACK_IMAGE_HEIGHT),cs=xt.getParameter(W.UNPACK_SKIP_PIXELS),cn=xt.getParameter(W.UNPACK_SKIP_ROWS),ba=xt.getParameter(W.UNPACK_SKIP_IMAGES);xt.pixelStorei(W.UNPACK_ROW_LENGTH,we.width),xt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,we.height),xt.pixelStorei(W.UNPACK_SKIP_PIXELS,Ut),xt.pixelStorei(W.UNPACK_SKIP_ROWS,Gt),xt.pixelStorei(W.UNPACK_SKIP_IMAGES,ae);let ki=E.isDataArrayTexture||E.isData3DTexture,hs=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let he=Ot.get(E),Ke=Ot.get(G),jn=Ot.get(he.__renderTarget),Te=Ot.get(Ke.__renderTarget);xt.bindFramebuffer(W.READ_FRAMEBUFFER,jn.__webglFramebuffer),xt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ke=0;ke<Tt;ke++)ki&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ot.get(E).__webglTexture,Q,ae+ke),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ot.get(G).__webglTexture,vt,Ue+ke)),W.blitFramebuffer(Ut,Gt,Ut+Ct,Gt+yt,Lt,se,Lt+Ct,se+yt,W.DEPTH_BUFFER_BIT,W.NEAREST);xt.bindFramebuffer(W.READ_FRAMEBUFFER,null),xt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||Ot.has(E)){let he=Ot.get(E),Ke=Ot.get(G);xt.bindFramebuffer(W.READ_FRAMEBUFFER,Z),xt.bindFramebuffer(W.DRAW_FRAMEBUFFER,C);for(let jn=0;jn<Tt;jn++)ki?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,he.__webglTexture,Q,ae+jn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,he.__webglTexture,Q),hs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ke.__webglTexture,vt,Ue+jn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ke.__webglTexture,vt),Q!==0?W.blitFramebuffer(Ut,Gt,Ut+Ct,Gt+yt,Lt,se,Lt+Ct,se+yt,W.COLOR_BUFFER_BIT,W.NEAREST):hs?W.copyTexSubImage3D(It,vt,Lt,se,Ue+jn,Ut,Gt,Ct,yt):W.copyTexSubImage2D(It,vt,Lt,se,Ut,Gt,Ct,yt);xt.bindFramebuffer(W.READ_FRAMEBUFFER,null),xt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else hs?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(It,vt,Lt,se,Ue,Ct,yt,Tt,Se,ln,we.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(It,vt,Lt,se,Ue,we.width,we.height,Tt,Se,we.data):W.texSubImage3D(It,vt,Lt,se,Ue,Ct,yt,Tt,Se,ln,we):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,vt,Lt,se,Ct,yt,Se,ln,we.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,vt,Lt,se,we.width,we.height,Se,we.data):W.texSubImage2D(W.TEXTURE_2D,vt,Lt,se,Ct,yt,Se,ln,we);xt.pixelStorei(W.UNPACK_ROW_LENGTH,_n),xt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,me),xt.pixelStorei(W.UNPACK_SKIP_PIXELS,cs),xt.pixelStorei(W.UNPACK_SKIP_ROWS,cn),xt.pixelStorei(W.UNPACK_SKIP_IMAGES,ba),vt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&W.generateMipmap(It),xt.unbindTexture()},this.initRenderTarget=function(E){Ot.get(E).__webglFramebuffer===void 0&&Xt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xt.setTextureCube(E,0):E.isData3DTexture?Xt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xt.setTexture2DArray(E,0):Xt.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){O=0,P=0,V=null,xt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function mf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in u.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(u.attributes[x]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in u.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(u.morphAttributes[x]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=u.index.count;else if(u.attributes.position!==void 0)x=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=pf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let x=pf(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function pf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?yn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Be(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){let v=h.getComponent(d,x);o.setComponent(d+u,x,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var nv=new Float64Array(1),XM=new Int32Array(nv.buffer);var fa=new L;function Yn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;fa.copy(t),fa[n]=0,fa.normalize();let c=.5*a/(a+o),h=1-fa.angleTo(i)/l;return Math.sign(fa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Dl=class i extends kn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,v=new L,g=.5/a;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/x)){case 0:v.set(1,0,0),f[_+0]=Yn(v,c,"z","y",r,n),f[_+1]=1-Yn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),f[_+0]=1-Yn(v,c,"z","y",r,n),f[_+1]=1-Yn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),f[_+0]=1-Yn(v,c,"x","z",r,t),f[_+1]=Yn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-Yn(v,c,"x","z",r,t),f[_+1]=1-Yn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-Yn(v,c,"x","y",r,t),f[_+1]=1-Yn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),f[_+0]=Yn(v,c,"x","y",r,t),f[_+1]=1-Yn(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var fe=(i,t,e)=>i<t?t:i>e?e:i,re=(i,t,e)=>i+(t-i)*e,Ze=(i,t,e)=>{let n=fe((e-i)/(t-i),0,1);return n*n*(3-2*n)},gn=(i,t,e,n)=>re(i,t,1-Math.exp(-e*n)),ne=Math.PI*2;function oi(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var pa=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Fl(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return re(re(pa(e,n),pa(e+1,n),a),re(pa(e,n+1),pa(e+1,n+1),a),o)}var li=(i,t,e=4)=>{let n=.5,s=0;for(let r=0;r<e;r++)s+=n*Fl(i,t),i=i*2.03+17,t=t*2.03+9,n*=.5;return s},xn={value:0};function xf(i,t=.12,e=!1){return i.onBeforeCompile=n=>{n.uniforms.uT=xn,n.vertexShader=`uniform float uT;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float ph=ip.x*.13+ip.z*.17;
#else
 float ph=0.;
#endif
 float sw=${e?"smoothstep(1.,7.,position.y)":"position.y"};
 transformed.x+=sw*${t.toFixed(3)}*(sin(uT*1.7+ph+position.y*.3)+.4*sin(uT*4.1+ph*3.+position.x*2.));
 transformed.z+=sw*${(t*.7).toFixed(3)}*cos(uT*1.3+ph*1.4+position.x);`)},i.customProgramCacheKey=()=>"sway"+t+e,i}var ss={paint:new Oi({vertexColors:!0,roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}),matte:new Fe({vertexColors:!0,roughness:.78}),flat:new Fe({vertexColors:!0,roughness:.85,flatShading:!0}),metal:new Fe({vertexColors:!0,roughness:.2,metalness:1}),glow:new vi({vertexColors:!0}),two:new Fe({vertexColors:!0,roughness:.7,side:Oe})},Nl=new Ft,Me=class{constructor(){this.b={}}add(t,e,n="paint",s=[0,0,0],r=[0,0,0],a=[1,1,1],o=null){t.index?t=t.toNonIndexed():t=t.clone(),typeof a=="number"&&(a=[a,a,a]),t.applyMatrix4(new ee().compose(new L(...s),r.isQuaternion?r:new Pe().setFromEuler(new En(...r)),new L(...a)));let l=t.attributes.position.count,c=new Float32Array(l*3);Nl.set(e);let h=n==="glow"?2.2:1;for(let u=0;u<l;u++){let d=h;o&&(d*=o(t.attributes.position.getX(u),t.attributes.position.getY(u),t.attributes.position.getZ(u),t.attributes.normal.getY(u))),c[u*3]=Nl.r*d,c[u*3+1]=Nl.g*d,c[u*3+2]=Nl.b*d}t.setAttribute("color",new Be(c,3));for(let u of Object.keys(t.attributes))["position","normal","color"].includes(u)||t.deleteAttribute(u);return(this.b[n]=this.b[n]||[]).push(t),this}geos(){let t={};for(let e in this.b)t[e]=mf(this.b[e]);return t}mesh(t=!0){let e=new We,n=this.geos();for(let s in n){let r=new le(n[s],ss[s]);r.castShadow=t&&s!=="glow",r.receiveShadow=s!=="glow",e.add(r)}return e}},gf={},ct=(i=18)=>gf[i]||(gf[i]=new si(1,i,Math.round(i*.7))),ue=(i,t,e,n=.08,s=3)=>new Dl(i,t,e,s,Math.min(n,i/2.01,t/2.01,e/2.01)),ie=(i,t,e,n=18,s=!1)=>new nr(i,t,e,n,1,s),Mn=(i,t,e=16)=>new _s(i,t,e),Je=(i,t,e=20,n=ne)=>new Yr(i,t,10,e,n),bi=(i,t,e=12)=>new Ji(i,t,5,e),Fh=(i,t=24)=>new Xr(i.map(e=>new At(e[0],e[1])),t),xe=(i,t,e=14,n=8)=>new Zr(new $i(i.map(s=>new L(...s))),e,t,n);function _f(i,t=2){let e=new Wr(1,t),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),a=n.getY(s),o=n.getZ(s),l=.72+.55*li(r*1.3+i*7+5,o*1.3+a*1.7+i*3+5,3);n.setXYZ(s,r*l,a*l*.8,o*l)}return e.computeVertexNormals(),e}function Hi(i,t,e,n={}){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new zr(s);return r.wrapS=r.wrapT=gs,r.anisotropy=8,n.data||(r.colorSpace=nn),r}function iv(i=256,t=8,e=5){let n=new Uint8Array(i*i*4),s=(r,a,o)=>{let l=Math.floor(r),c=Math.floor(a),h=r-l,u=a-c,d=h*h*(3-2*h),f=u*u*(3-2*u),x=(v,g)=>pa((v%o+o)%o,(g%o+o)%o+o*3);return re(re(x(l,c),x(l+1,c),d),re(x(l,c+1),x(l+1,c+1),d),f)};for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=.5,l=0,c=t;for(let d=0;d<e;d++)l+=o*s(a/i*c,r/i*c,c),c*=2,o*=.55;let h=fe(l/1.05*255,0,255),u=(r*i+a)*4;n[u]=n[u+1]=n[u+2]=h,n[u+3]=255}return n}function Ul(i,t){let e=new Ui(i,t,t);return e.wrapS=e.wrapT=gs,e.magFilter=Xe,e.minFilter=qn,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e}function sv(i,t,e){let n=new Uint8Array(t*t*4),s=(r,a)=>i[((a+t)%t*t+(r+t)%t)*4]/255;for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=(s(a-1,r)-s(a+1,r))*e,l=(s(a,r-1)-s(a,r+1))*e,c=Math.hypot(o,l,1),h=(r*t+a)*4;n[h]=(o/c*.5+.5)*255,n[h+1]=(l/c*.5+.5)*255,n[h+2]=(1/c*.5+.5)*255,n[h+3]=255}return n}var Uh,vf=()=>{if(!Uh){let i=iv(256,8,5);Uh={noise:Ul(i,256),normal:Ul(sv(i,256,5),256)}}return Uh},ma=(i,t,e)=>new Pe().setFromUnitVectors(new L(0,1,0),new L(i,t,e).normalize());var Ol=class{constructor(t){this.def=t,this.hw=t.hw;let e=new $i(t.pts.map(h=>new L(h[0],h[2],h[1])),!0,"centripetal"),n=6e3,s=[];for(let h=0;h<=n;h++)s.push(e.getPoint(h/n));let r=[0];for(let h=1;h<=n;h++)r.push(r[h-1]+Math.hypot(s[h].x-s[h-1].x,s[h].z-s[h-1].z));this.L=r[n];let a=this.n=Math.round(this.L/2);this.ds=this.L/a;let o=()=>new Float32Array(a);Object.assign(this,{px:o(),py:o(),pz:o(),tx:o(),tz:o(),k:o(),ks:o(),bridge:new Uint8Array(a)});let l=0;for(let h=0;h<a;h++){let u=h*this.ds;for(;r[l+1]<u;)l++;let d=(u-r[l])/(r[l+1]-r[l]);this.px[h]=re(s[l].x,s[l+1].x,d),this.py[h]=re(s[l].y,s[l+1].y,d),this.pz[h]=re(s[l].z,s[l+1].z,d)}let c=(h,u)=>{let d=h.slice();for(let f=0;f<a;f++){let x=0;for(let v=-u;v<=u;v++)x+=d[(f+v+a)%a];h[f]=x/(2*u+1)}};c(this.px,3),c(this.pz,3),c(this.py,5);for(let h=0;h<a;h++){let u=(h+1)%a,d=(h-1+a)%a,f=this.px[u]-this.px[d],x=this.pz[u]-this.pz[d],v=Math.hypot(f,x);this.tx[h]=f/v,this.tz[h]=x/v}for(let h=0;h<a;h++){let u=(h+1)%a,d=(h-1+a)%a;this.k[h]=((this.tx[u]-this.tx[d])*-this.tz[h]+(this.tz[u]-this.tz[d])*this.tx[h])/(2*this.ds)}c(this.k,3),this.ks.set(this.k),c(this.ks,8);for(let h=0;h<a;h++)this.bridge[h]=t.water&&t.water(this.px[h],this.pz[h])>.25?1:0;this.ramps=t.ramps.map(([h,u])=>({s:h*this.L,d:u,w:3.4,len:9,h:1.7})),this.terrain()}wrap(t){return(t%this.L+this.L)%this.L}at(t,e){let n=this.wrap(e)/this.ds,s=Math.floor(n)%this.n,r=n-Math.floor(n);return re(t[s],t[(s+1)%this.n],r)}pos(t,e,n={}){let s=this.at(this.tx,t),r=this.at(this.tz,t);return n.x=this.at(this.px,t)-r*e,n.z=this.at(this.pz,t)+s*e,n.tx=s,n.tz=r,n}lim(t){return this.bridge[Math.floor(this.wrap(t)/this.ds)%this.n]?this.hw-.4:this.hw+5.5}ramp(t,e){for(let n of this.ramps){let s=this.wrap(t-n.s);if(s<n.len&&Math.abs(e-n.d)<n.w)return Math.pow(s/n.len,1.35)*n.h}return 0}ground(t,e){let n=this.at(this.py,t),s=Math.abs(e)-this.hw;if(s<.9)return n+(s>0?.08:0)+this.ramp(t,e);let r=this.pos(t,e);return Math.min(n+.05,re(n,this.height(r.x,r.z),fe((s-.9)/.8,0,1)))}near(t,e){let n=1e9,s=0;for(let r=0;r<this.n;r+=3){let a=(this.px[r]-t)**2+(this.pz[r]-e)**2;a<n&&(n=a,s=r)}return[Math.sqrt(n),s]}inside(t,e){let n=!1;for(let s=0,r=this.n-4;s<this.n;r=s,s+=4){let a=this.pz[s],o=this.pz[r];a>e!=o>e&&t<(this.px[r]-this.px[s])*(e-a)/(o-a)+this.px[s]&&(n=!n)}return n}terrain(){let t=1e9,e=-1e9,n=1e9,s=-1e9;for(let f=0;f<this.n;f++)t=Math.min(t,this.px[f]),e=Math.max(e,this.px[f]),n=Math.min(n,this.pz[f]),s=Math.max(s,this.pz[f]);this.cx=(t+e)/2,this.cz=(n+s)/2;let r=this.size=Math.max(e-t,s-n)+320,a=this.G=Math.round(r/3.1);this.cell=r/a,this.ox=this.cx-r/2,this.oz=this.cz-r/2;let o=a+1;this.h=new Float32Array(o*o),this.dist=new Float32Array(o*o);let l=this.hw,c=this.n,{px:h,py:u,pz:d}=this;for(let f=0;f<o;f++)for(let x=0;x<o;x++){let v=this.ox+x*this.cell,g=this.oz+f*this.cell,m=1e9,_=0,T=0;for(let M=0;M<c;M+=3){let I=(h[M]-v)**2+(d[M]-g)**2;I<m&&(m=I);let A=1/((I+4)*(I+4)*(I+4));_+=A,T+=A*u[M]}let w=Math.sqrt(m),b=w<170&&this.inside(v,g),y=this.def.base(v,g,w,b),p=re(T/_-.42,y,Ze(l+7,l+34,w));if(this.def.water){let M=this.def.water(v,g);M>0&&(p=re(p,Math.min(p,-3.2),Ze(0,1,M)))}this.h[f*o+x]=p,this.dist[f*o+x]=b?-w:w}}height(t,e){let n=fe((t-this.ox)/this.cell,0,this.G-.001),s=fe((e-this.oz)/this.cell,0,this.G-.001),r=n|0,a=s|0,o=n-r,l=s-a,c=this.G+1,h=this.h[a*c+r],u=this.h[a*c+r+1],d=this.h[a*c+c+r],f=this.h[a*c+c+r+1];return o+l<1?h+(u-h)*o+(d-h)*l:f+(d-f)*(1-o)+(u-f)*(1-l)}dst(t,e){let n=fe(Math.round((t-this.ox)/this.cell),0,this.G),s=fe(Math.round((e-this.oz)/this.cell),0,this.G);return this.dist[s*(this.G+1)+n]}check(){let t=1e9,e=1e9;for(let n=0;n<this.n;n++){t=Math.min(t,1/Math.abs(this.k[n]));for(let s=n+40;s<this.n;s+=2)this.n-(s-n)>40&&(e=Math.min(e,Math.hypot(this.px[n]-this.px[s],this.pz[n]-this.pz[s])))}return{L:this.L|0,minR:t|0,near:e|0,bridge:this.bridge.reduce((n,s)=>n+s,0)*this.ds|0}}},yf=(i,t,e,n,s,r,a=.35)=>{let o=Math.hypot((i-e)/s,(t-n)/r);return fe((1-o)/a,0,1)},Oh=[48,64],Mf={id:"jungle",name:"Junglebaan",hw:6.8,temple:Oh,fall:[142,239,13,35],pts:[[0,70,5],[0,-10,5],[12,-90,7],[60,-138,12],[128,-134,18],[168,-84,20],[142,-28,14],[98,8,10],[114,62,7],[176,84,5.4],[198,142,4],[148,184,3.6],[76,172,4],[22,142,5]],base:(i,t,e,n)=>{let s=n?4.5+li(i*.02+3,t*.02+8)*7:5+li(i*.016+13,t*.016+2)*12+Ze(46,150,e)*(10+li(i*.02+5,t*.02)*44),r=Math.hypot(i-Oh[0],t-Oh[1]);s=re(5.5,s,Ze(26,38,r));let a=Ze(0,1,fe((i-58)/26,0,1))*Ze(0,1,fe((262-i)/40,0,1));return re(s,35+li(i*.05,t*.05)*7,Ze(233,243,t+li(i*.07,3)*9-4)*a)},water:(i,t)=>Math.max(yf(i,t,132,208,76,48)*(t<241?1:0),yf(i,t,44,9,23,17)),ramps:[[.262,0],[.415,1.5]],pads:[[.055,-2.2],[.345,2.5],[.6,0],[.905,2]],boxes:[.15,.385,.64,.93],log:[.105,.14],arches:[.215,.235,.452,.472]};var be=i=>new Ft(i),Hl={dag:{name:"Ochtend",top:"#1f86d8",mid:"#6cc4ee",hor:"#d3eddb",sun:"#fff1cc",sunI:3.9,dir:[-.78,.6,-.2],hemiS:"#bfe6ff",hemiG:"#5f7a35",hemiI:.75,env:.75,fog:"#bfe3d4",fogD:.0031,cloud:"#ffffff",cloudD:"#a9c9dc",cov:.5,water:"#0f8f8c",deep:"#05484f",exp:1,bloom:.35,rays:.5,sat:1.14},avond:{name:"Zonsondergang",top:"#37407f",mid:"#e07a5f",hor:"#ffcf8f",sun:"#ffdcb0",sunI:4,dir:[-.72,.34,-.6],hemiS:"#ffe0cc",hemiG:"#6a6a3a",hemiI:1,env:.95,fog:"#f2bf92",fogD:.0034,cloud:"#ffd0a0",cloudD:"#a8567a",cov:.56,water:"#3a7f86",deep:"#16303f",exp:1.1,bloom:.55,rays:.6,sat:1},nacht:{name:"Vuurvliegnacht",top:"#050d2c",mid:"#12315f",hor:"#2b6a7c",sun:"#9cc4ff",sunI:3,dir:[-.5,.55,-.66],hemiS:"#4f7fc0",hemiG:"#16303a",hemiI:1.5,env:1.3,fog:"#1b4a5c",fogD:.0042,cloud:"#3f6790",cloudD:"#0d1f40",cov:.42,water:"#0b4a5e",deep:"#041a2c",exp:1.45,bloom:.9,rays:0,sat:1.12,night:1}},rv=`float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.07+3.1;a*=.5;}return s;}`;function Bh(i,t,e){let n=new L(...t.dir).normalize(),s=new le(new si(50,48,32),new Re({side:rn,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:be(t.top)},b:{value:be(t.mid)},c:{value:be(t.hor)},s:{value:be(t.sun)},d:{value:n},w:{value:be(t.cloud)},e:{value:be(t.cloudD)},cov:{value:t.cov},nt:{value:t.night?1:0},gr:{value:be(t.hemiG).multiplyScalar(.5)},disc:{value:e?1:.25}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b,c,s,d,w,e,gr;uniform float cov,nt,disc;${rv}
  void main(){vec3 v=normalize(p);float y=v.y;vec3 col=mix(c,b,smoothstep(0.,.28,y));col=mix(col,a,smoothstep(.16,.8,y));float q=max(dot(v,d),0.);
  col+=s*(pow(q,6.)*.16+pow(q,60.)*.35)*(1.-nt*.6);
  if(nt>.5){vec3 g=floor(v*190.);float st=step(.9972,h(g))*smoothstep(.05,.35,y);col+=st*vec3(.8,.9,1.)*(.4+h(g+3.)*1.6);}
  if(y>.005){vec2 u=v.xz/(y+.16);float f=fb(vec3(u*1.15,1.7)),f2=fb(vec3(u*1.15+d.xz*.16,1.7));float k=smoothstep(1.-cov-.06,1.-cov+.2,f+.04);float lit=clamp(.55+(f-f2)*3.2,0.,1.);
   vec3 cc=mix(e,w,lit)+s*pow(q,10.)*.5*(1.-k*.6)*(1.-nt);col=mix(col,cc,k*.92*smoothstep(.0,.16,y));}
  float r=nt>.5?.9986:.9993;col+=s*smoothstep(r,r+.0004,q)*(nt>.5?1.6:14.)*disc;
  col=mix(col,gr,smoothstep(0.,-.12,y));gl_FragColor=vec4(col,1.);}`})),r=new Li;r.add(s);let a=new ws(e?1024:128,{type:pn,generateMipmaps:!0,minFilter:qn});return new ts(.1,100,a).update(i,r),s.geometry.dispose(),s.material.dispose(),a}function av(){let t=document.createElement("canvas");t.width=512*4,t.height=512*2;let e=t.getContext("2d"),n=oi(5),s=(h,u,d,f,x,v,g,m=1)=>{e.save(),e.translate(h,u),e.rotate(x);let _=e.createLinearGradient(0,-f,0,f);if(_.addColorStop(0,v),_.addColorStop(.5,g),_.addColorStop(.52,v),_.addColorStop(1,g),e.fillStyle=_,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(d*.25,-f*1.25,d*.75,-f,d,0),e.bezierCurveTo(d*.75,f,d*.25,f*1.25,0,0),e.fill(),m){e.strokeStyle="rgba(255,255,235,.35)",e.lineWidth=Math.max(1,f*.07),e.beginPath(),e.moveTo(0,0),e.lineTo(d*.95,0);for(let T=1;T<7;T++){let w=T/7.5*d,b=f*.62*Math.sin(T/7.5*Math.PI);e.moveTo(w,0),e.lineTo(w+d*.1,-b),e.moveTo(w,0),e.lineTo(w+d*.1,b)}e.stroke()}e.restore()},r=h=>`hsl(0,0%,${h}%)`,a=(h,u)=>{e.save(),e.translate(h%4*512,(h>>2)*512),e.beginPath(),e.rect(2,2,508,508),e.clip(),u(),e.restore()};a(0,()=>{for(let h=0;h<64;h++){let u=1-h/64,d=n()*ne,f=u*512*.34,x=60+34*(1-u)+n()*8-8;s(512/2+Math.cos(d)*f*.9,512/2+Math.sin(d)*f*.9,512*(.15+n()*.05),512*.042,d+(n()-.5)*1.1,r(x),r(x-15),0)}}),a(1,()=>{e.strokeStyle=r(55),e.lineWidth=9,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.95,512/2),e.stroke();for(let h=0;h<27;h++){let u=h/27,d=512*(.05+u*.9),f=512*.45*Math.pow(Math.sin(Math.PI*(.12+u*.86)),.7)*(1-u*.25);for(let x of[-1,1])s(d,512/2,f,512*.02,x*(1.2-u*.5),r(92-n()*12),r(74),0)}}),a(2,()=>{s(0,512/2,512*.99,512*.36,0,r(93),r(76))}),a(3,()=>{for(let h=0;h<34;h++){let u=512*(.2+n()*.6),d=u+(u-512/2)*(.5+n()*.6),f=512*(.45+n()*.5),x=e.createLinearGradient(0,512,0,512-f);x.addColorStop(0,r(42)),x.addColorStop(1,r(96)),e.fillStyle=x,e.beginPath(),e.moveTo(u-9,512),e.quadraticCurveTo(u-3,512-f*.6,d,512-f),e.quadraticCurveTo(u+9,512-f*.5,u+10,512),e.fill()}}),a(4,()=>{e.fillStyle=r(86),e.beginPath(),e.moveTo(6,512/2),e.bezierCurveTo(512*.02,512*.02,512*.55,-512*.02,512*.97,512/2),e.bezierCurveTo(512*.55,512*1.02,512*.02,512*.98,6,512/2),e.fill(),e.globalCompositeOperation="destination-out";for(let h of[-1,1])for(let u=0;u<6;u++){let d=512*(.16+u*.125);e.beginPath(),e.moveTo(d+512*.03,512/2+h*512*.1),e.quadraticCurveTo(d+512*.11,512/2+h*512*.3,d+512*.2,512/2+h*512*.55),e.lineTo(d+512*.25,512/2+h*512*.55),e.quadraticCurveTo(d+512*.13,512/2+h*512*.28,d+512*.03,512/2+h*512*.1),e.fill()}e.globalCompositeOperation="source-over",e.strokeStyle="rgba(255,255,240,.5)",e.lineWidth=8,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.9,512/2),e.stroke(),e.lineWidth=3,e.beginPath();for(let h of[-1,1])for(let u=0;u<6;u++){let d=512*(.1+u*.125);e.moveTo(d,512/2),e.quadraticCurveTo(d+512*.06,512/2+h*512*.2,d+512*.13,512/2+h*512*.34)}e.stroke()}),a(5,()=>{for(let h=0;h<2;h++)for(let u=0;u<5;u++)s(512/2,512/2,512*(.46-h*.14),512*(.15-h*.04),u/5*ne+h*.6-.3,r(97),r(80+h*8));e.fillStyle="#ffd23c",e.beginPath(),e.arc(512/2,512/2,512*.075,0,ne),e.fill()}),a(6,()=>{e.strokeStyle=r(45),e.lineWidth=10,e.beginPath(),e.moveTo(0,512/2);for(let h=0;h<=20;h++)e.lineTo(h*512/20,512/2+Math.sin(h*1.1)*10);e.stroke();for(let h=0;h<26;h++)s(h/26*512,512/2,512*.14,512*.045,(h%2?1:-1)*(.8+n()*.6),r(90-n()*14),r(68),0)}),a(7,()=>{e.strokeStyle=r(80),e.lineWidth=12,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.97,512/2),e.stroke();for(let h=0;h<46;h++){let u=h/46,d=512*(.03+u*.94),f=512*.5*Math.pow(Math.sin(Math.PI*(.16+u*.8)),.6);for(let x of[-1,1])s(d,512/2,f,512*.013,x*(1.15-u*.6)+(n()-.5)*.08,r(95-n()*14),r(72),0)}});let o=e.getImageData(0,0,t.width,t.height),l=o.data;for(let h=0;h<l.length;h+=4)l[h+3]<8&&(l[h]=l[h+1]=l[h+2]=190,l[h+3]=0);let c=new Ui(new Uint8Array(l.buffer),t.width,t.height);return c.colorSpace=nn,c.magFilter=Xe,c.minFilter=qn,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}var ci=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}strip(t,e,n,s,r={}){let a=this.p.length/3,o=n%4/4,l=(n>>2)/2,c=be(s),h=t.length,u=.004;return t.forEach((d,f)=>{let x=f/(h-1),v=r.side,g=r.nor?r.nor(d,x):[0,1,0];for(let m of[-1,1]){let _=e*(r.wf?r.wf(x):1)/2,T=(r.fold||0)*_,w=d[0]+v[0]*m*_,b=d[1]+v[1]*m*_-T,y=d[2]+v[2]*m*_;this.p.push(w,b,y),this.n.push(...g),this.u.push(o+u+x*(.25-2*u),l+2*u+(m*.5+.5)*(.5-4*u));let p=r.sh?r.sh(x,b):1;this.c.push(c.r*p,c.g*p,c.b*p)}f&&this.i.push(a+f*2-2,a+f*2-1,a+f*2,a+f*2-1,a+f*2+1,a+f*2)}),this}geo(){let t=new ye,e=(n,s,r)=>t.setAttribute(n,new Vt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("uv",this.u,2),e("color",this.c,3),t.setIndex(this.i),t}};function ga(i,t,e,n,s,r,a,o,l,c){let h=be(l);for(let u=0;u<a;u++){let d=1-2*(u+.5)/a*.86,f=u*2.39996+o(),x=Math.sqrt(Math.max(0,1-d*d)),v=[Math.cos(f)*x,d,Math.sin(f)*x],g=.74+o()*.26,m=[t+v[0]*s*g,e+v[1]*r*g,n+v[2]*s*g],_=new L(...v).addScaledVector(new L(o()-.5,o()-.5,o()-.5),1.1).normalize(),T=new L(o()-.5,o()-.5,o()-.5).cross(_).normalize(),w=_.clone().cross(T),b=c*(.8+o()*.5),y=.42+.58*Ze(-1,.9,d)+(o()-.5)*.16,p=h.clone().offsetHSL((o()-.5)*.035,0,(o()-.5)*.03),M=new L(v[0],v[1]+.45,v[2]).normalize().toArray();i.strip([[m[0]-T.x*b/2,m[1]-T.y*b/2,m[2]-T.z*b/2],[m[0]+T.x*b/2,m[1]+T.y*b/2,m[2]+T.z*b/2]],b,0,p,{side:w.toArray(),nor:()=>M,sh:()=>y})}}var Bl=(i,t,e,n,s=0,r=5,a=0)=>{let o=[];for(let l=0;l<=r;l++){let c=l/r;o.push([Math.cos(i)*(a+t*c*(1-.18*c)),s+e*Math.sin(c*1.7)-n*c*c,Math.sin(i)*(a+t*c*(1-.18*c))])}return o},zl=i=>(t,e)=>{let n=[Math.cos(i)*(.2+e*.5),1,Math.sin(i)*(.2+e*.5)],s=Math.hypot(...n);return n.map(r=>r/s)};function ov(){let i=oi(11),t={},e=(s,r,a,o=0)=>{let l=new Me,c=oi(a);l.add(xe([[0,-1,0],[o*.1,s*.35,.2],[o*.5,s*.7,-.2],[o,s,0]],r,10,9),"#8a7156","bark",[0,0,0],[0,0,0],1,(h,u)=>.55+.5*Ze(0,s,u));for(let h=0;h<6;h++){let u=h/6*ne+c();l.add(xe([[Math.cos(u)*r*.5,2.7,Math.sin(u)*r*.5],[Math.cos(u)*r*1.5,.9,Math.sin(u)*r*1.5],[Math.cos(u)*r*3.1,-.5,Math.sin(u)*r*3.1]],r*.42,6,6),"#7c654c","bark",[0,0,0],[0,0,0],1,(d,f)=>.5+.3*Ze(0,3,f))}for(let h=0;h<4;h++){let u=h/4*ne+c()*1.5,d=s*(.66+c()*.2);l.add(xe([[o*.5,d,0],[o*.6+Math.cos(u)*1.9,d+1.7,Math.sin(u)*1.9],[o+Math.cos(u)*3.4,d+2.5,Math.sin(u)*3.4]],r*.34,5,6),"#7c654c","bark")}return l.geos().bark};for(let s=0;s<3;s++){let r=[12,15.5,10][s],a=[1,-1.2,.6][s],o=new ci,l=["#4f9a34","#3b8a3f","#6fae37"][s];ga(o,a,r+1,0,4.1,2.7,44,i,l,3);for(let c=0;c<5;c++){let h=c/5*ne+s;ga(o,a+Math.cos(h)*3.6,r-.7+i()*1.6,Math.sin(h)*3.6,2.7,1.9,19,i,l,2.6)}for(let c=0;c<7;c++){let h=i()*ne,u=2+i()*3.6,d=a+Math.cos(h)*u,f=Math.sin(h)*u,x=3+i()*5;o.strip([0,1,2,3].map(v=>[d+Math.sin(v)*.15,r-.5-x*v/3,f]),.75,6,"#5f9b3c",{side:[Math.cos(h+1.5),0,Math.sin(h+1.5)],nor:()=>[Math.cos(h)*.8,.6,Math.sin(h)*.8],sh:()=>.75})}t["boom"+s]=[["bark",e(r,[.62,.8,.5][s],s+3,a)],["leaf",o.geo()]]}for(let s=0;s<2;s++){let r=[8.5,11][s],a=new Me,o=new ci,l=[1.6,-1.9][s];a.add(xe([[0,-.6,0],[l*.15,r*.4,0],[l*.55,r*.75,0],[l,r,0]],.27,12,8),"#a58a66","bark",[0,0,0],[0,0,0],1,(c,h)=>(.7+.3*Ze(0,r,h))*(Math.sin(h*9)>.5?.72:1));for(let c=0;c<4;c++)a.add(ct(8),"#8a5a2c","bark",[l+Math.cos(c*1.6)*.36,r-.35,Math.sin(c*1.6)*.36],[0,0,0],.26);for(let c=0;c<13;c++){let h=c/13*ne+c%2*.1,u=c%2;o.strip(Bl(h,4.6+i(),u?2.3:1.1,u?3.1:4.1,r,6).map(d=>[d[0]+l,d[1],d[2]]),2.5,7,c%3?"#63a83a":"#83bd46",{side:[-Math.sin(h),0,Math.cos(h)],nor:zl(h),fold:.25,sh:d=>.62+d*.45})}t["palm"+s]=[["bark",a.geos().bark],["leaf",o.geo()]]}let n=new ci;for(let s=0;s<11;s++){let r=s/11*ne+i()*.3;n.strip(Bl(r,1.9+i()*.6,1.5,.9,0,5),.95,1,s%2?"#5aa83c":"#3f9138",{side:[-Math.sin(r),0,Math.cos(r)],nor:zl(r),fold:.18,sh:a=>.4+a*.7})}t.varen=[["leaf",n.geo()]],n=new ci;for(let s=0;s<9;s++){let r=s/9*ne+i()*.4;n.strip(Bl(r,2.2+i()*.9,2.7+i()*.6,1.1,0,6),1.05,2,s%3?"#55ad3f":"#8cc63f",{side:[-Math.sin(r),0,Math.cos(r)],nor:zl(r),fold:.3,sh:a=>.38+a*.7})}t.blad=[["leaf",n.geo()]],n=new ci;for(let s=0;s<8;s++){let r=s/8*ne+i()*.5,a=.7+i()*1.1,o=Bl(r,1.5,a,.35,0,3,.3);n.strip([o[1],o[2],o[3]].map((l,c)=>[l[0]*(1+c*.25),l[1],l[2]*(1+c*.25)]),1.5,4,s%2?"#2f9a55":"#46ab4c",{side:[-Math.sin(r),0,Math.cos(r)],nor:zl(r),fold:.12,sh:l=>.55+l*.5})}t.gaten=[["leaf",n.geo()]],n=new ci,ga(n,0,.8,0,1.5,1.1,26,i,"#4c9a3a",1.5),t.struik=[["leaf",n.geo()]],n=new ci,ga(n,0,.7,0,1.3,1,20,i,"#3f8f3a",1.35);for(let s=0;s<11;s++){let r=s*2.4,a=.35+.65*(s*.37%1),o=Math.sqrt(1-a*a*.7),l=Math.cos(r)*1.5*o,c=Math.sin(r)*1.5*o,h=.7+a*1.15,u=.34;n.strip([[l-Math.sin(r)*u,h,c+Math.cos(r)*u],[l+Math.sin(r)*u,h,c-Math.cos(r)*u]],u*2,5,"#ffffff",{side:[-Math.cos(r)*.6,.8,-Math.sin(r)*.6],nor:()=>[Math.cos(r)*.6,.7,Math.sin(r)*.6],sh:()=>1.15})}t.bloem=[["leaf",n.geo()]],n=new ci;for(let s=0;s<3;s++){let r=s/3*Math.PI,a=.55,o=n.p.length/3;for(let[l,c]of[[-a,0],[a,0],[-a,.72],[a,.72]]){n.p.push(Math.cos(r)*l,c-.04,Math.sin(r)*l),n.n.push(0,1,0);let h=be("#6bb040"),u=c?1.1:.45;n.c.push(h.r*u,h.g*u,h.b*u),n.u.push(.75+.004+(l/a*.5+.5)*.242,c?.01:.49)}n.i.push(o,o+1,o+2,o+1,o+3,o+2)}return t.gras=[["leaf",n.geo()]],n=new ci,ga(n,0,0,0,6.5,4.6,40,i,"#3f8a37",6.2),t.ver=[["leaf",n.geo()]],t}function Ef(i,t,e){let n=new We,s=t,r=oi(77),a=vf(),o=[],l=[],c=new L(...s.dir).normalize(),h=C=>{C.vertexShader=`varying vec3 vW;varying vec3 vWN;
`+C.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vW=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);`),C.fragmentShader=`varying vec3 vW;varying vec3 vWN;uniform sampler2D uN;
`+C.fragmentShader,C.uniforms.uN={value:a.noise}},u=av(),d=xf(new Fe({map:u,vertexColors:!0,side:Oe,alphaTest:.42,roughness:.62,envMapIntensity:.8}),.035,!1);d.alphaToCoverage=!0;let f=d.onBeforeCompile;d.onBeforeCompile=C=>{f(C),C.uniforms.uSun={value:c},C.uniforms.uSC={value:be(s.sun).multiplyScalar(s.sunI*.075)},C.fragmentShader=`uniform vec3 uSun,uSC;
`+C.fragmentShader.replace("#include <normal_fragment_begin>",Jt.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - 1\.0/,"1.0")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  {vec3 vs=normalize((viewMatrix*vec4(uSun,0.)).xyz);float bk=pow(max(dot(normalize(vViewPosition),-vs),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*uSC*(.35+bk*3.2);}`)},d.customProgramCacheKey=()=>"leaf";let x=new Fe({vertexColors:!0,roughness:.95});x.onBeforeCompile=C=>{h(C),C.fragmentShader=C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float bn=texture2D(uN,vec2((vW.x+vW.z)*.42,vW.y*.07)).r;float ms=smoothstep(.42,.62,texture2D(uN,vW.xz*.05+vW.y*.06).r+max(vWN.y,0.)*.35);diffuseColor.rgb*=.5+bn*.95;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.19,.035)*(.5+bn),ms*.75);`)},x.customProgramCacheKey=()=>"bark";let v=new Fe({vertexColors:!0,roughness:.9});v.onBeforeCompile=C=>{h(C),C.fragmentShader=C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec3 an=abs(vWN);vec2 su=an.y>.7?vW.xz:(an.x>an.z?vW.zy:vW.xy);vec2 gq=su/vec2(2.3,1.15);gq.x+=step(1.,mod(gq.y,2.))*.5;vec2 gf=abs(fract(gq)-.5);float jt=smoothstep(.5,.455,gf.x)*smoothstep(.5,.42,gf.y);
  float n1=texture2D(uN,su*.11).r,n2=texture2D(uN,su*.5).r,id=fract(sin(dot(floor(gq),vec2(12.9,78.2)))*437.5);diffuseColor.rgb*=(.62+.5*n2)*(.84+id*.3)*mix(.42,1.,jt);
  float ms=smoothstep(.40,.66,n1*.9+max(vWN.y,0.)*.34+(1.-jt)*.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.20,.035)*(.55+n2*.9),ms*.85);`)},v.customProgramCacheKey=()=>"stone";let g={leaf:d,bark:x,stone:v,matte:ss.matte,glow:ss.glow,paint:ss.paint,metal:ss.metal,flat:ss.flat},m={},_=(C,O,P,V,H=1,Y=0,J=null,j=1)=>(m[C]=m[C]||[]).push([O,P,V,H,Y,J,j]),T=(C,O,P={})=>{let V={},H=P.cell||95;for(let B of m[C]||[]){let q=Math.floor(B[0]/H)+"_"+Math.floor(B[2]/H);(V[q]=V[q]||[]).push(B)}let Y=new ee,J=new Pe,j=new L(0,1,0),nt=new Ft;for(let B of Object.values(V))for(let[q,k]of O){let N=new Vn(k,g[q],B.length);B.forEach((F,it)=>{Y.compose(new L(F[0],F[1],F[2]),J.setFromAxisAngle(j,F[4]),new L(F[3],F[3]*F[6],F[3])),N.setMatrixAt(it,Y),(q!=="bark"||P.tint)&&N.setColorAt(it,nt.set(F[5]||"#fff"))}),N.castShadow=P.cast!==!1,N.receiveShadow=P.recv!==!1,N.computeBoundingSphere(),n.add(N)}},w=(C,O)=>{let P=i.pos(C,O);return P.y=i.height(P.x,P.z),P};{let C=i.G+1,O=new Float32Array(C*C*3),P=new Float32Array(C*C*3),V=[],H=be("#4f8a2c"),Y=be("#7fae3c"),J=be("#8b5f38"),j=be("#2f6128"),nt=be("#8f8a78"),B=be("#d8bf86"),q=new Ft,k=(ot,et)=>i.h[fe(et,0,C-1)*C+fe(ot,0,C-1)];for(let ot=0;ot<C;ot++)for(let et=0;et<C;et++){let mt=ot*C+et,Nt=i.ox+et*i.cell,wt=i.oz+ot*i.cell,jt=i.h[mt];O[mt*3]=Nt,O[mt*3+1]=jt,O[mt*3+2]=wt;let Zt=Math.abs(i.dist[mt]),Ne=Math.hypot(k(et+1,ot)-k(et-1,ot),k(et,ot+1)-k(et,ot-1))/(2*i.cell);q.copy(H).lerp(Y,li(Nt*.05,wt*.05,3)*1.1),q.lerp(j,Ze(20,60,Zt)*.55),q.lerp(J,.85*(1-Ze(i.hw+.5,i.hw+3.6+Fl(Nt*.2,wt*.2)*3,Zt))),q.lerp(nt,Ze(.75,1.35,Ne)),q.lerp(B,1-Ze(.5,1.9,jt)),jt<0&&q.multiplyScalar(re(1,.35,Ze(0,-3,jt))),P[mt*3]=q.r,P[mt*3+1]=q.g,P[mt*3+2]=q.b,et<C-1&&ot<C-1&&V.push(mt,mt+C,mt+1,mt+1,mt+C,mt+C+1)}let N=new ye;N.setAttribute("position",new Be(O,3)),N.setAttribute("color",new Be(P,3)),N.setIndex(V),N.computeVertexNormals();let F=new Fe({vertexColors:!0,roughness:.97,envMapIntensity:.7});F.onBeforeCompile=ot=>{h(ot),ot.fragmentShader=ot.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float st=smoothstep(.75,.5,vWN.y);float la=texture2D(uN,vec2((vW.x+vW.z)*.004,vW.y*.075)).r;float vi=smoothstep(.5,.62,texture2D(uN,vec2((vW.x+vW.z)*.05,vW.y*.012)).r)*st;vec2 cu=vec2(vW.x*.7+vW.z*.7,vW.y);float na=texture2D(uN,vW.xz*.021).r,nb=mix(texture2D(uN,vW.xz*.17).r,texture2D(uN,cu*vec2(.05,.11)).r,st),nc=mix(texture2D(uN,vW.xz*.9).r,texture2D(uN,cu*.35).r,st);
   diffuseColor.rgb*=(.55+nb*.8)*(.62+nc*.72)*(.8+na*.42);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,1.08,.6),smoothstep(.5,.75,na)*(1.-st)*.6);diffuseColor.rgb*=mix(1.,.45+la*1.05,st);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.17,.03)*(.5+nc),vi*.9);`)};let it=new le(N,F);it.receiveShadow=!0,n.add(it)}{let C=Hi(1024,1024,(N,F,it)=>{let ot=oi(3);N.fillStyle="#b67a4c",N.fillRect(0,0,F,it);for(let Nt=0;Nt<5200;Nt++){let wt=ot()*F,jt=ot()*it,Zt=1+ot()*ot()*16;N.fillStyle=`rgba(${ot()>.5?"90,48,24":"226,172,118"},${.05+ot()*.1})`;for(let Ne of[-it,0,it])N.beginPath(),N.ellipse(wt,jt+Ne,Zt*.8,Zt*1.6,0,0,ne),N.fill()}for(let Nt of[.31,.43,.57,.69]){let wt=N.createLinearGradient((Nt-.045)*F,0,(Nt+.045)*F,0);wt.addColorStop(0,"rgba(84,44,24,0)"),wt.addColorStop(.5,"rgba(84,44,24,.34)"),wt.addColorStop(1,"rgba(84,44,24,0)"),N.fillStyle=wt,N.fillRect((Nt-.045)*F,0,.09*F,it)}for(let Nt=0;Nt<420;Nt++){let wt=ot()*F,jt=ot()*it,Zt=1.5+ot()*3.5;N.fillStyle=`rgba(${ot()>.4?"235,205,165":"110,74,48"},.55)`,N.beginPath(),N.arc(wt,jt,Zt,0,ne),N.fill(),N.fillStyle="rgba(50,24,12,.25)",N.beginPath(),N.arc(wt+1.5,jt+2,Zt,0,ne),N.fill(),N.fillStyle="rgba(236,208,170,.6)",N.beginPath(),N.arc(wt,jt,Zt*.8,0,ne),N.fill()}let et=F*.068,mt=16;for(let Nt of[0,1])for(let wt=0;wt<mt;wt++){let jt=wt*it/mt,Zt=Nt?F-et:0;N.fillStyle="#5a3a22",N.fillRect(Zt,jt,et,it/mt),N.fillStyle=wt%2?"#f6ead0":"#12a391",N.beginPath(),N.roundRect(Zt+4,jt+4,et-8,it/mt-8,12),N.fill(),N.fillStyle="rgba(255,255,255,.28)",N.beginPath(),N.roundRect(Zt+8,jt+7,et-20,9,5),N.fill(),N.fillStyle="rgba(0,0,0,.16)",N.beginPath(),N.roundRect(Zt+6,jt+it/mt-15,et-12,9,5),N.fill()}for(let Nt of[0,1]){let wt=N.createLinearGradient(Nt?F-et:et,0,Nt?F-et*1.9:et*1.9,0);wt.addColorStop(0,"rgba(50,26,12,.5)"),wt.addColorStop(1,"rgba(50,26,12,0)"),N.fillStyle=wt,N.fillRect(Nt?F-et*1.9:et,0,et*.9,it)}}),O=[[-2,-1.3,0],[-1.05,0,0],[-.9,.17,.01],[-.12,.15,.066],[0,.02,.072],[2.6,.045,.25],[null,.06,.5]],P=[];for(let[N,F,it]of O)P.push(N===null?[0,F,.5]:[-i.hw+N,F,it]);for(let N=O.length-2;N>=0;N--)P.push([-P[N][0],P[N][1],1-P[N][2]]);let V=[],H=[],Y=[],J=i.n,j=P.length,nt=Math.round(i.L/15);for(let N=0;N<=J;N++){let F=i.pos(N*i.ds,0),it=i.py[N%J];for(let[ot,et,mt]of P)V.push(F.x-F.tz*ot,it+et,F.z+F.tx*ot),H.push(mt,N/J*nt);if(N<J&&!i.bridge[N])for(let ot=0;ot<j-1;ot++){let et=N*j+ot;Y.push(et,et+1,et+j,et+1,et+j+1,et+j)}}let B=new ye;B.setAttribute("position",new Vt(V,3)),B.setAttribute("uv",new Vt(H,2)),B.setIndex(Y),B.computeVertexNormals();let q=a.normal.clone();q.repeat.set(4,nt*4),q.needsUpdate=!0;let k=new le(B,new Fe({map:C,normalMap:q,normalScale:new At(.7,.7),roughness:.86,side:Oe}));k.receiveShadow=!0,n.add(k)}{let C=new Me,O=new Me,P=[],V=oi(9),H=["#a8774a","#96683f","#b58553","#8b5f3a"];for(let J=0;J<i.n;J++)if(i.bridge[J]){P.push(J);for(let j=0;j<2;j++){let nt=(J+j*.5)*i.ds,B=i.pos(nt,0),q=i.at(i.py,nt),k=Math.atan2(B.tx,B.tz);O.add(ue(i.hw*2+1.3,.2,.92,.04,1),H[V()*4|0],"matte",[B.x,q-.06+V()*.03,B.z],[0,k+(V()-.5)*.025,0],1,(N,F,it,ot)=>.75+ot*.25)}}let Y=[];for(let J of P){if(J%3)continue;let j=J*i.ds,nt=i.py[J],B=i.pos(j,0),q=Math.atan2(B.tx,B.tz);C.add(ie(.2,.24,i.hw*2+1.4,8),"#6e4a2c","matte",[B.x,nt-.32,B.z],[0,q,Math.PI/2]);for(let k of[-1,1]){let N=i.pos(j,k*(i.hw+.45)),F=Math.min(i.height(N.x,N.z),nt)-1,it=nt+1.25-F;C.add(ie(.17,.22,it,8),"#7b5433","matte",[N.x,F+it/2,N.z]),C.add(Mn(.3,.28,8),"#12a391","matte",[N.x,nt+1.38,N.z]),Y.push([k,J,N.x,nt,N.z]),J%9===0&&(C.add(ue(.36,.44,.36,.06,1),s.night?"#ffb648":"#ffd98a",s.night?"glow":"paint",[N.x,nt+1.75,N.z]),C.add(Mn(.36,.26,6),"#5a3a22","matte",[N.x,nt+2.1,N.z]))}}for(let J of[-1,1]){let j=Y.filter(nt=>nt[0]===J);for(let nt=0;nt<j.length-1;nt++){if(j[nt+1][1]-j[nt][1]>4)continue;let B=j[nt],q=j[nt+1];for(let k of[1.05,.55])C.add(xe([0,.25,.5,.75,1].map(N=>[re(B[2],q[2],N),re(B[3],q[3],N)+k-Math.sin(N*Math.PI)*.22,re(B[4],q[4],N)]),.055,6,5),"#e0c184","matte")}}n.add(C.mesh(),O.mesh())}{let C=i.G+1,O=new Uint8Array(C*C*4);for(let J=0;J<C*C;J++)O[J*4]=fe(-i.h[J]/5*255,0,255),O[J*4+3]=255;let P=Ul(O,C);P.wrapS=P.wrapT=Ln;let V=new Fe({color:"#fff",roughness:.07,metalness:0,transparent:!0,envMapIntensity:1.5,normalMap:a.normal,normalScale:new At(.35,.35)}),H=i.def.fall;V.onBeforeCompile=J=>{J.uniforms.uT=xn,J.uniforms.uD={value:P},J.uniforms.uO={value:new ve(i.ox,i.oz,i.size,0)},J.uniforms.uA={value:be(s.water)},J.uniforms.uB={value:be(s.deep)},J.uniforms.uF={value:new L(...H.slice(0,3))},J.uniforms.uN={value:a.noise},J.vertexShader=`varying vec3 vW;
`+J.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),J.fragmentShader=`varying vec3 vW;uniform float uT;uniform sampler2D uD,uN;uniform vec4 uO;uniform vec3 uA,uB,uF;
`+J.fragmentShader.replace("#include <normal_fragment_maps>","vec3 w1=texture2D(normalMap,vW.xz*.045+uT*vec2(.012,.018)).xyz*2.-1.,w2=texture2D(normalMap,vW.zx*.11+uT*vec2(-.02,.013)).xyz*2.-1.;vec3 wv=normalize(vec3((w1.xy+w2.xy)*.2,1.)).xzy;normal=normalize((viewMatrix*vec4(wv,0.)).xyz);").replace("#include <color_fragment>",`float dp=texture2D(uD,(vW.xz-uO.xy)/uO.z).r*5.;vec2 wb=(texture2D(uN,vW.xz*.05+uT*.015).rg-.5);float fn=texture2D(uN,vW.xz*.16+wb*.5+uT*vec2(.02,-.015)).r;
    float cau=pow(1.-abs(texture2D(uN,vW.xz*.09+wb+uT*.02).r-.5)*2.,9.);diffuseColor.rgb=mix(uA*1.5+vec3(.05,.07,.04),uB,smoothstep(.2,3.4,dp));diffuseColor.rgb+=cau*.16*(1.-smoothstep(.3,3.,dp));
    float sh=smoothstep(.55+.25*sin(uT*.9+vW.x*.2),.0,dp-fn*.35);float fd=length((vW.xz-uF.xy)*vec2(.62,1.));float ff=smoothstep(17.,2.,fd+fn*13.-3.)+smoothstep(.55,.9,sin(fd*.9-uT*3.2)*.5+.5)*smoothstep(30.,8.,fd)*smoothstep(.35,.6,fn)*.6;
    float fo=clamp(sh*.85+ff,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),fo);diffuseColor.a=mix(smoothstep(-.02,.9,dp)*.5+.44,1.,max(fo,smoothstep(.8,2.6,dp)));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.8,fo);")};let Y=new le(new je(i.size*.98,i.size*.98).rotateX(-Math.PI/2),V);Y.position.set(i.cx,0,i.cz),Y.receiveShadow=!0,Y.renderOrder=1,n.add(Y)}{let[C,O,P,V]=i.def.fall,H=new je(P*2,1,24,30),Y=H.attributes.position,J=H.attributes.uv;for(let F=0;F<Y.count;F++){let it=1-J.getY(F),ot=Y.getX(F),et=Math.sqrt(it);Y.setXYZ(F,ot*(1+it*.12)+Math.sin(ot*.9)*.3,re(V+2.2,-.4,Math.max(0,it*1.1-.1)),it<.1?re(9,1,it/.1):-et*6-Math.cos(ot*.55)*1.1+1.5)}H.computeVertexNormals();let j=new Re({transparent:!0,side:Oe,depthWrite:!1,fog:!1,uniforms:{uT:xn,uN:{value:a.noise},a:{value:be(s.water).lerp(be("#dff6f5"),s.night?.25:.45)},l:{value:s.night?.42:1},su:{value:be(s.sun)}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uT,l;uniform sampler2D uN;uniform vec3 a,su;void main(){float t=1.-v.y;float y=sqrt(t+.02)*2.2-uT*.62;float n=texture2D(uN,vec2(v.x*2.6,y*.34)).r,k=texture2D(uN,vec2(v.x*6.,y*.55+.3)).r,q=texture2D(uN,vec2(v.x*1.1,y*.12)).r;
   float f=smoothstep(.34,.72,n*.55+k*.5+t*.16);vec3 c=mix(a*.62,mix(vec3(1.),su,.18),f);float e=smoothstep(0.,.09,v.x+n*.07-.04)*smoothstep(0.,.09,1.-v.x+k*.07-.04);gl_FragColor=vec4(c*l,e*(.72+.28*f)*smoothstep(0.,.05,t+.02)*(.82+.3*q));}`}),nt=new le(H,j);nt.position.set(C,0,O-1.5),nt.renderOrder=2,n.add(nt);let B=26,q=new je(1,1),k=new Vn(q,new Re({transparent:!0,depthWrite:!1,uniforms:{uT:xn,l:{value:s.night?.3:.95}},vertexShader:"uniform float uT;varying vec2 v;varying float al;void main(){v=uv-.5;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);float ph=fract(uT*.16+o.x*.37+o.z*.71);al=sin(ph*3.1416);o.y+=ph*9.;o.z-=ph*5.;vec4 q=modelViewMatrix*o;q.xy+=position.xy*(7.+ph*13.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float al;uniform float l;void main(){float d=smoothstep(.5,.0,length(v));gl_FragColor=vec4(vec3(l),d*d*al*.3);}"}),B),N=new ee;for(let F=0;F<B;F++)k.setMatrixAt(F,N.makeTranslation(C+(F/B-.5)*P*2.3,0,O-8-r()*4));k.frustumCulled=!1,k.renderOrder=3,n.add(k);for(let F=0;F<58;F++){let it=F<30,ot=it?C+(r()<.5?-1:1)*(P+1+r()*9):re(70,232,r()),et=it?O-6+r()*6:O-3+r()*4,mt=it?-1+r()*V*.9:i.height(ot,et)-2;_("rots"+F%3,ot,mt,et,2.3+r()*3.6,r()*6,rs(r,["#9a927e","#857f70","#aaa08a"]),1.2)}for(let F=0;F<12;F++)_("rots"+F%3,C+(r()-.5)*P*2.4,-.6,O-9-r()*9,1.1+r()*1.9,r()*6,"#7f7a6c")}let b=(C,O,P)=>i.dst(C,O)>=0?!0:Math.hypot(C-i.def.temple[0],O-i.def.temple[1])>P,y=(C,O,P)=>i.height(C,O)>.9&&Math.hypot(C-i.def.temple[0],O-i.def.temple[1])>P&&!(Math.abs(C-i.def.fall[0])<20&&O>225)&&Math.hypot(C-15,O-36)>0,p=C=>{let O=i.wrap(C)/i.L;return O>i.def.log[0]-.006&&O<i.def.log[1]+.006},M=C=>i.wrap(C+45)<75,I=["#ffffff","#e6ffd0","#d2f0c8","#fff3c4","#c8e8d8"],A=["#ff4f86","#ff8a2b","#ffd23c","#c65bff","#ff5d4a"];{let C=ov(),O=0,P=0,V=[];for(;P<330&&O++<9e3;){let H=r()*i.L,Y=r()<.5?-1:1,J=Y*(i.hw+9+Math.pow(r(),1.5)*48),j=w(H,J),nt=Math.abs(i.dst(j.x,j.z));if(nt<i.hw+8||!y(j.x,j.z,37)||M(H)&&nt<i.hw+15||V.some(q=>(q[0]-j.x)**2+(q[1]-j.z)**2<30))continue;V.push([j.x,j.z]);let B=r()<.25;_(B?"palm"+(r()*2|0):"boom"+(r()*3|0),j.x,j.y-.3,j.z,.8+r()*.55,r()*6.3,rs(r,I),.9+r()*.3),P++}for(let H=0;H<1500;H++){let Y=r()*ne,J=60+r()*260,j=i.cx+Math.cos(Y)*J,nt=i.cz+Math.sin(Y)*J;i.dst(j,nt)<44||!y(j,nt,20)||Math.abs(j-i.cx)>i.size/2-8||Math.abs(nt-i.cz)>i.size/2-8||_("ver",j,i.height(j,nt)+3.6+r()*2.5,nt,.8+r()*.65,r()*6,rs(r,I))}for(let H=0;H<2300;H++){let Y=r()*i.L,J=r()<.5?-1:1,j=r()<.62,nt=J*(i.hw+(j?6.3+r()*3:7+r()*26)),B=w(Y,nt),q=Math.abs(i.dst(B.x,B.z));if(q<i.hw+5.9||!y(B.x,B.z,25)||p(Y)&&q<16||M(Y)&&q<i.hw+12)continue;let k=r(),N=k<.34?"varen":k<.56?"blad":k<.72?"gaten":k<.86?"struik":"bloem";_(N,B.x,B.y-.12,B.z,.75+r()*.7,r()*6.3,N==="bloem"?rs(r,A):rs(r,I))}for(let H=0;H<5200;H++){let Y=r()*i.L,J=r()<.5?-1:1,j=J*(i.hw+1.5+Math.pow(r(),1.4)*13),nt=w(Y,j);Math.abs(i.dst(nt.x,nt.z))<i.hw+.9||!y(nt.x,nt.z,23)||_("gras",nt.x,nt.y-.05,nt.z,.6+r()*.8,r()*3,rs(r,I))}for(let H in C)T(H,C[H],{cast:H!=="gras"&&H!=="ver",cell:H==="ver"?160:95});for(let H=0;H<90;H++){let Y=r()*i.L,J=r()<.5?-1:1,j=w(Y,J*(i.hw+6.5+r()*9));!y(j.x,j.z,26)||Math.abs(i.dst(j.x,j.z))<i.hw+6||M(Y)||_("rots"+H%3,j.x,j.y,j.z,.6+r()*1.3,r()*6,rs(r,["#9a927e","#857f70","#aaa08a"]))}}for(let C=0;C<3;C++){let O=new Me;O.add(_f(C+1,2),"#fff","bark",[0,0,0],[0,0,0],1,(P,V)=>.7+.3*Ze(-.6,.7,V)),T("rots"+C,[["bark",O.geos().bark]],{tint:!0})}let z=(C,...O)=>C.add(O[0],O[1],"stone",O[2],O[3],O[4]),X=C=>{let O=C.geos(),P=new We;for(let V in O){let H=new le(O[V],g[V]);H.castShadow=V!=="glow",H.receiveShadow=V!=="glow",P.add(H)}return P};{let C=new Me,[O,P]=i.def.temple,V=5,H="#cdbb96";for(let J=0;J<7;J++){let j=42-J*5;z(C,ue(j,3.3,j,.18,1),H,[O,V+J*3.15+.4,P]),z(C,ue(j+.9,.55,j+.9,.12,1),"#dccaa4",[O,V+J*3.15+2,P])}for(let J=0;J<4;J++){let j=J*Math.PI/2,nt=Math.cos(j),B=Math.sin(j);for(let q=0;q<30;q++){let k=q/29,N=re(23.2,6.4,k);z(C,ue(nt?1.1:6.4,.95,nt?6.4:1.1,.05,1),"#d8c69f",[O+nt*N,V-.7+k*22.3,P+B*N])}for(let q of[-1,1])z(C,ue(18.6*Math.SQRT2*1,1.2,1.1,.1,1),"#e2d0a8",[O+nt*14.6-B*q*3.8,V+11.2,P+B*14.6+nt*q*3.8],[0,-j,-.925],1)}let Y=V+22.1;for(let[J,j]of[[-4,-4],[4,-4],[-4,4],[4,4]])z(C,ue(2.6,5,2.6,.1,1),"#d8c69f",[O+J,Y+2.4,P+j]);z(C,ue(12,1.6,12,.15,1),"#dccaa4",[O,Y+5.6,P]),z(C,ue(8.5,1.6,8.5,.15,1),"#cdbb96",[O,Y+7.1,P]),C.add(ct(20),s.night?"#39ffd0":"#ffcf3c",s.night?"glow":"paint",[O,Y+3.1,P],[0,0,0],1.9),bf(C,O,Y+7.9,P,2.1,-Math.PI/2,s),n.add(X(C))}{let C=new Me;for(let j of i.def.arches){let nt=j*i.L,B=i.pos(nt,0),q=i.at(i.py,nt),k=Math.atan2(B.tx,B.tz),N=(F,it,ot=0)=>{let et=i.pos(nt+ot,F);return[et.x,q+it,et.z]};for(let F of[-1,1]){let it=F*(i.hw+2.4);for(let ot=0;ot<5;ot++)z(C,ue(3.2-ot%2*.25,2.1,3-ot%2*.25,.14,1),ot%2?"#c9b78f":"#d8c69f",N(it,-.9+ot*2.05),[0,k+(ot%2?.03:-.02),0])}z(C,ue(i.hw*2+10.5,1.9,3.4,.18,1),"#dccaa4",N(0,10.3),[0,k,0]),z(C,ue(i.hw*2+6,1.3,2.8,.15,1),"#cdbb96",N(0,11.8),[0,k,0]),z(C,ue(5.2,3.4,3.9,.2,1),"#dccaa4",N(0,10.9),[0,k,0]);for(let F of[-1,1]){let it=i.pos(nt-2.05,F*1.15);C.add(ct(14),"#12a391","paint",[it.x,q+11.5,it.z],[0,0,0],.62);let ot=i.pos(nt-2.55,F*1.15);C.add(ct(10),s.night?"#eaffff":"#fff3c4",s.night?"glow":"paint",[ot.x,q+11.5,ot.z],[0,0,0],.3)}}for(let[j,nt]of[[.2,1],[.25,-1],[.44,-1],[.488,1],[.985,-1],[.985,1]]){let B=j*i.L,q=w(B,nt*(i.hw+8.6)),k=i.pos(B,0);z(C,ue(5,2,5,.15,1),"#cdbb96",[q.x,q.y+.5,q.z],[0,.2,0]),bf(C,q.x,q.y+1.5,q.z,1.75,Math.atan2(k.x-q.x,k.z-q.z),s)}n.add(X(C));let[O,P]=i.def.log.map(j=>j*i.L),V=26,H=Math.round((P-O)/2),Y=(j,nt)=>{let B=[],q=[],k=[];for(let F=0;F<=H;F++){let it=re(O,P,F/H),ot=i.at(i.py,it);for(let et=0;et<=V;et++){let mt=re(-.42,Math.PI+.42,et/V),Nt=F===0||F===H?li(et*.9+F,3)*2.6-1.3:0,wt=j*(1+.1*(li(et*.55,F*.12+(nt?9:0))-.5)+(nt?0:.05*Math.sin(et*2.1))),jt=i.pos(it+Nt,Math.cos(mt)*wt);B.push(jt.x,ot+Math.sin(mt)*wt*.94,jt.z);let Zt=be(nt?"#6b4426":"#8a6a48"),Ne=nt?.5+.25*Fl(et,F*.3):.95;if(q.push(Zt.r*Ne,Zt.g*Ne,Zt.b*Ne),F<H&&et<V){let pe=F*(V+1)+et;k.push(pe,pe+V+1,pe+1,pe+1,pe+V+1,pe+V+2)}}}let N=new ye;return N.setAttribute("position",new Vt(B,3)),N.setAttribute("color",new Vt(q,3)),N.setIndex(k),N.computeVertexNormals(),N},J=x.clone();J.side=Oe,J.onBeforeCompile=x.onBeforeCompile,J.customProgramCacheKey=()=>"bark2";for(let[j,nt]of[[10.2,1],[11.7,0]]){let B=new le(Y(j,nt),J);B.castShadow=B.receiveShadow=!0,n.add(B)}{let j=new Me;for(let B of[O,P])for(let q=0;q<22;q++){let k=re(-.3,Math.PI+.3,q/21),N=i.pos(B,Math.cos(k)*10.95);j.add(ct(8),"#a98258","bark",[N.x,i.at(i.py,B)+Math.sin(k)*10.95*.94,N.z],[0,0,0],[1.1,1.1,1.1])}let nt=oi(4);for(let B=0;B<34;B++){let q=re(O+2,P-2,nt()),k=nt()<.5?-1:1,N=.05+nt()*.75,F=9.5,it=k*Math.cos(N)*F,ot=i.pos(q,it),et=i.at(i.py,q)+Math.sin(N)*F*.94,mt=.35+nt()*.5,Nt=rs(nt,["#36f0d0","#ff7ad0","#ffd34a"]);j.add(new si(1,14,8,0,ne,0,1.5),Nt,"glow",[ot.x,et,ot.z],[0,0,0],[mt,mt*.7,mt],(wt,jt,Zt,Ne)=>.5+.5*Ne),j.add(ie(mt*.22,mt*.3,mt*1.1,8),"#fff0d8","bark",[ot.x,et-mt*.4,ot.z])}n.add(X(j))}}{let C=new Me,O=i.py[0],P=i.pos(0,0),V=Math.atan2(P.tx,P.tz);for(let k of[-1,1]){let N=i.pos(0,k*(i.hw+2.1));for(let it=0;it<4;it++){let ot=[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]][it];C.add(ie(.26,.28,11.5,10),it%2?"#d9b75a":"#c8a347","paint",[N.x+ot[0],O+4.9,N.z+ot[1]],[0,0,0],1,(et,mt)=>Math.abs(((mt-O)%1.5+1.5)%1.5)<.1?.55:1)}for(let it of[1.5,5,8.4])C.add(Je(.95,.13,16),"#e9d6a0","matte",[N.x,O+it,N.z],[Math.PI/2,0,0]);let F=i.pos(0,k*(i.hw+2.1));C.add(Mn(2.1,2,9),"#4f9a34","matte",[F.x,O+11.5,F.z]),C.add(Mn(1.5,1.6,9),"#7fbf45","matte",[F.x,O+12.6,F.z])}for(let k of[7.1,9.7])C.add(ie(.22,.22,i.hw*2+5,10),"#d9b75a","paint",[P.x,O+k,P.z],[0,V,Math.PI/2]);let H=[];for(let k of[-1,1])for(let N=0;N<2;N++){for(let F=0;F<3;F++){let it=-24+N*-0+(N?44:0),ot=i.pos(it,k*(i.hw+8+F*1.9)),et=i.at(i.py,it)-.4,mt=Math.atan2(i.at(i.tx,it),i.at(i.tz,it));C.add(ue(1.9,1+F*.9,17,.08,1),F%2?"#a8774a":"#bb8855","matte",[ot.x,et+(1+F*.9)/2,ot.z],[0,mt,0]);for(let Nt=0;Nt<9;Nt++){if(r()<.14)continue;let wt=i.pos(it-7.4+Nt*1.85,k*(i.hw+8+F*1.9));H.push([wt.x,et+1+F*.9,wt.z,Math.atan2(-k*-wt.tz*-1,-k*wt.tx),r()])}}for(let F of[-8.3,8.3]){let it=-24+(N?44:0),ot=i.pos(it+F,k*(i.hw+12.9));C.add(ie(.2,.2,8,8),"#d9b75a","paint",[ot.x,O+3.8,ot.z]);let et=i.pos(it+F,k*(i.hw+7));C.add(ie(.2,.2,6.4,8),"#d9b75a","paint",[et.x,O+3,et.z])}{let F=-24+(N?44:0);for(let it=0;it<9;it++){let ot=i.pos(F-8+it*2,k*(i.hw+10)),et=Math.atan2(i.at(i.tx,F),i.at(i.tz,F));C.add(ue(7.4,.16,2.02,.05,1),it%2?"#fff3da":["#ff6a4d","#12a391"][N],"matte",[ot.x,O+7,ot.z],[0,et,k*-.24])}}}n.add(C.mesh());let Y=Hi(2048,360,(k,N,F)=>{let it=k.createLinearGradient(0,0,0,F);it.addColorStop(0,"#ff7d4d"),it.addColorStop(1,"#e8432f"),k.fillStyle=it,k.fillRect(0,0,N,F),k.fillStyle="#fff3da";for(let ot=0;ot<32;ot++)for(let et=0;et<2;et++)(ot+et)%2&&(k.fillRect(ot*N/32,et*22,N/32,22),k.fillRect(ot*N/32,F-44+et*22,N/32,22));k.font="700 232px Fredoka,sans-serif",k.textAlign="center",k.textBaseline="middle",k.lineJoin="round",k.lineWidth=34,k.strokeStyle="#5a1f2a",k.strokeText("TOETERTOER",N/2,F/2+8),k.fillStyle="#ffe15a",k.fillText("TOETERTOER",N/2,F/2+8)});Y.wrapS=Y.wrapT=Ln;for(let k of[0,1]){let N=new le(new je(i.hw*2+3,2.6,20,1),new Fe({map:Y,roughness:.8})),F=N.geometry.attributes.position;for(let ot=0;ot<F.count;ot++)F.setZ(ot,Math.cos(F.getX(ot)*1.3)*.1);let it=i.pos(k?.32:-.32,0);N.position.set(it.x,O+8.4,it.z),N.rotation.y=V+(k?0:Math.PI),N.castShadow=!k,n.add(N)}{let k=Hi(512,64,(F,it,ot)=>{for(let et=0;et<16;et++)for(let mt=0;mt<2;mt++)F.fillStyle=(et+mt)%2?"#2a1c18":"#fff6e4",F.fillRect(et*32,mt*32,32,32)}),N=new le(new je(i.hw*2,1.9).rotateX(-Math.PI/2),new Fe({map:k,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));N.position.set(P.x,O+.085,P.z),N.rotation.y=V,N.receiveShadow=!0,n.add(N)}let J=new Me;J.add(new Ji(.42,.5,3,9),"#ffffff","matte",[0,.62,0]),J.add(ct(7),"#fffdf5","matte",[0,.72,.24],[0,0,0],[.3,.38,.24]);for(let k of[-1,1])J.add(ct(7),"#ffffff","matte",[k*.17,1.16,.3],[0,0,0],.14),J.add(ct(6),"#1c1420","matte",[k*.17,1.17,.41],[0,0,0],.075),J.add(ct(6),"#ffffff","matte",[k*.33,1.45,0],[0,0,0],.16),J.add(new Ji(.1,.4,2,5),"#ffffff","matte",[k*.5,1,0],[0,0,k*-.7]);J.add(ct(6),"#1c1420","matte",[0,1,.42],[0,0,0],[.09,.05,.05]);let j=new Fe({vertexColors:!0,roughness:.7});j.onBeforeCompile=k=>{k.uniforms.uT=xn,k.vertexShader=`uniform float uT;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cp=instanceMatrix[3].x*2.7+instanceMatrix[3].z*1.9;float cj=abs(sin(uT*4.6+cp));transformed.y=transformed.y*(.92+.1*cj)+cj*.34;`)};let nt=new Vn(J.geos().matte,j,H.length),B=new ee,q=["#ff8f4d","#ffcb3d","#57c26a","#4fb5e8","#b27be0","#ff7ba6","#a87950"];H.forEach((k,N)=>{B.makeRotationY(Math.atan2(P.x-k[0],0)+0).setPosition(k[0],k[1],k[2]),nt.setMatrixAt(N,B),nt.setColorAt(N,be(q[k[4]*99%7|0]))}),nt.castShadow=!0,nt.computeBoundingSphere(),n.add(nt)}{let C=[],O=[],P=new Me,V=["#ff6a4d","#ffd23c","#12a391","#fff3da","#4fa3e8"].map(be),H=(q,k)=>{let N=i.pos(q,-(i.hw+2.4)),F=i.pos(q,i.hw+2.4),it=i.at(i.py,q)+k,ot=[];for(let et=0;et<=14;et++){let mt=et/14;ot.push([re(N.x,F.x,mt),it-Math.sin(mt*Math.PI)*1.5,re(N.z,F.z,mt)])}P.add(xe(ot,.035,20,4),"#f2e2bd","matte");for(let et=0;et<14;et++){let mt=ot[et],Nt=ot[et+1],wt=V[et%5];C.push(...mt,...Nt,(mt[0]+Nt[0])/2,(mt[1]+Nt[1])/2-.95,(mt[2]+Nt[2])/2);for(let jt=0;jt<3;jt++)O.push(wt.r,wt.g,wt.b)}for(let et of[N,F])P.add(ie(.14,.18,k+1.5,8),"#d9b75a","paint",[et.x,it-k/2-.5,et.z])};for(let q of[-50,-36,14,34,48])H(q,7.6);let Y=new ye;Y.setAttribute("position",new Vt(C,3)),Y.setAttribute("color",new Vt(O,3)),Y.computeVertexNormals(),n.add(new le(Y,ss.two));let J=Hi(256,256,(q,k)=>{q.fillStyle="#fff3da",q.fillRect(0,0,k,k),q.fillStyle="#e8432f";for(let N=0;N<2;N++){q.beginPath();let F=30+N*100;q.moveTo(F,24),q.lineTo(F+50,24),q.lineTo(F+110,128),q.lineTo(F+50,232),q.lineTo(F,232),q.lineTo(F+60,128),q.fill()}}),j=new Fe({map:J,roughness:.7}),nt=-99;for(let q=0;q<i.n;q++){let k=q*i.ds;if(Math.abs(i.ks[q])<.021||i.bridge[q]||k-nt<9||p(k)||i.def.arches.some(et=>Math.abs(et*i.L-k)<7))continue;nt=k;let N=-Math.sign(i.ks[q]),F=w(k,N*(i.hw+6.1)),it=i.pos(k-16,0),ot=new le(lv(),j);ot.position.set(F.x,F.y+1.75,F.z),ot.lookAt(it.x,F.y+1.75,it.z),N>0&&(ot.scale.x=-1),ot.castShadow=!0,n.add(ot),P.add(ie(.13,.15,2.6,8),"#6e4a2c","matte",[F.x,F.y+.6,F.z]),P.add(ie(.13,.15,2.6,8),"#6e4a2c","matte",[F.x,F.y+.6,F.z])}let B=[];for(let q=20;q<i.L-10;q+=s.night?21:34){if(i.bridge[Math.floor(q/i.ds)]||p(q))continue;let k=(q/21|0)%2?1:-1,N=w(q,k*(i.hw+5.9));P.add(ie(.1,.14,3.2,8),"#6e4a2c","matte",[N.x,N.y+1.3,N.z]),P.add(ie(.42,.2,.5,9),"#3c2a20","matte",[N.x,N.y+3,N.z]),(s.night||s.name==="Zonsondergang")&&B.push([N.x,N.y+3.25,N.z])}if(B.length){let q=new je(1,1),k=new Vn(q,new Re({transparent:!0,depthWrite:!1,blending:wn,uniforms:{uT:xn,uN:{value:a.noise}},vertexShader:"varying vec2 v;varying float ph;void main(){v=uv;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);ph=o.x;vec4 q=modelViewMatrix*o;q.xy+=vec2(position.x*2.6,(position.y+.32)*3.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph;uniform float uT;uniform sampler2D uN;void main(){vec2 p=v-vec2(.5,.18);float n=texture2D(uN,vec2(v.x*.35+ph,v.y*.3-uT*.75)).r-.5;p.x+=n*p.y*.7;float w=.17*(1.-smoothstep(0.,.62,p.y));float f=smoothstep(w,w*.2,abs(p.x))*smoothstep(-.1,.05,p.y)*smoothstep(.62,.1,p.y);float g=exp(-length(p-vec2(0.,.08))*6.5)*.42*smoothstep(.5,.3,length(v-.5));vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.82,.35),f);gl_FragColor=vec4(c*(f*3.+g),1.);}"}),B.length),N=new ee;B.forEach((F,it)=>k.setMatrixAt(it,N.makeTranslation(...F))),k.computeBoundingSphere(),k.boundingSphere.radius+=4,k.renderOrder=4,n.add(k)}if(B.length){let q=new je(1,1).rotateX(-Math.PI/2),k=new Re({transparent:!0,depthWrite:!1,blending:wn,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{uT:xn,k:{value:s.night?.5:.16}},vertexShader:"varying vec2 v;varying float ph;void main(){v=uv-.5;ph=instanceMatrix[3].x;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying float ph;uniform float uT,k;void main(){float d=smoothstep(.5,0.,length(v));gl_FragColor=vec4(vec3(1.,.5,.16)*d*d*k*(.85+.15*sin(uT*9.+ph)),1.);}"}),N=new Vn(q,k,B.length),F=new ee;B.forEach((it,ot)=>{N.setMatrixAt(ot,F.makeScale(17,1,17).setPosition(it[0],it[1]-2.75,it[2]))}),N.computeBoundingSphere(),N.renderOrder=2,n.add(N)}n.add(P.mesh())}if(s.rays){let C=new je(1,1),O=new Re({transparent:!0,depthWrite:!1,side:Oe,blending:wn,uniforms:{uT:xn,c:{value:be(s.sun).multiplyScalar(s.rays*.3)}},vertexShader:"varying vec2 v;varying float ph,ds;void main(){v=uv;ph=instanceMatrix[3].x;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);ds=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph,ds;uniform float uT;uniform vec3 c;void main(){float a=smoothstep(0.,.4,v.x)*smoothstep(1.,.6,v.x)*smoothstep(0.,.35,v.y)*smoothstep(1.,.55,v.y);a*=.55+.45*sin(uT*.6+ph);a*=smoothstep(5.,18.,ds)*smoothstep(130.,60.,ds);gl_FragColor=vec4(c*a,1.);}"}),P=[];for(let nt=0;nt<34;nt++){let B=re(.05,.98,nt/34)*i.L+r()*8,q=w(B,(r()<.5?-1:1)*(r()*i.hw*1.6+1));i.bridge[Math.floor(i.wrap(B)/i.ds)]||p(B)||P.push(q)}let V=new Vn(C,O,P.length),H=new ee,Y=c.clone(),J=new L(1,0,0).cross(Y).normalize(),j=Y.clone().cross(J).negate();P.forEach((nt,B)=>{let q=2.5+r()*3.5,k=r()*Math.PI,N=J.clone().applyAxisAngle(Y,k),F=N.clone().cross(Y);H.makeBasis(N.multiplyScalar(q),Y.clone().multiplyScalar(26),F).setPosition(nt.x+Y.x*10,nt.y+Y.y*10,nt.z+Y.z*10),V.setMatrixAt(B,H)}),V.frustumCulled=!1,V.renderOrder=5,n.add(V)}{let C=s.night?420:200,O=new ye,P=new Float32Array(C*3);for(let Y=0;Y<C*3;Y++)P[Y]=r();O.setAttribute("position",new Be(P,3));let V=new Re({transparent:!0,depthWrite:!1,blending:wn,uniforms:{uT:xn,cam:{value:new L},px:{value:1},c:{value:s.night?new Ft(1.5,2.6,.5):be(s.sun).multiplyScalar(.5)},nt:{value:s.night?1:0}},vertexShader:"uniform float uT,px,nt;uniform vec3 cam;varying float al;void main(){vec3 b=vec3(70.,nt>.5?15.:24.,70.);vec3 p=position*b;p+=vec3(sin(uT*.5+position.y*40.)*2.,sin(uT*.7+position.x*50.)*1.2,cos(uT*.4+position.z*45.)*2.);p=mod(p-cam,b)-b*.5+cam;p.y=mod(position.y*b.y+sin(uT+position.x*30.),b.y)+cam.y-4.;vec4 q=viewMatrix*vec4(p,1.);al=(nt>.5?pow(sin(uT*1.6+position.x*80.)*.5+.5,2.):.5)*smoothstep(35.,20.,-q.z);gl_Position=projectionMatrix*q;gl_PointSize=px*(nt>.5?.34:.11)/-q.z;}",fragmentShader:"varying float al;uniform vec3 c;void main(){float d=smoothstep(.5,0.,length(gl_PointCoord-.5));gl_FragColor=vec4(c*(d*d)*al,1.);}"}),H=new xs(O,V);H.frustumCulled=!1,H.renderOrder=6,n.add(H),o.push((Y,J,j)=>{V.uniforms.cam.value.copy(J.position),V.uniforms.px.value=j/(2*Math.tan(J.fov*Math.PI/360))})}{let C=[];for(let P=0;P<3;P++)for(let V=0;V<5;V++){let H=["#ff4b3a","#2f9df0","#ffc62e"][(P+V)%3],Y=["#2f7de0","#ffcf3c","#22a86b"][(P+V)%3],J=new Me;J.add(ct(10),H,"matte",[0,0,0],[0,0,0],[.28,.26,.62]),J.add(ct(10),H,"matte",[0,.14,.6],[0,0,0],.25),J.add(Mn(.12,.3,8),"#2a2024","matte",[0,.1,.9],[1.9,0,0]),J.add(ue(.22,.05,1,.02,1),Y,"matte",[0,0,-.95]);let j=J.mesh(!1),nt=[-1,1].map(B=>{let q=new Me;q.add(ue(1,.05,.5,.02,1),Y,"matte",[B*.5,0,0]),q.add(ue(.55,.05,.36,.02,1),H,"matte",[B*1.1,0,-.08]);let k=q.mesh(!1);return j.add(k),[k,B]});n.add(j),C.push([j,nt,P,V])}let O=[[10,20,-40,34],[120,26,170,44],[120,34,-80,38]];o.push((P,V)=>{let H=xn.value;for(let[Y,J,j,nt]of C){let[B,q,k,N]=O[j],F=-H*.28+nt*.17+j*2,it=N+nt%2*3;Y.position.set(B+Math.cos(F)*it,q+Math.sin(H*.8+nt)*1.2+nt*.5,k+Math.sin(F)*it),Y.rotation.set(0,-F+Math.PI,0),Y.rotateZ(-.3);for(let[ot,et]of J)ot.rotation.z=et*Math.sin(H*9+nt*1.3)*.75}})}let U=new ta(s.sun,s.sunI);U.castShadow=!0,U.shadow.mapSize.set(2048,2048),Object.assign(U.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:260}),U.shadow.bias=-6e-4,U.shadow.normalBias=.07,U.shadow.radius=1.6,n.add(U,U.target,new $r(s.hemiS,s.hemiG,s.hemiI));let Z=new L;return o.push((C,O,P,V)=>{V&&(Z.set(Math.round(V.x/2)*2,V.y,Math.round(V.z/2)*2),U.target.position.copy(Z),U.position.copy(Z).addScaledVector(c,130))}),{group:n,update:(C,O,P,V)=>{for(let H of o)H(C,O,P,V)},sun:U,mats:g}}var rs=(i,t)=>t[i()*t.length|0],Sf,lv=()=>Sf||(Sf=new kn(2.1,2.1,.16));function bf(i,t,e,n,s,r,a){let o=Math.cos(r),l=Math.sin(r),c=(d,f,x)=>[t+(d*o+x*l)*s,e+f*s,n+(-d*l+x*o)*s],h="#c8b88f",u=(d,f,x,v=h,g="stone",m=[0,r,0])=>i.add(d,v,g,c(...f),m,(Array.isArray(x)?x:[x,x,x]).map(_=>_*s));u(ct(18),[0,.95,-.1],[1.15,1,1]),u(ct(18),[0,1.85,.35],[1.05,.62,.85]);for(let d of[-1,1])u(ct(14),[d*.6,2.4,.35],.38),u(ct(12),[d*.66,2.45,.62],.2,a.night?"#39ffd0":"#ffcf3c",a.night?"glow":"paint"),u(ct(12),[d*1.05,.5,.25],[.5,.55,.75]),u(bi(.2,.7,8),[d*.72,.75,.85],1),u(ct(10),[d*.78,.15,1.15],[.36,.16,.42]);i.add(Mn(.5,1.1,16),"#e0a93a","metal",c(0,1.62,1.75),ma(-l,-.25,-o),[s,s,s]),i.add(Je(.5,.07,20),"#f0c050","metal",c(0,1.76,2.28),ma(l,.25,o).multiply(new Pe().setFromAxisAngle(new L(1,0,0),Math.PI/2)),[s,s,s])}var Gl=(i,t)=>new Re({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+i}),Vl=class{constructor(t){let e=this.r=new Il({canvas:t,antialias:!1,alpha:!!globalThis.ALPHA,powerPreference:"high-performance",stencil:!1});e.shadowMap.enabled=!0,e.shadowMap.type=ys,e.toneMapping=Xn,e.info.autoReset=!1,this.q=new le(new je(2,2)),this.q.frustumCulled=!1,this.qs=new Li,this.qs.add(this.q),this.qc=new vs,this.scale=1,this.boost=0;let n=()=>({t:{value:null},p:{value:new At}});this.pre=Gl("uniform sampler2D t;uniform vec2 p;vec3 g(vec2 o){vec3 c=min(texture2D(t,v+o*p).rgb,vec3(12.));return c/(1.+max(c.r,max(c.g,c.b))*.25);}void main(){vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.5,l),1.);}",n()),this.dn=Gl("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+vec2(-1.,-1.)*p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+p).rgb;gl_FragColor=vec4(c/8.,1.);}",n()),this.upm=Gl("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v+vec2(-2.,0.)*p).rgb+texture2D(t,v+vec2(2.,0.)*p).rgb+texture2D(t,v+vec2(0.,2.)*p).rgb+texture2D(t,v+vec2(0.,-2.)*p).rgb+2.*(texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v-p).rgb);gl_FragColor=vec4(c/12.,1.);}",n()),this.upm.blending=wn,this.upm.transparent=!0,this.fin=Gl(`uniform sampler2D t,b;uniform float ex,bl,bo,sat,asp,fade;
  vec3 aces(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 d=v-vec2(.5,.45);vec3 c=texture2D(t,v).rgb;float r=dot(d,d);if(bo>.01){float w=smoothstep(.03,.3,r)*bo;vec3 s=c;for(int i=1;i<7;i++)s+=texture2D(t,v-d*w*.012*float(i)).rgb;c=s/7.;}
  c+=texture2D(b,v).rgb*bl;c=aces(c*ex);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,sat),0.);c*=1.-smoothstep(.16,.62,r)*.34;c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c*fade,1.);}`,{t:{value:null},b:{value:null},ex:{value:1},bl:{value:.4},bo:{value:0},sat:{value:1.1},asp:{value:1},fade:{value:1}})}size(t,e,n){this.w=t,this.h=e,this.dpr=n,this.r.setPixelRatio(1),this.r.setSize(Math.round(t*n),Math.round(e*n),!1),this.alloc()}alloc(){let t=Math.max(2,Math.round(this.w*this.dpr*this.scale)),e=Math.max(2,Math.round(this.h*this.dpr*this.scale));this.rt&&this.rt.dispose(),(this.mips||[]).forEach(r=>r.dispose()),this.rt=new fn(t,e,{type:pn,samples:this.scale<.6?2:4}),this.mips=[];let n=t,s=e;for(let r=0;r<5;r++)n=Math.max(2,n>>1),s=Math.max(2,s>>1),this.mips.push(new fn(n,s,{type:pn,depthBuffer:!1}))}setScale(t){this.scale=t,this.alloc()}pass(t,e,n,s=!0){t.uniforms.p&&(t.uniforms.t.value=e.texture,t.uniforms.p.value.set(1/e.width,1/e.height)),this.q.material=t,this.r.setRenderTarget(n);let r=this.r.autoClear;this.r.autoClear=s,this.r.render(this.qs,this.qc),this.r.autoClear=r}render(t,e){let n=this.r,s=this.mips;n.info.reset(),n.setRenderTarget(this.rt),n.render(t,e),this.stats={calls:n.info.render.calls,tris:n.info.render.triangles},this.pass(this.pre,this.rt,s[0]);for(let a=1;a<5;a++)this.pass(this.dn,s[a-1],s[a]);for(let a=4;a>0;a--)this.pass(this.upm,s[a],s[a-1],!1);let r=this.fin.uniforms;r.t.value=this.rt.texture,r.b.value=s[0].texture,r.bo.value=this.boost,this.q.material=this.fin,n.setRenderTarget(null),n.render(this.qs,this.qc)}mood(t){let e=this.fin.uniforms;e.ex.value=t.exp,e.bl.value=t.bloom*.5,e.sat.value=t.sat}};var Nn=[{id:"plons",name:"Plons",what:"de rivierotter",kart:"de Badkuip",col:"#2fb5e0"},{id:"sloom",name:"Sloom",what:"de luiaard met haast",kart:"de Boomstam",col:"#8ac63f"},{id:"kwebbel",name:"Kwebbel",what:"de toekan",kart:"de Fruitmand",col:"#ffb02e"},{id:"klieder",name:"Klieder",what:"de kameleon",kart:"de Verfpot",col:"#b45be0"},{id:"boing",name:"Boing",what:"de boomkikker",kart:"de Bloemkelk",col:"#ff5d8f"},{id:"vlek",name:"Vlek",what:"de jaguar",kart:"de Trommel",col:"#ff6a3a"}],Vh="#1b1320";function ur(i,t,e,n,s,r,a=[0,0,1]){i.add(ct(16),"#ffffff","paint",[t,e,n],[0,0,0],s);let o=Math.hypot(...a),l=a.map(h=>h/o),c=(h,u,d,f=[0,0])=>i.add(ct(14),d,"paint",[t+l[0]*s*h+f[0]*s,e+l[1]*s*h+f[1]*s,n+l[2]*s*h],[0,0,0],s*u);c(.42,.68,r),c(.66,.47,Vh),i.add(ct(8),"#ffffff","glow",[t+l[0]*s*1.05+s*.2,e+l[1]*s*1.02+s*.28,n+l[2]*s*1.02],[0,0,0],s*.15)}var kl=(i,t,e,n=.3)=>{i.add(Je(n,.085,20),e,"matte",[0,t,0],[Math.PI/2,0,0])},Wl=(i,t,e,n=.38,s=.34)=>{for(let r of[-1,1])i.add(xe([[r*s,n,0],[r*(s+.13),n-.16,.28],[r*.2,n-.1,.55]],.095,8,8),t,"matte"),i.add(ct(12),e,"matte",[r*.2,n-.09,.57],[0,0,0],.125)},cv=(i,t,e,n,s=.5,r=.2)=>{i.add(Je(s,.05,28),"#3a2a24","matte",[0,t,0],[Math.PI/2-.12,0,0]);for(let a of[-1,1])i.add(ie(.16,.17,.12,18),n,"metal",[a*r,t+.06,e],[Math.PI/2-.3,0,0]),i.add(ct(14),"#8fe6ff","paint",[a*r,t+.08,e+.05],[-.3,0,0],[.13,.13,.05])},hv={plons(i,t){let e="#8a5a3a",n="#e9cfa6";i.add(bi(.33,.4,16),e,"matte",[0,.28,0]),i.add(ct(16),n,"matte",[0,.28,.12],[0,0,0],[.26,.36,.25]),Wl(i,e,"#6e4429"),kl(i,.64,"#ffcf3c"),i.add(xe([[0,.1,-.25],[.08,.35,-.48],[.25,.8,-.55]],.1,8,8),e,"matte"),t.add(ct(24),e,"matte",[0,.36,0],[0,0,0],[.5,.44,.46]),t.add(ct(18),n,"matte",[0,.24,.22],[0,0,0],[.36,.27,.3]);for(let s of[-1,1]){t.add(ct(14),n,"matte",[s*.13,.25,.44],[0,0,0],[.17,.13,.13]),t.add(ct(12),e,"matte",[s*.42,.68,-.05],[0,0,0],.13),t.add(ct(10),"#5d3822","matte",[s*.43,.69,.04],[0,0,0],.08),ur(t,s*.2,.47,.35,.125,"#5b3a1e");for(let r of[-1,0,1])t.add(ie(.008,.004,.34,4),"#fff6e6","matte",[s*.4,.24+r*.05,.45],[0,0,Math.PI/2+s*r*.2])}t.add(ct(12),Vh,"paint",[0,.33,.55],[0,0,0],[.09,.065,.06]),t.add(xe([[-.1,.17,.5],[0,.13,.53],[.1,.17,.5]],.014,6,5),"#5d2b20","matte"),cv(t,.7,.42,"#ffb52e",.415,.17)},sloom(i,t){let e="#a98f6c",n="#f3e2bf",s="#5b4331";i.add(bi(.35,.36,16),e,"matte",[0,.28,0]),i.add(ct(16),n,"matte",[0,.28,.13],[0,0,0],[.26,.34,.26]),Wl(i,e,s,.4,.36);for(let r of[-1,1])for(let a of[-1,0,1])i.add(Mn(.03,.16,6),"#fff3da","paint",[r*.2+a*.05,.3,.7],[Math.PI/2+.5,0,0]);kl(i,.63,"#ff6a4d"),t.add(ct(24),e,"matte",[0,.36,-.02],[0,0,0],[.52,.47,.46]),t.add(ct(20),n,"matte",[0,.33,.16],[0,0,0],[.42,.36,.34]);for(let r of[-1,1])t.add(ct(14),s,"matte",[r*.23,.35,.38],[0,0,r*.55],[.19,.115,.12]),ur(t,r*.18,.39,.43,.105,"#4a2f1c"),t.add(xe([[r*.28,.52,.44],[r*.18,.55,.47],[r*.09,.53,.47]],.02,6,5),s,"matte");t.add(ct(12),Vh,"paint",[0,.27,.5],[0,0,0],[.1,.07,.06]),t.add(xe([[-.17,.17,.45],[0,.09,.49],[.17,.17,.45]],.018,8,5),"#5d2b20","matte");for(let r=0;r<7;r++)t.add(Mn(.07,.3,6),r%2?"#8fbf4a":e,"matte",[(r-3)*.07,.82,-.05-Math.abs(r-3)*.02],[-.3,0,-(r-3)*.22]);t.add(Je(.5,.06,28),"#e8432f","matte",[0,.6,-.02],[Math.PI/2-.18,0,0]),t.add(ct(8),"#e8432f","matte",[-.5,.55,-.12],[0,0,0],.1)},kwebbel(i,t){let e="#26222e",n="#fff7e6";i.add(bi(.34,.36,16),e,"paint",[0,.28,0]),i.add(ct(16),n,"matte",[0,.4,.13],[0,0,0],[.25,.3,.25]);for(let r of[-1,1])i.add(ct(14),e,"matte",[r*.36,.3,.18],[-.7,0,r*.25],[.1,.34,.18]),i.add(ct(10),"#2f7de0","matte",[r*.33,.24,.45],[0,0,0],.12);for(let r of[-1,0,1])i.add(ue(.12,.04,.55,.02,1),r?e:"#e8432f","matte",[r*.12,.1,-.5],[.45,r*.2,0]);t.add(ct(24),e,"paint",[0,.38,-.02],[0,0,0],[.44,.44,.43]),t.add(ct(18),n,"matte",[0,.26,.13],[0,0,0],[.34,.28,.32]);let s=(r,a,o)=>t.add(ct(20),a,"paint",r,[o[3]||0,0,0],o.slice(0,3));s([0,.4,.62],"#ffb02e",[.17,.2,.42,.12]),s([0,.44,.86],"#ff7a2e",[.13,.155,.24,.35]),s([0,.37,1.02],"#26222e",[.075,.09,.12,.6]),s([0,.29,.58],"#ff8f3a",[.13,.08,.33,.16]),s([0,.55,.6],"#8fd44a",[.05,.06,.3,.16]);for(let r of[-1,1])t.add(ct(16),"#39c2e8","matte",[r*.25,.46,.24],[0,0,0],[.17,.19,.16]),ur(t,r*.29,.48,.3,.125,"#2b6b30",[r*.5,.05,1]);for(let r of[-1,0,1])t.add(ct(8),r?"#e8432f":"#ffcf3c","matte",[r*.05,.85,-.1-Math.abs(r)*.04],[-.5,0,-r*.45],[.05,.2,.06])},klieder(i,t){let e="#4cc76a",n="#d9f2a0",s="#ffd23c";i.add(bi(.32,.38,16),e,"paint",[0,.28,0]),i.add(ct(16),n,"matte",[0,.28,.11],[0,0,0],[.24,.35,.25]),Wl(i,e,"#35a653");let r=[];for(let a=0;a<26;a++){let o=a/26*ne*1.7,l=.36*(1-a/30);r.push([0,.45+Math.sin(o-1.2)*l,-.62-Math.cos(o-1.2)*l+0])}i.add(xe([[0,.05,-.2],[0,.02,-.45],...r],.07,50,8),e,"paint"),kl(i,.62,"#b45be0"),t.add(ct(24),e,"paint",[0,.34,0],[0,0,0],[.44,.38,.5]),t.add(ct(18),e,"paint",[0,.25,.34],[0,0,0],[.31,.22,.3]),t.add(ct(16),n,"matte",[0,.14,.26],[0,0,0],[.28,.14,.33]),t.add(new si(1,18,10),"#ff8a3c","paint",[0,.6,-.2],[-.55,0,0],[.07,.3,.34]);for(let a=0;a<4;a++)t.add(ct(8),s,"paint",[0,.98-a*.17,-.38-a*.09+(a===0?.06:0)],[0,0,0],.07);for(let a of[-1,1])t.add(ct(18),"#62d67c","paint",[a*.31,.5,.17],[0,0,0],.215),t.add(Je(.15,.05,18),s,"paint",[a*.4,.53,.3],[0,a*.4,0],1),ur(t,a*.37,.53,.27,.155,"#8a3fd0",[a*.45,.1,1]),t.add(ct(8),s,"paint",[a*.38,.25,.2],[0,0,0],[.05,.08,.1]),t.add(ct(6),"#2a7a40","matte",[a*.08,.33,.62],[0,0,0],.022);t.add(xe([[-.27,.2,.45],[0,.13,.64],[.27,.2,.45]],.017,10,5),"#23663a","matte")},boing(i,t){let e="#5fd13e",n="#fff3c9",s="#2c7fe0",r="#ff7a2e";i.add(ct(18),e,"paint",[0,.3,0],[0,0,0],[.37,.42,.33]),i.add(ct(16),n,"paint",[0,.28,.1],[0,0,0],[.28,.34,.27]);for(let a of[-1,1]){i.add(ct(12),s,"paint",[a*.34,.2,.02],[0,0,0],[.08,.26,.2]),i.add(xe([[a*.3,.42,.05],[a*.46,.25,.3],[a*.2,.28,.55]],.07,8,8),e,"paint");for(let o of[-1,0,1])i.add(ct(8),r,"paint",[a*.2+o*.08,.3,.62],[0,0,0],.055)}t.add(ct(24),e,"paint",[0,.3,.02],[0,0,0],[.54,.37,.44]),t.add(ct(20),n,"paint",[0,.2,.1],[0,0,0],[.48,.24,.39]);for(let a of[-1,1])t.add(ct(18),e,"paint",[a*.32,.58,.1],[0,0,0],.225),ur(t,a*.335,.61,.175,.185,"#ff3b2e",[a*.25,.05,1]),t.add(ct(10),"#ff9db5","matte",[a*.41,.27,.33],[0,0,0],[.07,.05,.04]),t.add(ct(6),"#2c7a2a","matte",[a*.06,.4,.46],[0,0,0],.02);t.add(xe([[-.37,.3,.3],[-.2,.2,.45],[0,.17,.5],[.2,.2,.45],[.37,.3,.3]],.018,14,5),"#23662a","matte"),t.add(ct(16),"#ff5d8f","matte",[0,.72,-.12],[0,0,0],[.2,.11,.2]);for(let a=0;a<5;a++)t.add(ct(10),"#ff7fa8","matte",[Math.cos(a*1.257)*.17,.74,-.12+Math.sin(a*1.257)*.17],[0,0,0],[.11,.05,.11]);t.add(ct(10),"#ffd23c","matte",[0,.82,-.12],[0,0,0],.07)},vlek(i,t){let e="#f5a63a",n="#fff3dc",s="#4a2a1c";i.add(bi(.34,.38,16),e,"matte",[0,.28,0]),i.add(ct(16),n,"matte",[0,.28,.12],[0,0,0],[.25,.35,.26]),Wl(i,e,n),kl(i,.63,"#2fb5a0"),i.add(xe([[0,.1,-.25],[.1,.1,-.6],[.3,.4,-.8],[.25,.75,-.75]],.08,12,8),e,"matte"),i.add(ct(10),s,"matte",[.25,.78,-.75],[0,0,0],.11),t.add(ct(24),e,"matte",[0,.36,0],[0,0,0],[.52,.45,.46]),t.add(ct(14),n,"matte",[0,.15,.3],[0,0,0],[.24,.14,.2]);let r=(a,o,l,c)=>{let h=new L(a/.52,(o-.36)/.45,l/.46).normalize();t.add(ct(8),s,"matte",[h.x*.52,.36+h.y*.45,h.z*.46],ma(h.x,h.y,h.z),[c,.014,c])};for(let a of[-1,1]){t.add(ct(14),n,"matte",[a*.12,.23,.42],[0,0,0],[.16,.13,.12]),t.add(ct(14),e,"matte",[a*.38,.72,-.04],[0,0,0],[.17,.19,.1]),t.add(ct(12),"#ff9db5","matte",[a*.38,.71,.03],[0,0,0],[.1,.12,.06]),t.add(ct(12),n,"matte",[a*.2,.5,.34],[0,0,0],[.16,.17,.1]),ur(t,a*.2,.46,.37,.125,"#2f9a3c"),r(a*.45,.5,.15,.075),r(a*.48,.3,.1,.06),r(a*.3,.78,.15,.06),r(a*.42,.4,-.2,.09),r(a*.25,.65,-.35,.09);for(let o of[-1,0,1])t.add(ie(.008,.004,.32,4),"#ffffff","matte",[a*.4,.22+o*.05,.43],[0,0,Math.PI/2+a*o*.2])}r(0,.9,.12,.06),r(0,.7,-.45,.09),t.add(ct(12),"#e8577a","paint",[0,.31,.53],[0,0,0],[.085,.06,.055]),t.add(xe([[-.14,.16,.47],[-.06,.13,.51],[0,.18,.53],[.06,.13,.51],[.14,.16,.47]],.015,12,5),"#5d2b20","matte")}},uv=(i,t)=>{i.add(ue(1,.16,2.1,.07),"#3a3440","metal",[0,.3,0]);for(let e of[.82,-.78])i.add(ie(.06,.06,1.5,10),"#c9ccd6","metal",[0,.36,e],[0,0,Math.PI/2]);i.add(xe([[-.62,.34,1.1],[-.35,.34,1.36],[.35,.34,1.36],[.62,.34,1.1]],.075,14,8),"#e9ecf2","metal"),i.add(xe([[-.6,.36,-1.08],[-.35,.36,-1.22],[.35,.36,-1.22],[.6,.36,-1.08]],.065,14,8),"#e9ecf2","metal");for(let e of[-1,1])i.add(xe([[e*.34,.5,-.75],[e*.42,.62,-1.05],[e*.42,.72,-1.36]],.085,10,10),"#d7dae3","metal"),i.add(ie(.12,.1,.12,12),"#8f93a0","metal",[e*.42,.735,-1.4],[-1.25,0,0]),i.add(ue(.2,.1,.75,.05),t,"paint",[e*.72,.34,0]);i.add(xe([[.72,.45,.1],[.86,.62,.15],[.86,.72,.3],[.86,.74,.5]],.035,10,8),"#e8b53a","metal"),i.add(Mn(.16,.34,18),"#e8b53a","metal",[.86,.75,.62],[-Math.PI/2,0,0]),i.add(Je(.16,.022,20),"#f6cf66","metal",[.86,.75,.79]),i.add(ct(14),"#2a2230","paint",[.86,.72,.16],[0,0,0],[.1,.1,.14]),i.add(ie(.035,.035,.5,8),"#8f93a0","metal",[0,.72,.55],[-.95,0,0])},dv={plons(i){i.add(Fh([[0,0],[.5,.02],[.66,.2],[.72,.48],[.8,.55],[.78,.6],[.68,.56],[.6,.3],[.4,.14],[0,.12]],30),"#fdfdff","paint",[0,.38,0],[0,0,0],[.92,1,1.48]),i.add(Je(.75,.055,34),"#2fb5e0","paint",[0,.955,0],[Math.PI/2,0,0],[.92,1.48,1]);for(let[e,n]of[[.5,.75],[-.5,.75],[.5,-.75],[-.5,-.75]])i.add(ct(12),"#e8b53a","metal",[e,.34,n],[0,0,0],[.11,.16,.13]);i.add(xe([[0,.9,1],[0,1.3,1],[0,1.36,.84],[0,1.24,.74]],.055,14,10),"#e8b53a","metal");for(let e of[-1,1])i.add(ie(.03,.03,.24,8),"#e8b53a","metal",[e*.16,1.05,1],[0,0,Math.PI/2]),i.add(ct(10),e>0?"#ff5040":"#3a8fff","paint",[e*.28,1.05,1],[0,0,0],.07);for(let[e,n,s,r]of[[.45,1.02,-.7,.17],[.2,1.08,-.85,.2],[-.1,1.06,-.9,.22],[-.38,1.03,-.78,.18],[.55,.98,-.45,.12],[-.56,.98,-.5,.13],[.05,1.22,-.88,.14]])i.add(ct(14),"#ffffff","paint",[e,n,s],[0,0,0],r);i.add(ct(14),"#ffd23c","paint",[.5,1.03,.72],[0,0,0],[.15,.11,.19]),i.add(ct(12),"#ffd23c","paint",[.5,1.18,.83],[0,0,0],.1),i.add(Mn(.05,.1,8),"#ff7a2e","paint",[.5,1.17,.95],[1.57,0,0])},sloom(i){i.add(ie(.6,.64,2,22),"#8a5f3a","matte",[0,.66,0],[Math.PI/2,0,0],1,(t,e,n)=>.75+.35*Math.abs(Math.sin(Math.atan2(e-.66,t)*9)));for(let t of[1.005,-1.005])for(let e=0;e<4;e++)i.add(ie(.56-e*.14,.56-e*.14,.02+e*.012,22),e%2?"#c99559":"#eac88f","matte",[0,.66,t],[Math.PI/2,0,0]);i.add(ue(.86,.3,.95,.14),"#5a3d26","matte",[0,1.16,-.15]),i.add(ue(.9,.5,.16,.07),"#8ac63f","paint",[0,1.36,-.62],[-.15,0,0]);for(let[t,e,n]of[[.5,1.05,.6],[-.48,1.1,.3],[.55,.9,-.6],[-.5,1,-.75]])i.add(ct(12),"#7fbf45","matte",[t,e,n],[0,0,0],[.2,.09,.24]);for(let[t,e,n]of[[.36,.75,.14],[.2,.88,.1],[-.4,-.85,.13]])i.add(ie(.04*n*8,.05*n*8,.2,8),"#fff3da","matte",[t,1.2,e]),i.add(new si(1,16,8,0,ne,0,1.6),"#ff5040","paint",[t,1.28,e],[0,0,0],[n,n*.8,n]),i.add(ct(6),"#fff","paint",[t+n*.4,1.28+n*.6,e+n*.3],[0,0,0],n*.18);i.add(xe([[-.5,.95,.75],[-.75,1.2,.85],[-.72,1.45,.95]],.06,8,7),"#7b5433","matte"),i.add(ct(10),"#8ac63f","matte",[-.72,1.55,.97],[.4,0,.3],[.14,.05,.24])},kwebbel(i){let t="#d79a4a";for(let n=0;n<5;n++)for(let s=0;s<22;s++){let r=s/22*ne,a=(s+n)%2*.05;i.add(ue(.235,.13,.1,.04,1),(s+n)%2?t:"#b97a34","matte",[Math.cos(r)*(.66+n*.03+a),.46+n*.115,Math.sin(r)*(.98+n*.035+a)],[0,-r+Math.PI/2,0])}i.add(Je(.83,.07,30),"#e6b15f","matte",[0,1,0],[Math.PI/2,0,0],[.97,1.4,1]),i.add(ie(.6,.55,.1,20),"#8a5a2c","matte",[0,.45,0],[0,0,0],[1,1,1.5]);let e=[["#ff4b3a",.3,1.06,.95,.2],["#ffb02e",-.05,1.1,1,.22],["#8fd44a",-.38,1.05,.88,.19],["#8a3fd0",.5,1.02,.7,.13],["#8a3fd0",.56,1.1,.6,.12],["#ff4b3a",-.3,1.08,-.95,.2],["#ffb02e",.08,1.12,-1.02,.22],["#8fd44a",.42,1.06,-.9,.19]];for(let[n,s,r,a,o]of e)i.add(ct(16),n,"paint",[s,r,a],[0,0,0],o),i.add(ie(.012,.016,.1,5),"#5a3a22","matte",[s,r+o,a]),i.add(ct(8),"#4f9a34","matte",[s+.06,r+o+.03,a],[0,0,.4],[.07,.015,.035]);i.add(xe([[-.8,1,-.3],[-.78,1.5,-.5],[0,1.95,-.62],[.78,1.5,-.5],[.8,1,-.3]],.05,24,8),"#e6b15f","matte")},klieder(i){i.add(ie(.68,.68,.78,30),"#e9ecf4","metal",[0,.74,-.05],[0,0,0],[1,1,1.25]),i.add(ie(.69,.69,.46,30),"#b45be0","paint",[0,.72,-.05],[0,0,0],[1,1,1.25]);for(let e of[.38,1.13])i.add(Je(.69,.045,30),"#cfd3de","metal",[0,e,-.05],[Math.PI/2,0,0],[1,1.25,1]);let t=["#ff4b3a","#ffd23c","#2fb5e0","#5fd13e","#ff7ab8"];for(let e=0;e<15;e++){let n=e/15*ne+.2,s=.14+e*7%5*.08,r=Math.cos(n)*.7,a=Math.sin(n)*.875-.05;i.add(bi(.065,s,8),t[e%5],"paint",[r,1.1-s/2,a]),i.add(ct(10),t[e%5],"paint",[r,1.13,a],[0,0,0],[.1,.07,.1])}i.add(ie(.5,.5,.07,30),"#e9ecf4","metal",[0,.66,.93],[.42,0,0]),i.add(Je(.5,.04,30),"#cfd3de","metal",[0,.67,.93],[Math.PI/2+.42,0,0]),i.add(ct(20),"#ffd23c","paint",[0,.69,.94],[.42,0,0],[.4,.07,.4]);for(let[e,n]of[[-.2,.2],[.02,.3],[.22,.16]])i.add(bi(.06,n,8),"#ffd23c","paint",[e,.5-n/2,1.36]);for(let e of[-1,1])i.add(ie(.035,.045,.8,8),"#e0a45a","paint",[e*.42,1.35,-.95],[-.5,0,-e*.15]),i.add(ie(.08,.07,.16,10),"#d7dae3","metal",[e*.48,1.72,-1.15],[-.5,0,-e*.15]),i.add(Mn(.09,.28,10),e>0?"#ff4b3a":"#2fb5e0","matte",[e*.51,1.92,-1.26],[-.5,0,-e*.15])},boing(i){let t="#ff5d8f";i.add(Fh([[0,0],[.45,.03],[.62,.22],[.66,.5],[.6,.5],[.5,.25],[0,.15]],26),"#58b947","paint",[0,.36,0],[0,0,0],[1,1,1.4]);for(let e=0;e<9;e++){let n=e/9*ne+.35;if(Math.abs(Math.sin(n)-.95)<.02)continue;let s=Math.cos(n),r=Math.sin(n);i.add(ct(16),e%2?t:"#ff85ab","paint",[s*.7,.88,r*1],new Pe().setFromEuler(new En(0,-n,0)).multiply(new Pe().setFromEuler(new En(0,0,-.5))),[.07,.42,.36],(a,o)=>.72+.35*fe((o-.5)/.7,0,1))}for(let e of[-1,1])i.add(ct(14),"#7fd05a","paint",[e*.78,.5,-.35],[0,e*.3,e*.5],[.3,.05,.55]),i.add(xe([[e*.15,.8,1.05],[e*.25,1.25,1.3],[e*.3,1.35,1.5]],.028,10,6),"#ffd23c","paint"),i.add(ct(10),"#ffb02e","paint",[e*.3,1.37,1.53],[0,0,0],.085);for(let e=0;e<6;e++)i.add(ct(10),"#bff2ff","paint",[Math.cos(e*2.1)*.72,.72+e%3*.13,Math.sin(e*2.1)*1.12],[0,0,0],.05)},vlek(i){i.add(ie(.66,.56,.62,28),"#d8432f","paint",[0,.7,0],[0,0,0],[1,1,1.42]);for(let t of[.42,.99])i.add(Je(t>.6?.67:.58,.06,30),"#ffcf3c","metal",[0,t,0],[Math.PI/2,0,0],[1,1.42,1]);for(let t=0;t<14;t++){let e=t/14*ne,n=(t+.5)/14*ne;for(let[s,r]of[[e,n],[n,e+ne/14]])i.add(xe([[Math.cos(s)*.685,s===e?.97:.45,Math.sin(s)*.97],[Math.cos(r)*.66,s===e?.45:.97,Math.sin(r)*.94]].map((a,o)=>{let l=a[1]<.6;return[a[0]*(l?.9:1),a[1],a[2]*(l?.9:1)]}),.022,2,5),"#fff3da","matte")}i.add(ct(20),"#2fb5a0","paint",[0,.6,1.02],[.3,0,0],[.5,.14,.34]);for(let t of[-1,0,1])i.add(ct(12),t?"#fff3da":"#ffcf3c","paint",[t*.24,.72,1.06+(t?0:.06)],[.3,0,0],[.09,.04,.09]);for(let t of[-1,1])i.add(ie(.2,.17,.3,18),"#2fb5a0","paint",[t*.58,1.12,-.72]),i.add(ie(.205,.205,.04,18),"#fff3da","matte",[t*.58,1.28,-.72]),i.add(ie(.035,.035,.75,8),"#e0a45a","paint",[t*.3,1.35,-1],[-.5,0,t*.5]),i.add(ct(10),"#fff3da","paint",[t*.13,1.65,-1.18],[0,0,0],.1)}},zh={plons:.5,sloom:1.02,kwebbel:.62,klieder:.85,boing:.62,vlek:.82},Hh=null,Gh=null,Xl=null;function fv(){if(Hh)return Hh;let i=new Me;i.add(Je(.27,.125,26),"#26222a","matte",[0,0,0],[0,Math.PI/2,0],[1,1,1.25]);for(let t=0;t<14;t++){let e=t/14*ne;i.add(new kn(.26,.07,.07),"#1b181f","matte",[0,Math.sin(e)*.385,Math.cos(e)*.385],[-e,0,0])}i.add(ie(.2,.2,.2,20),"#f6ead0","paint",[0,0,0],[0,0,Math.PI/2]);for(let t of[-1,1]){i.add(Je(.19,.03,20),"#ffcf3c","metal",[t*.1,0,0],[0,Math.PI/2,0]),i.add(ct(12),"#ffcf3c","metal",[t*.1,0,0],[0,0,0],[.06,.07,.07]);for(let e=0;e<5;e++){let n=e/5*ne;i.add(ct(8),"#12a391","paint",[t*.1,Math.sin(n)*.125,Math.cos(n)*.125],[0,0,0],[.02,.035,.035])}}return Hh=i}function wf(i){let t=Nn[i],e=new We,n=new We,s=new Me;uv(s,t.col),dv[t.id](s),n.add(s.mesh());let r=new We,a=new Me,o=new Me;hv[t.id](a,o);let l=o.mesh();l.position.set(0,.62,.02);let c=a.mesh();r.add(c,l),r.position.set(0,zh[t.id],-.2),n.add(r);let h=new Me;h.add(Je(.19,.035,20),"#3a2a24","matte"),h.add(ct(10),t.col,"paint",[0,0,0],[0,0,0],[.06,.06,.03]);for(let m=0;m<3;m++)h.add(ie(.015,.015,.19,6),"#c9ccd6","metal",[Math.sin(m*2.09)*.09,Math.cos(m*2.09)*.09,0],[0,0,-m*2.09]);let u=h.mesh(!1);u.position.set(0,zh[t.id]+.27,.42),u.rotation.x=-.55,n.add(u);let d=[];for(let[m,_]of[[-.78,.82],[.78,.82],[-.8,-.78],[.8,-.78]]){let T=new We,w=fv().mesh(),b=_<0?1.06:.92;w.scale.setScalar(b),T.position.set(m,.385*b+.03,_),T.add(w),e.add(T),d.push([T,w])}Xl||(Xl=new Re({transparent:!0,depthWrite:!1,blending:wn,uniforms:{uT:{value:0}},vertexShader:"varying float y;uniform float uT;void main(){y=position.y;vec3 p=position;p.xz*=1.+.18*sin(uT*50.+p.y*9.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float y;void main(){float t=clamp(y,0.,1.);vec3 c=mix(vec3(1.2,1.5,3.),vec3(3.2,1.1,.18),smoothstep(0.,.45,t));gl_FragColor=vec4(c*(1.-t)*1.3,1.);}"}));let f=[-1,1].map(m=>{let _=new le(new _s(.17,1,12,4,!0).translate(0,.5,0),Xl);return _.position.set(m*.42,.75,-1.42),_.rotation.x=-1.38,_.visible=!1,n.add(_),_});Gh||(Gh=Hi(64,64,m=>{let _=m.createRadialGradient(32,32,4,32,32,32);_.addColorStop(0,"rgba(0,0,0,.62)"),_.addColorStop(.55,"rgba(0,0,0,.4)"),_.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=_,m.fillRect(0,0,64,64)}));let x=new le(new je(2.5,3.6).rotateX(-Math.PI/2),new vi({map:Gh,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));x.renderOrder=1;let v=new le(ct(32),new Oi({color:"#dff8ff",roughness:.02,transparent:!0,opacity:.15,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessMinimum:150,iridescenceThicknessMaximum:600,envMapIntensity:2.6,clearcoat:1,depthWrite:!1,emissive:"#4fc4ff",emissiveIntensity:.12}));v.scale.setScalar(1.9),v.position.y=1.05,v.visible=!1,v.renderOrder=7,e.add(v),e.add(n);let g={roll:0,pitch:0,spin:0,hr:0};return{root:e,blob:x,ch:t,i,bub:v,anim(m,_){g.roll=gn(g.roll,_.steer*.1+_.slip*.16,9,m),g.pitch=gn(g.pitch,_.boost?-.11:_.air?-.09:0,8,m),n.rotation.set(g.pitch,0,g.roll),n.position.y=(_.air?0:Math.sin(_.t*38+i)*.011*fe(_.v/15,0,1))+(_.v<.5?Math.sin(_.t*26)*.008:0);for(let T=0;T<4;T++){let[w,b]=d[T];b.rotation.x+=_.v*m/.4,T<2&&(w.rotation.y=gn(w.rotation.y,-_.steer*.45+_.slip*.35,12,m))}u.rotation.z=gn(u.rotation.z,_.steer*.9,12,m),g.hr=gn(g.hr,-_.steer*.42-_.slip*.25,8,m),l.rotation.set(_.spin?0:Math.sin(_.t*9+i)*.02,g.hr+(_.look||0),_.steer*.13+(_.spin?Math.sin(_.t*22)*.35:0)),r.rotation.z=gn(r.rotation.z,-_.steer*.12,8,m),r.position.y=zh[t.id]+(_.happy?Math.abs(Math.sin(_.t*7+i))*.22:0),l.scale.y=1+Math.sin(_.t*17+i*2)*.012,Xl.uniforms.uT.value=_.t;for(let T of f)T.visible=!!_.boost,T.scale.set(1,1.1+Math.random()*.5,1);v.visible=!!_.shield,_.shield&&v.scale.setScalar(1.86+Math.sin(_.t*6)*.05)}}}var ql=class{constructor(t=700){this.n=t,this.i=0,this.d=[];for(let s=0;s<t;s++)this.d.push({l:0});let e=this.g=new ye;this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t);let n=(s,r,a)=>{let o=new Be(r,a);o.setUsage(hh),e.setAttribute(s,o)};n("position",this.p,3),n("c",this.c,4),n("s",this.s,1),this.m=new Re({transparent:!0,depthWrite:!1,blending:Bo,blendSrc:zo,blendDst:ea,uniforms:{px:{value:500}},vertexShader:"attribute vec4 c;attribute float s;uniform float px;varying vec4 q;void main(){q=c;vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;gl_PointSize=min(s*px/-e.z,300.);}",fragmentShader:"varying vec4 q;void main(){float d=smoothstep(.5,.12,length(gl_PointCoord-.5));gl_FragColor=q*d;}"}),this.o=new xs(e,this.m),this.o.frustumCulled=!1,this.o.renderOrder=8}add(t,e,n,s,r,a,o,l,c,h,u=1,d=!1,f=0,x=0){let v=this.d[this.i=(this.i+1)%this.n];Object.assign(v,{x:t,y:e,z:n,vx:s,vy:r,vz:a,l:o,L:o,s0:l,s1:c,r:h[0],gg:h[1],b:h[2],a:u,add:d,gr:f,drag:x})}burst(t,e,n,s,r,a,o={}){for(let l=0;l<s;l++){let c=Math.random()*ne,h=Math.random()*1.4-.2,u=r*(.4+Math.random()*.8);this.add(t,e,n,Math.cos(c)*u*Math.cos(h),Math.sin(h)*u+(o.up||2),Math.sin(c)*u*Math.cos(h),(o.life||.9)*(.6+Math.random()*.7),o.s||.2,o.s1??.08,a[l%a.length],o.a??1,o.add,o.gr??-9,o.drag||0)}}step(t,e){this.m.uniforms.px.value=e;for(let n=0;n<this.n;n++){let s=this.d[n];if(s.l<=0){this.s[n]=0;continue}s.l-=t,s.vy+=s.gr*t;let r=1-s.drag*t;s.vx*=r,s.vz*=r,s.vy*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let a=Math.max(0,s.l/s.L),o=s.a*Math.min(1,a*2);this.p[n*3]=s.x,this.p[n*3+1]=s.y,this.p[n*3+2]=s.z,this.c[n*4]=s.r*o,this.c[n*4+1]=s.gg*o,this.c[n*4+2]=s.b*o,this.c[n*4+3]=s.add?0:o,this.s[n]=s.s1+(s.s0-s.s1)*a}for(let n of["position","c","s"])this.g.attributes[n].needsUpdate=!0}},Zn=i=>{let t=new Ft(i);return[t.r,t.g,t.b]};function Tf(i,t){let e=new We,n=oi(21),s=[],r=[],a=["#ff5d8f","#ffb02e","#2fb5e0","#8a5be0"];for(let b of i.def.boxes)[-4.6,-1.55,1.55,4.6].forEach((y,p)=>{let M=b*i.L,I=i.pos(M,y),A=new Me,z=a[p];A.add(ue(1.25,1.15,1.25,.16,3),z,"paint"),A.add(ue(1.32,.3,.34,.06,2),"#fff3da","paint",[0,.5,0]),A.add(ue(.34,.3,1.32,.06,2),"#fff3da","paint",[0,.5,0]);for(let U of[[.33,0],[0,.33]])A.add(ue(U[0]?.34:1.31,1.18,U[0]?1.31:.34,.05,2),"#fff3da","paint");for(let U of[-1,1])A.add(Je(.22,.075,16),"#ffe15a","paint",[U*.24,.82,0],[.2,0,U*.5]);A.add(ct(10),"#ffe15a","paint",[0,.72,0],[0,0,0],.12);let X=A.mesh();X.position.set(I.x,i.at(i.py,M)+1.15,I.z),e.add(X),r.push({s:M,d:y,g:X,t:0,y:X.position.y})});let o=[],l=["#39d0ff","#ff6ab0","#8fe85a","#ffb13a"];for(let[b,y,p]of[[.045,0,2],[.17,-3,0],[.2,3,0],[.31,0,3],[.375,-3.5,0],[.43,2,0],[.5,0,-3],[.56,3,0],[.675,-3,0],[.72,0,3],[.78,2,0],[.86,-2,3],[.965,0,-2]])for(let M=0;M<6;M++){let I=b*i.L+M*3.1,A=y+Math.sin(M/5*Math.PI)*p;o.push({s:I,d:A,t:0,c:M%4})}let c=new Me;c.add(ct(20),"#ffffff","paint",[0,0,0],[0,0,0],.42);let h=new Oi({vertexColors:!0,roughness:.04,clearcoat:1,envMapIntensity:1.9,emissiveIntensity:t?.9:.35,emissive:"#ffffff"});h.onBeforeCompile=b=>{b.uniforms.uT=xn,b.vertexShader=`varying vec3 oP;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),b.fragmentShader=`varying vec3 oP;uniform float uT;
`+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float sw=sin(atan(oP.z,oP.x)*2.+oP.y*13.);float sm=smoothstep(.25,.5,sw);vec3 bc=diffuseColor.rgb;diffuseColor.rgb=mix(bc,vec3(1.),sm*.85);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=mix(bc,vec3(1.),sm*.5)*.6;")};let u=new Vn(c.geos().paint,h,o.length),d=new ee,f=new Pe,x=new L(.2,1,.1).normalize(),v=new L,g=new L;o.forEach((b,y)=>{let p=i.pos(b.s,b.d);b.x=p.x,b.z=p.z,b.y=i.ground(b.s,b.d)+.75,u.setColorAt(y,new Ft(l[b.c]))}),u.castShadow=!0,u.frustumCulled=!1,e.add(u),s.push((b,y)=>{for(let p of r)p.t>0?(p.t-=b,p.g.visible=p.t<=0,p.pop=0):(p.pop=Math.min(1,(p.pop??1)+b*3),p.g.scale.setScalar(.25+.75*p.pop),p.g.rotation.set(Math.sin(y*1.3+p.d)*.14,y*1.1+p.d,0),p.g.position.y=p.y+Math.sin(y*2.4+p.d)*.15);o.forEach((p,M)=>{p.t>0&&(p.t-=b);let I=p.t>0?1e-4:1;u.setMatrixAt(M,d.compose(v.set(p.x,p.y+Math.sin(y*3+M)*.09,p.z),f.setFromAxisAngle(x,y*2.2+M*.5),g.set(I,I,I)))}),u.instanceMatrix.needsUpdate=!0});let m=new Re({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{uT:xn},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uT;void main(){vec2 p=v;float y=fract(p.y*3.-abs(p.x-.5)*1.5-uT*1.9);float a=smoothstep(.02,.1,y)*smoothstep(.62,.5,y);float e=smoothstep(0.,.05,p.x)*smoothstep(1.,.95,p.x)*smoothstep(0.,.04,p.y)*smoothstep(1.,.96,p.y);float br=1.-smoothstep(.0,.045,min(p.x,1.-p.x))*1.;vec3 c=mix(vec3(.02,.20,.17),vec3(1.9,1.35,.12),a);c=mix(c,vec3(.15,1.5,1.2),br);gl_FragColor=vec4(c,(.82+.18*a)*max(e,br));}"}),_=i.def.pads.map(([b,y])=>({s:b*i.L,d:y,w:1.9,len:7})),T=(b,y,p,M,I,A=8)=>{let z=[],X=[],U=[];for(let C=0;C<=A;C++){let O=b+y*C/A;for(let P of[-1,0,1]){let V=i.pos(O,p+P*M);z.push(V.x,I(O,p+P*M),V.z),X.push((P+1)/2,C/A)}if(C<A)for(let P=0;P<2;P++){let V=C*3+P;U.push(V,V+1,V+3,V+1,V+4,V+3)}}let Z=new ye;return Z.setAttribute("position",new Vt(z,3)),Z.setAttribute("uv",new Vt(X,2)),Z.setIndex(U),Z.computeVertexNormals(),Z};m.side=Oe;for(let b of _){let y=new le(T(b.s,b.len,b.d,b.w,(p,M)=>i.at(i.py,p)+.1),m);y.renderOrder=1,e.add(y)}let w=Hi(512,512,(b,y)=>{for(let p=0;p<8;p++){b.fillStyle=["#b98450","#a87340","#c59160","#9c6a3b"][p%4],b.fillRect(0,p*64,y,64),b.fillStyle="rgba(40,20,8,.5)",b.fillRect(0,p*64,y,4),b.fillStyle="rgba(255,255,255,.1)",b.fillRect(0,p*64+5,y,5);for(let M=0;M<14;M++)b.fillStyle="rgba(60,32,14,.18)",b.fillRect(n()*y,p*64+10+n()*48,40+n()*160,2)}b.strokeStyle="#ffd23c",b.lineWidth=44,b.lineJoin="miter";for(let p=0;p<2;p++)b.beginPath(),b.moveTo(90,300+p*170),b.lineTo(256,150+p*170),b.lineTo(422,300+p*170),b.stroke()});for(let b of i.ramps){let y=(A,z)=>i.at(i.py,A)+Math.pow(Math.max(0,i.wrap(A-b.s)>b.len+1?0:i.wrap(A-b.s))/b.len,1.35)*b.h+.06,p=new le(T(b.s,b.len,b.d,b.w,y,10),new Fe({map:w,roughness:.7,side:Oe}));p.castShadow=p.receiveShadow=!0,e.add(p);let M=new Me,I=A=>i.at(i.py,A);for(let A of[-1,1]){let z=[];for(let X=0;X<=8;X++){let U=b.s+b.len*X/8,Z=i.pos(U,b.d+A*b.w);z.push([Z.x,y(U)+.05,Z.z]),X>1&&X%2===0&&M.add(ie(.1,.1,y(U)-I(U),8),"#7b5433","matte",[Z.x,(y(U)+I(U))/2,Z.z])}M.add(xe(z,.11,12,8),"#12a391","paint")}for(let A=0;A<5;A++){let z=i.pos(b.s+b.len-.05,b.d+(A-2)*b.w*.42);M.add(ue(.18,b.h,.18,.03,1),"#7b5433","matte",[z.x,I(b.s+b.len)+b.h/2,z.z])}e.add(M.mesh())}return{group:e,boxes:r,mar:o,pads:_,step:(b,y)=>s.forEach(p=>p(b,y))}}function Af(){let i=new Me,t=oi(3);i.add(ct(22),"#d3123f","paint",[0,0,0],[0,0,0],[1.15,.13,1.05]);for(let e=0;e<9;e++){let n=e/9*ne;i.add(ct(12),"#d3123f","paint",[Math.cos(n)*1.05,0,Math.sin(n)*1],[0,0,0],[.28+t()*.25,.1,.26+t()*.22])}for(let e=0;e<7;e++)i.add(ct(10),"#ff5470","paint",[(t()-.5)*1.3,.1,(t()-.5)*1.3],[0,0,0],[.13,.1,.13]);return i.mesh()}function Rf(i){let t=new Me;return t.add(ct(22),i,"paint",[0,0,0],[0,0,0],[.5,.5,.6]),t.add(Mn(.12,.16,10),i,"paint",[0,0,-.64],[Math.PI/2,0,0]),t.add(ct(10),"#ffffff","glow",[.18,.26,.3],[0,0,0],[.1,.06,.08]),t.mesh()}function Cf(){let i=new le(new qr(.72,1,48).rotateX(-Math.PI/2),new vi({color:new Ft(3,2.1,.5),transparent:!0,depthWrite:!1,blending:wn,side:Oe}));return i.renderOrder=6,i}var pv=["boost","toet","pak","bel","tol","coin","splash","pop","hit","jump","drop","win","lose"],mv={boost:.7,toet:.6,pak:.6,bel:.7,tol:.6,coin:.38,splash:.8,pop:.5,hit:.5,drop:.5,jump:.3,win:.8,lose:.6},qt,Jn,dr,as,xa=!0,kh=null,An=null,As=null,va={},Wh={},If={},kt={unlock(){if(!qt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;qt=new i,Jn=qt.createGain(),Jn.gain.value=xa?1:0;let t=qt.createDynamicsCompressor();Jn.connect(t),t.connect(qt.destination),dr=qt.createGain(),dr.gain.value=.5,dr.connect(Jn),pv.forEach(_a),_a("sfeer").then(d=>{if(!d)return;As=qt.createBufferSource(),As.buffer=d,As.loop=!0,As.loopStart=.15,As.loopEnd=d.duration-.15;let f=qt.createGain();f.gain.value=.16,As.connect(f),f.connect(Jn),As.start()});let e=qt.createOscillator(),n=qt.createOscillator(),s=qt.createBiquadFilter(),r=qt.createGain();e.type="sawtooth",n.type="square",e.frequency.value=n.frequency.value=40,s.type="lowpass",s.frequency.value=300,r.gain.value=0;let a=qt.createGain();a.gain.value=.35,e.connect(s),n.connect(a),a.connect(s),s.connect(r),r.connect(Jn),e.start(),n.start();let o=qt.createBuffer(1,qt.sampleRate,qt.sampleRate),l=o.getChannelData(0);for(let d=0;d<l.length;d++)l[d]=Math.random()*2-1;let c=qt.createBufferSource();c.buffer=o,c.loop=!0;let h=qt.createBiquadFilter();h.type="bandpass",h.frequency.value=900,h.Q.value=.8;let u=qt.createGain();u.gain.value=0,c.connect(h),h.connect(u),u.connect(Jn),c.start(),as={o1:e,o2:n,f:s,g:r,nf:h,ng:u}}qt.state!=="running"&&qt.resume().catch(()=>{})},set(i){xa=i,Jn&&(Jn.gain.value=i?1:0)},play(i,t=1,e=1){if(!qt||!xa)return;let n=qt.currentTime;if(n-(If[i]||-1)<.05)return;if(If[i]=n,!va[i])return void _a(i);let s=qt.createBufferSource(),r=qt.createGain();return s.buffer=va[i],s.playbackRate.value=e,r.gain.value=(mv[i]||.8)*t,s.connect(r),r.connect(Jn),s.start(),s},say(i){!qt||!xa||_a(i).then(t=>{if(!t)return;let e=qt.createBufferSource(),n=qt.createGain();e.buffer=t,n.gain.value=1.05,e.connect(n),n.connect(Jn),dr.gain.setTargetAtTime(.2,qt.currentTime,.05),dr.gain.setTargetAtTime(.5,qt.currentTime+t.duration,.25),e.start()})},beep(i,t=.16,e=.25){if(!qt||!xa)return;let n=qt.currentTime,s=qt.createOscillator(),r=qt.createGain();s.type="triangle",s.frequency.value=i,r.gain.setValueAtTime(e,n),r.gain.exponentialRampToValueAtTime(1e-4,n+t),s.connect(r),r.connect(Jn),s.start(n),s.stop(n+t+.02)},music(i,t=1){if(kh===i&&An){An.playbackRate.value=t;return}if(An){try{An.stop()}catch{}An=null}kh=i,!(!i||!qt)&&_a("m_"+i).then(e=>{!e||kh!==i||An||(An=qt.createBufferSource(),An.buffer=e,An.loop=!0,An.loopStart=.06,An.loopEnd=e.duration-.06,An.playbackRate.value=t,An.connect(dr),An.start(0,.06))})},engine(i,t,e,n,s){if(!as)return;let r=qt.currentTime,a=38+i*3.1+(t?26:0);as.o1.frequency.setTargetAtTime(a,r,.05),as.o2.frequency.setTargetAtTime(a*.503,r,.05),as.f.frequency.setTargetAtTime(220+i*26+(t?500:0),r,.08),as.g.gain.setTargetAtTime(s?.075+i*.0012:0,r,.08),as.nf.frequency.setTargetAtTime(n?420:1300,r,.05),as.ng.gain.setTargetAtTime(s?e?.09:n?.1:.012:0,r,.06)},pause(i){qt&&(i?qt.suspend():qt.resume()).catch(()=>{})},get ready(){return!!qt}};function _a(i){return va[i]?Promise.resolve(va[i]):qt?Wh[i]||(Wh[i]=(async()=>{try{let t,e=window.TT_ASSETS&&window.TT_ASSETS[i];if(e){let n=atob(e),s=new Uint8Array(n.length);for(let r=0;r<s.length;r++)s[r]=n.charCodeAt(r);t=s.buffer}else{let n=await fetch("audio/"+i+".mp3");if(!n.ok)throw 0;t=await n.arrayBuffer()}return va[i]=await new Promise((n,s)=>qt.decodeAudioData(t,n,s))}catch{return delete Wh[i],null}})()):Promise.resolve(null)}var xr=i=>document.querySelector(i),ui=xr("#ui"),Yt=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.innerHTML=e),n},Qe=(i,t="")=>`<svg viewBox="0 0 64 64" ${t}>${i}</svg>`,hi='stroke="#0d2f28" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',$e={pepper:Qe(`<path ${hi} fill="#ff4b2e" d="M44 18c10 8 8 34-22 40-8 1-14-3-14-7 14 0 20-10 20-20 0-9 8-18 16-13z"/><path ${hi} fill="#5fc13e" d="M34 20c2-7 12-9 15 1-5-3-9 2-15-1zM43 14c0-5 3-8 8-8"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M42 27c2 8-1 15-7 20"/>`),jam:Qe(`<path ${hi} fill="#e0184a" d="M14 24h36l3 8v20a7 7 0 0 1-7 7H18a7 7 0 0 1-7-7V32z"/><path ${hi} fill="#ffb02e" d="M12 10h40v13H12z"/><path ${hi} fill="#fff3da" d="M18 36h28v14H18z"/><circle cx="32" cy="43" r="4.500" fill="#e0184a"/>`),ballon:Qe(`<path ${hi} fill="#2fb5e0" d="M32 50C10 40 12 7 32 7s22 33 0 43z"/><path ${hi} fill="#2fb5e0" d="m27 57 5-7 5 7z"/><path fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" d="M23 27c0-6 3-10 7-11"/>`),bel:Qe(`<circle ${hi} cx="32" cy="32" r="25" fill="#bdf0ff"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M17 30c1-7 6-12 12-13"/><circle cx="45" cy="44" r="3.500" fill="#ff9fd0"/><circle cx="38" cy="49" r="2" fill="#fff"/>`),toet:Qe(`<path ${hi} fill="#ffc02e" d="M24 26 54 10v44L24 38z"/><path ${hi} fill="#e8432f" d="M8 25h10a6 6 0 0 1 6 6v2a6 6 0 0 1-6 6H8a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z"/><path ${hi} fill="#ffe07a" d="M54 10c6 6 6 38 0 44-4-8-4-36 0-44z"/>`),drift:Qe('<path fill="none" stroke="#fff3da" stroke-width="6" stroke-linecap="round" d="M12 54c0-26 12-36 34-36M26 56c0-18 8-24 22-24"/><path fill="#fff3da" d="m42 6 18 12-18 12z"/>'),l:Qe('<path fill="#fff3da" d="M44 10v44L12 32z"/>'),r:Qe('<path fill="#fff3da" d="M20 10v44l32-22z"/>'),back:Qe('<path fill="none" stroke="#fff3da" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M40 12 20 32l20 20"/>'),pause:Qe('<path stroke="#fff3da" stroke-width="10" stroke-linecap="round" d="M22 14v36M42 14v36"/>'),on:Qe('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M10 24h11l13-11v38L21 40H10z"/><path fill="none" stroke="#fff3da" stroke-width="5" stroke-linecap="round" d="M43 24q5 8 0 16M51 17q10 15 0 30"/>'),off:Qe('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M10 24h11l13-11v38L21 40H10z"/><path stroke="#fff3da" stroke-width="5" stroke-linecap="round" d="m44 24 14 16M58 24 44 40"/>'),full:Qe('<path fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M10 24V10h14M40 10h14v14M54 40v14H40M24 54H10V40"/>'),small:Qe('<path fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M24 10v14H10M54 24H40V10M40 54V40h14M10 40h14v14"/>'),home:Qe('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M32 10 8 32h7v20h12V38h10v14h12V32h7z"/>'),star:i=>Qe(`<path fill="${i?"#ffc02e":"#dcc79a"}" stroke="#0d2f28" stroke-width="4" stroke-linejoin="round" d="m32 5 8 17 19 2-14 13 4 19-17-10-17 10 4-19L5 24l19-2z"/>`),mar:Qe('<circle cx="32" cy="32" r="26" fill="#39d0ff"/><path fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" d="M16 40c8 4 10-18 18-16s8 12 14 8"/>')},Hf={pepper:"Turbopeper!",jam:"Plakjam!",ballon:"Waterballon!",bel:"Zeepbel!",toet:"Megatoeter!"},Gf=[{id:"rustig",n:"Rustig",top:20,ai:.915,rub:.36},{id:"vlot",n:"Vlot",top:25,ai:.985,rub:.24},{id:"turbo",n:"Turbo",top:30,ai:1.005,rub:.15}],gv=Object.keys(Hl),Vf={dag:"jungle",avond:"woud",nacht:"pool"},Ma=3,kf="toetertoer-v1",$t={ch:0,mood:"dag",sp:0,help:!0,snd:!0,st:{},best:{},n:0};try{Object.assign($t,JSON.parse(localStorage.getItem(kf)||"{}"))}catch{}var mr=()=>{try{localStorage.setItem(kf,JSON.stringify($t))}catch{}};Hl[$t.mood]||($t.mood="dag");kt.set($t.snd);var bn=new Vl(xr("#gl")),ze=new dn(58,1,.25,900),Pt=new Ol(Mf),Le,Rn,wi,on,os=[],an="menu",Vi=1,Gi=1,Rs=!1,Ql=0,_e=null,Pf=null,di=[],ce=null,Wf=Zn("#b98a5e"),Xf=Zn("#6f9a3a"),$h=Zn("#ffffff"),qf=["#ff5d8f","#ffd23c","#2fb5e0","#5fd13e","#ff6a3a"].map(Zn),xv=[[3,1.6,.3],[.5,1.7,3.2],[3.2,.6,2.6]],Yf=["#7fbf45","#d6b23c","#4f9a34"].map(Zn),Lf=i=>{let t=new Set;os.forEach(e=>e.m.root.traverse(n=>{t.add(n.geometry),t.add(n.material)})),i.traverse(e=>{e.geometry&&!t.has(e.geometry)&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose();let n=e.material;n&&!t.has(n)&&!Object.values(Zf).includes(n)&&(n.map&&n.map.dispose(),n.dispose())})},Zf={};function Kh(i){if(Pf===i)return;let t=Hl[i],e=bn.r;Le&&(Lf(Rn.group),Lf(wi.group),Le.background.dispose?.(),Le.environment.dispose()),Le=new Li;let n=Bh(e,t,!0),s=Bh(e,t,!1),r=new lr(e);if(Le.background=n.texture,Le.environment=r.fromCubemap(s.texture).texture,Le.environmentIntensity=t.env,s.dispose(),Le.fog=new Ur(t.fog,t.fogD),bn.mood(t),Rn=Ef(Pt,t,e),Zf=Rn.mats,wi=Tf(Pt,t.night),Le.add(Rn.group,wi.group),os.length||(os=Nn.map((a,o)=>({m:wf(o)}))),os.forEach(a=>Le.add(a.m.root,a.m.blob)),on=new ql,Le.add(on.o),t.night){let a=new jr("#ffe2b0",260,48,.52,.75,1.5);Le.add(a,a.target),Rn.lamp=a}di=[],Pf=i,ze.position.set(0,8,40),_v(-10,ze),bn.r.compile(Le,ze)}var _v=(i,t)=>{let e=Pt.pos(i,0);t.position.set(e.x,Pt.at(Pt.py,i)+3,e.z)};function vv(i,t){let e=xr("#load");e.querySelector("p").textContent=i,e.classList.remove("off"),setTimeout(()=>requestAnimationFrame(()=>{t(),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("off")))}),window.TT_TEST?0:480)}var de=(i,t)=>i+Math.random()*(t-i);function yv(i,t,e,n){return{...os[i],i,me:n,D:t,d:e,phi:0,v:0,y:Pt.ground(t,e),vy:0,gvy:0,air:!1,steer:0,drift:0,ch:0,slip:0,boost:0,spin:0,inv:0,shield:0,item:null,roul:0,mar:0,ai:{lane:de(-2.5,2.5),t:de(1,3),use:0,sk:de(-.025,.02)},rank:0,done:0,top:0,jmp:0}}function jh(i,t,e){let n=Pt.wrap(i.D),s=Pt.at(Pt.k,n),r=Pt.lim(n),a=i.top*(1+.011*i.mar),o=Math.abs(i.d)>Pt.hw+.4&&!i.air;i.boost>0?(i.boost-=e,a*=1.4):o&&(a*=.68),i.spin>0&&(i.spin-=e,a*=.22),i.inv>0&&(i.inv-=e),i.shield>0&&(i.shield-=e),i.v+=(a-i.v)*(1-Math.exp(-e*(i.v>a?i.spin>0?4:1.6:i.boost>0?4.5:.95))),i.steer=gn(i.steer,i.spin>0?0:t.steer,t.ana?18:9,e);let l=i.steer;if(t.drift&&!i.drift&&!i.air&&i.spin<=0&&i.v>9&&Math.abs(l)>.28&&(i.drift=Math.sign(l),i.ch=0,i.vy=3.1,i.air=!0,i.me&&kt.play("jump")),i.drift)if(!t.drift||i.spin>0||i.v<7){let d=i.ch>2.1?1.45:i.ch>.85?.75:0;d&&i.spin<=0&&(i.boost=Math.max(i.boost,d),i.me&&(kt.play("boost",.8,d>1?1:1.2),Ls(d>1?"Superdrift!":"Drift!"))),i.drift=0}else i.ch+=e*(.75+.5*Math.max(0,l*i.drift));i.slip=gn(i.slip,i.drift*.42,8,e);let c=i.v*Math.cos(i.phi)/Math.max(.45,1-s*i.d)*e;if(t.help){let d=i.drift?i.drift*.26+l*.36:l*.5;i.phi+=(d-i.phi)*(1-Math.exp(-5*e))-s*c*.24;let f=Math.abs(i.d)-(Pt.hw-1);f>0&&Math.abs(l)<.9&&(i.phi-=Math.sign(i.d)*Math.min(f,2)*.5*e*(1-Math.abs(l)*.5))}else i.phi+=(i.drift?i.drift*.62+l*1.05:l*1.5)*fe(i.v/9,0,1)*e-s*c;if(i.phi=fe(i.phi,-.95,.95),i.d+=i.v*Math.sin(i.phi)*e,Math.abs(i.d)>r){let d=Math.sign(i.d);if(i.d=d*r,i.phi*d>.12&&i.v>8){i.me&&kt.play("hit",fe(i.phi*d,0,1)*1.5);let f=i.p;on.burst(f.x,f.y+.5,f.z,6,4,Yf,{s:.3,drag:1})}i.phi*d>0&&(i.phi=-d*.1),i.v*=1-1.1*e}i.D+=c;let h=Pt.ground(i.D,i.d);if(i.air)i.vy-=23*e,i.y+=i.vy*e,i.jmp+=e,i.y<=h&&i.vy<=Math.max(0,i.gvy)+.01&&(i.y=h,i.air=!1,i.jmp>.42&&(Mv(i,9),i.me&&kt.play("drop",.6),i.boost=Math.max(i.boost,.5)),i.vy=0),i.gvy=0;else{let d=(h-i.y)/e;i.y-h>.55?(i.air=!0,i.jmp=0,i.vy=fe(i.gvy,0,7.5),i.me&&i.vy>3&&(Ls("Hoppa!"),kt.play("jump"))):(i.gvy=gn(i.gvy,d,20,e),i.y=d<0?Math.max(h,i.y-Math.max(9,-d)*e):h),i.air===!1&&(i.jmp=0)}let u=Pt.pos(i.D,i.d);i.p={x:u.x,y:i.y,z:u.z},i.yaw=Math.atan2(u.tx,u.tz)-i.phi}var Mv=(i,t)=>{let e=Math.abs(i.d)>Pt.hw?Xf:Wf;for(let n=0;n<t;n++)on.add(i.p.x+de(-.9,.9),i.p.y+.15,i.p.z+de(-.9,.9),de(-2,2),de(.6,2.4),de(-2,2),de(.4,.9),.35,1.5,e,.42,!1,-1,2)};function Sv(i,t){let e=Math.sin(i.yaw-i.slip*1),n=Math.cos(i.yaw-i.slip),s=Math.abs(i.d)>Pt.hw+.3;if(!(i.me||Math.abs(i.D-_e.D)<45))return;let a=(o,l)=>[i.p.x-e*l-n*o*-1*-1,i.p.y+.14,i.p.z-n*l+e*o];if(!i.air&&i.v>6){let o=i.drift||s?.9:.28;if(Math.random()<o){let l=Math.random()<.5?-1:1,[c,h,u]=a(l*.8,1);on.add(c,h,u,-e*2+de(-.8,.8),de(.5,1.7),-n*2+de(-.8,.8),de(.35,.75),.3,s||i.drift?1.5:1,s?Xf:Wf,i.drift||s?.42:.26,!1,-.5,1.5)}if(s&&Math.random()<.3){let[l,c,h]=a(de(-.8,.8),.9);on.add(l,c,h,de(-2,2),de(2,5),de(-2,2),.7,.16,.12,Yf[Math.random()*3|0],1,!1,-9)}}if(i.drift&&!i.air){let o=xv[i.ch>2.1?2:i.ch>.85?1:0];if(i.ch>.25)for(let l of[-1,1]){let[c,h,u]=a(l*.82,.95);on.add(c,h,u,-e*3+de(-2.5,2.5),de(1,4.5),-n*3+de(-2.5,2.5),de(.15,.38),.2,.05,o,1,!0,-9)}}if(i.boost>0&&Math.random()<.8){let[o,l,c]=a(de(-.4,.4),1.7);on.add(o,l+.5,c,-e*4+de(-1,1),de(0,1.4),-n*4+de(-1,1),.3,.42,.08,[2.6,.9,.2],.8,!0,0)}Pt.bridge[Math.floor(Pt.wrap(i.D)/Pt.ds)%Pt.n]&&i.me&&Math.random()<.05&&on.burst(i.p.x+n*6,1,i.p.z-e*6,4,2,[$h],{s:.2})}function bv(i){let t=i.rank/5,e={pepper:1+t*3,jam:1.6-t,ballon:i.rank?1.2+t*.6:0,bel:1.3-t*.6,toet:i.rank?.5+t*1.1:.35},n=Object.values(e).reduce((s,r)=>s+Math.max(0,r),0)*Math.random();for(let s in e)if(n-=Math.max(0,e[s]),n<=0)return s;return"pepper"}function tc(i,t){if(i.shield>0){i.shield=0,i.inv=.8,kt.play("pop",Cs(i)),on.burst(i.p.x,i.p.y+1,i.p.z,16,5,[Zn("#bdf0ff"),$h],{s:.22,gr:-3});return}if(i.inv>0||i.done)return;i.spin=t==="toet"?.7:1.05,i.inv=2.6,i.boost=0,i.drift=0;let e=Math.min(i.mar,2);i.mar-=e,kt.play(t==="ballon"?"splash":"tol",Cs(i)),i.me&&(Ls(t==="ballon"?"Kletsnat!":t==="jam"?"Plak plak!":"Toet! Schrik!"),Ps()),on.burst(i.p.x,i.p.y+.8,i.p.z,t==="ballon"?34:14,t==="ballon"?6:4,t==="ballon"?[Zn("#7fdcff"),$h]:t==="jam"?[Zn("#e0184a")]:[Zn("#ffe15a")],{s:.3})}var Cs=i=>i.me?1:fe(1-Math.abs(i.D-_e.D)/55,0,1)*.7;function eu(i){if(!ce||!ce.go||i.spin>0||i.done)return;if(!i.item){i.me&&(kt.play("toet",.8,1.1),i.toot=.5);return}let t=i.item;if(i.item=null,i.me&&(Ls(Hf[t]),Ps()),t==="pepper")i.boost=1.9,kt.play("boost",Cs(i));else if(t==="bel")i.shield=7,kt.play("bel",Cs(i));else if(t==="jam"){let e=i.D-3.2,n=i.d,s=Pt.pos(e,n),r=Af();r.position.set(s.x,Pt.ground(e,n)+.06,s.z),Le.add(r),di.push({k:"jam",D:e,d:n,m:r,own:i,t:45,age:0}),kt.play("drop",Cs(i))}else if(t==="ballon"){let e=Rf(Nn[i.i].col);Le.add(e);let n=null,s=150;for(let r of ce.ks){let a=r.D-i.D;r!==i&&!r.done&&a>1&&a<s&&(s=a,n=r)}di.push({k:"ballon",D:i.D+2.2,d:i.d,m:e,own:i,tg:n,t:5,age:0}),kt.play("jump",Cs(i))}else{kt.play("toet",Math.max(Cs(i),.25),.72);let e=Cf();e.position.set(i.p.x,i.p.y+.7,i.p.z),Le.add(e),di.push({k:"ring",m:e,t:.55,T:.55}),i.toot=.8;for(let n of ce.ks)n!==i&&Math.abs(n.D-i.D)<24&&tc(n,"toet")}}function Ev(i){di=di.filter(t=>{t.t-=i,t.age=(t.age||0)+i;let e=t.t<=0;if(t.k==="ring"){let n=1-t.t/t.T;t.m.scale.setScalar(2+n*24),t.m.material.opacity=1-n}else{if(t.k==="ballon"){t.D+=i*(Math.max(t.own.v,ce.sp.top)+17),t.tg&&(t.d=gn(t.d,t.tg.d,5,i));let n=Pt.pos(t.D,t.d);t.m.position.set(n.x,Pt.ground(t.D,t.d)+1+Math.sin(t.age*9)*.12,n.z),t.m.rotation.set(0,Math.atan2(n.tx,n.tz),t.age*6),Math.random()<.5&&on.add(n.x,t.m.position.y,n.z,de(-1,1),de(0,1),de(-1,1),.5,.16,.04,Zn("#9fe6ff"),.9,!1,-6),t.tg&&t.D>t.tg.D+4&&(e=!0)}else{let n=Math.min(1,t.age*4);t.m.scale.set(n,n,n)}for(let n of ce.ks)!(n===t.own&&t.age<(t.k==="jam"?1.2:9))&&!e&&Math.abs(n.D-t.D-(t.k==="jam"?Math.round((n.D-t.D)/Pt.L)*Pt.L:0))<1.5&&Math.abs(n.d-t.d)<1.5&&n.y-Pt.at(Pt.py,n.D)<1.6&&(tc(n,t.k),e=!0);e&&t.k==="ballon"&&t.t>0&&on.burst(t.m.position.x,t.m.position.y,t.m.position.z,12,4,[Zn("#9fe6ff")],{s:.2})}return e&&(Le.remove(t.m),t.m.traverse(n=>n.geometry&&n.geometry.dispose())),!e})}function wv(i){let t=Pt.wrap(i.D);if(i.y-Pt.at(Pt.py,t)>2.4)return;let e=n=>{let s=Math.abs(n-t);return Math.min(s,Pt.L-s)};for(let n of wi.mar)if(n.t<=0&&Math.abs(n.d-i.d)<1.35&&e(n.s)<1.3){if(!i.me&&i.mar>5)continue;n.t=9,i.mar<10&&i.mar++,i.me&&(kt.play("coin",1,1+i.mar*.05),on.burst(n.x,n.y,n.z,7,3,[[1.5,2.4,3]],{s:.16,add:!0,life:.5,up:1}),Ps())}for(let n of wi.boxes)if(n.t<=0&&Math.abs(n.d-i.d)<1.6&&e(n.s)<1.5){n.t=3.5;let s=n.g.position;Math.abs(i.D-_e.D)<60&&on.burst(s.x,s.y,s.z,22,5,qf,{s:.22,gr:-7,drag:1}),!i.item&&i.roul<=0&&(i.roul=i.me?1:.5,i.me&&kt.play("pak"))}for(let n of wi.pads)Pt.wrap(t-n.s)<n.len&&Math.abs(i.d-n.d)<n.w+.3&&!i.air&&(i.boost<.3&&i.me&&kt.play("boost"),i.boost=Math.max(i.boost,.95))}function Tv(i,t){let e=i.ai,n=Pt.wrap(i.D),s=Pt.at(Pt.ks,n+14);e.t-=t,e.t<0&&(e.t=de(1.5,4),e.lane=de(-3.2,3.2));let r=fe(s*95,-1,1)*(Pt.hw-2.6)*.75+e.lane*.6;if(!i.item){for(let l of wi.boxes)if(Pt.wrap(l.s-n)<34&&l.t<=0&&Math.abs(l.d-i.d)<2.6){r=l.d;break}}for(let l of di)if(l.k==="jam"){let c=l.D-i.D;c>0&&c<20&&Math.abs(l.d-i.d)<2.2&&(i.i+(l.age*.2|0))%4&&(r=l.d+(i.d>=l.d?3:-3))}for(let l of ce.ks)if(l!==i){let c=l.D-i.D;c>0&&c<7&&Math.abs(l.d-i.d)<1.7&&(r+=(i.d>=l.d?1:-1)*2.4)}r=fe(r,-(Pt.hw-1.3),Pt.hw-1.3);let a=ce.sp,o=i.D-_e.D;if(i.top=a.top*(a.ai+e.sk-fe(o/95,-.6,.75)*a.rub),i.done&&(i.top=a.top*.8),i.item&&ce.go){e.use+=t;let l=-o;if(e.use>2.2+i.i*.5){let c=i.item==="ballon"&&l>0&&l<60;(!(a.id==="rustig"&&(c||i.item==="toet"&&Math.abs(o)<26))||e.use>9)&&(a.id==="rustig"&&c?i.item=null:eu(i),e.use=0)}}return{steer:fe((r-i.d)*.34-i.phi*.6,-1,1),drift:Math.abs(s)>.026&&i.v>14,help:!0}}function Av(){let i=ce.ks;for(let t=0;t<i.length;t++)for(let e=t+1;e<i.length;e++){let n=i[t],s=i[e],r=n.D-s.D,a=n.d-s.d;if(Math.abs(r)<2.5&&Math.abs(a)<1.65&&Math.abs(n.y-s.y)<1.3){let o=1.65-Math.abs(a),l=2.5-Math.abs(r);if(o<l){let c=(a>=0?1:-1)*o*.5;n.d+=c,s.d-=c,n.phi+=Math.sign(c)*.05,s.phi-=Math.sign(c)*.05}else{let c=r>=0?1:-1;n.D+=c*l*.5,s.D-=c*l*.5;let h=(n.v+s.v)/2;n.v=re(n.v,h+c*.8,.5),s.v=re(s.v,h-c*.8,.5)}(n.me||s.me)&&kt.play("hit",.45),n.shield>0&&s.shield<=0?tc(s,"bel"):s.shield>0&&n.shield<=0&&tc(n,"bel")}}}function Rv(){ui.replaceChildren(),vv("De jungle wordt geplant...",()=>{Kh($t.mood),kt.music(Vf[$t.mood]),nc()})}function nc(){di.forEach(s=>Le.remove(s.m)),di=[],wi.mar.forEach(s=>s.t=0),wi.boxes.forEach(s=>{s.t=0,s.g.visible=!0});let i=Gf[$t.sp],t=Nn.map((s,r)=>r).filter(s=>s!==$t.ch).sort(()=>Math.random()-.5),n=[t[0],t[1],t[2],$t.ch,t[3],t[4]].map((s,r)=>yv(s,-5.5-r*3.5,r%2?2.6:-2.6,s===$t.ch));ce={ks:n,sp:i,t:-4.3,go:!1,n:4,time:0,res:null},_e=n.find(s=>s.me),n.forEach(s=>{s.top=i.top,s.m.root.visible=s.m.blob.visible=!0,jh(s,{steer:0,help:!0},1e-4),s.v=0}),an="race",Sn=null,Bv(),nu(!0)}var Ei={steer:0,drift:!1,ana:!1},pr={},Ee={};function nu(i){[...ce.ks].sort((e,n)=>e.done&&n.done?e.done-n.done:e.done?-1:n.done?1:n.D-e.D).forEach((e,n)=>e.rank=n),(i||ce.pr!==_e.rank)&&(ce.pr=_e.rank,Ps(!0))}function Jf(i){if(Ql+=i,xn.value+=i,an==="race"||an==="done"){let e=ce;if(e.t+=i,e.go)e.clock=(e.clock||0)+i,an==="race"&&(e.time=e.clock);else{let a=Math.ceil(-e.t);a!==e.n&&a<=3&&(e.n=a,a>0&&(Bf(a),kt.beep(523))),e.t>=0&&(e.go=!0,Bf("Toet!","go"),kt.beep(1046,.45,.3),kt.play("toet",.6,1.15),e.early!=null&&e.early>-.45&&(_e.boost=1.2,Ls("Raketstart!"),kt.play("boost")),ce.ks.forEach(o=>{!o.me&&Math.random()<.3&&(o.boost=.5)}))}let n=Math.max(1,Math.ceil(i/.0168)),s=i/n;for(let a=0;a<n;a++)for(let o of e.ks){if(!e.go){o.m.hold=1;continue}o.me&&!o.done?(o.top=e.sp.top,jh(o,{...Ei,help:$t.help},s)):jh(o,Tv(o,s),s),wv(o),o.roul>0&&(o.roul-=s,o.me&&(o.roul*12|0)!==o.rq&&(o.rq=o.roul*12|0,np(Object.keys(Hf)[Math.random()*5|0])),o.roul<=0&&(o.item=bv(o),o.me&&(Ps(),kt.play("pop")))),!o.done&&o.D>=Ma*Pt.L&&(o.done=e.clock+1e-4-Math.min(.016,(o.D-Ma*Pt.L)/Math.max(o.v,1)*.5),o.me&&Dv())}e.go&&(Av(),Ev(i),nu());let r=fe(Math.floor(_e.D/Pt.L)+1,1,Ma);r!==e.lap&&(r===Ma&&e.lap&&(kt.say("v_laatste"),kt.music(Vf[$t.mood],1.07),Ls("Laatste ronde!")),e.lap=r,Ps());for(let a of e.ks)Sv(a,i),Iv(a,i);kt.engine(_e.v,_e.boost>0,_e.drift&&!_e.air,Math.abs(_e.d)>Pt.hw+.4,an==="race"&&!e.res),zv(),Pv(i)}else Fv(i);wi.step(i,Ql),on.step(i,bn.rt.height/(2*Math.tan(ze.fov*Math.PI/360)));let t=_e&&an!=="menu"?_e.p:Un;if(Rn.update(i,ze,bn.rt.height,t),Rn.lamp&&_e&&an!=="menu"){let e=_e,n=Math.sin(e.yaw),s=Math.cos(e.yaw);Rn.lamp.intensity=130,Rn.lamp.position.set(e.p.x+n*1.4,e.p.y+1.5,e.p.z+s*1.4),Rn.lamp.target.position.set(e.p.x+n*14,e.p.y-.2,e.p.z+s*14)}else Rn.lamp&&(Rn.lamp.intensity=45,Rn.lamp.position.set(Un.x,Un.y+6,Un.z+2),Rn.lamp.target.position.copy(Un))}var Qh=new L,xS=new L,Df=new Pe,Nf=new Pe,Cv=new L(0,1,0);function Iv(i,t){let e=i.m.root,n=Pt.at(Pt.py,i.D+1.3)+Pt.ramp(i.D+1.3,i.d),s=Pt.at(Pt.py,i.D-1.3)+Pt.ramp(i.D-1.3,i.d);e.position.set(i.p.x,i.y+.02,i.p.z);let r=i.spin>0?i.spin/1.05*ne*2:0;i.pt=gn(i.pt||0,i.air?fe(-i.vy*.035,-.2,.25):-Math.atan2(n-s,2.6),10,t),Df.setFromAxisAngle(Cv,i.yaw-i.slip+r),Nf.setFromAxisAngle(Qh.set(1,0,0),i.pt),e.quaternion.copy(Df).multiply(Nf);let a=Pt.ground(i.D,i.d);i.m.blob.position.set(i.p.x,a+.07,i.p.z),i.m.blob.rotation.set(0,i.yaw-i.slip+r,0),i.m.blob.scale.setScalar(fe(1-(i.y-a)*.13,.4,1)),i.m.anim(t,{steer:i.steer,v:ce.go?i.v:.2,slip:i.slip,boost:i.boost>0,spin:i.spin>0,air:i.air,shield:i.shield>0,t:Ql,happy:i.done&&i.rank<3})}var Sn=null;function Pv(i){let t=_e,e=ce,n=t.yaw-t.slip*.35,s=6.3,r=3.45,a=58;t.done&&(e.orb=(e.orb||0)+i*.55,n+=Math.PI-.55+Math.sin(e.orb)*.5,s=5.2,r=1.7,a=44);let o=!e.go&&e.t<-3?Lv((-3-e.t)/1.3):0;Sn||(Sn={yaw:n,y:t.p.y,fov:a});let l=((n-Sn.yaw+Math.PI)%ne+ne)%ne-Math.PI;Sn.yaw+=l*(1-Math.exp(-i*(t.done?2.4:6.5))),Sn.y=gn(Sn.y,t.p.y,t.air?4:11,i),Sn.fov=gn(Sn.fov,a+(t.boost>0?13:0),t.boost>0?6:3,i),bn.boost=gn(bn.boost,t.boost>0&&!t.done?1:0,7,i);let c=Sn.yaw+o*1.9,h=s+o*3,u=t.p.x-Math.sin(c)*h,d=t.p.z-Math.cos(c)*h;ze.position.set(u,Math.max(Sn.y+r-o*.8,Pt.height(u,d)+.7),d),ze.fov=Sn.fov;let f=t.done?0:7;Qh.set(t.p.x+Math.sin(Sn.yaw)*f*(1-o),Sn.y+(t.done?.9:1.25),t.p.z+Math.cos(Sn.yaw)*f*(1-o)),ze.lookAt(Qh),ze.rotateZ(-t.steer*.018),$f(t.done&&e.res?[.2,0]:[0,0])}var Lv=i=>(i=fe(i,0,1),i*i*(3-2*i)),Yl=0,Zl=0;function $f([i,t]){Yl=re(Yl,i,.08),Zl=re(Zl,t,.08),Math.abs(Yl)+Math.abs(Zl)>.002?ze.setViewOffset(Vi,Gi,Yl*Vi,Zl*Gi,Vi,Gi):ze.clearViewOffset(),ze.updateProjectionMatrix()}function Dv(){an="done";let i=_e.rank;kt.engine(0,0,0,0,!1),kt.play("win"),setTimeout(()=>kt.say(i===0?"v_eerste":"v_klaar"),500),Ls(i===0?"Eerste!":"Finish!");let t=$t.mood+$t.sp,e=[3,2,1][i]||0;ce.stars=e,$t.st[$t.mood]=Math.max($t.st[$t.mood]||0,e),ce.rec=!$t.best[t]||ce.time<$t.best[t],ce.rec&&($t.best[t]=ce.time),$t.n++,mr(),Ee.ctl?.forEach(r=>r.remove());let n=0,s=setInterval(()=>{if(!ce||n++>9||an!=="done")return clearInterval(s);let r=_e.p;on.burst(r.x+de(-3,3),r.y+4+de(0,2),r.z+de(-3,3),22,4,qf,{s:.24,gr:-3,drag:1.2,life:2})},260);setTimeout(()=>an==="done"&&ip(),window.TT_TEST?1e9:2700)}var tn=(i,t,e,n)=>{let s=Yt("button",i,t);return n&&s.setAttribute("aria-label",n),s.onclick=()=>{kt.unlock(),kt.play("pop"),e(s)},s},tu=document.documentElement,Kl=()=>document.fullscreenElement||document.webkitFullscreenElement,Kf=tu.requestFullscreen||tu.webkitRequestFullscreen,Uf=!!Kf&&!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),Nv=()=>navigator.standalone===!0||matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches,jf=/iPhone|iPod/.test(navigator.userAgent);function Qf(){return Nv()&&!Kl()||!Uf&&!jf?"":tn("rnd fs",Kl()?$e.small:$e.full,async()=>{if(!Uf)return Ff();try{if(Kl())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{await Kf.call(tu,{navigationUI:"hide"});try{await screen.orientation.lock("landscape")}catch{}}}catch{Ff()}},"Volledig scherm")}function Ff(){let i=Yt("div","ov"),t=Yt("div","box");t.append(Yt("h2","","Volledig scherm"),Yt("p","",jf?window.TT_PREVIEW?"Op een iPhone kan dit niet in de proefversie. Zet Speelkist op je beginscherm en open Toetertoer van daaruit.":"Tik in Safari op Deel en kies \u201CZet op beginscherm\u201D. Open Speelkist daarna vanaf het beginscherm: dan vult de race het hele scherm.":"Deze browser laat hier geen volledig scherm toe."),tn("big","Ok\xE9",()=>i.remove())),i.append(t),ui.append(i)}for(let i of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(i,()=>{document.querySelectorAll(".fs").forEach(t=>t.innerHTML=Kl()?$e.small:$e.full),_r()});var tp=()=>tn("rnd",$t.snd?$e.on:$e.off,i=>{$t.snd=!$t.snd,mr(),kt.set($t.snd),i.innerHTML=$t.snd?$e.on:$e.off},"Geluid aan of uit"),Uv=i=>`${i/60|0}:${(i%60).toFixed(1).padStart(4,"0").replace(".",",")}`,iu=(i,t)=>window.TT_IMG&&window.TT_IMG[t]||`img/${t}.${i}`,Un=new L,Xh=0,fr=1;function gr(){an="menu",ce=null,_e=null,bn.boost=0,kt.engine(0,0,0,0,!1),di.forEach(o=>Le.remove(o.m)),di=[],Of($t.ch);let i=Yt("div","gar"),t=Yt("h1"),e=Yt("p"),n=Yt("div","por"),s=o=>{$t.ch=o,mr(),Of(o),t.textContent=Nn[o].name,e.textContent=`${Nn[o].what}, met ${Nn[o].kart}`,[...n.children].forEach((l,c)=>l.className=c===o?"on":"")};Nn.forEach((o,l)=>{let c=tn("",`<img alt="" src="${iu("png","p_"+o.id)}">`,()=>{s(l),kt.play("toet",.4,.9+l*.08)},o.name);c.style.setProperty("--c",o.col),n.append(c)}),i.append(t,e,n,tn("big","Kies een race",su));let r=Yt("div","top");if(!window.TT_PREVIEW&&r.append(tn("rnd",$e.home,()=>location.href="../index.html","Terug naar Speelkist")),r.append(Yt("div","logo","Toetertoer"),Yt("i"),Qf(),tp()),r.querySelector(".logo").style.fontSize="clamp(30px,8.5vmin,58px)",ui.replaceChildren(r,i),s($t.ch),kt.ready)kt.music("jungle");else{let o=()=>{kt.unlock(),an==="menu"&&(kt.music("jungle"),kt.say("v_welkom"))};addEventListener("pointerup",o,{once:!0})}}function Of(i){fr=0;let t=-9,e=Pt.pos(t,0),n=Pt.ground(t,0);Un.set(e.x,n,e.z),os.forEach((s,r)=>{let a=i===r;s.m.root.visible=s.m.blob.visible=a,a&&(s.m.root.position.copy(Un),s.m.root.rotation.set(0,Math.atan2(e.tx,e.tz),0),s.m.blob.position.set(e.x,n+.07,e.z),s.m.blob.rotation.set(0,s.m.root.rotation.y,0),s.m.blob.scale.setScalar(1))})}function Fv(i){Xh+=i,fr=Math.min(1,fr+i*2.4);let t=os[$t.ch].m,e=t.root.rotation.y+.55+Math.sin(Xh*.35)*.38,n=5.5,s=1+2.2*Math.pow(1-fr,2)*Math.sin(fr*9)*.12;ze.fov=38,ze.position.set(Un.x+Math.sin(e)*n,Un.y+1.65,Un.z+Math.cos(e)*n),ze.lookAt(Un.x,Un.y+1,Un.z),t.root.scale.set(1/Math.sqrt(s),s,1/Math.sqrt(s)),t.anim(i,{steer:Math.sin(Xh*.9)*.5,v:0,slip:0,t:Ql,happy:fr<1,look:0}),$f([.2,0])}var Ov={dag:"Ochtend",avond:"Zonsondergang",nacht:"Vuurvliegnacht"};function su(){let i=Yt("div","pick"),t=Yt("div","cards"),e=Yt("div","opt");gv.forEach(a=>{let o=$t.st[a]||0,l=tn(a===$t.mood?"on":"",`<img alt="" src="${iu("jpg","m_"+a)}"><b>${Ov[a]}</b><span>${[1,2,3].map(c=>$e.star(c<=o)).join("")}</span>`,()=>{$t.mood=a,mr(),[...t.children].forEach(c=>c.className=c===l?"on":"")});t.append(l)});let n=Yt("div","seg");Gf.forEach((a,o)=>{let l=tn(o===$t.sp?"on":"",a.n,()=>{$t.sp=o,mr(),[...n.children].forEach((c,h)=>c.className=h===o?"on":"")});n.append(l)});let s=Yt("div","seg");[["Stuurhulp",!0],["Zelf sturen",!1]].forEach(([a,o])=>{let l=tn(o===$t.help?"on":"",a,()=>{$t.help=o,mr(),[...s.children].forEach(c=>c.className=c===l?"on":"")});s.append(l)}),e.append(n,s);let r=Yt("div","top");r.append(tn("rnd",$e.back,gr,"Terug"),Yt("i"),Qf(),tp()),i.append(t,e,tn("big","Racen!",Rv)),ui.replaceChildren(i,r)}function Bv(){ui.replaceChildren(),Ee={};let i=Ee.pos=Yt("div","pos"),t=Ee.inf=Yt("div","info"),e=Yt("div","rt"),n=Ee.map=Yt("canvas");n.id="map",n.width=n.height=208,e.append(n,tn("rnd",$e.pause,ru,"Pauze"));let s=Yt("div","zone",`<i></i><i></i><b class="l">${$e.l}</b><b class="r">${$e.r}</b>`),r=Yt("div","act"),a=Yt("div","act lft"),o=()=>{let g=Yt("button","dr",$e.drift+"<em>Drift</em>");return g.setAttribute("aria-label","Driften"),g},l=o(),c=o(),h=Ee.it=Yt("button","it");h.setAttribute("aria-label","Voorwerp gebruiken of toeteren"),r.append(l,h),a.append(c),Ee.ctl=[s,r,a];let u=new Map,d=g=>(Rs?g.clientY:g.clientX)<Vi/2?-1:1,f=()=>{let g=0;for(let _ of u.values())g=_;Ei.steer=g||(pr.ArrowRight||pr.d?1:0)-(pr.ArrowLeft||pr.a?1:0);let m=s.children;for(let _ of[0,2])m[_].classList.toggle("on",Ei.steer<0);for(let _ of[1,3])m[_].classList.toggle("on",Ei.steer>0)};Ee.upd=f,Ee.rel=()=>{u.clear(),f()},s.addEventListener("pointerdown",g=>{g.preventDefault(),kt.unlock(),u.delete(g.pointerId),u.set(g.pointerId,d(g));try{s.setPointerCapture(g.pointerId)}catch{}f()}),s.addEventListener("pointermove",g=>{u.has(g.pointerId)&&u.get(g.pointerId)!==d(g)&&(u.set(g.pointerId,d(g)),f())});for(let g of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(g,m=>{u.delete(m.pointerId),f()});let x=(g,m,_)=>{g.addEventListener("pointerdown",T=>{T.preventDefault(),kt.unlock();try{g.setPointerCapture(T.pointerId)}catch{}g.classList.add("on"),m()});for(let T of["pointerup","pointercancel"])g.addEventListener(T,()=>{g.classList.remove("on"),_&&_()})},v=0;for(let g of[l,c])x(g,()=>{v++,Ei.drift=!0},()=>{v=Math.max(0,v-1),Ei.drift=v>0});if(x(h,ep),ui.append(s,i,t,e,a,r),Ei={steer:0,drift:!1},f(),Ps(),$t.n<3){let g=Yt("div","hint","<div>Tik hier<br>voor links</div><div>Tik hier<br>voor rechts</div>"),m=Yt("div","tip","<span>Gas geven gaat vanzelf. Houd vast om te blijven sturen.</span>");ui.append(g,m),setTimeout(()=>{g.remove(),m.remove()},5600)}}function ep(){if(ce){if(!ce.go){ce.early=ce.t,kt.play("toet",.8,1.1);return}eu(_e)}}function Ps(i){!Ee.pos||!ce||(Ee.pos.innerHTML=`${_e.rank+1}<small>e van 6</small>`,i&&(Ee.pos.classList.remove("ch"),Ee.pos.offsetWidth,Ee.pos.classList.add("ch")),Ee.inf.innerHTML=`<span>Ronde ${ce.lap||1}/${Ma}</span><span>${$e.mar}${_e.mar}</span>`,_e.roul<=0&&np(_e.item))}function np(i){Ee.it.innerHTML=(i?$e[i]:Qe($e.toet.replace(/<\/?svg[^>]*>/g,""),'style="opacity:.55"'))+`<em>${i?"Gebruik":"Toeter"}</em>`,Ee.it.classList.toggle("has",!!i)}function Bf(i,t=""){let e=Yt("div","cd",`<b class="${t}">${i}</b>`);ui.append(e),setTimeout(()=>e.remove(),950)}var qh=null;function Ls(i){qh&&qh.remove();let t=qh=Yt("div","say",i);ui.append(t),setTimeout(()=>t.remove(),1500)}var Jl=null;function zv(){let i=Ee.map;if(!i||!i.isConnected)return;let t=i.getContext("2d");if(!Jl){let e=1e9,n=-1e9,s=1e9,r=-1e9;for(let o=0;o<Pt.n;o++)e=Math.min(e,Pt.px[o]),n=Math.max(n,Pt.px[o]),s=Math.min(s,Pt.pz[o]),r=Math.max(r,Pt.pz[o]);let a=176/Math.max(n-e,r-s);Jl=(o,l)=>[104+(o-(e+n)/2)*a,104+(l-(s+r)/2)*a]}t.clearRect(0,0,208,208),t.lineJoin="round";for(let[e,n]of[[20,"#0d2f28"],[11,"#fff3da"]]){t.beginPath();for(let s=0;s<Pt.n;s+=4)t.lineTo(...Jl(Pt.px[s],Pt.pz[s]));t.closePath(),t.lineWidth=e,t.strokeStyle=n,t.stroke()}for(let e of[...ce.ks.filter(n=>!n.me),_e]){let[n,s]=Jl(e.p.x,e.p.z);t.beginPath(),t.arc(n,s,e.me?14:9,0,ne),t.fillStyle=Nn[e.i].col,t.fill(),t.lineWidth=e.me?6:3,t.strokeStyle=e.me?"#fff":"#0d2f28",t.stroke()}}var Is=!1;function ru(){if(an!=="race"||Is)return;Is=!0,kt.pause(!0);let i=Yt("div","ov"),t=Yt("div","box"),e=n=>()=>{Is=!1,i.remove(),kt.pause(!1),n&&n()};t.append(Yt("h2","","Pauze"),tn("big","Verder racen",e()),tn("sm","Opnieuw beginnen",e(nc)),tn("sm","Stoppen",e(gr))),i.append(t),ui.append(i)}function ip(){let i=ce;i.res=1,Ee.pos.remove(),Ee.inf.remove(),Ee.map.parentNode.remove(),nu(!0);let t=Yt("div","ov res"),e=Yt("div","box"),n=[...i.ks].sort((r,a)=>r.rank-a.rank).map(r=>`<li class="${r.me?"me":""}">${r.rank+1}<img alt="" src="${iu("png","p_"+Nn[r.i].id)}">${Nn[r.i].name}</li>`).join("");e.append(Yt("h2","",["Gewonnen!","Knap, tweede!","Goed, derde!"][_e.rank]||"Goed gereden!"),Yt("div","sts",[1,2,3].map(r=>$e.star(r<=i.stars)).join("")),Yt("div","",`Jouw tijd: <b>${Uv(i.time)}</b>${i.rec?", een nieuw record!":""}`),Yt("ol","rank",n),tn("big","Nog een keer",()=>{nc()}));let s=Yt("div","row");s.append(tn("sm","Andere race",()=>{gr(),su()}),tn("sm","Ander dier",gr)),e.append(s),t.append(e),ui.append(t)}addEventListener("keydown",i=>{pr[i.key]=1,an==="race"&&!Is&&(i.key===" "&&!i.repeat&&(i.preventDefault(),ep()),i.key==="Shift"&&(Ei.drift=!0),i.key==="Escape"&&ru(),Ee.upd&&Ee.upd())});addEventListener("keyup",i=>{delete pr[i.key],i.key==="Shift"&&(Ei.drift=!1),an==="race"&&Ee.upd&&Ee.upd()});document.addEventListener("visibilitychange",()=>{document.hidden?(ru(),kt.pause(!0)):(Is||kt.pause(!1),_r()),jl=0});for(let i of["gesturestart","dblclick","contextmenu"])document.addEventListener(i,t=>t.preventDefault());xr("#gl").addEventListener("webglcontextlost",i=>{i.preventDefault(),setTimeout(()=>location.reload(),300)});var ec=document.body.appendChild(Yt("div"));ec.style.cssText="position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1";var sp="";function rp(){let i=ec.clientWidth,t=ec.clientHeight,e=innerWidth,n=innerHeight;(!e||!n||i&&t&&n>e!=t>i)&&(e=i,n=t);let s=screen.orientation?.type||(typeof window.orientation=="number"?Math.abs(window.orientation)===90?"landscape":"portrait":"");return[e,n,n>e&&!s.startsWith("landscape")]}function ap(){let i=rp(),[t,e,n]=i,s=xr("#stage"),r=n!==Rs;!t||!e||(sp=i.join(),Rs=n,Vi=Rs?e:t,Gi=Rs?t:e,s.style.width=Vi+"px",s.style.height=Gi+"px",s.style.transform=Rs?`translateX(${t}px) rotate(90deg)`:"none",s.style.setProperty("--w",Vi+"px"),document.body.classList.toggle("rot",Rs),document.body.classList.toggle("low",Gi<=430),document.body.classList.toggle("tiny",Gi<=345),bn.size(Vi,Gi,window.TT_TEST?1:Math.min(2,devicePixelRatio||1)),ze.aspect=Vi/Gi,ze.updateProjectionMatrix(),r&&Ee.rel&&Ee.rel(),Is&&Le&&bn.render(Le,ze))}var _r=()=>{rp().join()!==sp&&ap()};for(let i of["resize","orientationchange","pageshow"])addEventListener(i,_r);screen.orientation?.addEventListener?.("change",_r);window.ResizeObserver&&new ResizeObserver(_r).observe(ec);setInterval(_r,250);var jl=0,Yh=0,Zh=0,ya=0,$l=0,zf=!1,Jh=[1,.85,.72,.6,.5];function Hv(i){if(zf||an!=="race"||!ce.go||i>.2||(Yh+=i,++Zh<80))return;let t=Yh/Zh;if(Yh=Zh=0,$l&&t>$l*.93){ya=Math.max(0,ya-1),bn.setScale(Jh[ya]),zf=!0;return}t>1/50&&ya<Jh.length-1?($l=t,bn.setScale(Jh[++ya])):$l=0}function op(i){requestAnimationFrame(op);let t=Math.min(.05,(i-jl)/1e3||.016),e=(i-jl)/1e3;jl=i,!(Is||document.hidden)&&(Jf(t),bn.render(Le,ze),Hv(e))}ap();(document.fonts?document.fonts.load("700 40px Fredoka"):Promise.resolve()).catch(()=>{}).then(()=>setTimeout(()=>{Kh(window.TT_TEST?.mood||$t.mood),gr(),window.TT_TEST||requestAnimationFrame(op),xr("#load").classList.add("off"),window.TT={tick:Jf,render:()=>bn.render(Le,ze),mem:$t,get inp(){return Ei},T:Pt,grid:nc,setMood:Kh,menu:gr,pickTrack:su,results:ip,use:eu,pipe:bn,CHARS:Nn,get race(){return ce},get cur(){return _e},get state(){return an},get cam(){return ze},get sc(){return Le},karts:os}},60));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
