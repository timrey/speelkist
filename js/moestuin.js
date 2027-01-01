'use strict';
/* Moestuintje: blokpuzzel. Vul rijen en kolommen, oogst groenten en maak de bestelling af. */
(()=>{
const N=8;
const CROPS=[
 {n:'wortel',bg:'#f6b26b',d:c=>{poly(c,[-6,-5,6,-5,0,13],'#f2803d',INK,2);curve(c,[0,-5,-5,-9,-6,-13],'#3fa76a',3);curve(c,[0,-5,0,-10,1,-14],'#3fa76a',3);curve(c,[0,-5,5,-9,7,-12],'#3fa76a',3)}},
 {n:'tomaat',bg:'#f79a8a',d:c=>{circ(c,0,1,10,'#f2543d',INK,2);poly(c,[-6,-8,0,-5,6,-8,3,-3,0,-1,-3,-3],'#3fa76a',INK,1.500);circ(c,-4,1,1.800,'#ffb3a3',null)}},
 {n:'sla',bg:'#bfe08a',d:c=>{circ(c,-5,2,7,'#5dbb63',INK,2);circ(c,5,2,7,'#5dbb63',INK,2);circ(c,0,-4,7.500,'#7fd07a',INK,2);circ(c,0,3,5,'#d6f2b0',INK,1.500)}},
 {n:'aubergine',bg:'#c3abea',d:c=>{ell(c,0,3,7,10,'#7b4fc9',INK,2,.25);poly(c,[-3,-8,7,-7,3,-3,-4,-4],'#3fa76a',INK,1.500);curve(c,[2,-7,3,-11,5,-13],'#3fa76a',3);ell(c,-3,2,1.300,3.500,'#b79aec',null,0,.25)}},
 {n:'maïs',bg:'#ffe38a',d:c=>{ell(c,0,-1,6,11,'#ffc233',INK,2);for(const[x,y]of[[-2,-6],[2,-6],[-2.500,-1],[2.500,-1],[0,-3.500],[0,2]])circ(c,x,y,1.200,'#d98f12',null);curve(c,[0,12,-10,8,-8,-2,-3,4,0,12],INK,2,'#5dbb63');curve(c,[0,12,10,8,8,-2,3,4,0,12],INK,2,'#5dbb63')}}];
const SH={1:[[[0,0]],[[0,0],[1,0]],[[0,0],[0,1]]],
 2:[[[0,0],[1,0],[2,0]],[[0,0],[0,1],[0,2]],[[0,0],[1,0],[0,1]],[[0,0],[1,0],[1,1]],[[0,0],[0,1],[1,1]],[[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1],[1,1]]],
 3:[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[0,1],[0,2],[0,3]],[[0,0],[0,1],[0,2],[1,2]],[[1,0],[1,1],[1,2],[0,2]],[[0,0],[1,0],[2,0],[1,1]],[[1,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]]],
 4:[[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]],[[0,0],[0,1],[0,2],[1,2],[2,2]],[[2,0],[2,1],[0,2],[1,2],[2,2]],[[0,0],[1,0],[2,0],[3,0],[4,0]]]};
