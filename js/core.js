'use strict';
/* Speelkist: gedeelde motor. Geen netwerk, geen tracking, geen reclame. */
const TAU=Math.PI*2, INK='#2b2140', PAPER='#fff4dc';
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
function rng(seed){let s=seed>>>0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pick=(a,r=Math.random)=>a[Math.floor(r()*a.length)];
/* ---- tekenhulpjes ---- */
function paint(c,f,s,lw){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.stroke()}}
function circ(c,x,y,r,f,s=INK,lw=2.5){c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);paint(c,f,s,lw)}
function ell(c,x,y,rx,ry,f,s=INK,lw=2.5,rot=0){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);paint(c,f,s,lw)}
function rr(c,x,y,w,h,r,f,s=INK,lw=2.5){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();paint(c,f,s,lw)}
function poly(c,p,f,s=INK,lw=2.5,close=true){c.beginPath();for(let i=0;i<p.length;i+=2)i?c.lineTo(p[i],p[i+1]):c.moveTo(p[i],p[i+1]);if(close)c.closePath();paint(c,f,s,lw)}
function curve(c,p,s=INK,lw=2.5,f=null){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=4)c.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);paint(c,f,s,lw)}
function eye(c,x,y,r,lx=0,ly=0){circ(c,x,y,r,'#fff',INK,Math.max(1,r*.28));circ(c,x+lx*r*.4,y+ly*r*.4,r*.5,INK,null)}
function smile(c,x,y,w,lw=2.5,up=1){curve(c,[x-w,y,x,y+w*1.1*up,x+w,y],INK,lw)}
function txt(c,s,x,y,size,f=INK,al='center',st=null){c.font=`600 ${size}px Fredoka,ui-rounded,system-ui,sans-serif`;c.textAlign=al;c.textBaseline='middle';if(st){c.lineWidth=size*.28;c.lineJoin='round';c.strokeStyle=st;c.strokeText(s,x,y)}c.fillStyle=f;c.fillText(s,x,y)}
function at(c,x,y,s,fn,rot=0){c.save();c.translate(x,y);if(rot)c.rotate(rot);c.scale(s,s);fn(c);c.restore()}
function starPath(c,x,y,r){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath()}

const SK=(()=>{
const games=[];const $=s=>document.querySelector(s);
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const I={
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="#2b2140" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4 7 12l8 8"/></svg>',
 pause:'<svg viewBox="0 0 24 24" stroke="#2b2140" stroke-width="4.4" stroke-linecap="round"><path d="M8 5v14M16 5v14"/></svg>',
 on:'<svg viewBox="0 0 24 24" fill="none" stroke="#2b2140" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path fill="#2b2140" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.500 9q2 3 0 6M19.500 6.500q4 5.500 0 11"/></svg>',
 off:'<svg viewBox="0 0 24 24" fill="none" stroke="#2b2140" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path fill="#2b2140" d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9 5 6M22 9l-5 6"/></svg>',
 talk:'<svg viewBox="0 0 24 24" fill="#2b2140" stroke="#2b2140" stroke-width="2.4" stroke-linejoin="round"><path d="M7 4.500v15l12-7.500z"/></svg>',
 lock:'<svg class="lock" viewBox="0 0 24 24" fill="#7fb0b3"><path d="M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>',
 star:f=>`<svg viewBox="0 0 24 24"><path fill="${f?'#ffc233':'#d8c9ae'}" stroke="#2b2140" stroke-width="1.800" stroke-linejoin="round" d="m12 2 3 6.500 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.8z"/></svg>`
};
/* ---- opslag ---- */
const KEY='speelkist-v1';let mem=null;
const fresh=()=>({cur:0,sound:true,kids:[{name:'Speler 1',av:0,stars:{},best:{}},{name:'Speler 2',av:1,stars:{},best:{}}]});
try{mem=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!mem||!Array.isArray(mem.kids)||!mem.kids.length)mem=fresh();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}};
const kid=()=>mem.kids[mem.cur]||mem.kids[0];
const starsOf=(g,k=kid())=>k.stars[g]||(k.stars[g]=[]);
const total=k=>Object.values(k.stars).flat().reduce((a,b)=>a+(b||0),0);
/* ---- geluid: bestanden uit assets/audio (gemaakt met ElevenLabs), met een eenvoudige toon als reserve ---- */
const LOOP={kameleon:21.34302,ijssalon:21.59986,moestuin:20.00122,monster:24.02351,otter:25.44927,picknick:22.22782,slak:22.85932};
const FILES=['pop','drop','jump','coin','no','hit','spring','splash','munch','good','win','lose','pour','slurp'];
let ac=null,master=null,musG=null,song=null,src=null,voice=null,tok=null;const buf={},wait={},lastSfx={};
function audio(){if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();master=ac.createGain();master.gain.value=mem.sound?1:0;master.connect(ac.destination);musG=ac.createGain();musG.gain.value=.5;musG.connect(master);FILES.forEach(load)}
 if(ac.state!=='running')ac.resume().catch(()=>{})}
