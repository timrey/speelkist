'use strict';
/* Picknickwacht: torenverdediging. Kevers worden weggejaagd, niemand gaat dood. Het pad draait mee met het scherm. */
(()=>{
const LW=12,LH=8;
const MAPS=[null,[[-1,2],[3,2],[3,5],[8,5],[8,2],[11,2]],[[-1,1],[9,1],[9,4],[2,4],[2,6],[11,6]],[[-1,6],[2,6],[2,1],[5,1],[5,6],[8,6],[8,1],[11,1]],[[-1,3],[4,3],[4,1],[7,1],[7,6],[2,6],[2,7],[11,7]],[[-1,0],[10,0],[10,3],[1,3],[1,6],[6,6],[6,5],[11,5]],[[-1,4],[2,4],[2,1],[9,1],[9,6],[5,6],[5,3],[7,3]],[[-1,7],[1,7],[1,2],[4,2],[4,5],[7,5],[7,1],[11,1]],[[-1,1],[3,1],[3,3],[1,3],[1,6],[8,6],[8,4],[6,4],[6,1],[11,1]]];
const T=[{n:'Kikker',c:50,r:2.3,e:.7,d:1,up:[[2.3,.7,1],[2.6,.58,2],[2.9,.46,3]],t:'spuit water'},
 {n:'Egel',c:70,r:1.55,e:1.1,d:1,up:[[1.55,1.1,1],[1.7,1,2],[1.9,.9,4]],t:'prikt rondom'},
 {n:'Pauw',c:60,r:1.9,e:0,d:0,up:[[1.9,0,.6],[2.2,0,.48],[2.6,0,.38]],t:'maakt traag'},
 {n:'Eekhoorn',c:110,r:3.5,e:1.9,d:3,up:[[3.5,1.9,3],[3.8,1.7,6],[4.2,1.5,10]],t:'gooit ver'}];
const E={a:{hp:3,sp:1,r:4,s:1},l:{hp:2.5,sp:1.75,r:4,s:.95},k:{hp:11,sp:.7,r:8,s:1.3},b:{hp:70,sp:.48,r:50,s:1.9}};
const wavesOf=l=>{const n=4+Math.ceil(l/2),w=[];for(let i=1;i<=n;i++){const q=[],k=i+l*.8;const A=Math.round(4+k*1.1);for(let j=0;j<A;j++)q.push('a');if(k>2.5)for(let j=0;j<Math.round(k*.8);j++)q.push('l');if(k>4)for(let j=0;j<Math.round((k-3)*.6);j++)q.splice(Math.floor(q.length*(j+1)/(k)),0,'k');if(i===n&&l>1)q.push('b');if(i===n&&l>6)q.push('b');w.push(q)}return w};
function bug(c,t,wob,slow){const col={a:'#6b4a3a',l:'#f2543d',k:'#2f7f8f',b:'#7b4fc9'}[t];const w=Math.sin(wob*14)*2;for(const y of[-4,0,4]){curve(c,[-3+y*.8,0,y-5,-10-w*(y?1:-1),y*1.5-3,-13],INK,2);curve(c,[-3+y*.8,0,y-5,10+w*(y?1:-1),y*1.5-3,13],INK,2)}
 if(t==='a'){circ(c,-9,0,6,col,INK,2);circ(c,-1,0,4.5,col,INK,2);circ(c,7,0,5.5,col,INK,2)}else{ell(c,-2,0,11,9,col,INK,2.2);c.beginPath();c.moveTo(-13,0);c.lineTo(7,0);paint(c,null,INK,2);circ(c,8,0,5.5,INK,null);if(t==='l')for(const[a,b]of[[-7,-4],[0,-5],[-7,4],[0,5]])circ(c,a,b,1.8,INK,null);if(t==='k')for(const a of[-7,-2])curve(c,[a,-7,a-3,0,a,7],'#9fe3ee',1.8);if(t==='b'){poly(c,[12,-3,21,0,12,3],'#ffc233',INK,2);poly(c,[-10,-5,-4,-5,-7,-9],'#ffc233',INK,1.5);poly(c,[-10,5,-4,5,-7,9],'#ffc233',INK,1.5)}}
 eye(c,9,-3,2.4,1,0);eye(c,9,3,2.4,1,0);if(slow)circ(c,-2,0,15,null,'#8fc7ff',2.5)}
const crit=[
 (c,t,f)=>{ell(c,0,4,13,10,'#5dbb63');ell(c,-11,11,5,3,'#5dbb63',INK,2);ell(c,11,11,5,3,'#5dbb63',INK,2);circ(c,-6,-6,5.5,'#5dbb63');circ(c,6,-6,5.5,'#5dbb63');eye(c,-6,-6,3.6,0,-.4);eye(c,6,-6,3.6,0,-.4);if(f>0)circ(c,0,4,4.5,'#2b2140',null);else smile(c,0,3,6,2.2)},
 (c,t,f)=>{const p=[];for(let i=0;i<22;i++){const a=i/22*TAU,r=(i%2?11:16)+(f>0?5*(i%2?0:1):0);p.push(Math.cos(a)*r,Math.sin(a)*r)}poly(c,p,'#8a5a3c');ell(c,0,3,8.5,7.5,'#f0d2a8',INK,2);eye(c,-3.5,1,2.3);eye(c,3.5,1,2.3);circ(c,0,5,1.9,INK,null)},
 (c,t,f)=>{for(let i=-3;i<=3;i++){const a=i*.36+Math.sin(t*3)*.06,x=Math.sin(a)*17,y=5-Math.cos(a)*19;c.beginPath();c.moveTo(0,6);c.lineTo(x,y);paint(c,null,'#1f8a8a',5);circ(c,x,y,4.3,i%2?'#3fc0b0':'#58b7e8',INK,1.8);circ(c,x,y,1.7,'#ffc233',null)}ell(c,0,8,7.5,7,'#3d6fd1',INK,2.2);circ(c,0,-1,5,'#3d6fd1',INK,2);eye(c,-2,-2,1.9);eye(c,2,-2,1.9);poly(c,[-1.8,1,1.8,1,0,4],'#ffc233',INK,1.3)},
 (c,t,f)=>{curve(c,[6,12,22,10,17,-6,12,-18,5,-9,13,-2,6,12],INK,2.5,'#d9743a');ell(c,-2,5,8.5,10,'#d9743a');ell(c,-2,7,5,6.5,'#ffe3c2',null);circ(c,-3,-7,7,'#d9743a');poly(c,[-8,-11,-8,-18,-4,-13],'#d9743a',INK,2);poly(c,[2,-11,2,-18,-2,-13],'#d9743a',INK,2);eye(c,-6,-8,2.2);eye(c,0,-8,2.2);circ(c,-3,-4.500,1.4,INK,null);if(!(f>0)){ell(c,-3,4,4,5,'#9b6a45',INK,2)}}];
function basket(c,n){rr(c,-17,-4,34,18,5,'#e0a063',INK,2.5);for(let i=-12;i<16;i+=8){c.beginPath();c.moveTo(i,-3);c.lineTo(i,13);paint(c,null,'#b87942',2)}curve(c,[-14,-4,0,-26,14,-4],INK,3);poly(c,[-17,-4,17,-4,10,2,5,-2,0,3,-5,-2,-10,2],'#f2543d',INK,2)}
function create(api,level){
 const P=MAPS[level],W=wavesOf(level),on=new Set();for(let i=1;i<P.length;i++){let[a,b]=P[i-1];const[x,y]=P[i];while(a!==x||b!==y){on.add(a+','+b);a+=Math.sign(x-a);b+=Math.sign(y-b)}on.add(x+','+y)}
 const end=P[P.length-1];const seg=[];let len=0;for(let i=1;i<P.length;i++){const d=Math.abs(P[i][0]-P[i-1][0])+Math.abs(P[i][1]-P[i-1][1]);seg.push({a:P[i-1],b:P[i],s:len,d});len+=d}
 const posAt=s=>{for(const g of seg)if(s<=g.s+g.d){const q=(s-g.s)/g.d;return[lerp(g.a[0],g.b[0],q),lerp(g.a[1],g.b[1],q),Math.atan2(g.b[1]-g.a[1],g.b[0]-g.a[0])]}return[...end,0]};
 const deco=new Set(),r0=rng(level*13);for(let i=0;i<7;i++){const k=Math.floor(r0()*LW)+','+Math.floor(r0()*LH);if(!on.has(k))deco.add(k)}
 let tw=[],en=[],sh=[],coins=150+level*20,food=10,wave=0,queue=[],spT=0,running=false,sel=0,chosen=null,fast=false,U=40,ox=0,oy=0,port=true,barY=0;
 const hud=()=>api.hud(`Golf ${Math.min(wave+(running?0:1),W.length)} van ${W.length}`);hud();
 const X=(x,y)=>port?[ox+(y+.5)*U,oy+(x+.5)*U]:[ox+(x+.5)*U,oy+(y+.5)*U];
 const inv=(px,py)=>{const a=Math.floor((px-ox)/U),b=Math.floor((py-oy)/U);return port?[b,a]:[a,b]};
 const ok=(x,y)=>x>=0&&y>=0&&x<LW&&y<LH&&!on.has(x+','+y)&&!deco.has(x+','+y)&&!tw.some(t=>t.x===x&&t.y===y);
 const up=t=>T[t.k].up[t.l],cost=t=>Math.round(T[t.k].c*(t.l?1.5:.9)),back=t=>Math.round(t.paid*.7);
 function hurt(e,d){if(e.hp<=0)return;e.hp-=d;e.f=.1;if(e.hp<=0){coins+=E[e.t].r;const[a,b]=X(e.x,e.y);api.burst(a,b,'#fff4dc',8,90);api.sfx('pop')}}
 function start(){if(running||wave>=W.length)return;queue=W[wave].slice();wave++;running=true;spT=0;hud();api.sfx('spring')}
 function tick(dt){if(running){spT-=dt;if(queue.length&&spT<=0){const t=queue.shift(),m=(1+(level-1)*.16)*(1+(wave-1)*.13);en.push({t,hp:E[t].hp*m,mx:E[t].hp*m,s:0,x:-1,y:0,id:Math.random()});spT=t==='b'?1.5:t==='k'?1.1:.8}}
  for(const t of tw)if(t.k===2)t.cd=0;
  for(const e of en){let m=1;for(const t of tw)if(t.k===2&&Math.hypot(t.x-e.x,t.y-e.y)<up(t)[0])m=Math.min(m,up(t)[2]);if(e.t==='b')m=Math.max(m,.6);e.slow=m<1;e.s+=E[e.t].sp*m*dt;[e.x,e.y,e.a]=posAt(e.s);e.f=(e.f||0)-dt;if(e.s>=len){e.hp=0;const n=e.t==='b'?3:1;food-=n;const[a,b]=X(...end);api.sfx('munch');api.say(a,b-20,'-'+n,'#f2543d');if(food<=0){food=0;api.lose('De boterhammen zijn op.');return}}}
  en=en.filter(e=>e.hp>0);
  for(const t of tw){t.f=(t.f||0)-dt;if(t.k===2)continue;t.cd-=dt;if(t.cd>0)continue;const[r,ev,d]=up(t);const near=en.filter(e=>e.x>-.6&&Math.hypot(t.x-e.x,t.y-e.y)<r);if(!near.length)continue;t.cd=ev;t.f=.18;
   if(t.k===1){near.forEach(e=>hurt(e,d));api.sfx('tap');continue}const e=near.reduce((a,b)=>b.s>a.s?b:a);api.sfx('shoot');sh.push({k:t.k,x:t.x,y:t.y,sx:t.x,sy:t.y,e,tx:e.x,ty:e.y,p:0,d,v:t.k===3?2:5})}
  for(const s of sh){s.p+=dt*s.v;if(s.e.hp>0){s.tx=s.e.x;s.ty=s.e.y}const p=Math.min(1,s.p);s.x=lerp(s.sx,s.tx,p);s.y=lerp(s.sy,s.ty,p);if(p>=1){if(s.k===3){en.forEach(e=>{if(Math.hypot(e.x-s.tx,e.y-s.ty)<1)hurt(e,s.d)});const[a,b]=X(s.tx,s.ty);api.burst(a,b,'#9b6a45',8,120);api.sfx('boom')}else hurt(s.e,s.d)}}
  sh=sh.filter(s=>s.p<1);en=en.filter(e=>e.hp>0);
  if(running&&!queue.length&&!en.length){running=false;coins+=25;if(wave>=W.length)api.win(food>=9?3:food>=5?2:1,`Nog ${food} van de 10 boterhammen over.`);else{api.sfx('good');hud()}}}
 const shop=()=>{const w=(api.W-20)/4;return T.map((t,i)=>({x:10+i*w,y:barY,w:w-6,h:84}))};
 const go=()=>({x:api.W/2-90,y:barY-58,w:180,h:48});
 const act=()=>{const w=(api.W-26)/2;return[{x:10,y:barY,w,h:84},{x:16+w,y:barY,w,h:84}]};const hit=(b,x,y)=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h;
 function place(x,y,k){if(!ok(x,y)||coins<T[k].c)return false;coins-=T[k].c;tw.push({x,y,k,l:0,cd:0,paid:T[k].c});return true}
 function upg(t){if(t.l>=2||coins<cost(t))return false;coins-=cost(t);t.paid+=cost(t);t.l++;return true}
 return{layout(w,h){port=h>w;const gw=port?LH:LW,gh=port?LW:LH;barY=h-94;const top=44,av=barY-64-top;U=Math.min((w-8)/gw,av/gh);ox=(w-U*gw)/2;oy=top+(av-U*gh)/2},
  update(dt){const n=fast?2:1;for(let i=0;i<n;i++)tick(dt)},
  down(x,y){if(chosen){const A=act();if(hit(A[0],x,y)){if(upg(chosen)){api.sfx('good')}else api.sfx('no');return}if(hit(A[1],x,y)){coins+=back(chosen);tw=tw.filter(t=>t!==chosen);chosen=null;api.sfx('drop');return}}
   else{const S=shop();for(let i=0;i<4;i++)if(hit(S[i],x,y)){sel=i;api.sfx(coins>=T[i].c?'tap':'no');return}}
   if(hit(go(),x,y)){if(running){fast=!fast;api.sfx('tap')}else start();return}
   const[a,b]=inv(x,y),t=tw.find(t=>t.x===a&&t.y===b);if(t){chosen=chosen===t?null:t;api.sfx('tap');return}if(chosen){chosen=null;return}
   if(a<0||b<0||a>=LW||b>=LH)return;if(!ok(a,b)){api.sfx('no');return}if(place(a,b,sel)){api.sfx('drop')}else{api.sfx('no');api.say(x,y,'Te weinig kruimels')}},
  draw(c,w,h){c.fillStyle='#5f9f52';c.fillRect(0,0,w,h);const gw=port?LH:LW,gh=port?LW:LH;rr(c,ox-4,oy-4,gw*U+8,gh*U+8,12,'#8fcf7a',INK,3);const s=U/38;
   const can=!chosen&&coins>=T[sel].c;for(let x=0;x<LW;x++)for(let y=0;y<LH;y++){const[a,b]=X(x,y);if(on.has(x+','+y))continue;if((x+y)%2){c.fillStyle='#84c66f';c.fillRect(a-U/2,b-U/2,U,U)}if(deco.has(x+','+y)){const f=(x*3+y)%3;if(f===0){circ(c,a,b,U*.28,'#b9c6d3',INK,2);circ(c,a+U*.2,b+U*.15,U*.17,'#a3b1c0',INK,2)}else{for(let i=0;i<5;i++)circ(c,a+Math.cos(i/5*TAU)*U*.16,b+Math.sin(i/5*TAU)*U*.16,U*.12,f===1?'#ff8fb1':'#fff',INK,1.5);circ(c,a,b,U*.1,'#ffc233',INK,1.5)}}}
   c.save();c.beginPath();c.rect(ox-4,oy-4,gw*U+8,gh*U+8);c.clip();c.beginPath();P.forEach((p,i)=>{const[a,b]=X(...p);i?c.lineTo(a,b):c.moveTo(a,b)});c.lineCap='round';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=U*.84;c.stroke();c.strokeStyle='#f0d2a0';c.lineWidth=U*.84-5;c.stroke();c.setLineDash([2,U*.45]);c.strokeStyle='#d9b27c';c.lineWidth=5;c.stroke();c.setLineDash([]);c.restore();
   if(chosen||(!running&&can)){for(let x=0;x<LW&&!chosen;x++)for(let y=0;y<LH;y++)if(ok(x,y)){const[a,b]=X(x,y);circ(c,a,b,3.5,'#ffffffb0',null)}}
   if(chosen){const[a,b]=X(chosen.x,chosen.y);circ(c,a,b,up(chosen)[0]*U,'#ffffff44','#fff',2.5)}
   for(const t of tw){const[a,b]=X(t.x,t.y);if(t.k===2)circ(c,a,b,up(t)[0]*U,'#8fc7ff22',null);ell(c,a,b+U*.34,U*.38,U*.12,'#2b214033',null);at(c,a,b,s*(1+(t.f>0?.12:0)),c=>crit[t.k](c,api.t,t.f));for(let i=0;i<t.l;i++){starPath(c,a-U*.1*(t.l-1)+i*U*.25,b+U*.42,U*.15);paint(c,'#ffc233',INK,1.5)}}
   for(const e of en){const[a,b]=X(e.x,e.y),z=E[e.t].s*s*.8;let an=e.a||0;if(port)an=Math.PI/2-an;at(c,a,b,z,c=>bug(c,e.t,api.t+e.id*9,e.slow),an);if(e.hp<e.mx){const q=U*.6*Math.max(1,E[e.t].s*.8);rr(c,a-q/2,b-U*.5*E[e.t].s-4,q,6,3,'#2b2140',null);rr(c,a-q/2+1,b-U*.5*E[e.t].s-3,(q-2)*e.hp/e.mx,4,2,'#7fe07a',null)}}
   {const[a,b]=X(...end);at(c,a,b,s*1.15,c=>basket(c))}
   for(const q of sh){const[a,b]=X(q.x,q.y);if(q.k===3)circ(c,a,b-Math.sin(Math.min(1,q.p)*Math.PI)*U*.9,U*.15,'#9b6a45',INK,2);else circ(c,a,b,U*.11,'#58b7e8',INK,1.8)}
   rr(c,8,6,104,32,16,PAPER,INK,2.5);circ(c,26,22,8,'#ffc233',INK,2);txt(c,String(coins),72,23,18);rr(c,w-112,6,104,32,16,PAPER,INK,2.5);poly(c,[w-104,30,w-88,12,w-78,30],'#ffe3a8',INK,2);txt(c,food+' over',w-44,23,17);
   const g=go(),lab=running?(fast?'Snel aan':'Sneller'):wave===0?'Start':'Volgende golf';rr(c,g.x,g.y+4,g.w,g.h,16,INK,null);rr(c,g.x,g.y,g.w,g.h,16,running?(fast?'#ffc233':PAPER):'#ffc233',INK,3);txt(c,lab,g.x+g.w/2,g.y+g.h/2+1,20);
   if(chosen){const A=act(),m=chosen.l>=2,k=m||coins>=cost(chosen);rr(c,A[0].x,A[0].y,A[0].w,84,16,k&&!m?'#ffc233':'#d8c9ae',INK,3);txt(c,m?'Op z’n best':'Sterker maken',A[0].x+A[0].w/2,A[0].y+(m?42:30),18);if(!m)txt(c,cost(chosen)+' kruimels',A[0].x+A[0].w/2,A[0].y+56,16);rr(c,A[1].x,A[1].y,A[1].w,84,16,PAPER,INK,3);txt(c,'Weghalen',A[1].x+A[1].w/2,A[1].y+30,18);txt(c,'+'+back(chosen)+' kruimels',A[1].x+A[1].w/2,A[1].y+56,16)}
   else shop().forEach((b,i)=>{const k=coins>=T[i].c;rr(c,b.x,b.y,b.w,b.h,14,sel===i?'#ffc233':PAPER,INK,sel===i?4:2.5);c.globalAlpha=k?1:.4;at(c,b.x+b.w*.33,b.y+26,.95,c=>crit[i](c,api.t,0));c.globalAlpha=1;txt(c,String(T[i].c),b.x+b.w*.76,b.y+26,16,k?INK:'#c23a26');txt(c,T[i].n,b.x+b.w/2,b.y+55,15);txt(c,T[i].t,b.x+b.w/2,b.y+71,Math.min(12.5,b.w/7))})},
  _t:{tick,place,upg,start,get coins(){return coins},get food(){return food},get running(){return running},get wave(){return wave},W,T,get tw(){return tw},ok,on,len,posAt,cost,X}}}
SK.add({id:'picknick',order:4,name:'Picknickwacht',genre:'Torenverdediging',levels:8,how:'De kevers willen onze boterhammen! Kies een dier en zet het naast het pad om ze weg te jagen.',create,
 scene(c,t){c.fillStyle='#8fcf7a';c.fillRect(0,0,200,172);c.beginPath();c.moveTo(-10,60);c.lineTo(70,60);c.quadraticCurveTo(105,60,105,92);c.quadraticCurveTo(105,124,140,124);c.lineTo(220,124);paint(c,null,INK,38);paint(c,null,'#f0d2a0',33);for(let i=0;i<3;i++){const x=((t*16+i*34)%110)-14;at(c,Math.min(x,84),60,1,c=>bug(c,'al'[i%2],t+i))}at(c,164,112,1.5,c=>basket(c));at(c,48,118,1.7,c=>crit[0](c,t,Math.sin(t*3)>.8?1:0));at(c,148,44,1.7,c=>crit[2](c,t,0))}});
})();