const LV=[null,{0:6},{1:8},{0:8,2:8},{1:10,4:8},{0:10,1:10},{2:12,3:10},{0:10,1:10,4:10},{3:14,4:12},{0:12,2:12,3:12},{1:16,4:16},{0:14,1:14,2:14},{0:12,1:12,2:12,3:12}];
const fits=(b,s,x,y)=>s.every(([a,d])=>x+a>=0&&y+d>=0&&x+a<N&&y+d<N&&b[y+d][x+a]==null);
const anyFit=(b,s)=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(fits(b,s,x,y))return true;return false};
function lines(b){const r=[],k=[];for(let i=0;i<N;i++){if(b[i].every(v=>v!=null))r.push(i);if(b.every(q=>q[i]!=null))k.push(i)}return[r,k]}
function create(api,level){
 const b=Array.from({length:N},()=>Array(N).fill(null)),need=level?{...LV[level]}:null;
 let tray=[null,null,null],drag=null,U=40,bx=0,by=0,ty=0,tw=0,placed=0,score=0,shovel=2,digging=false,fx=[],hint=null,idle=0,combo=0;
 const goal=need?Object.values(need).reduce((a,c)=>a+c,0):0;
 const kinds=need?Object.keys(need).map(Number):[0,1,2,3,4];
 function shape(){const r=Math.random(),e=level?level/12:Math.min(1,placed/60);const k=r<.16-.06*e?1:r<.6-.15*e?2:r<.96-.1*e?3:4;return pick(SH[k])}
 function crop(){if(need){const open=kinds.filter(k=>need[k]>0);if(open.length&&Math.random()<.72)return pick(open)}return Math.floor(Math.random()*CROPS.length)}
 function deal(){tray=[0,1,2].map(()=>{let s=shape();for(let i=0;i<30&&!anyFit(b,s);i++)s=i<15?shape():pick(SH[i<24?2:1]);return{s,k:crop()}})}
 deal();
 const hud=()=>api.hud(level?'':'Punten: '+score);hud();
 const size=s=>[Math.max(...s.map(p=>p[0]))+1,Math.max(...s.map(p=>p[1]))+1];
 function harvest(){const[r,k]=lines(b);if(!r.length&&!k.length){combo=0;return}combo++;const cells=new Set();r.forEach(y=>{for(let x=0;x<N;x++)cells.add(y*N+x)});k.forEach(x=>{for(let y=0;y<N;y++)cells.add(y*N+x)});
  cells.forEach(q=>{const x=q%N,y=q/N|0,v=b[y][x];b[y][x]=null;fx.push({x,y,k:v,t:-((x+y)*.02)});if(v<5&&need&&need[v]>0)need[v]--});
  const pts=cells.size*(r.length+k.length)*combo;score+=pts;api.sfx('good');api.say(bx+U*N/2,by+U*N/2,r.length+k.length>1?'Dubbele oogst!':combo>1?combo+' keer na elkaar!':'Oogst!','#ffc233');hud();
  if(need&&Object.values(need).every(v=>v<=0)){const par=Math.ceil(goal*.62)+4;api.win(placed<=par?3:placed<=par*1.500?2:1,`Alles geoogst met ${placed} blokken.`)}}
 function mole(){if((level&&level<4)||placed%7)return;const f=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(b[y][x]==null)f.push([x,y]);if(f.length<20)return;const[x,y]=pick(f);b[y][x]=5;api.sfx('pop');api.say(bx+(x+.5)*U,by+y*U,'Mol!','#fff4dc');harvest()}
 function check(){if(tray.every(t=>!t))deal();if(!tray.some(t=>t&&anyFit(b,t.s))){if(shovel>0){digging=true;api.say(api.W/2,by+U*N/2,'Vol! Gebruik de schep','#ffc233')}else api.lose(level?'De tuin is vol.':`Je haalde ${score} punten.`,score)}}
 function target(){const[w,h]=size(drag.s);const gx=Math.round((drag.x-w*U/2-bx)/U),gy=Math.round((drag.y-h*U/2-by)/U);return fits(b,drag.s,gx,gy)?[gx,gy]:null}
 const cell=(c,x,y,s,k,a=1)=>{c.globalAlpha*=a;if(k===5){rr(c,x+1,y+1,s-2,s-2,s*.2,'#8a5a3c',INK,2);at(c,x+s/2,y+s/2+s*.05,s/34,c=>{ell(c,0,3,11,10,'#5b4a6e',INK,2);circ(c,-4,-1,1.500,'#fff',null);circ(c,4,-1,1.500,'#fff',null);ell(c,0,4,4,2.800,'#ff8fb1',INK,1.500)})}
  else{rr(c,x+1,y+1,s-2,s-2,s*.2,CROPS[k].bg,INK,2);at(c,x+s/2,y+s/2,s/34,CROPS[k].d)}c.globalAlpha/=a};
 const shBtn=()=>({x:api.W-34,y:by-36,r:25});
 return{
  layout(W,H){const land=W>H*1.100;const top=64,tr=land?0:Math.min(150,H*.24);U=Math.floor(Math.min((W-24-(land?190:0))/N,(H-top-tr-14)/N));bx=land?Math.round((W-190-U*N)/2):Math.round((W-U*N)/2);by=land?Math.round((H-U*N+top)/2):top+Math.max(0,Math.round((H-top-tr-U*N)*.35));ty=land?-1:by+U*N+(H-by-U*N)/2;tw=land?0:W/3},
  slot(i){return ty<0?[api.W-95,api.H*(.24+i*.28)]:[tw*(i+.5),ty]},
  update(dt){fx=fx.filter(f=>(f.t+=dt)<.45);if(!drag)idle+=dt},
  down(x,y){idle=0;const q=shBtn();if(Math.hypot(x-q.x,y-q.y)<34){if(shovel>0){digging=!digging;api.sfx('tap')}else api.sfx('no');return}
   if(digging){const gx=Math.floor((x-bx)/U),gy=Math.floor((y-by)/U);if(gx>=0&&gy>=0&&gx<N&&gy<N){let n=0;for(let a=gy-1;a<=gy+1;a++)for(let e=gx-1;e<=gx+1;e++)if(b[a]&&e>=0&&e<N&&b[a][e]!=null){fx.push({x:e,y:a,k:b[a][e],t:0});b[a][e]=null;n++}if(n){shovel--;digging=false;api.sfx('boom');check()}return}digging=false}
   for(let i=0;i<3;i++){const[sx,sy]=this.slot(i);if(tray[i]&&Math.abs(x-sx)<Math.max(48,tw/2)&&Math.abs(y-sy)<62){drag={...tray[i],i,x,y:y-U*1.600};api.sfx('pop')}}},
  move(x,y){if(drag){drag.x=x;drag.y=y-U*1.600}},
  up(x,y,cancel){if(!drag)return;const t=cancel?null:target();if(t){for(const[a,d]of drag.s)b[t[1]+d][t[0]+a]=drag.k;tray[drag.i]=null;placed++;score+=drag.s.length;drag=null;api.sfx('drop');hud();harvest();mole();check()}else{drag=null;api.sfx('tap')}},
  draw(c,W,H){c.fillStyle='#8fcf7a';c.fillRect(0,0,W,H);c.fillStyle='#7fc26b';for(let i=0;i<40;i++){const x=(i*97)%W,y=(i*173)%H;c.fillRect(x,y,3,9);c.fillRect(x+5,y+2,3,7)}
   if(need){const ks=kinds,w=Math.min(74,(W-90)/ks.length);ks.forEach((k,i)=>{const x=12+i*w;rr(c,x,by-58,w-6,46,14,PAPER,INK,2.500);at(c,x+18,by-35,.95,CROPS[k].d);if(need[k]>0)txt(c,String(need[k]),x+w-24,by-34,20);else{c.beginPath();c.moveTo(x+w-32,by-35);c.lineTo(x+w-26,by-28);c.lineTo(x+w-16,by-42);paint(c,null,'#3fa76a',5)}})}
   const q=shBtn();circ(c,q.x,q.y,q.r,digging?'#ffc233':shovel?PAPER:'#c9bfa8',INK,3);at(c,q.x-2,q.y,.95,c=>{c.rotate(.6);rr(c,-2,-15,4,18,2,'#b87942',INK,2);poly(c,[-7,2,7,2,6,10,0,16,-6,10],'#b9c6d3',INK,2)});circ(c,q.x+17,q.y-17,10,'#f2543d',INK,2);txt(c,String(shovel),q.x+17,q.y-16,14,'#fff');
   rr(c,bx-8,by-8,U*N+16,U*N+16,18,'#8a5a3c',INK,3.500);for(let y=0;y<N;y++)for(let x=0;x<N;x++)rr(c,bx+x*U+1.500,by+y*U+1.500,U-3,U-3,U*.18,(x+y)%2?'#a8714b':'#b27b53',null);
   const t=drag&&target();let hl=null;if(t){const g=b.map(r=>r.slice());for(const[a,d]of drag.s)g[t[1]+d][t[0]+a]=drag.k;hl=lines(g)}
   for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(b[y][x]!=null)cell(c,bx+x*U,by+y*U,U,b[y][x]);
   if(t)for(const[a,d]of drag.s)cell(c,bx+(t[0]+a)*U,by+(t[1]+d)*U,U,drag.k,.45);
   if(hl){c.fillStyle='#ffffff66';hl[0].forEach(y=>c.fillRect(bx,by+y*U,U*N,U));hl[1].forEach(x=>c.fillRect(bx+x*U,by,U,U*N))}
   for(const f of fx){if(f.t<0){cell(c,bx+f.x*U,by+f.y*U,U,f.k);continue}const p=f.t/.45,s=U*(1+p*.3)*(1-p*p);cell(c,bx+(f.x+.5)*U-s/2,by+(f.y+.5)*U-s/2-p*U*1.200,s,f.k)}
   if(digging){c.fillStyle='#ffc23333';c.fillRect(bx,by,U*N,U*N)}
   if(ty<0)rr(c,W-176,14,162,H-28,20,'#6fb35c',INK,3);else rr(c,10,ty-64,W-20,128,20,'#6fb35c',INK,3);
   for(let i=0;i<3;i++){const p=tray[i];if(!p||drag&&drag.i===i)continue;const[sx,sy]=this.slot(i),[w,h]=size(p.s),s=Math.min(U*.72,(ty<0?130:tw-26)/Math.max(w,3.200),106/Math.max(h,3)),ok=anyFit(b,p.s);const bob=ok&&idle>6?Math.sin(api.t*5+i)*3:0;for(const[a,d]of p.s)cell(c,sx-w*s/2+a*s,sy-h*s/2+d*s+bob,s,p.k,ok?1:.35)}
   if(drag){const[w,h]=size(drag.s);for(const[a,d]of drag.s)cell(c,drag.x-w*U/2+a*U,drag.y-h*U/2+d*U,U,drag.k)}},
  _t:{b,get tray(){return tray},get need(){return need},get shovel(){return shovel},get geo(){return{U,bx,by}},fits,size,lines,get digging(){return digging}}
 }}
