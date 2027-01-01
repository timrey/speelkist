'use strict';
/* Slak op Wielen: springspel met één knop. Vaste natuurkunde, zodat elk level te testen is. */
(()=>{
const G=50,V=15.6,VS=20.5,PR=.42,STEP=1/120;
// c=cactus g=plas(gat) b=blok m=springpaddenstoel z=bij l=blaadje
const CH={
 a:{w:8,o:[['c',4]]}, b:{w:9,o:[['c',4],['c',4.8]]}, g:{w:9,o:[['g',4,2.2]]}, k:{w:12,o:[['b',4,1,4.5]]},
 s:{w:16,o:[['b',4,1,3.5],['b',7.5,2,4]]}, t:{w:16,o:[['b',4,1,7.5],['c',8.2,1]]}, m:{w:17,o:[['m',4],['b',7.4,3,2]]},
 h:{w:16,o:[['g',4,7.2],['b',5.9,1,3.2]]}, d:{w:14,o:[['c',4],['c',9.2]]}, z:{w:10,o:[['z',5]]}, y:{w:16,o:[['z',4],['c',9.5]]},
 w:{w:18,o:[['g',4,2.2],['c',10.5],['c',11.3]]}, u:{w:19,o:[['b',4,1,3],['g',7,6.2],['b',9.2,1,3]]}};
const LV=[null,'aagaakag','agaklagba'.replace('l',''),'kagbsadag','gzasbkdmg','tagzmdbsya','hakbtmdyga','wasdhtzmba','umtdwbhsyk','dhwutmbsyda','wuhtmydsbuwd'];
function build(level){const r=rng(level*77+3);let seq=level?LV[level]:null;const o=[];let x=9,n=0;const leaves=[];
 const add=(k)=>{const q=CH[k];for(const e of q.o)o.push({t:e[0],x:x+e[1],y:e[0]==='c'?e[2]||0:0,h:e[0]==='b'?e[2]:0,w:e[0]==='b'?e[3]:e[0]==='g'?e[2]:0});n++;
  const c0=q.o.find(e=>e[0]==='c')||q.o[0];const lf=k==='z'?[x+5,.8]:k==='m'?[x+8.4,4.3]:c0[0]==='c'?[x+c0[1],(c0[2]||0)+2.5]:c0[0]==='g'?[x+c0[1]+1.1,2.4]:[x+c0[1]+2.2,(c0[2]||0)+.9];x+=q.w;return lf};
 if(seq){const L=seq.length,at=[Math.floor(L*.2),Math.floor(L*.55),L-2];[...seq].forEach((k,i)=>{const lf=add(k);if(at.includes(i))leaves.push(lf)})}
 else{const pool='aagkbzsdgtmyhwu';for(let i=0;i<220;i++){const lim=Math.min(pool.length,4+Math.floor(i/2));const lf=add(pool[Math.floor(r()*lim)]);if(i%3===1)leaves.push(lf)}}
 for(const l of leaves)o.push({t:'l',x:l[0],y:l[1]});o.sort((a,b)=>a.x-b.x);return{o,end:x+4,speed:level?6.3+level*.14:6.6}}
const fresh=()=>({x:0,y:0,vy:0,g:true,dead:false,got:0,rot:0});
/* één stap van de simulatie; jump=knop ingedrukt */
function step(L,p,jump,taken){if(p.dead)return;const dt=STEP,sp=L.speed*(L.ramp?1+Math.min(.28,p.x/4000):1);if(jump&&p.g){p.vy=V;p.g=false;p.ev='jump'}const oy=p.y;p.x+=sp*dt;p.vy-=G*dt;p.y+=p.vy*dt;let floor=0;p.g=false;
 for(let i=p.i||0;i<L.o.length;i++){const e=L.o[i];if(e.x>p.x+9)break;if(e.x+(e.w||0)<p.x-4){if(i===(p.i||0))p.i=i+1;continue}const dx=p.x-e.x;
  if(e.t==='g'){if(dx>.12&&dx<e.w-.12&&oy<=.01&&floor===0)floor=-9}
  else if(e.t==='b'){if(dx>-PR&&dx<e.w+PR){if(oy>=e.h-.32&&p.y<=e.h+.001&&p.vy<=0)floor=Math.max(floor,e.h);else if(p.y<e.h-.3&&dx<.2){p.dead=true;p.why='b';return}}}
  else if(e.t==='c'){if(Math.abs(dx)<.28+PR*.6&&p.y<e.y+.85&&p.y>e.y-.6){p.dead=true;p.why='c';return}}
  else if(e.t==='z'){if(Math.abs(dx)<.3+PR*.6&&p.y+.9>2.05&&p.y<2.9){p.dead=true;p.why='z';return}}
  else if(e.t==='m'){if(Math.abs(dx)<.62&&p.y<.55&&p.vy<=0){p.vy=VS;p.y=.55;p.ev='spring';floor=-99}}
  else if(e.t==='l'){if(!taken.has(i)&&Math.abs(dx)<.9&&Math.abs(p.y+.5-e.y)<1.05){taken.add(i);p.got++;p.ev='coin'}}}
 if(floor>-50&&p.y<=floor&&p.vy<=0&&oy>=floor-.32){p.y=floor;p.vy=0;p.g=true}
 if(p.y<-3){p.dead=true;p.why='g'}}
function snail(c,o={}){const{rot=0,t=0,blink=false}=o;c.save();c.rotate(rot);rr(c,-20,5,40,5,2.5,'#f2543d',INK,2.5);for(const x of[-12,12]){circ(c,x,12,5,'#ffc233',INK,2.5);c.beginPath();const a=t*9;c.moveTo(x-Math.cos(a)*4,12-Math.sin(a)*4);c.lineTo(x+Math.cos(a)*4,12+Math.sin(a)*4);paint(c,null,INK,1.5)}
 curve(c,[-18,5,-4,-1,10,3,12,-3,11,-12,19,-14,20,-6,20,5,12,5,0,5,-18,5],INK,2.5,'#ffd9a0');circ(c,-5,-7,12,'#7b4fc9',INK,2.5);c.beginPath();for(let a=0;a<11;a+=.3){const r=9.5-a*.8;c.lineTo(-5+Math.cos(a+.5)*r,-7+Math.sin(a+.5)*r)}paint(c,null,'#cdb7f5',2.5);
 curve(c,[13,-12,12,-18,11,-21],INK,2.5);curve(c,[17,-13,18,-18,20,-20],INK,2.5);eye(c,11,-22,3.6,1,blink?1:0);eye(c,20,-21,3.6,1,blink?1:0);smile(c,16,-5,3.5,2);c.restore()}
function cactus(c){rr(c,-4,-22,8,22,4,'#3fa76a',INK,2.5);curve(c,[-4,-8,-11,-8,-10,-15],INK,7);curve(c,[-4,-8,-11,-8,-10,-15],'#3fa76a',3);curve(c,[4,-11,11,-11,10,-18],INK,7);curve(c,[4,-11,11,-11,10,-18],'#3fa76a',3);circ(c,0,-22,3,'#ff8fb1',INK,1.5)}
function bee(c,t){ell(c,-4,-8,5,8,'#e6f6ff',INK,2,-.4+Math.sin(t*40)*.3);ell(c,4,-8,5,8,'#e6f6ff',INK,2,.4-Math.sin(t*40)*.3);ell(c,0,0,12,8.5,'#ffc233',INK,2.5);c.fillStyle=INK;c.fillRect(-2,-8,3.5,16);c.fillRect(5,-6.5,3,13);eye(c,-7,-2,3,-1,0)}
function leaf(c){curve(c,[0,10,-13,2,0,-12,13,2,0,10],INK,2.5,'#7fe07a');curve(c,[0,10,1,0,0,-7],INK,1.8)}
function shroom(c,sq=1){c.save();c.scale(1/sq,sq);rr(c,-5,-12,10,12,3,'#fff4dc',INK,2.5);c.beginPath();c.arc(0,-11,14,Math.PI,0);c.closePath();paint(c,'#f2543d',INK,2.5);circ(c,-6,-16,2.5,'#fff',null);circ(c,5,-18,2.5,'#fff',null);c.restore()}
function hills(c,W,gy,x,pal){c.fillStyle=pal[0];c.fillRect(0,0,W,gy+4);circ(c,W*.78,gy*.24,26,pal[3],null);for(let l=0;l<2;l++){c.fillStyle=pal[1+l];c.beginPath();c.moveTo(0,gy+4);const s=l?.35:.15;for(let i=0;i<=W+12;i+=12){const q=(i+x*s*40)/(l?70:110);c.lineTo(i,gy-(l?34:80)-Math.sin(q)*(l?18:28)-Math.sin(q*.47+l)*14)}c.lineTo(W+12,gy+4);c.fill()}}
const PAL=[['#9fdcf5','#8ccfc0','#6dbb92','#fff1b0'],['#ffd7a8','#f2a988','#d9846f','#fff4dc'],['#3b3a78','#4f4a94','#6a5cb0','#fff4dc']];
function create(api,level){const L=build(level);if(!level)L.ramp=true;let p=fresh(),taken=new Set(),acc=0,hold=false,held=0,buf=0,tries=1,deadT=0,U=40,gy=0,px=0,cp={x:0},flags=[],shake=0,sq=0;
 const pal=PAL[level?Math.floor((level-1)/4)%3:0];
 if(level){const cs=L.o.filter(e=>e.t!=='l');for(const f of[.34,.67]){const g=L.end*f;let best=null;for(let i=1;i<cs.length;i++){const a=cs[i-1].x+(cs[i-1].w||0),b=cs[i].x;if(b-a>6.5){const m=a+2.6;if(!best||Math.abs(m-g)<Math.abs(best-g))best=m}}if(best&&!flags.includes(best))flags.push(best)}}
 const hud=()=>api.hud(level?`Blaadjes: ${p.got} van 3`:`${Math.floor(p.x)} meter`);hud();
 function respawn(){const got=cp.got||new Set();taken=new Set(got);p=fresh();p.x=cp.x;p.got=got.size;tries++;hold=false;buf=0;hud()}
 return{layout(W,H){U=Math.min(W/8.6,H/8.5,64);gy=Math.round(H*(W>H?.78:.66));px=W>H?Math.min(W*.25,U*4):U*1.9},
  down(){hold=true;buf=.12},up(){hold=false},key(k){if(k===' '||k==='ArrowUp'){buf=.12;return true}},
  update(dt){if(deadT>0){deadT-=dt;if(deadT<=0)respawn();return}acc+=dt;buf-=dt;sq=Math.max(0,sq-dt*5);while(acc>=STEP){acc-=STEP;const wasG=p.g;p.ev=null;step(L,p,buf>0||hold,taken);if(p.ev){if(p.ev==='jump')buf=0;api.sfx(p.ev);if(p.ev==='coin'){hud();api.burst(px,gy-p.y*U-U*.5,'#7fe07a',10)}}if(p.g&&!wasG)sq=1;
    for(const f of flags)if(p.x>f&&cp.x<f){cp={x:f,got:new Set(taken)};api.sfx('good');api.say(px,gy-U*3,'Bewaard!')}
    if(p.dead){api.sfx('hit');api.burst(px,gy-Math.max(0,p.y)*U-U*.4,'#ffc233',16,200);if(level)deadT=.7;else api.lose(`Je reed ${Math.floor(p.x)} meter.`,Math.floor(p.x));return}
    if(level&&p.x>L.end){api.win(clamp(p.got,1,3),tries===1?'In één keer!':`Gehaald met ${p.got} van de 3 blaadjes.`);return}}if(!level)hud()},
  draw(c,W,H){hills(c,W,gy,p.x,pal);const X=x=>px+(x-p.x)*U;c.fillStyle='#c98b57';c.fillRect(0,gy,W,H-gy);c.fillStyle='#b27745';for(let i=0;i<W/40+2;i++){const q=i*40-(p.x*U)%40;rr(c,q,gy+30+(Math.floor(p.x*U/40)+i)%3*22,16,7,3.5,'#b27745',null)}rr(c,-10,gy,W+20,13,0,'#5dbb63',INK,2.5);
   const s=U/38;for(const f of flags){const x=X(f);if(x<-50||x>W+50)continue;rr(c,x-2,gy-U*1.7,4,U*1.7,2,PAPER,INK,2);poly(c,[x+2,gy-U*1.7,x+U*.8,gy-U*1.4,x+2,gy-U*1.1],cp.x>=f?'#5dbb63':'#f2543d')}
   for(let i=0;i<L.o.length;i++){const e=L.o[i],x=X(e.x);if(x>W+80)break;if(x+(e.w||0)*U<-80)continue;
    if(e.t==='g'){c.fillStyle='#58b7e8';c.fillRect(x,gy-2,e.w*U,H-gy+2);c.beginPath();for(let a=0;a<=e.w*U;a+=6)c.lineTo(x+a,gy+12+Math.sin(a*.12+api.t*4)*3);paint(c,null,'#dff4ff',3);c.beginPath();c.moveTo(x,gy);c.lineTo(x,H);c.moveTo(x+e.w*U,gy);c.lineTo(x+e.w*U,H);paint(c,null,INK,2.5)}}
   for(let i=0;i<L.o.length;i++){const e=L.o[i],x=X(e.x);if(x>W+80)break;if(x+(e.w||0)*U<-80)continue;
    if(e.t==='b'){rr(c,x,gy-e.h*U,e.w*U,e.h*U+6,6,'#e0a063',INK,2.5);rr(c,x,gy-e.h*U,e.w*U,10,5,'#5dbb63',INK,2.5)}
    else if(e.t==='c')at(c,x,gy-e.y*U+1,s,cactus);else if(e.t==='m')at(c,x,gy+1,s,c=>shroom(c,Math.abs(p.x-e.x)<1.2&&p.y<2?.75:1));
    else if(e.t==='z')at(c,x,gy-2.35*U+Math.sin(api.t*5)*3,s,c=>bee(c,api.t));else if(e.t==='l'&&!taken.has(i))at(c,x,gy-e.y*U+Math.sin(api.t*4)*3,s*1.1,leaf)}
   if(level){const x=X(L.end);rr(c,x-3,gy-U*3,6,U*3,3,PAPER,INK,2.5);for(let a=0;a<4;a++)for(let b=0;b<3;b++){c.fillStyle=(a+b)%2?INK:'#fff';c.fillRect(x+3+a*U*.32,gy-U*3+b*U*.32,U*.32,U*.32)}
    rr(c,16,12,W-32,14,7,'#ffffff90',INK,2.5);const q=clamp(p.x/L.end,0,1);if(q>.03)rr(c,16,12,(W-32)*q,14,7,'#ffc233',INK,2.5);for(const f of flags)circ(c,16+(W-32)*f/L.end,19,5,'#f2543d',INK,2)}
   if(deadT<=0){const sy=1-sq*.18,a=p.g?0:clamp(-p.vy*.018,-.3,.35);c.save();c.translate(px,gy-p.y*U);c.scale((2-sy)*s,sy*s);c.translate(0,-17);snail(c,{rot:a,t:p.x/3});c.restore()}
   if(p.x<5&&level===1&&tries===1)txt(c,'Tik om te springen!',W/2,gy*.45,26,'#fff','center',INK)},
  _t:{L,get p(){return p}}}}
SK.add({id:'slak',order:3,name:'Slak op Wielen',genre:'Springspel',levels:10,endless:true,how:'Tik om te springen. Spring over de cactussen en de plassen, en pak de drie blaadjes!',create,_t:{build,step,fresh,STEP},
 scene(c,t){hills(c,200,132,t*3,PAL[0]);c.fillStyle='#c98b57';c.fillRect(0,132,200,40);rr(c,-5,132,210,10,0,'#5dbb63',INK,2.5);const q=(t*.7)%1.6,j=q<1?Math.sin(q*Math.PI)*46:0,x=200-((t*.7)%1.6)/1.6*260+22;at(c,x,133,1.5,cactus);at(c,78,106-j,1.9,c=>snail(c,{t,rot:j?(q-.5)*.4:0}));at(c,150,40+Math.sin(t*3)*4,1.3,leaf)}});
})();
