'use strict';
/* IJssalon Bibber: sorteerpuzzel met bolletjes ijs. Elk level heeft een gecontroleerde oplossing. */
(()=>{
const CAP=4;
const F=[['#ff8fb1','stip'],['#8a5a3c','streep'],['#fff0c2','vlek'],['#8ee0b5','brok'],['#8fc7ff','ster'],['#ffb347','golf'],['#b79aec','kers'],['#e8525a','ruit']];
const SPEC=[null,[3,2,0],[3,1,0],[4,2,0],[4,2,0],[4,1,0],[5,2,0],[5,2,1],[5,2,0],[6,2,0],[6,2,1],[6,2,0],[7,2,0],[7,2,1],[6,2,1],[7,2,0],[8,2,0],[8,2,1],[7,2,1],[8,2,0],[8,2,1]];
const done=s=>s.length===CAP&&s.every(v=>v===s[0]);
const topRun=s=>{let n=0;for(let i=s.length-1;i>=0&&s[i]===s[s.length-1];i--)n++;return n};
const can=(a,b)=>a.length&&!done(a)&&b.length<CAP&&(!b.length||b[b.length-1]===a[a.length-1]);
function mv(s,i,j){const n=s.map(x=>x.slice()),k=Math.min(topRun(n[i]),CAP-n[j].length);for(let q=0;q<k;q++)n[j].push(n[i].pop());return n}
const won=s=>s.every(x=>!x.length||done(x));
function solve(st,r,limit=6000){const seen=new Set();let nodes=0;const path=[];
 const go=s=>{if(won(s))return true;if(++nodes>limit)return false;const k=s.map(x=>x.join('')).sort().join('|');if(seen.has(k))return false;seen.add(k);const m=[];let empty=-1;
  for(let j=0;j<s.length;j++)if(!s[j].length){empty=j;break}
  for(let i=0;i<s.length;i++)for(let j=0;j<s.length;j++){if(i===j||!can(s[i],s[j]))continue;const run=topRun(s[i]);if(!s[j].length&&(j!==empty||run===s[i].length))continue;let v=r()*.9;if(s[j].length){v+=2;if(s[j].length+run<=CAP)v+=2}if(run===s[i].length)v+=1;m.push([v,i,j])}
  m.sort((a,b)=>b[0]-a[0]);for(const[,i,j]of m){path.push([i,j]);if(go(mv(s,i,j)))return true;path.pop();if(nodes>limit)return false}return false};
 return go(st)?path.slice():null}
function gen(level){const[cn,em]=SPEC[level];for(let seed=level*1000+7;;seed++){const r=rng(seed),all=[];for(let c=0;c<cn;c++)for(let i=0;i<CAP;i++)all.push(c);for(let i=all.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[all[i],all[j]]=[all[j],all[i]]}
  const s=[];for(let i=0;i<cn;i++)s.push(all.slice(i*CAP,i*CAP+CAP));if(s.some(done))continue;for(let i=0;i<em;i++)s.push([]);let best=null;for(let k=0;k<12;k++){const p=solve(s,r);if(!p&&k===0)break;if(p&&(!best||p.length<best.length))best=p}if(best)return{s,par:best.length,path:best}}}
function scoop(c,x,y,r,k,hid){const[col,t]=hid?['#b9b2c6','?']:F[k];circ(c,x,y,r,col,INK,2.500);if(t==='?'){txt(c,'?',x,y+1,r*1.200,'#fff');return}
 c.save();c.beginPath();c.arc(x,y,r-1.500,0,TAU);c.clip();const q=r/16;at(c,x,y,q,c=>{
 if(t==='stip')for(const[a,b]of[[-7,-3],[0,-9],[6,-2],[-2,3],[8,6],[-9,7]])circ(c,a,b,1.900,'#d93f6e',null);
 if(t==='streep')for(const a of[-10,-2,6])curve(c,[a,-16,a+7,0,a,16],'#5f3a24',3);
 if(t==='vlek')for(const[a,b]of[[-6,-5],[5,-7],[3,4],[-7,6]])rr(c,a-2.500,b-2.500,5,5,1,'#4a2e1e',null);
 if(t==='brok')for(const[a,b]of[[-7,-4],[3,-8],[7,3],[-3,5]])poly(c,[a-3,b+2,a,b-3,a+3,b+2],'#3b2a20',null);
 if(t==='ster')for(const[a,b]of[[-5,-5],[6,-3],[-1,6]]){starPath(c,a,b,3.800);paint(c,'#fff')}
 if(t==='golf')for(const a of[-7,0,7])curve(c,[-16,a,-8,a-6,0,a,8,a+6,16,a],'#e5761a',2.800);
 if(t==='kers')for(const[a,b]of[[-6,-3],[5,-6],[2,6]]){circ(c,a,b,2.800,'#5d2fa8',null)}
 if(t==='ruit'){for(const a of[-12,-4,4,12]){c.beginPath();c.moveTo(a-16,-16);c.lineTo(a+16,16);c.moveTo(a+16,-16);c.lineTo(a-16,16);paint(c,null,'#ffb3b0',1.800)}}});
 c.restore();circ(c,x-r*.38,y-r*.42,r*.16,'#ffffffcc',null);circ(c,x,y,r,null,INK,2.500)}
function cone(c,x,y,r){poly(c,[x-r*1.050,y,x+r*1.050,y,x,y+r*2.300],'#e8a95b',INK,2.500);c.save();c.clip();for(let i=-3;i<4;i++){c.beginPath();c.moveTo(x+i*r*.5-r,y);c.lineTo(x+i*r*.5+r,y+r*2.300);c.moveTo(x+i*r*.5+r,y);c.lineTo(x+i*r*.5-r,y+r*2.300);paint(c,null,'#b87942',1.500)}c.restore();rr(c,x-r*1.150,y-r*.18,r*2.300,r*.42,r*.2,'#f2bd74',INK,2.500)}
function create(api,level){
 const G=gen(level);let s=G.s.map(x=>x.slice()),sel=-1,moves=0,hist=[],pos=[],R=16,fly=[],extra=false,shake=null;
 let hid=s.map(x=>x.map((_,i)=>SPEC[level][2]&&i<2));
 const hud=()=>api.hud('Zetten: '+moves);hud();
 const spot=(i,k)=>[pos[i][0],pos[i][1]-R*.55-k*R*1.420];
 const reveal=()=>s.forEach((x,i)=>{for(let k=x.length-1,t=x[k];k>=0&&x[k]===t&&(k===x.length-1||!hid[i][k]);k--)hid[i][k]=false});reveal();
 function lay(W,H){const n=s.length,bh=78,A=H-bh;let best=null;for(let rows=1;rows<=3;rows++){const per=Math.ceil(n/rows),r=Math.min(W/per/2.500,A/rows/9.600,34);if(!best||r>best.r)best={r,rows,per}}R=best.r;pos=[];for(let i=0;i<n;i++){const row=Math.floor(i/best.per),cnt=Math.min(best.per,n-row*best.per),col=i%best.per,gap=Math.min(W/cnt,R*3.800);pos.push([W/2+(col-(cnt-1)/2)*gap,(row+.5)*A/best.rows+R*2.250])}}
 function go(i,j){hist.push({s:s.map(x=>x.slice()),h:hid.map(x=>x.slice())});const k=Math.min(topRun(s[i]),CAP-s[j].length);let vis=0;for(let q=s[i].length-1;q>=0&&vis<k&&!hid[i][q];q--)vis++;
  for(let q=0;q<vis;q++){const from=spot(i,s[i].length-1),c=s[i].pop();hid[i].pop();s[j].push(c);hid[j].push(false);fly.push({j,k:s[j].length-1,from,t:-q*.06})}reveal();moves++;hud();api.sfx('pop');
  if(done(s[j])&&!hid[j].some(Boolean)){const[x,y]=spot(j,3);api.burst(x,y,F[s[j][0]][0],14);api.sfx('good')}
  if(won(s))api.win(!extra&&moves<=Math.ceil(G.par*1.100)+1?3:moves<=Math.ceil(G.par*1.600)+2?2:1,`Alle hoorntjes klaar in ${moves} zetten.`)}
 const btns=()=>{const y=api.H-40,w=Math.min(150,(api.W-36)/2);return[{x:api.W/2-w-6,y:y-25,w,h:50,t:'Stap terug',on:hist.length>0},{x:api.W/2+6,y:y-25,w,h:50,t:'Extra hoorn',on:!extra}]};
 return{layout:lay,update(dt){fly=fly.filter(f=>(f.t+=dt)<.24);if(shake&&(shake.t-=dt)<0)shake=null},
  down(x,y){const B=btns();for(let i=0;i<2;i++){const b=B[i];if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h){if(!b.on){api.sfx('no');return}if(i===0){const h=hist.pop();s=h.s;hid=h.h;while(extra&&s.length<G.s.length+1){s.push([]);hid.push([])}moves++;hud();sel=-1;api.sfx('drop')}else{extra=true;s.push([]);hid.push([]);lay(api.W,api.H);sel=-1;api.sfx('spring')}return}}
   let j=-1,bd=1e9;pos.forEach((p,i)=>{const dx=Math.abs(x-p[0]),dy=Math.abs(y-(p[1]-R*1.700));if(dx<R*1.700&&dy<R*4.800&&dx+dy*.2<bd){bd=dx+dy*.2;j=i}});if(j<0){sel=-1;return}
   if(sel<0){if(s[j].length&&!done(s[j])){sel=j;api.sfx('tap')}return}if(sel===j){sel=-1;api.sfx('tap');return}
   if(can(s[sel],s[j])){const i=sel;sel=-1;go(i,j)}else if(s[j].length&&!done(s[j])){shake={i:j,t:.25};sel=j;api.sfx('tap')}else{shake={i:j,t:.25};api.sfx('no')}},
  draw(c,W,H){c.fillStyle='#ffe3ea';c.fillRect(0,0,W,H);c.fillStyle='#ffd3de';for(let x=0;x<W;x+=56)c.fillRect(x,0,28,H);
   s.forEach((x,i)=>{const sx=shake&&shake.i===i?Math.sin(shake.t*60)*4:0;c.save();c.translate(sx,0);const[px,py]=pos[i];const target=sel>=0&&sel!==i&&can(s[sel],x);if(target||sel===i)rr(c,px-R*1.450,py-R*6.700,R*2.900,R*9.300,R*.9,target?'#ffffffb0':'#ffc23388',null);cone(c,px,py,R);
    const run=topRun(x);x.forEach((k,q)=>{if(fly.some(f=>f.j===i&&f.k===q))return;const[a,b]=spot(i,q);const up=sel===i&&q>=x.length-run&&!hid[i][q]?-R*.55-Math.sin(api.t*7)*2:0;scoop(c,a,b+up,R,k,hid[i][q])});
    if(done(x)&&!fly.some(f=>f.j===i)){const[a,b]=spot(i,3);circ(c,a,b-R*1.100,R*.34,'#e8525a',INK,2);curve(c,[a,b-R*1.400,a+R*.1,b-R*1.800,a+R*.4,b-R*1.900],'#3fa76a',2.500)}c.restore()});
   for(const f of fly){const p=clamp(f.t/.24,0,1),[a,b]=spot(f.j,f.k);scoop(c,lerp(f.from[0],a,p),lerp(f.from[1],b,p)-Math.sin(p*Math.PI)*R*2.500,R,s[f.j]&&s[f.j][f.k]!=null?s[f.j][f.k]:0,false)}
   for(const b of btns()){rr(c,b.x,b.y+4,b.w,b.h,16,INK,null);rr(c,b.x,b.y,b.w,b.h,16,b.on?PAPER:'#e5d3c4',INK,3);txt(c,b.t,b.x+b.w/2,b.y+b.h/2+1,18,b.on?INK:'#9d8b86')}},
  _t:{G,get s(){return s},get pos(){return pos},get R(){return R}}}}
SK.add({id:'ijssalon',order:2,name:'IJssalon Bibber',genre:'Sorteerpuzzel',levels:20,how:'Tik op een hoorntje en daarna op een ander hoorntje om bolletjes te verplaatsen. Zorg dat elk hoorntje maar één smaak heeft!',create,_t:{gen,solve,mv,won},
 scene(c,t){c.fillStyle='#ffe3ea';c.fillRect(0,0,200,172);c.fillStyle='#ffd3de';for(let x=0;x<200;x+=40)c.fillRect(x,0,20,172);[[46,[0,4,0]],[100,[3,3,3,3]],[154,[1,5]]].forEach(([x,a],i)=>{const w=Math.sin(t*2+i)*2;cone(c,x,122,20);a.forEach((k,q)=>scoop(c,x+w*q*.35,112-q*27,19,k))});circ(c,100+Math.sin(t*2+1)*3,11,6,'#e8525a',INK,2)}});
})();