SK.add({id:'moestuin',order:1,name:'Moestuintje',genre:'Blokpuzzel',levels:12,endless:true,how:'Sleep de groenteblokken naar de moestuin. Maak een rij of kolom helemaal vol, dan mag je oogsten!',create,
 scene(c,t){c.fillStyle='#8fcf7a';c.fillRect(0,0,200,172);const g=[[0,0,0],[1,0,0],[2,0,2],[0,1,1],[1,1,1],[2,1,2],[3,1,4],[1,2,3],[3,2,4],[0,2,3]];rr(c,24,22,152,152,16,'#8a5a3c',INK,3);for(let y=0;y<4;y++)for(let x=0;x<4;x++)rr(c,32+x*34,30+y*34,32,32,6,(x+y)%2?'#a8714b':'#b27b53',null);
  for(const[x,y,k]of g){rr(c,32+x*34,30+y*34,32,32,7,CROPS[k].bg,INK,2);at(c,48+x*34,46+y*34,.9,CROPS[k].d)}const p=Math.max(0,Math.sin(t*1.300))*16;at(c,116,150-p,1.300,c=>{ell(c,0,3,13,13,'#5b4a6e',INK,2);circ(c,-5,-2,1.700,'#fff',null);circ(c,5,-2,1.700,'#fff',null);ell(c,0,4,4.500,3,'#ff8fb1',INK,1.500)});rr(c,92,152,48,22,8,'#8a5a3c',INK,2.500)}});
})();