function load(n){if(buf[n])return Promise.resolve(buf[n]);if(!ac)return Promise.resolve(null);
 return wait[n]||(wait[n]=(async()=>{try{let ab;const A=window.SK_ASSETS&&window.SK_ASSETS[n];if(A){const b=atob(A),u=new Uint8Array(b.length);for(let i=0;i<u.length;i++)u[i]=b.charCodeAt(i);ab=u.buffer}else{const r=await fetch('assets/audio/'+n+'.mp3');if(!r.ok)throw 0;ab=await r.arrayBuffer()}
  return buf[n]=await new Promise((ok,no)=>ac.decodeAudioData(ab,ok,no))}catch(e){delete wait[n];return null}})())}
function tone(f,d,to,v){const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
const VOL={pop:.5,drop:.7,jump:.4,coin:.45,no:.5,hit:.7,spring:.5,splash:.7,munch:.8,pour:.7,slurp:.6,good:.55,win:.8,lose:.7};
const sfx=n=>{if(!ac||!mem.sound)return;const t=ac.currentTime;if(t-(lastSfx[n]||-1)<.04)return;lastSfx[n]=t;
 if(n==='tap')return tone(520,.07,700,.14);if(n==='shoot')return tone(700,.06,300,.05);if(n==='boom')return buf.drop?playBuf('drop',1):tone(120,.2,40,.25);
 if(buf[n])playBuf(n,VOL[n]||.6);else tone(400,.1,600,.12)};
function playBuf(n,v){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[n];g.gain.value=v;s.connect(g);g.connect(master);s.start();return s}
function hush(){if(src){try{src.stop()}catch(e){}src=null}}
function music(g){hush();song=g;if(!g||!ac||!mem.sound)return;load('m_'+g).then(b=>{if(!b||song!==g||src||!mem.sound)return;src=ac.createBufferSource();src.buffer=b;src.loop=true;src.loopStart=.1;src.loopEnd=.1+LOOP[g];src.connect(musG);src.start(0,.2)})}
function quiet(){tok=null;if(voice){const v=voice;voice=null;try{v.stop()}catch(e){}}if(musG)musG.gain.value=.5}
function speak(g){audio();quiet();if(!ac||!mem.sound)return;const k=tok={};load('v_'+g).then(b=>{if(!b||tok!==k||!mem.sound)return;const v=voice=playBuf('v_'+g,1);v.onended=()=>{if(voice===v)quiet()}})}
function setSound(v){mem.sound=v;save();if(master)master.gain.value=v?1:0;if(!v){hush();quiet()}else if(song)music(song)}
/* ---- avatars ---- */
const AV=[
 c=>{poly(c,[-15,-6,-15,-20,-4,-12],'#f2803d');poly(c,[15,-6,15,-20,4,-12],'#f2803d');circ(c,0,0,15,'#f2803d');c.beginPath();c.moveTo(-12,6);c.quadraticCurveTo(0,-4,12,6);c.quadraticCurveTo(0,20,-12,6);paint(c,'#fff');eye(c,-6,-3,3.4);eye(c,6,-3,3.4);circ(c,0,6,2.4,INK,null)},
 c=>{ell(c,0,1,15,16,'#8a6bd1');poly(c,[-13,-9,-12,-20,-4,-14],'#8a6bd1');poly(c,[13,-9,12,-20,4,-14],'#8a6bd1');eye(c,-6,-3,6);eye(c,6,-3,6);poly(c,[-3,3,3,3,0,9],'#ffc233',INK,2)},
 c=>{circ(c,-11,-11,6,'#9b6a45');circ(c,11,-11,6,'#9b6a45');circ(c,0,0,15,'#9b6a45');ell(c,0,6,7,5.500,'#f0d2a8',INK,2);eye(c,-6,-3,3);eye(c,6,-3,3);ell(c,0,4,2.600,1.800,INK,null)},
 c=>{ell(c,-6,-16,4,10,'#f7f0f2');ell(c,6,-16,4,10,'#f7f0f2');circ(c,0,2,14,'#f7f0f2');eye(c,-5,-1,3);eye(c,5,-1,3);circ(c,0,5,2.400,'#ff8fb1',INK,1.500);smile(c,0,8,3,2)},
 c=>{circ(c,-8,-11,6.500,'#5dbb63');circ(c,8,-11,6.500,'#5dbb63');ell(c,0,2,16,13,'#5dbb63');eye(c,-8,-11,4);eye(c,8,-11,4);smile(c,0,4,8,2.500)},
 c=>{circ(c,0,0,15,'#58b7e8');poly(c,[-4,-14,0,-23,4,-14],'#ffc233');eye(c,0,-3,6.500);smile(c,0,6,6,2.500);poly(c,[2,8,5,8,3.500,12],'#fff',INK,1.500)}];
function avatar(i,px=50){const k=el('canvas');k.width=k.height=px*2;const c=k.getContext('2d');c.setTransform(px/24,0,0,px/24,px,px*1.100);AV[i%AV.length](c);return k}
/* ---- schermen ---- */
const app=()=>$('#app');let cur=null,hubRaf=0,offline=false;
function show(node){cancelAnimationFrame(hubRaf);app().replaceChildren(node)}
const bt=(cls,html,fn,label)=>{const b=el('button',cls,html);if(label)b.setAttribute('aria-label',label);b.onclick=()=>{audio();sfx('tap');fn(b)};return b};
const sndBtn=()=>bt('round',mem.sound?I.on:I.off,b=>{setSound(!mem.sound);b.innerHTML=mem.sound?I.on:I.off},'Geluid aan of uit');
const cntHtml=n=>I.star(1)+n;
function hub(){stop();const s=el('div','scr'),w=el('div','in');s.append(w);const bar=el('div','bar');
 const who=bt('who','',whoBox,'Speler kiezen');who.append(avatar(kid().av),el('span','',esc(kid().name)));
 bar.append(who,el('h1','',''),el('div','cnt',cntHtml(total(kid()))),sndBtn());w.append(bar);
 const grid=el('div','cards'),cv=[];
 if(!window.SK_PREVIEW){grid.append(bt('card wide nevel','<img alt="" src="nevel/kaart.jpg"><b>Bakenwacht</b><small>3D-avontuur: bouw, ontdek en verjaag de mist</small>',()=>{location.href='nevel/index.html'}));const rc=bt('card wide racer','<img alt="" src="racer/img/kaart.jpg"><b>Toetertoer</b><small>3D-racegame met zeven werelden</small>',()=>{location.href='racer/index.html'});grid.append(rc)}
 for(const g of games){const n=starsOf(g.id).reduce((a,b)=>a+(b||0),0);const b=bt('card'+(g.wide?' wide':''),'',()=>levels(g));const k=el('canvas');b.append(k,el('b','',g.name),el('small','',`${g.genre}<br>${n} van ${g.levels*3} sterren`));grid.append(b);cv.push([g,k])}
 w.append(grid);const note=el('div','note');note.id='note';w.append(note);show(s);noteText();
 const D=Math.min(2,devicePixelRatio||1),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let last=-1;
 const draw=ts=>{if(ts-last>45||last<0){last=ts;for(const[g,k]of cv){const r=k.clientWidth,h=k.clientHeight;if(!r)continue;if(k.width!==Math.round(r*D)){k.width=Math.round(r*D);k.height=Math.round(h*D)}const c=k.getContext('2d'),q=k.width/200;c.setTransform(q,0,0,q,0,0);g.scene(c,still?0:ts/1000)}}if(!still)hubRaf=requestAnimationFrame(draw)};
 const first=()=>draw(0);(document.fonts&&document.fonts.ready||Promise.resolve()).then(first);if(still)addEventListener('resize',first,{once:true})}
function noteText(){const n=$('#note');if(!n)return;const inst=navigator.standalone||matchMedia('(display-mode:standalone)').matches||window.SK_NATIVE;
 if(window.SK_NATIVE)n.textContent='Alles werkt zonder internet.';
 else if(window.SK_PREVIEW)n.textContent='Dit is een proefversie in de browser. Om zonder internet te spelen moet de app nog op het toestel.';
 else if(!offline)n.textContent='Even wachten, de spelletjes worden op dit toestel bewaard...';
 else if(inst)n.textContent='Alles staat op dit toestel. Je kunt zonder internet spelen.';
 else n.textContent='Klaar om zonder internet te spelen. Tik in Safari op Deel en kies “Zet op beginscherm”. Open de app daarna één keer vanaf het beginscherm terwijl je nog internet hebt.'}
function overlay(...kids){const o=el('div','ov'),b=el('div','box');b.append(...kids);o.append(b);return o}
function whoBox(){const col=el('div','col');const o=overlay(el('h2','','Wie speelt er?'),col);
 mem.kids.forEach((k,i)=>{const r=el('div','row');r.style.flexWrap='nowrap';const b=bt('who','',()=>{mem.cur=i;save();hub()});b.style.flex=1;b.style.maxWidth='none';if(i===mem.cur)b.style.background='#ffc233';b.append(avatar(k.av),el('span','',esc(k.name)));
  r.append(b,bt('','Wijzig',()=>{o.remove();edit(i)}));col.append(r)});
 if(mem.kids.length<4)col.append(bt('','Speler erbij',()=>{mem.kids.push({name:'Speler '+(mem.kids.length+1),av:mem.kids.length,stars:{},best:{}});save();o.remove();edit(mem.kids.length-1)}));
 col.append(bt('','Voortgang meenemen',()=>{o.remove();moveBox()}),bt('main','Klaar',()=>o.remove()));app().append(o)}
/* ---- voortgang meenemen: een code met namen en sterren (ook van Toetertoer), die via het klembord gaat en nergens naartoe wordt gestuurd ---- */
const RK=['toetertoer-v1','toetertoer-v2','nevel-v1'],PRE='SPEELKIST1.';
function makeCode(){const r={};RK.forEach(k=>{try{const v=JSON.parse(localStorage.getItem(k));if(v)r[k]=v}catch(e){}});const b=new TextEncoder().encode(JSON.stringify({s:mem,r}));let t='';b.forEach(x=>t+=String.fromCharCode(x));return PRE+btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function readCode(v){try{const m=String(v).replace(/\s+/g,'').match(/SPEELKIST1\.([\w-]+)/);if(!m)return null;const t=atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),d=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(t,c=>c.charCodeAt(0))));
  const nums=(o,f)=>Object.fromEntries(Object.entries(o&&typeof o==='object'?o:{}).slice(0,40).map(([k,x])=>[k,f(x)])),n0=x=>Math.max(0,Math.floor(+x)||0);
  const kids=d.s.kids.slice(0,4).map((k,i)=>({name:String(k.name||'Speler '+(i+1)).slice(0,12),av:n0(k.av)%AV.length,stars:nums(k.stars,a=>Array.isArray(a)?a.slice(0,60).map(x=>Math.min(3,n0(x))):[]),best:nums(k.best,n0),heard:nums(k.heard,n0)}));if(!kids.length)return null;
  return{s:{cur:Math.min(n0(d.s.cur),kids.length-1),sound:d.s.sound!==false,kids},r:d.r&&typeof d.r==='object'?d.r:{}}}catch(e){return null}}
