'use strict';
/* Kliederkameleon: giet verf over tot elk potje één kleur heeft. Elke volle pot kleurt een stuk van het schilderij in.
   Eigen regels: de kameleon bewaart één slok, en sommige potjes hebben een deksel tot er genoeg kleuren klaar zijn. */
(()=>{
const CAP=4;
const K=['#e8433f','#2f7fd6','#ffc62e','#3fae5a','#f58bb8','#7d4fc4','#ff8a2b','#4cc9c4','#8b5a3a'];
// [kleuren, lege potjes, deksel: aantal klare kleuren nodig (0 = geen)]
const SPEC=[null,[3,2,0],[3,2,0],[4,2,0],[4,2,1],[4,2,0],[5,2,0],[5,2,1],[5,2,0],[5,2,2],[6,2,0],[6,2,1],[6,2,0],[6,2,2],[6,2,1],[7,2,0],[7,2,1],[7,2,0],[7,2,2],[7,3,3],[8,2,0],[8,2,1],[8,3,3],[8,2,1],[8,2,0],[9,2,0],[9,2,1],[9,3,4],[9,2,1],[9,2,0],[9,3,5]];
const done=s=>s.length===CAP&&s.every(v=>v===s[0]);
const run=s=>{let n=0;for(let i=s.length-1;i>=0&&s[i]===s[s.length-1];i--)n++;return n};
const cnt=s=>s.reduce((n,x)=>n+(done(x)?1:0),0);
const shut=(s,i,lid)=>lid>0&&i===s.length-1&&cnt(s)<lid;
const can=(s,i,j,lid)=>i!==j&&s[i].length>0&&!done(s[i])&&!shut(s,i,lid)&&!shut(s,j,lid)&&s[j].length<CAP&&(!s[j].length||s[j][s[j].length-1]===s[i][s[i].length-1]);
function mv(s,i,j){const n=s.map(x=>x.slice()),k=Math.min(run(n[i]),CAP-n[j].length);for(let q=0;q<k;q++)n[j].push(n[i].pop());return n}
const won=s=>s.every(x=>!x.length||done(x));
function solve(st,lid,r,limit=6000){const seen=new Set(),path=[];let nodes=0;
 const go=s=>{if(won(s))return true;if(++nodes>limit)return false;const key=s.slice(0,-1).map(x=>x.join('')).sort().join('|')+'/'+s[s.length-1].join('');if(seen.has(key))return false;seen.add(key);const m=[];
  for(let i=0;i<s.length;i++){let empty=false;for(let j=0;j<s.length;j++){if(!can(s,i,j,lid))continue;const n=run(s[i]);if(!s[j].length){if(empty||n===s[i].length)continue;empty=true}let v=r()*.9;if(s[j].length)v+=s[j].length+n<=CAP?4:2;if(n===s[i].length)v++;m.push([v,i,j])}}
  m.sort((a,b)=>b[0]-a[0]);for(const[,i,j]of m){path.push([i,j]);if(go(mv(s,i,j)))return true;path.pop();if(nodes>limit)return false}return false};
 return go(st)?path.slice():null}
function gen(level){const[cn,em,lid]=SPEC[level];for(let seed=level*5147+11;;seed++){const r=rng(seed),all=[];for(let c=0;c<cn;c++)for(let i=0;i<CAP;i++)all.push(c);for(let i=all.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[all[i],all[j]]=[all[j],all[i]]}
  const s=[];for(let i=0;i<cn;i++)s.push(all.slice(i*CAP,i*CAP+CAP));if(s.some(x=>run(x)>2))continue;for(let i=0;i<em;i++)s.push([]);let best=null;for(let k=0;k<12;k++){const p=solve(s,lid,r);if(!p&&k===0)break;if(p&&(!best||p.length<best.length))best=p}if(best)return{s,lid,path:best,par:best.length}}}
/* ---- schilderijen: 200 x 120, negen vlakken per stuk ---- */
const PICS=[
 {n:'de vis',d:(c,f)=>{rr(c,0,0,200,120,0,f(0),null);curve(c,[0,98,50,86,100,98,150,110,200,96,200,120,200,121,0,121,0,98],INK,2.5,f(1));poly(c,[134,58,176,28,170,58,178,88],f(2));curve(c,[66,34,92,6,116,36],INK,2.5,f(3));ell(c,92,58,50,32,f(4));c.save();c.beginPath();c.ellipse(92,58,49,31,0,0,TAU);c.clip();rr(c,84,20,16,80,0,f(5));rr(c,114,20,14,80,0,f(6));c.restore();ell(c,92,58,50,32,null);eye(c,62,50,7,-.5,0);smile(c,50,64,7,2.5);circ(c,26,36,8,f(7));circ(c,18,16,5,f(7));curve(c,[176,120,164,100,176,84,190,100,184,120],INK,2.5,f(8))}},
 {n:'het huis',d:(c,f)=>{rr(c,0,0,200,120,0,f(0),null);circ(c,170,24,14,f(1));curve(c,[0,92,60,74,110,90,160,104,200,88,200,120,200,121,0,121,0,92],INK,2.5,f(2));rr(c,118,18,13,30,2,f(6));rr(c,58,52,84,52,3,f(3));poly(c,[46,54,100,14,154,54],f(4));rr(c,90,70,21,34,3,f(5));rr(c,65,64,18,17,2,f(7));rr(c,118,64,18,17,2,f(7));rr(c,24,74,7,28,2,f(6));circ(c,27,62,17,f(8))}},
 {n:'de raket',d:(c,f)=>{rr(c,0,0,200,120,0,f(0),null);circ(c,34,30,16,f(1));ell(c,34,30,27,5,null,INK,2.5,-.3);circ(c,168,92,22,f(2));circ(c,160,86,5,null);circ(c,176,98,4,null);poly(c,[88,92,100,118,112,92],f(3));poly(c,[80,64,60,96,82,90],f(4));poly(c,[120,64,140,96,118,90],f(4));curve(c,[80,92,70,40,100,8,130,40,120,92,100,95,80,92],INK,2.5,f(5));curve(c,[83,36,88,18,100,8,112,18,117,36,100,41,83,36],INK,2.5,f(6));circ(c,100,54,10,f(7));starPath(c,160,24,11);paint(c,f(8),INK,2.5);starPath(c,42,94,9);paint(c,f(8),INK,2.5)}},
 {n:'de vlinder',d:(c,f)=>{rr(c,0,0,200,120,0,f(0),null);for(const s of[-1,1]){const x=v=>100+s*v;curve(c,[x(3),58,x(28),0,x(66),12,x(86),46,x(3),62],INK,2.5,f(1));curve(c,[x(3),62,x(72),62,x(56),98,x(26),118,x(3),66],INK,2.5,f(2));circ(c,x(50),32,11,f(3));circ(c,x(38),82,8,f(4));circ(c,x(28),46,6,f(5));curve(c,[x(2),36,x(8),20,x(18),16],INK,2.5);circ(c,x(18),16,3.5,f(7),INK,2)}ell(c,100,66,7,30,f(6));circ(c,100,34,9,f(7));circ(c,96.500,33,1.500,INK,null);circ(c,103.500,33,1.500,INK,null);curve(c,[0,106,20,92,40,108,48,114,44,121,0,121,0,106],INK,2.5,f(8));curve(c,[200,106,180,92,160,108,152,114,156,121,200,121,200,106],INK,2.5,f(8))}},
 {n:'de taart',d:(c,f)=>{rr(c,0,0,200,120,0,f(0),null);rr(c,0,98,200,30,0,f(1));rr(c,46,68,108,34,6,f(2));rr(c,64,40,72,30,6,f(3));curve(c,[46,76,55,92,64,78,73,92,82,78,91,92,100,78,109,92,118,78,127,92,136,78,145,92,154,76,154,66,146,66,54,66,46,66,46,68,46,76],INK,2.5,f(4));rr(c,94,16,12,25,3,f(5));curve(c,[100,15,90,8,100,-1,110,8,100,15],INK,2.5,f(6));circ(c,76,38,7,f(7));circ(c,124,38,7,f(7));for(const[x,y]of[[20,26],[176,20],[28,66],[172,62]])circ(c,x,y,8,f(8))}},
 {n:'de robot',d:(c,f)=>{rr(c,0,0,200,120,0,f(0),null);rr(c,0,102,200,20,0,f(1));rr(c,76,88,16,18,3,f(7));rr(c,108,88,16,18,3,f(7));rr(c,46,56,18,12,5,f(6));rr(c,136,56,18,12,5,f(6));circ(c,40,62,9,f(8));circ(c,160,62,9,f(8));rr(c,64,50,72,42,8,f(2));rr(c,72,14,56,36,8,f(3));rr(c,78,20,44,18,6,f(4));eye(c,90,29,5.500);eye(c,110,29,5.500);smile(c,100,42,7,2.5);rr(c,97,8,6,7,2,f(6));circ(c,100,7,5,f(8));rr(c,76,60,26,20,4,f(5));circ(c,118,64,5,f(6));circ(c,118,79,5,f(8))}}];
const sym=(c,k,x,y,r)=>{c.globalAlpha*=.5;const W='#fff';[()=>circ(c,x,y,r*.7,W,null),()=>poly(c,[x-r,y+r*.3,x-r*.3,y-r*.4,x+r*.3,y+r*.3,x+r,y-r*.4],null,W,r*.42,false),()=>{starPath(c,x,y,r*1.1);paint(c,W)},()=>poly(c,[x-r*.9,y+r*.7,x,y-r*.9,x+r*.9,y+r*.7],W,null),()=>curve(c,[x,y+r,x-r*1.7,y-r*.3,x,y-r*.6,x+r*1.7,y-r*.3,x,y+r],W,1,W),()=>poly(c,[x,y-r,x+r*.8,y,x,y+r,x-r*.8,y],W,null),()=>{rr(c,x-r*.25,y-r*.9,r*.5,r*1.8,0,W,null);rr(c,x-r*.9,y-r*.25,r*1.8,r*.5,0,W,null)},()=>circ(c,x,y,r*.65,null,W,r*.4),()=>rr(c,x-r*.7,y-r*.7,r*1.4,r*1.4,r*.2,W,null)][k]();c.globalAlpha/=.5};
/* potje: oorsprong midden onderaan, breedte 2u, laag 0.72u */
const LAY=.72,JH=CAP*LAY+.5;
function jarPath(c,u){const w=u,h=JH*u;c.beginPath();c.moveTo(-w*.8,-h);c.lineTo(-w*.8,-h+u*.14);c.quadraticCurveTo(-w,-h+u*.2,-w,-h+u*.5);c.lineTo(-w,-u*.34);c.quadraticCurveTo(-w,0,-w*.66,0);c.lineTo(w*.66,0);c.quadraticCurveTo(w,0,w,-u*.34);c.lineTo(w,-h+u*.5);c.quadraticCurveTo(w,-h+u*.2,w*.8,-h+u*.14);c.lineTo(w*.8,-h);c.closePath()}
function jar(c,x,y,u,lay,o={}){const{rot=0,lid=0,full=false,t=0}=o;c.save();c.translate(x,y);if(rot)c.rotate(rot);jarPath(c,u);c.fillStyle='#ffffffb8';c.fill();c.save();c.clip();const tn=Math.tan(clamp(rot,-1.1,1.1));let b=0;const wob=Math.sin(t*3+x)*u*.03;
 lay.forEach((l,i)=>{const a=b,e=b+l.n*LAY*u+(i===0?u*.12:0);b=e;const sl=q=>i<0?0:clamp(tn*u*q,-u*1.6,u*1.6);c.beginPath();c.moveTo(-u*1.2,i===0?u:-a+sl(-.0));if(i>0){c.lineTo(-u*1.2,-a+tn*u*1.2);c.lineTo(u*1.2,-a-tn*u*1.2)}else c.lineTo(u*1.2,u);c.lineTo(u*1.2,-e-tn*u*1.2+wob);c.quadraticCurveTo(0,-e-wob*2,-u*1.2,-e+tn*u*1.2-wob);c.closePath();c.fillStyle=K[l.k];c.fill();if(!rot)for(let q=0;q<Math.round(l.n);q++)sym(c,l.k,0,-a-(q+.5)*LAY*u-(i===0?u*.06:0),u*.2)});
 c.fillStyle='#ffffff55';c.fillRect(-u*.76,-JH*u+u*.5,u*.17,JH*u-u);c.restore();jarPath(c,u);paint(c,null,INK,Math.max(2.5,u*.11));
 if(!full&&!lid)rr(c,-u*.92,-JH*u-u*.16,u*1.84,u*.26,u*.12,PAPER,INK,2.5);
 if(full){rr(c,-u*.13,-JH*u-u*1.15,u*.26,u*.9,u*.1,'#e0a063',INK,2.2);rr(c,-u*.95,-JH*u-u*.32,u*1.9,u*.46,u*.16,K[lay[0].k],INK,2.8)}
 if(lid){rr(c,-u*1,-JH*u-u*.34,u*2,u*.5,u*.16,'#b9c6d3',INK,2.8);circ(c,0,-JH*u*.48,u*.52,PAPER,INK,2.5);txt(c,String(lid),0,-JH*u*.48+1,u*.62)}c.restore()}
function kam(c,col,t,o={}){const{mouth=null,tongue=0}=o;const d=Math.sin(t*1.8)*1.5;rr(c,-46,20,92,8,4,'#8a5a3c',INK,2.5);poly(c,[40,21,52,8,56,20],'#3fae5a',INK,2);
 c.beginPath();for(let a=0;a<9;a+=.3){const r=13-a*1.25;c.lineTo(31-Math.cos(a)*r,11+Math.sin(a)*r)}paint(c,null,INK,9.5);paint(c,null,col,5);
 curve(c,[22,6,20,-16,-2,-17,-16,-17,-20,-4,-12,20,6,17,24,18,22,6],INK,2.8,col);for(const[x,y]of[[2,-7],[11,1],[-1,6]])circ(c,x,y,2.8,'#ffffff70',null);
 for(const x of[-8,10]){curve(c,[x,12,x-3,18,x-5,22],INK,7.5);curve(c,[x,12,x-3,18,x-5,22],col,3.5)}
 curve(c,[-10,-10,-9,-32,-24,-31,-44,-27,-45,-10,-42,3,-22,2,-10,1,-10,-10],INK,2.8,col);poly(c,[-22,-30,-8,-40,-9,-20],col,INK,2.5);
 circ(c,-27,-15+d*.2,9.5,col,INK,2.5);eye(c,-28,-15+d*.2,5.500,-.5,Math.sin(t)*.5);curve(c,[-43,-5,-34,0,-22,-3],INK,2.4);if(mouth!=null){circ(c,-39,-2,8,K[mouth],INK,2.5);sym(c,mouth,-39,-2,4)}if(tongue>0){curve(c,[-43,-4,-55,-14-tongue*10,-58,-20-tongue*26],'#f58bb8',5)}}
function create(api,level){const G=gen(level),lid=G.lid,cn=SPEC[level][0],pic=PICS[(level-1)%PICS.length];let s=G.s.map(x=>x.slice()),mouth=null,sel=-1,moves=0,hist=[],pos=[],U=20,an=null,shake=null,skin='#8fcf6a',filled={},ph=0,pw=0,px=0,py=0,ky=0,slurp=0,sips=0;
 const ME=99,hud=()=>api.hud('Zetten: '+moves);hud();
 const kx=()=>api.W-70;
 const lays=(arr)=>{const r=[];for(const k of arr){const l=r[r.length-1];if(l&&l.k===k)l.n++;else r.push({k,n:1})}return r};
 const snap=()=>hist.push({s:s.map(x=>x.slice()),m:mouth});
 function after(j){const now=new Set();s.forEach(x=>{if(done(x))now.add(x[0])});for(const k in filled)if(!now.has(+k))delete filled[k];for(const k of now)if(filled[k]==null){filled[k]=api.t;skin=K[k];const p=pos[j];if(p)api.burst(p[0],p[1]-U*3,K[k],14);api.sfx('good');if(lid&&cnt(s)===lid&&pos.length){const q=pos[s.length-1];api.say(q[0],q[1]-U*4,'Deksel los!');api.sfx('spring')}}
  if(mouth==null&&won(s))api.win(moves<=Math.ceil(G.par*1.15)+1?3:moves<=Math.ceil(G.par*1.6)+3?2:1,`Je schilderde ${pic.n} in ${moves} zetten.`)}
 function finish(){if(!an)return;const a=an;an=null;after(a.j)}
 function pour(i,j){snap();const k=Math.min(run(s[i]),CAP-s[j].length),col=s[i][s[i].length-1],A=s[i].slice(),B=s[j].slice();s=mv(s,i,j);moves++;hud();an={i,j,k,col,A,B,t:0,d:.5+k*.1};api.sfx('pour')}
 return{layout(W,H){ph=Math.min(H*.25,W*.5,190);pw=ph*200/120;px=(W-pw)/2;py=16;ky=H-44;const n=s.length,top=py+ph+20,A=H-96-top;let best=null;for(let rows=1;rows<=3;rows++){const per=Math.ceil(n/rows),u=Math.min(W/per/2.55,A/rows/(JH+1.35),27);if(!best||u>best.u+.01)best={u,rows,per}}U=best.u;pos=[];const rh=Math.min(A/best.rows,U*(JH+2.4)),off=top+(A-rh*best.rows)/2;for(let i=0;i<n;i++){const r=Math.floor(i/best.per),q=Math.min(best.per,n-r*best.per),g=Math.min(W/q,U*3.3);pos.push([W/2+(i%best.per-(q-1)/2)*g,off+(r+1)*rh-U*.1])}},
  update(dt){if(an&&(an.t+=dt)>=an.d)finish();if(shake&&(shake.t-=dt)<0)shake=null;slurp=Math.max(0,slurp-dt*4)},
  down(x,y){finish();if(s.every(z=>!z.length||done(z))&&mouth==null)return;
   if(x<160&&y>api.H-76){if(!hist.length){api.sfx('no');return}const h=hist.pop();s=h.s;mouth=h.m;sel=-1;moves++;hud();api.sfx('drop');after(-1);return}
   if(Math.abs(x-kx())<66&&y>api.H-92){if(mouth!=null){sel=sel===ME?-1:ME;api.sfx('tap');return}if(sel>=0){snap();mouth=s[sel].pop();sips++;moves++;hud();sel=-1;slurp=1;api.sfx('slurp')}else{api.say(api.W/2,api.H-110,'Tik eerst op een potje');api.sfx('tap')}return}
   let j=-1,bd=1e9;pos.forEach((p,i)=>{const dx=Math.abs(x-p[0]),dy=Math.abs(y-(p[1]-U*JH/2));if(dx<U*1.5&&dy<U*(JH/2+.9)&&dx+dy*.3<bd){bd=dx+dy*.3;j=i}});if(j<0){sel=-1;return}
   const bad=()=>{shake={i:j,t:.25};api.sfx('no')};if(shut(s,j,lid)){bad();const n=lid-cnt(s);api.say(pos[j][0],pos[j][1]-U*4,`Nog ${n} ${n>1?'kleuren':'kleur'}`);return}
   if(sel===ME){if(s[j].length<CAP&&(!s[j].length||s[j][s[j].length-1]===mouth)){snap();s[j].push(mouth);mouth=null;sel=-1;moves++;hud();slurp=.6;api.sfx('pour');after(j)}else if(s[j].length&&!done(s[j])){sel=j;api.sfx('tap')}else bad();return}
   if(sel<0){if(s[j].length&&!done(s[j])){sel=j;api.sfx('tap')}return}if(sel===j){sel=-1;api.sfx('tap');return}
   if(can(s,sel,j,lid)){const i=sel;sel=-1;pour(i,j)}else if(s[j].length&&!done(s[j])){sel=j;shake={i:j,t:.2};api.sfx('tap')}else bad()},
  draw(c,W,H){c.fillStyle='#f3c98b';c.fillRect(0,0,W,H);c.fillStyle='#eebf7b';for(let y=0;y<H;y+=64)c.fillRect(0,y,W,3);for(const[a,b,r,k]of[[.06,.5,15,1],[.95,.43,20,4],[.08,.8,11,2],[.93,.7,12,7]]){c.globalAlpha=.3;circ(c,W*a,H*b,r,K[k],null);circ(c,W*a+r,H*b+r*.8,r*.35,K[k],null);c.globalAlpha=1}
   rr(c,px-9,py-9,pw+18,ph+18,8,'#a8714b',INK,3);c.save();c.beginPath();c.rect(px,py,pw,ph);c.clip();c.translate(px,py);c.scale(ph/120,ph/120);const f=i=>{const k=(i+1+level%2)%cn;if(filled[k]==null)return'#fffaf0';const v=Math.min(1,(api.t-filled[k])*1.8),m=(a,b)=>Math.round(a+(b-a)*v),h=parseInt(K[k].slice(1),16);return`rgb(${m(255,h>>16)},${m(250,h>>8&255)},${m(240,h&255)})`};pic.d(c,f);c.restore();rr(c,px,py,pw,ph,2,null,INK,2.5);
   const src=sel===ME?mouth:null;s.forEach((x,i)=>{if(an&&an.i===i)return;const[a,b]=pos[i],lk=shut(s,i,lid),sx=shake&&shake.i===i?Math.sin(shake.t*60)*4:0,ok=sel===ME?(x.length<CAP&&!lk&&(!x.length||x[x.length-1]===src)):sel>=0&&can(s,sel,i,lid);if(ok||sel===i){rr(c,a-U*1.25,b-U*(JH+.55)-(sel===i?U*.45:0),U*2.5,U*(JH+.85),U*.5,ok?'#ffffffa0':'#fffbe0',null)}ell(c,a,b+2,U*.95,U*.16,'#2b214030',null);
    let L=lays(x);if(an&&an.j===i){L=lays(an.B);const p=clamp((an.t/an.d-.3)/.5,0,1)*an.k;if(p>0){const l=L[L.length-1];if(l&&l.k===an.col)l.n+=p;else L.push({k:an.col,n:p})}}jar(c,a+sx,b-(sel===i?U*.45:0),U,L,{lid:lk?lid-cnt(s):0,full:done(x)&&!(an&&an.j===i),t:api.t})});
   if(an){const q=an.t/an.d,[a,b]=pos[an.i],[x,y]=pos[an.j],dir=x>=a?1:-1,g=clamp(q/.25,0,1),h=clamp((q-.82)/.18,0,1),m=(g*g*(3-2*g))*(1-h),p=clamp((q-.3)/.5,0,1),ang=dir*1.02*m;const tx=x-dir*U*(JH*.86+.3),ty=y-U*(JH+.95)+U*.9;const X=lerp(a,tx,m),Y=lerp(b,ty,m);const L=lays(an.A);let n=p*an.k;const l=L[L.length-1];l.n-=n;if(l.n<=.001)L.pop();
    if(p>0&&p<1){rr(c,x-U*.13,y-U*(JH+1.2),U*.26,U*(JH+1.05)-an.B.length*LAY*U,U*.1,K[an.col],INK,1.800)}jar(c,X,Y,U,L,{rot:ang,t:api.t})}
   const on=hist.length>0;rr(c,14,H-61,142,50,16,INK,null);rr(c,14,H-65,142,50,16,on?PAPER:'#e0c296',INK,3);txt(c,'Stap terug',85,H-39,19,on?INK:'#a5865a');
   if(sel===ME||(sel>=0&&mouth==null)){ell(c,kx()-4,ky-4,62,40,'#ffffff90',null)}at(c,kx(),ky,1.05,c=>kam(c,skin,api.t,{mouth,tongue:slurp}))},
  _t:{G,get s(){return s},get pos(){return pos},get mouth(){return mouth},get U(){return U},kx}}}
SK.add({id:'kameleon',order:0,wide:true,name:'Kliederkameleon',genre:'Verf gieten en sorteren',levels:30,how:'Giet de verf over tot elk potje maar één kleur heeft. Dan kleurt het schilderij in! De kameleon kan één slok verf voor je bewaren.',create,_t:{gen,mv,won,can,cnt},
 scene(c,t){c.fillStyle='#f3c98b';c.fillRect(0,0,200,100);c.fillStyle='#eebf7b';for(let y=14;y<100;y+=24)c.fillRect(0,y,200,1.500);const k=Math.floor(t/2.2)%5;jar(c,24,90,14,[{k:1,n:2},{k:2,n:1}],{t});jar(c,60,90,14,[{k:k,n:4}],{t,full:true});jar(c,96,90,14,[{k:5,n:1},{k:0,n:1},{k:3,n:1}],{t});at(c,160,68,.95,c=>kam(c,K[k],t,{}))}});
})();
