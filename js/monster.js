'use strict';
/* Café Griezel: maak het broodje van het monster na, van onder naar boven. */
(()=>{
const I=[
 {n:'sla',h:8,d:c=>{c.beginPath();c.moveTo(-32,0);for(let i=0;i<8;i++)c.quadraticCurveTo(-28+i*8,i%2?-6:7,-24+i*8,0);c.lineTo(32,-5);c.lineTo(-32,-5);c.closePath();paint(c,'#5dbb63',INK,2.2)}},
 {n:'slijmkaas',h:7,d:c=>{curve(c,[-31,-5,0,-6,31,-5,32,0,24,1,22,9,18,2,6,1,2,7,-3,1,-18,2,-22,11,-25,1,-32,0,-31,-5],INK,2.2,'#ffc233')}},
 {n:'tomaat',h:8,d:c=>{for(const x of[-17,0,17]){ell(c,x,-1,11,4.5,'#f2543d',INK,2.2);ell(c,x,-2,5,1.6,'#ffb3a3',null)}}},
 {n:'modder',h:10,d:c=>{rr(c,-30,-6,60,10,5,'#7a4b33',INK,2.2);for(const x of[-18,-4,11,21])circ(c,x,-1,1.7,'#50301f',null)}},
 {n:'ogen',h:12,d:c=>{for(const x of[-18,0,18]){circ(c,x,-2,7.5,'#fff',INK,2.2);circ(c,x+1,-2,3.4,'#3fa76a',null);circ(c,x+1,-2,1.5,INK,null)}}},
 {n:'visje',h:10,d:c=>{ell(c,-3,-1,23,5.5,'#58b7e8',INK,2.2);poly(c,[18,-1,31,-7,31,5],'#58b7e8',INK,2.2);circ(c,-16,-2,2,INK,null);curve(c,[-9,-5,-6,-1,-9,3],INK,1.6)}},
 {n:'paddo',h:11,d:c=>{for(const x of[-18,0,18]){rr(c,x-3,-2,6,6,2,'#fff4dc',INK,1.8);c.beginPath();c.arc(x,-1,8.5,Math.PI,0);c.closePath();paint(c,'#b06ad1',INK,2.2);circ(c,x-2,-5,1.5,'#fff',null)}}}];
const bunB=c=>{curve(c,[-32,-7,-34,7,-22,7,0,7,22,7,34,7,32,-7,0,-7,-32,-7],INK,2.5,'#e0a063')},bunT=c=>{curve(c,[-33,2,-33,-20,0,-21,33,-20,33,2,0,3,-33,2],INK,2.5,'#e0a063');for(const[x,y]of[[-15,-9],[-3,-14],[9,-9],[19,-6],[-23,-4]])ell(c,x,y,2.4,1.4,'#fff4dc',null,0,.4)};
function stack(c,a,top,n=a.length){bunB(c);let y=-9;for(let i=0;i<n;i++){const k=I[a[i]];at(c,0,y-k.h*.3,1,k.d);y-=k.h}if(top)at(c,0,y,1,bunT);return-y}
const high=a=>a.reduce((s,k)=>s+I[k].h,0)+32;
const M=[
 (c,m,t)=>{curve(c,[-26,30,-34,-26,0,-28,34,-26,26,30,0,30,-26,30],INK,3,'#58b7e8');poly(c,[-6,-26,0,-44,6,-26],'#ffc233',INK,2.5);eye(c,0,-8,12,0,.3);mouth(c,13,m,15)},
 (c,m,t)=>{const p=[];for(let i=0;i<26;i++){const a=i/26*TAU,r=(i%2?28:33)+Math.sin(t*3+i)*1;p.push(Math.cos(a)*r,Math.sin(a)*r)}poly(c,p,'#b06ad1',INK,3);eye(c,-10,-8,7.5,0,.3);eye(c,10,-8,7.5,0,.3);mouth(c,9,m,13)},
 (c,m,t)=>{rr(c,-25,-26,50,57,15,'#5dbb63',INK,3);for(const x of[-15,0,15]){curve(c,[x,-26,x,-34,x+Math.sin(t*2+x)*3,-37],INK,2.5);eye(c,x+Math.sin(t*2+x)*3,-40,6.5,0,.5)}mouth(c,-4,m,15);for(const x of[-14,14])circ(c,x,16,3.5,'#3f8a46',null)},
 (c,m,t)=>{poly(c,[-24,-18,-34,-36,-12,-28],'#ff8fb1',INK,3);poly(c,[24,-18,34,-36,12,-28],'#ff8fb1',INK,3);circ(c,0,0,29,'#ff8fb1',INK,3);eye(c,-10,-7,6,0,.3);eye(c,10,-7,6,0,.3);ell(c,0,4,7,4.5,'#ffc2d4',INK,2);circ(c,-2.5,4,1.3,INK,null);circ(c,2.5,4,1.3,INK,null);mouth(c,14,m,11)},
 (c,m,t)=>{curve(c,[-28,30,-26,-34,0,-34,26,-34,28,30,20,22,14,30,7,22,0,30,-7,22,-14,30,-20,22,-28,30],INK,3,'#fff4dc');eye(c,-9,-10,5.5,0,.3);eye(c,9,-10,5.5,0,.3);ell(c,-17,1,4,2.5,'#ffb3c4',null);ell(c,17,1,4,2.5,'#ffb3c4',null);mouth(c,4,m,10)},
 (c,m,t)=>{ell(c,0,4,31,26,'#ffb347',INK,3);for(const x of[-20,-7,7,20])poly(c,[x-5,-16-(8-Math.abs(x)*.3),x+5,-16-(8-Math.abs(x)*.3),x,-36+Math.abs(x)*.3],'#f2543d',INK,2.2);eye(c,-11,-4,7,0,.3);eye(c,11,-4,7,0,.3);mouth(c,13,m,14)}];
function mouth(c,y,m,w){if(m>0){curve(c,[-w,y-2,0,y+w*1.5,w,y-2,0,y+1,-w,y-2],INK,2.5,'#8c2340');poly(c,[-w*.5,y,-w*.2,y+.5,-w*.35,y+5],'#fff',INK,1.3);poly(c,[w*.5,y,w*.2,y+.5,w*.35,y+5],'#fff',INK,1.3)}else if(m<0)curve(c,[-w*.7,y+6,0,y-4,w*.7,y+6],INK,2.8);else curve(c,[-w*.7,y+1,0,y+6,w*.7,y+1],INK,2.8)}
const spec=l=>l?{kinds:Math.min(7,3+Math.floor(l/2)),len:[Math.min(3,1+Math.floor(l/4)),Math.min(5,2+Math.floor(l/2.5))],n:5+l,slots:l<3?1:l<6?2:3,pat:l<3?60:46-l*1.3}:{kinds:7,len:[2,4],n:1e9,slots:3,pat:38};
function create(api,level){const S=spec(level);let slots=Array(S.slots).fill(null),plate=[],came=0,happy=0,sad=0,combo=0,score=0,next=.3,fly=[],out=[],lastM=-1,W=0,H=0,ky=0,cy=0;
 const hud=()=>api.hud(level?`Blije monsters: ${happy} van ${S.n}`:`Punten: ${score}`);hud();
 function order(){const n=S.len[0]+Math.floor(Math.random()*(S.len[1]-S.len[0]+1)),a=[];while(a.length<n){const k=Math.floor(Math.random()*S.kinds);if(k!==a[a.length-1])a.push(k)}return a}
 const pat=()=>level?S.pat:Math.max(16,S.pat-score/120);
 function spawn(i){let m;do m=Math.floor(Math.random()*M.length);while(m===lastM);lastM=m;came++;const p=pat();slots[i]={m,o:order(),t:p,mx:p,in:0,mood:0}}
 const over=()=>{if(level&&came>=S.n&&slots.every(s=>!s)&&!out.length){const r=happy/S.n;r>=.5?api.win(sad===0?3:r>=.75?2:1,`${happy} van de ${S.n} monsters zijn blij.`):api.lose('Te veel monsters gingen met honger weg.')}};
 const sx=i=>W*(i+.5)/S.slots;
 const keys=()=>{const n=S.kinds,per=n<=4?n:4,rows=Math.ceil(n/per),w=(W-16)/per,h=Math.min(96,(H-ky-76)/rows);return Array.from({length:n},(_,i)=>{const r=Math.floor(i/per),q=r===rows-1?n-per*r:per;return{x:8+(W-16-q*w)/2+(i-r*per)*w,y:ky+r*h,w:w-6,h:h-8}})};
 const bin=()=>({x:W/2-85,y:H-62,w:170,h:50});
 function serve(i){const s=slots[i];if(!s||s.mood)return;if(!plate.length){api.sfx('no');return}if(plate.join()===s.o.join()){happy++;combo++;const pts=10*s.o.length+Math.round(s.t/s.mx*20)+Math.min(combo,10)*2;score+=pts;s.mood=1;s.t=.9;plate=[];api.sfx('munch');api.say(sx(i),cy-170,pick(['Mjam!','Lekker!','Hap!']),'#ffc233');api.burst(sx(i),cy-70,'#ffc233',12);hud()}else{combo=0;s.shake=.4;s.t-=3;api.sfx('no');api.say(sx(i),cy-170,'Niet juist')}}
 return{layout(w,h){W=w;H=h;ky=Math.round(h*.63);cy=Math.round(h*.43)},
  update(dt){if(next>0)next-=dt;for(let i=0;i<slots.length;i++){const s=slots[i];if(!s){if(next<=0&&came<S.n){spawn(i);next=level?1.6:Math.max(.5,1.8-score/1500)}continue}s.in=Math.min(1,s.in+dt*3);s.shake=Math.max(0,(s.shake||0)-dt);s.t-=dt;if(s.t<=0){if(!s.mood){s.mood=-1;s.t=.9;sad++;combo=0;api.sfx('lose');hud()}else{out.push({...s,x:sx(i),p:0});slots[i]=null}}}
   for(const o of out)o.p+=dt*2;out=out.filter(o=>o.p<1);for(const f of fly)f.p+=dt*6;fly=fly.filter(f=>f.p<1);if(!level&&sad>=3)api.lose(`Je verdiende ${score} punten.`,score);over()},
  down(x,y){const K=keys();for(let i=0;i<K.length;i++){const b=K[i];if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h){if(plate.length>=6){api.sfx('no');return}plate.push(i);fly.push({k:i,x:b.x+b.w/2,y:b.y+b.h/2,p:0});api.sfx('pop');return}}
   const b=bin();if(x>b.x&&x<b.x+b.w&&y>b.y-4){if(plate.length){plate=[];api.sfx('drop')}return}if(y<ky-10){let i=Math.floor(x/W*S.slots);if(y>cy+10){const c=slots.findIndex(s=>s&&!s.mood&&s.o.join()===plate.join());if(c>=0)i=c;else if(Math.abs(x-W/2)<90)return}serve(clamp(i,0,S.slots-1))}},
  draw(c,w,h){c.fillStyle='#4a3a6b';c.fillRect(0,0,w,h);c.fillStyle='#55447a';for(let y=0;y<cy;y+=34)for(let x=(y/34%2)*30-30;x<w;x+=60)rr(c,x+2,y+2,56,30,5,'#55447a',null);
   const z=Math.min(1.25,w/S.slots/112,(cy)/225);
   const mon=(s,x,dy,al)=>{const sh=s.shake>0?Math.sin(s.shake*50)*5:0;c.globalAlpha=al;at(c,x+sh,cy-30*z+dy+Math.sin(api.t*2.5+s.m)*2,z*1.25,c=>M[s.m](c,s.mood||(s.t<s.mx*.25?-1:0),api.t));c.globalAlpha=1};
   for(const o of out)mon(o,o.x+(o.mood>0?0:0),o.p*90,1);slots.forEach((s,i)=>{if(!s)return;mon(s,sx(i),(1-s.in)*110,1)});
   slots.forEach((s,i)=>{if(!s||s.mood||s.in<1)return;const hh=high(s.o),bw=92*z,top=cy-82*z-(hh+26)*z,x=sx(i);const sc=Math.min(1,(cy-88*z-8)/((hh+26)*z));const H2=(hh+26)*z*sc,y0=cy-84*z-H2;rr(c,x-bw/2,y0,bw,H2,14,PAPER,INK,2.5);poly(c,[x-6,y0+H2-1.5,x+6,y0+H2-1.5,x,y0+H2+9],PAPER,INK,2.5);c.fillStyle=PAPER;c.fillRect(x-6,y0+H2-4,12,4);at(c,x,y0+H2-20*z*sc,z*sc*1.08,c=>stack(c,s.o,true));const q=s.t/s.mx;rr(c,x-bw/2+7,y0+H2-9,bw-14,6,3,'#d8c9ae',null);rr(c,x-bw/2+7,y0+H2-9,(bw-14)*Math.max(0,q),6,3,q>.5?'#5dbb63':q>.25?'#ffb347':'#f2543d',null)});
   rr(c,-10,cy,w+20,h,0,'#c98b57',INK,3);rr(c,-10,cy,w+20,16,0,'#e8b27a',INK,3);
   const ph=ky-cy-26,py=ky-20,sc=Math.min(1.35,ph/Math.max(66,high(plate)-14));ell(c,w/2,py,62,11,'#fff',INK,3);ell(c,w/2,py-1,45,6,'#e4e9f2',null);const n=plate.length-fly.length;at(c,w/2,py-9,sc,c=>stack(c,plate,false,Math.max(0,n)));
   if(!level)for(let i=0;i<3;i++)at(c,w-22-i*26,cy+38,.38,c=>{c.globalAlpha=i<3-sad?1:.25;M[1](c,i<3-sad?0:-1,0)});
   keys().forEach((b,i)=>{rr(c,b.x,b.y+4,b.w,b.h,16,INK,null);rr(c,b.x,b.y,b.w,b.h,16,PAPER,INK,3);at(c,b.x+b.w/2,b.y+b.h*.42,Math.min(1,(b.w-12)/68),I[i].d);txt(c,I[i].n,b.x+b.w/2,b.y+b.h-14,15)});
   const b=bin();rr(c,b.x,b.y,b.w,b.h,16,plate.length?'#f2543d':'#a87248',INK,3);txt(c,'Leeg bord',b.x+b.w/2,b.y+26,18,plate.length?'#fff':'#7d5233');
   for(const f of fly){const p=f.p;at(c,lerp(f.x,w/2,p),lerp(f.y,py-30,p)-Math.sin(p*Math.PI)*50,1,I[f.k].d)}},
  _t:{get slots(){return slots},keys,sx,get cy(){return cy},get plate(){return plate}}}}
SK.add({id:'monster',order:5,name:'Café Griezel',genre:'Kookspel',levels:10,endless:true,how:'De monsters hebben honger! Maak hun broodje na, van onder naar boven, en tik dan op het monster.',create,
 scene(c,t){c.fillStyle='#4a3a6b';c.fillRect(0,0,200,172);for(let y=0;y<130;y+=34)for(let x=(y/34%2)*30-30;x<200;x+=60)rr(c,x+2,y+2,56,30,5,'#55447a',null);at(c,54,88+Math.sin(t*2.5)*3,1.45,c=>M[0](c,Math.sin(t)>0?1:0,t));at(c,150,92+Math.sin(t*2.5+2)*3,1.3,c=>M[1](c,0,t));rr(c,-5,130,210,60,0,'#c98b57',INK,3);rr(c,-5,130,210,10,0,'#e8b27a',INK,3);ell(c,102,146,42,7,'#fff',INK,2.5);at(c,102,139,1,c=>stack(c,[3,1,4,0],true))}});
})();