function moveBox(){const col=el('div','col'),o=overlay(el('h2','','Voortgang meenemen'),el('p','','Voor een nieuw icoon of een andere telefoon. Kopieer hier de code en plak ze in de nieuwe Speelkist.'),col),area=el('textarea');area.setAttribute('aria-label','Code');area.placeholder='Plak hier de code';area.rows=3;area.autocapitalize='off';area.spellcheck=false;
 const msg=el('p','msg','');msg.setAttribute('role','status');
 col.append(bt('main','Kopieer de code',()=>{const code=makeCode(),hand=()=>{area.value=code;area.focus();area.select();msg.textContent='Kopieer de tekst in het vak hieronder.'};try{navigator.clipboard.writeText(code).then(()=>{msg.textContent='Gekopieerd. Open nu de nieuwe Speelkist en plak de code daar.'},hand)}catch(e){hand()}}),msg,area,
  bt('','Zet voortgang terug',()=>{const d=readCode(area.value);if(!d){msg.textContent='Deze code klopt niet. Kopieer ze opnieuw in haar geheel.';return}
   const c2=el('div','col'),q=overlay(el('h2','','Terugzetten?'),el('p','',d.s.kids.map(k=>esc(k.name)+': '+total(k)+' sterren').join('<br>')+'<br><br>Dit vervangt de namen en sterren die nu in deze app staan.'),c2);
   c2.append(bt('main','Ja, terugzetten',()=>{const snd=mem.sound;mem=d.s;save();/* ook wissen wat niet in de code zit: een oude v2 zou anders voorgaan op v1 */RK.forEach(k=>{try{const v=d.r[k];if(v&&typeof v==='object')localStorage.setItem(k,JSON.stringify(v));else if(k!=='nevel-v1')localStorage.removeItem(k)}catch(e){}});if(snd!==mem.sound)setSound(mem.sound);hub()}),bt('','Nee',()=>q.remove()));app().append(q)}),
  bt('','Sluiten',()=>o.remove()));app().append(o)}
