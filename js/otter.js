'use strict';
/* Otter Glijbaan: drie banen op een rivier, met diepte. Er is altijd een baan vrij of een sprong mogelijk. */
(()=>{
const F=6,JT=.78,GAP=10;
function otter(c,t,j){c.save();ell(c,0,10,24,7,'#ffffff55',null);ell(c,0,4,15,22,'#8a5a3c',INK,2.8);ell(c,0,6,9.5,15,'#e8c79a',null);curve(c,[-4,24,Math.sin(t*8)*9,34,Math.sin(t*8)*12,40],INK,10);curve(c,[-4,24,Math.sin(t*8)*9,34,Math.sin(t*8)*12,40],'#8a5a3c',5.5);const a=j?-10:Math.sin(t*9)*4;ell(c,-15,2+a,4.5,8,'#8a5a3c',INK,2.3,.7);ell(c,15,2-(j?10:a),4.5,8,'#8a5a3c',INK,2.3,-.7);circ(c,-10,-26,4.5,'#8a5a3c',INK,2.2);circ(c,10,-26,4.5,'#8a5a3c',INK,2.2);circ(c,0,-18,13,'#8a5a3c',INK,2.8);ell(c,0,-13,8,6,'#e8c79a',INK,1.8);circ(c,-5,-21,2,INK,null);circ(c,5,-21,2,INK,null);ell(c,0,-16,3,2.1,INK,null);smile(c,0,-13,3.5,1.6);rr(c,-7,1,14,10,5,'#ffc233',INK,2);c.restore()}
const rock=c=>{curve(c,[-20,4,-22,-22,-4,-24,14,-28,20,4,0,9,-20,4],INK,3,'#8d97a8');curve(c,[-9,-14,-3,-18,3,-16],'#c5ccd8',3.5);curve(c,[-25,6,-12,1,0,6,12,1,25,6],'#fff',3)};
const log=(c,w)=>{rr(c,-w/2,-13,w,17,8,'#a8714b',INK,3);ell(c,-w/2+6,-4.5,5.5,8,'#e0b07c',INK,2.5);for(let x=-w/2+22;x<w/2-10;x+=24)curve(c,[x,-8,x+6,-9,x+12,-8],'#7d5233',2.2);curve(c,[-w/2,7,-w/4,2,0,7,w/4,2,w/2,7],'#fff',3)};
const shell=c=>{c.beginPath();c.moveTo(0,8);c.quadraticCurveTo(-15,2,-10,-8);c.quadraticCurveTo(0,-17,10,-8);c.quadraticCurveTo(15,2,0,8);c.closePath();paint(c,'#ff8fb1',INK,2.5);for(const x of[-6,0,6]){c.beginPath();c.moveTo(0,6);c.lineTo(x,-9);paint(c,null,'#d9567e',2)}};
const bubble=c=>{circ(c,0,-6,13,'#c9f0ff99',INK,2.5);circ(c,-5,-11,3,'#fff',null)};
function create(api,level){const L=level?300+level*55:Infinity,base=level?10+level*.55:11.5,r=rng(level?level*91+5:Date.now());
 let d=0,lane=1,lx=1,jt=0,hp=3,inv=0,obj=[],nextRow=24,prevFree=1,sh=0,seen=0,shield=false,rowN=0,lastL=false,W=0,H=0,hz=0,by=0,cx=0,lw=0,x0=null,y0=null,used=false;
 const spd=()=>base*(level?1+Math.min(.18,d/L*.18):1+Math.min(.75,d/2600));
 const hud=()=>api.hud(level?`Schelpen: ${sh}`:`${Math.floor(d)} meter`);hud();
 function row(z){rowN++;const hard=level?level/10:Math.min(1,d/1500),q=r();const sA=(ln,a,n,y)=>{for(let i=0;i<n;i++)obj.push({t:'s',l:ln,z:z+a+i*1.5,y:y||0})};
  if(q<.2+.1*hard&&rowN>3&&!lastL){lastL=true;obj.push({t:'L',l:1,z});const l=Math.floor(r()*3);sA(l,0,1,1);sA(l,4,3);prevFree=l;return}lastL=false;
  if(q<.5+.25*hard&&rowN>2){const f=clamp(prevFree+Math.floor(r()*3)-1,0,2);for(let l=0;l<3;l++)if(l!==f)obj.push({t:r()<.25&&rowN>6?'l':'r',l,z});sA(f,-1,3);prevFree=f;return}
  const b=Math.floor(r()*3),t=r()<.35?'l':'r';obj.push({t,l:b,z});const f=pick([0,1,2].filter(x=>x!==b),r);if(t==='l'&&r()<.6)sA(b,0,1,1);sA(f,1,4);if(r()<.09&&rowN>5&&!shield)obj.push({t:'b',l:3-b-f,z:z+4});prevFree=f}
 const jh=()=>jt>0?Math.sin((1-jt/JT)*Math.PI):0;
 function left(){if(lane>0){lane--;api.sfx('tap')}}function right(){if(lane<2){lane++;api.sfx('tap')}}function jump(){if(jt<=0){jt=JT;api.sfx('jump')}}
 const pr=(l,z,y=0)=>{const s=F/(Math.max(z,-F*.6)+F);return[cx+(l-1)*lw*s,hz+(by-hz)*s-y*lw*.75*s,s]};
 return{layout(w,h){W=w;H=h;hz=h*(w>h?.2:.24);by=h*(w>h?.8:.8);cx=w/2;lw=Math.min(w*.29,h*.3)},
  down(x,y){x0=x;y0=y;used=false},
  move(x,y){if(x0===null||used)return;const a=x-x0,b=y-y0;if(Math.abs(a)>26&&Math.abs(a)>Math.abs(b)){a<0?left():right();used=true}else if(b<-26){jump();used=true}},
  up(x,y,cancel){if(!used&&!cancel&&x0!==null){const a=x-x0;if(Math.abs(a)<20){if(x<W*.36)left();else if(x>W*.64)right();else jump()}}x0=null},
  key(k){if(k==='ArrowLeft')left();else if(k==='ArrowRight')right();else if(k==='ArrowUp'||k===' ')jump();else return false;return true},
  update(dt){const v=spd()*dt;d+=v;nextRow-=v;if(nextRow<60&&(!level||d+nextRow<L-12)){row(nextRow);nextRow+=Math.max(GAP,spd()*.85)}
   const was=jt;jt=Math.max(0,jt-dt);if(was>0&&jt===0)api.sfx('splash');inv-=dt;lx+=clamp(lane-lx,-dt*9,dt*9);const J=jh();
   for(const o of obj){const p=o.z;o.z-=v;if(o.gone)continue;const near=Math.abs(lx-o.l)<.55;
    if(o.t==='s'){if(p>-.3&&o.z<=.5&&!o.c){o.c=1;seen++}if(Math.abs(o.z)<.8&&near&&(o.y?J>.3:J<.8)){o.gone=true;sh++;api.sfx('coin');const q=pr(o.l,0,o.y);api.burst(q[0],q[1]-10,'#ff8fb1',6,100);hud()}}
    else if(o.t==='b'){if(Math.abs(o.z)<.8&&near){o.gone=true;shield=true;api.sfx('good');api.say(cx,by-120,'Bubbel!')}}
    else if(p>0&&o.z<=0&&(o.t==='L'||near)&&!(o.t!=='r'&&J>.3)&&inv<=0){o.gone=o.t!=='L';inv=1.3;if(shield){shield=false;api.sfx('pop');api.say(cx,by-120,'Plop!')}else{hp--;api.sfx('hit');api.burst(...pr(lx,0).slice(0,2),'#fff',14,180);if(hp<=0){level?api.lose(`Nog ${Math.max(1,Math.ceil(L-d))} meter te gaan.`):api.lose(`Je gleed ${Math.floor(d)} meter ver.`,Math.floor(d));return}}}}
   obj=obj.filter(o=>o.z>-4);if(level&&d>=L){const q=seen?sh/seen:1;api.win(q>=.65?3:q>=.35?2:1,`Je pakte ${sh} van de ${seen} schelpen.`)}else if(!level)hud()},
  draw(c,w,h){c.fillStyle='#a8e0f2';c.fillRect(0,0,w,hz+2);circ(c,w*.2,hz*.5,hz*.16,'#fff1b0',null);c.fillStyle='#7fc4a8';c.beginPath();c.moveTo(0,hz+2);for(let x=0;x<=w+20;x+=20)c.lineTo(x,hz-hz*.22-Math.sin(x*.02)*hz*.13-Math.sin(x*.051)*hz*.07);c.lineTo(w+20,hz+2);c.fill();
   c.fillStyle='#68b55e';c.fillRect(0,hz,w,h-hz);for(let i=0;i<13;i++){const z0=i*5-(d%10),A=pr(1,Math.max(z0,-3.4)),B=pr(1,z0+5);if(z0+5<-3.4)continue;c.fillStyle=(i%2)?'#6dbb62':'#63ae59';c.fillRect(0,B[1],w,A[1]-B[1]+1)}
   const P=(l,z)=>pr(l,z);const a=P(-.75,-3.5),b=P(-.75,70),e=P(2.75,70),f=P(2.75,-3.5);poly(c,[a[0],a[1],b[0],b[1],e[0],e[1],f[0],f[1]],'#3fa2d9',INK,3.5);
   c.lineCap='round';for(let i=0;i<22;i++){const z=((i*3.3-d)%66+66)%66-3,l=-.5+((i*37)%60)/20,p=P(l,z),s=p[2];c.beginPath();c.moveTo(p[0]-13*s,p[1]);c.lineTo(p[0]+13*s,p[1]);c.strokeStyle='#8fd3f5';c.lineWidth=4*s;c.stroke()}
   const list=obj.filter(o=>!o.gone).map(o=>({z:o.z,o}));for(let i=0;i<14;i++){const z=((i*5.1-d)%66+66)%66-3.2;list.push({z,tree:i})}if(level&&L-d<66)list.push({z:L-d,fin:1});list.push({z:0,me:1});list.sort((x,y)=>y.z-x.z);const k=lw/62;
   for(const q of list){if(q.me){const p=pr(lx,0,jh()*1.5);ell(c,p[0],by+6,24*k,7*k,'#1f6f9f66',null);if(inv>0&&Math.floor(inv*12)%2)continue;at(c,p[0],p[1]-10*k,k*1.12,c=>{otter(c,api.t,jt>0);if(shield)circ(c,0,-2,38,'#c9f0ff55','#fff',3)},(lane-lx)*.35);continue}
    if(q.tree!=null){const sd=q.tree%2,p=P(sd?3.35+(q.tree%3)*.4:-1.35-(q.tree%3)*.4,q.z),s=p[2]*k;if(q.tree%4===0)at(c,p[0],p[1],s*1.3,c=>{circ(c,0,-12,15,'#4f9a4a',INK,2.5);circ(c,13,-7,10,'#5dab55',INK,2.5)});else at(c,p[0],p[1],s*1.5,c=>{rr(c,-5,-22,10,22,3,'#8a5a3c',INK,2.5);poly(c,[-24,-18,24,-18,0,-50],'#3f8f54',INK,2.5);poly(c,[-18,-36,18,-36,0,-66],'#4da463',INK,2.5)});continue}
    if(q.fin){const u=P(-.8,q.z),v=P(2.8,q.z),t=70*u[2]*k*1.6;rr(c,u[0]-4,u[1]-t,8,t,3,PAPER,INK,2.5);rr(c,v[0]-4,v[1]-t,8,t,3,PAPER,INK,2.5);rr(c,u[0],u[1]-t,v[0]-u[0],t*.28,4,'#ffc233',INK,2.5);txt(c,'FINISH',(u[0]+v[0])/2,u[1]-t*.85,Math.max(1,t*.2));continue}
    const o=q.o;if(q.z>62)continue;const p=pr(o.l,o.z,o.y||0),s=p[2]*k;at(c,p[0],p[1],s,c=>o.t==='r'?rock(c):o.t==='l'?log(c,54):o.t==='L'?log(c,186):o.t==='b'?bubble(c):(c.translate(0,-10+Math.sin(api.t*5+o.z)*2),shell(c)))}
   for(let i=0;i<3;i++)at(c,24+i*30,26,1,c=>{c.beginPath();c.moveTo(0,9);c.bezierCurveTo(-20,-4,-8,-16,0,-6);c.bezierCurveTo(8,-16,20,-4,0,9);paint(c,i<hp?'#f2543d':'#ffffff66',INK,2.5)});
   if(level){rr(c,w-126,18,112,14,7,'#ffffff90',INK,2.5);const q=clamp(d/L,0,1);if(q>.07)rr(c,w-126,18,112*q,14,7,'#ffc233',INK,2.5)}
   if(d<16&&level<2)txt(c,'Veeg om te sturen!',w/2,hz+40,26,'#fff','center',INK)},
  _t:{left,right,jump,get obj(){return obj},get lane(){return lane},get hp(){return hp},get v(){return spd()},JT}}}
SK.add({id:'otter',order:6,name:'Otter Glijbaan',genre:'Rensspel',levels:10,endless:true,how:'Veeg naar links of rechts om te sturen. Veeg omhoog om over boomstammen te springen, en pak de schelpen!',create,
 scene(c,t){c.fillStyle='#a8e0f2';c.fillRect(0,0,200,172);c.fillStyle='#6dbb62';c.fillRect(0,46,200,130);poly(c,[-30,180,80,46,120,46,230,180],'#3fa2d9',INK,3);for(let i=0;i<7;i++){const q=((i/7+t*.25)%1),y=46+q*q*130,w=4+q*q*26;c.beginPath();const x=100+(i%3-1)*q*q*80;c.moveTo(x-w/2,y);c.lineTo(x+w/2,y);paint(c,null,'#8fd3f5',1+q*4)}at(c,64,86,.8,rock);at(c,134,84,.9,shell);at(c,150,112,1.2,shell);at(c,98+Math.sin(t*1.5)*12,122,1.4,c=>otter(c,t,false),Math.cos(t*1.5)*.12)}});
})();