function edit(i){const k=mem.kids[i],inp=el('input');inp.maxLength=12;inp.value=k.name;inp.setAttribute('aria-label','Naam');const p=el('div','row pick');
 AV.forEach((_,a)=>{const b=bt(a===k.av?'on':'','',()=>{k.av=a;[...p.children].forEach((x,j)=>x.className=j===a?'on':'')},'Dier '+(a+1));b.append(avatar(a));p.append(b)});
 const col=el('div','col');col.append(inp,p,bt('main','Bewaar',()=>{k.name=inp.value.trim()||k.name;mem.cur=i;save();hub()}));app().append(overlay(el('h2','','Jouw naam'),col))}
function levels(g){stop();const s=el('div','scr'),w=el('div','in');s.append(w);const bar=el('div','bar'),st=starsOf(g.id);
 bar.append(bt('round',I.back,hub,'Terug'),el('h1','',g.name),sndBtn());const how=el('div','howr');how.append(bt('round',I.talk,()=>speak(g.id),'Lees de uitleg voor'),el('p','how',g.how));w.append(bar,how);const kd=kid();if(!(kd.heard=kd.heard||{})[g.id]){kd.heard[g.id]=1;save();speak(g.id)}const gr=el('div','lv');
 if(g.endless){gr.append(bt('endless',`Eindeloos spelen${kid().best[g.id]?' · record '+kid().best[g.id]:''}`,()=>play(g,0)))}
 for(let i=1;i<=g.levels;i++){const open=i===1||st[i-2]>0,n=st[i-1]||0;const b=bt('',open?i+`<div class="st">${[1,2,3].map(j=>I.star(j<=n)).join('')}</div>`:I.lock,()=>play(g,i),'Level '+i+(open?'':' (nog op slot)'));b.disabled=!open;gr.append(b)}
 w.append(gr);show(s)}
/* ---- spelronde ---- */
function stop(){if(cur){cur.dead=true;cancelAnimationFrame(cur.raf);removeEventListener('resize',cur.fit);removeEventListener('resize',cur.turn);removeEventListener('keydown',cur.key);if(cur.ro)cur.ro.disconnect();cur=null}music(null);quiet()}
function play(g,level){stop();const root=el('div');root.id='game';const bar=el('div','bar'),hud=el('div');hud.id='hud';const stage=el('div');stage.id='stage';const cv=el('canvas');stage.append(cv);
 bar.append(bt('round',I.pause,()=>pause(),'Pauze'),hud,sndBtn());root.append(bar,stage);show(root);
 const c=cv.getContext('2d');const S=cur={g,level,paused:false,over:false,dead:false,acc:0,parts:[]};
 const api=S.api={W:0,H:0,t:0,sfx,hud:s=>{if(S.hudS!==s){S.hudS=s;hud.textContent=s}},level,
  burst(x,y,col,n=10,sp=140){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=sp*(.4+Math.random());S.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,r:2+Math.random()*4,l:.7,col})}},
  say(x,y,s,col='#fff'){S.parts.push({x,y,vx:0,vy:-40,l:1,s,col})},
  win(stars,msg=''){if(S.over)return;S.over=true;const st=starsOf(g.id);st[level-1]=Math.max(st[level-1]||0,stars);for(let i=0;i<st.length;i++)st[i]=st[i]||0;save();sfx('win');setTimeout(()=>!S.dead&&end(true,stars,msg),650)},
  lose(msg='',score=null){if(S.over)return;S.over=true;let rec=false;if(level===0&&score!=null&&score>(kid().best[g.id]||0)){kid().best[g.id]=score;save();rec=score>0}sfx(rec?'win':'lose');setTimeout(()=>!S.dead&&end(false,0,msg,rec),650)}};
 S.game=g.create(api,level);
 S.fit=()=>{const D=Math.min(2.500,devicePixelRatio||1),W=stage.clientWidth,H=stage.clientHeight;if(!W||!H)return;cv.width=Math.round(W*D);cv.height=Math.round(H*D);api.W=W;api.H=H;S.D=D;S.game.layout(W,H)};
 S.fit();addEventListener('resize',S.fit);S.turn=()=>{if(innerWidth>innerHeight&&innerHeight<500)pause()};addEventListener('resize',S.turn);if(window.ResizeObserver){S.ro=new ResizeObserver(S.fit);S.ro.observe(stage)}
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};let pid=null;
 const live=()=>!S.paused&&!S.over;
 cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(!src&&song)music(song);if(!live()||pid!==null)return;pid=e.pointerId;try{cv.setPointerCapture(pid)}catch(_){}S.game.down&&S.game.down(...pos(e))});
 cv.addEventListener('pointermove',e=>{if(e.pointerId===pid&&live()&&S.game.move)S.game.move(...pos(e))});
 const up=e=>{if(e.pointerId!==pid)return;pid=null;if(S.game.up)S.game.up(...pos(e),e.type==='pointercancel')};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 S.key=e=>{if(live()&&S.game.key&&S.game.key(e.key)){e.preventDefault()}};addEventListener('keydown',S.key);
 let last=0;const frame=ts=>{if(S.dead)return;S.raf=requestAnimationFrame(frame);const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(!S.paused){api.t+=dt;if(!S.over)S.game.update(dt);for(const p of S.parts){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.s)p.vy+=500*dt}S.parts=S.parts.filter(p=>p.l>0)}
  c.setTransform(S.D,0,0,S.D,0,0);S.game.draw(c,api.W,api.H);for(const p of S.parts){if(p.s){c.globalAlpha=clamp(p.l*2,0,1);txt(c,p.s,p.x,p.y,24,p.col,'center',INK);c.globalAlpha=1}else circ(c,p.x,p.y,p.r*clamp(p.l*2,0,1),p.col,null)}};
 S.raf=requestAnimationFrame(frame);music(g.id);
 function pause(){if(S.over||S.paused||S.dead)return;S.paused=true;const col=el('div','col');const o=overlay(el('h2','','Pauze'),el('p','',g.how),col);
  col.append(bt('main','Verder spelen',()=>{o.remove();S.paused=false}),bt('','Opnieuw beginnen',()=>play(g,level)),bt('','Stoppen',()=>levels(g)));root.append(o)}
 S.pause=pause;
 function end(won,stars,msg,rec){music(null);const col=el('div','col'),h=el('h2','',won?pick(['Goed gedaan!','Gelukt!','Super!']):level===0?(rec?'Nieuw record!':'Klaar!'):'Bijna!');
  const a=[h];if(won)a.push(el('div','st',[1,2,3].map(i=>I.star(i<=stars)).join('')));a.push(el('p','',esc(msg)),col);
  if(won&&level<g.levels)col.append(bt('main','Volgende level',()=>play(g,level+1)));
  col.append(bt(won&&level<g.levels?'':'main',won?'Nog eens':'Opnieuw proberen',()=>play(g,level)),bt('','Terug',()=>levels(g)));const o=overlay(...a);if(won&&g.wide)o.classList.add('low');root.append(o)}}
function boot(){games.sort((a,b)=>a.order-b.order);
 document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('dblclick',e=>e.preventDefault());
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(cur)cur.pause();if(ac)ac.suspend().catch(()=>{})}else if(ac)ac.resume().catch(()=>{})});
 hub();
 if('serviceWorker'in navigator&&/^http/.test(location.protocol)&&!window.SK_PREVIEW&&!window.SK_NATIVE){const had=!!navigator.serviceWorker.controller;let re=false;/* nieuwe versie: meteen tonen als er niets bezig is */navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!re&&!cur&&!$('.ov')){re=true;location.reload()}});navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{offline=true;noteText()}).catch(()=>{const n=$('#note');if(n)n.textContent='Bewaren op dit toestel is niet gelukt. Herlaad de pagina terwijl je internet hebt.'});
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}}
return{games,add:g=>games.push(g),boot,hub,levels,play,get cur(){return cur},get mem(){return mem},AV}})();
