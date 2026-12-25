// Aurelian Wilds — main loop, world assembly, deterministic ?shot= states.
import {WORLD,REGIONS,LANDMARKS,SHRINES,COLLECTIBLES,regionAt,COUNTS} from './data-world.js';
import {QUESTS,questCounts} from './data-quests.js';
import {NPCS,ENEMY_TYPES,BOSSES,MOUNTS,COMPANION,actorCounts} from './data-actors.js';
import {itemCounts,ACHIEVEMENTS} from './data-items.js';
import {initInput,keys,mouse,loadGame,saveGame,sfx,initAudio} from './input-audio-save.js';
import {drawHorizon,drawTerrain,drawWeather,hash} from './terrain-render.js';
import {drawLandmark,drawPerson,drawHorse,drawSkiff,drawGlider,drawEnemy,drawFox,label} from './actors-render.js';
import {drawHUD,drawMinimap,drawPanels} from './hud-map-panels.js';
import {updatePlayer,updateCombat,updateWorld,castSpell,interact,gather,restAtCamp,dist} from './systems.js';

const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
const params=new URLSearchParams(location.search);
const shot=params.get('shot');
function spawnEnemies(){
 const list=[];
 ENEMY_TYPES.forEach((t,i)=>{for(let k=0;k<4;k++){
  const x=350+((i*1499+k*2113)%5300),y=350+((i*104729+k*1777)%3800);
  list.push({...t,x,y,maxhp:t.hp,boss:false,atkCd:0});}});
 const bossAt=[[4700,560],[900,700],[5400,2450]];
 BOSSES.forEach((t,i)=>list.push({...t,x:bossAt[i][0],y:bossAt[i][1],maxhp:t.hp,boss:true,atkCd:0}));
 return list;}
const G={
 p:{x:2860,y:2860,vx:0,vy:0,hp:140,maxhp:140,stam:100,mana:100,face:1,moving:false,walk:0,mount:null,swimming:false},
 fox:{x:2760,y:2920,face:1},cam:{x:2220,y:2530},heading:0,region:REGIONS[4],lastRegion:REGIONS[4],
 coins:240,level:7,xp:60,skillPoints:3,learned:['Swift Stride','Beast Friend'],hotbar:0,
 dayT:.42,weather:'clear',weatherIcon:'☀',weatherT:70,season:'summer',seasonT:600,
 quests:QUESTS,activeQuest:QUESTS[4],npcs:NPCS,landmarks:LANDMARKS,collect:COLLECTIBLES,
 enemies:spawnEnemies(),projectiles:[],floaters:[],mounts:MOUNTS,mountDef:MOUNTS[0],
 panel:null,toast:null,toastT:0,dialogue:null,shopNpc:null,swingT:0,shake:0,dodgeT:0,dodgeX:0,dodgeY:0,
 completion(){const q=this.quests.filter(x=>x.done).length/this.quests.length;
  const l=this.landmarks.filter(x=>x.seen).length/this.landmarks.length;
  const c=this.collect.filter(x=>x.got).length/this.collect.length;
  return Math.round((q*.5+l*.3+c*.2)*100);}};
window.__counts={...COUNTS,...questCounts(),...actorCounts(),...itemCounts(),world:WORLD};
function place(x,y,mount){G.p.x=x;G.p.y=y;G.p.vx=0;G.p.vy=0;G.p.mount=mount||null;
 G.mountDef=MOUNTS.find(m=>m.id===mount)||MOUNTS[0];
 G.cam.x=Math.max(0,Math.min(4720,x-640));G.cam.y=Math.max(0,Math.min(3900,y-330));
 G.fox.x=x-110;G.fox.y=y+52;G.region=regionAt(x,y);G.lastRegion=G.region;}
function setupShot(){
 if(shot==='cover'){ // capital vista: horse, cathedral, stables, market, route north
  place(3060,970,'horse');G.dayT=.4;G.weather='clear';G.activeQuest=QUESTS[0];
  G.p.hp=126;G.p.stam=82;G.p.mana=74;G.heading=0;G.hotbar=0;
  G.landmarks.forEach(l=>l.seen=true);
  G.enemies=G.enemies.filter(e=>dist(e,G.p)>700);
  G.toast='✦ Aurelia Capital — ride north to the Grand Gate';G.toastT=99;}
 else if(shot==='boss'){place(4420,900,null);G.dayT=.76;G.weather='storm';G.weatherIcon='⛈';
  G.activeQuest=QUESTS[5];G.p.hp=98;G.p.mana=58;G.hotbar=2;G.heading=.7;
  G.enemies=[{...BOSSES[0],x:4660,y:820,maxhp:BOSSES[0].hp,hp:640,boss:true,atkCd:9},
   {...ENEMY_TYPES[8],x:4640,y:1010,maxhp:55,hp:55,boss:false,atkCd:9},
   {...ENEMY_TYPES[1],x:4330,y:720,maxhp:90,hp:90,boss:false,atkCd:9}];
  G.projectiles=[{x:4580,y:860,vx:300,vy:-80,dmg:22,color:'#ff8a3a',kind:'spell',life:9},
   {x:4660,y:830,vx:300,vy:-60,dmg:22,color:'#ffe85a',kind:'spell',life:9}];
  G.floaters=[{x:4760,y:660,text:'-34 CRIT!',color:'#ffd75a',t:9}];
  G.swingT=.2;G.toast='★ BOSS — Cinder Dragon Vharok';G.toastT=99;}
 else if(shot==='town'){place(2900,1150,null);G.dayT=.46;G.weather='clear';
  G.activeQuest=QUESTS[20];G.hotbar=6;G.heading=-.4;
  G.enemies=G.enemies.filter(e=>dist(e,G.p)>800);
  G.dialogue=G.npcs[0];G.shopNpc=G.npcs[1];G.panel='shop';}
 else if(shot==='map'){place(3000,2580,'horse');G.dayT=.44;G.activeQuest=QUESTS[4];
  G.landmarks.forEach((l,i)=>l.seen=i%2===0);G.panel='map';}
 else{loadGame(G);place(G.p.x,G.p.y,null);
  G.toast='Aurelian Wilds — 9 regions · 48 quests · WASD to ride out';G.toastT=5;
  ACHIEVEMENTS[0].done=true;}}
setupShot();
initInput(cv,k=>{
 initAudio();
 if(k==='m')G.panel=G.panel==='map'?null:'map';
 if(k==='k')G.panel=G.panel==='skills'?null:'skills';
 if(k==='j')G.panel=G.panel==='journal'?null:'journal';
 if(k==='c')G.panel=G.panel==='craft'?null:'craft';
 if(k==='i')G.panel=G.panel==='bag'?null:'bag';
 if(k==='b'){G.shopNpc=G.dialogue&&G.dialogue.shop?G.dialogue:null;
  G.panel=G.panel==='shop'?null:(G.shopNpc?'shop':G.panel);}
 if(k==='escape')G.panel=null;
 if(k==='e'&&!G.panel)interact(G);
 if(k==='f'&&!G.panel)gather(G);
 if(k===' '&&!G.panel){G.dodgeT=.22;const a=Math.atan2(mouse.y-360,mouse.x-640);
  G.dodgeX=Math.cos(a);G.dodgeY=Math.sin(a);G.p.stam=Math.max(0,G.p.stam-14);}
 if(['1','2','3','4'].includes(k))castSpell(G,+k-1);
 if(k==='5'){G.hotbar=6;if(G.coins>=0){G.p.hp=Math.min(G.p.maxhp,G.p.hp+50);G.toast='🧪 Health potion +50';G.toastT=1.6;sfx.pickup();}}
 if(k==='6'){G.hotbar=7;interact(G);}
 if(k==='q'){const open=G.quests.filter(q=>!q.done);
  G.activeQuest=open[(open.indexOf(G.activeQuest)+1)%open.length];
  G.toast='◆ Tracking: '+G.activeQuest.name;G.toastT=2;}
 if(k==='r'&&Math.hypot(G.p.x-2760,G.p.y-2960)<140)restAtCamp(G);
 if(k==='p'){saveGame(G);G.toast='💾 Saved';G.toastT=1.6;}});
cv.addEventListener('click',e=>{
 if(G.panel==='map'){ // click a shrine on the map to fast-travel
  const r=cv.getBoundingClientRect(),mx=(e.clientX-r.left)*1280/r.width,my=(e.clientY-r.top)*720/r.height;
  for(const s of SHRINES){const sx=130+s.x/6000*1020,sy=92+s.y/4500*540;
   if(Math.hypot(mx-sx,my-sy)<26){place(s.x,s.y,G.p.mount);G.panel=null;
    G.toast='✦ Fast-travelled to '+s.name;G.toastT=2.6;sfx.discover();break;}}}});
function drawWorld(time){
 const cam={x:G.cam.x+(G.shake>0?(Math.random()-.5)*10:0),y:G.cam.y+(G.shake>0?(Math.random()-.5)*8:0)};
 drawHorizon(ctx,cam,G.dayT,G.season);
 drawTerrain(ctx,cam,G);
 const S=(x,y)=>[x-cam.x,y-cam.y+150];
 // route line in world to active quest (dashed gold) + marker beam
 const[px,py]=S(G.p.x,G.p.y),[qx,qy]=S(G.activeQuest.x,G.activeQuest.y);
 ctx.strokeStyle='rgba(255,215,90,.95)';ctx.lineWidth=5;ctx.setLineDash([16,13]);
 ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(qx,qy);ctx.stroke();ctx.setLineDash([]);
 if(qx>-60&&qx<1340&&qy>120&&qy<780){
  const grad=ctx.createLinearGradient(qx,qy-260,qx,qy);
  grad.addColorStop(0,'rgba(255,215,90,0)');grad.addColorStop(1,'rgba(255,215,90,.75)');
  ctx.fillStyle=grad;ctx.fillRect(qx-13,qy-260,26,260);
  ctx.fillStyle='#ffd75a';ctx.font='800 34px system-ui';ctx.textAlign='center';
  ctx.fillText('◆',qx,qy-268+Math.sin(time*.004)*7);
  label(ctx,qx,qy-292,G.activeQuest.name+' · '+Math.round(dist(G.p,G.activeQuest))+'m',18,'#ffe9a0');}
 // collectibles
 for(const c of G.collect){if(c.got)continue;const[x,y]=S(c.x,c.y);
  if(x<-30||x>1310||y<150||y>750)continue;
  ctx.fillStyle='#ff9ad5';ctx.font='24px system-ui';ctx.textAlign='center';
  ctx.fillText('✿',x,y+Math.sin(time*.005+c.id)*4);}
 // shrines
 for(const s of SHRINES){const[x,y]=S(s.x,s.y);if(x<-60||x>1340||y<130||y>780)continue;
  ctx.fillStyle='#7fd4ff';ctx.beginPath();ctx.moveTo(x,y-46);ctx.lineTo(x+14,y-6);ctx.lineTo(x-14,y-6);ctx.fill();
  ctx.fillStyle='rgba(127,212,255,.35)';ctx.beginPath();ctx.arc(x,y-24,26+Math.sin(time*.004)*5,0,7);ctx.fill();}
 // landmarks sorted by y
 const visible=G.landmarks.map(l=>({l,s:S(l.x,l.y)}))
  .filter(o=>o.s[0]>-190&&o.s[0]<1470&&o.s[1]>110&&o.s[1]<860).sort((a,b)=>a.l.y-b.l.y);
 for(const o of visible){ctx.save();ctx.translate(o.s[0],o.s[1]);ctx.scale(1.32,1.32);
  ctx.translate(-o.s[0],-o.s[1]);drawLandmark(ctx,o.l,o.s[0],o.s[1]);ctx.restore();}
 // camp (housing) near crossroads
 {const[x,y]=S(2760,2960);if(x>-160&&x<1440&&y>130&&y<800){
  ctx.fillStyle='#c96a4a';ctx.beginPath();ctx.moveTo(x-52,y+26);ctx.lineTo(x,y-42);ctx.lineTo(x+52,y+26);ctx.fill();
  ctx.fillStyle='#5a3220';ctx.beginPath();ctx.moveTo(x-16,y+26);ctx.lineTo(x,y-8);ctx.lineTo(x+16,y+26);ctx.fill();
  ctx.fillStyle='#ff9a3a';ctx.beginPath();ctx.arc(x+72,y+18,13+Math.sin(time*.01)*3,0,7);ctx.fill();
  label(ctx,x,y-58,'Your Camp · Lv 3',16,'#ffd8b0');}}
 // NPCs with name + role
 const npcColors=['#a84a6a','#5a6b8c','#4d8f5a','#8c6a3a','#3a7a9c','#c9a83a'];
 G.npcs.forEach((n,i)=>{const[x,y]=S(n.x,n.y);if(x<-70||x>1350||y<150||y>770)return;
  drawPerson(ctx,x,y,npcColors[i%6],1.12,Math.sin(time*.004+n.phase)*2,1);
  label(ctx,x,y-52,n.name+' · '+n.role,14,'#e8f2ff');
  if(n.shop){ctx.fillStyle='#ffd75a';ctx.font='800 19px system-ui';ctx.textAlign='center';ctx.fillText('🛒',x+30,y-58);}});
 // enemies
 for(const e of G.enemies){if(e.hp<=0)continue;const[x,y]=S(e.x,e.y);
  if(x<-220||x>1500||y<80||y>880)continue;drawEnemy(ctx,e,x,y,time);}
 // fox companion
 {const[x,y]=S(G.fox.x,G.fox.y);drawFox(ctx,x,y,G.fox.face,time);
  label(ctx,x,y-44,COMPANION.name,13,'#ffd8b0');}
 // player + mount
 const bob=G.p.moving?Math.abs(Math.sin(G.p.walk))*5:Math.sin(time*.003)*1.6;
 if(G.p.mount==='horse'){ctx.save();ctx.translate(px,py+22);ctx.scale(1.5,1.5);
  ctx.translate(-px,-(py+22));drawHorse(ctx,px,py+22,G.p.face,G.p.walk*2.2);ctx.restore();
  drawPerson(ctx,px,py-52,'#2e6b8c',1.42,bob*.4,G.p.face);}
 else if(G.p.mount==='skiff'){drawSkiff(ctx,px,py+16,G.p.face);
  drawPerson(ctx,px-8,py-22,'#2e6b8c',1.28,bob*.3,G.p.face);}
 else if(G.p.mount==='glider'){drawGlider(ctx,px,py-6,G.p.face);
  drawPerson(ctx,px,py+16,'#2e6b8c',1.28,0,G.p.face);}
 else drawPerson(ctx,px,py,G.p.swimming?'#2e8cb8':'#2e6b8c',1.34,bob,G.p.face);
 // sword + swing arc / bow aim
 const aim=Math.atan2(mouse.y-py,mouse.x-px);
 ctx.strokeStyle='#e8ecf2';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();
 const sw=G.swingT>0?(0.22-G.swingT)*9:0;
 ctx.moveTo(px+16*G.p.face,py-24);
 ctx.lineTo(px+16*G.p.face+Math.cos(aim+sw)*52,py-24+Math.sin(aim+sw)*52);ctx.stroke();
 if(G.swingT>0){ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=9;ctx.beginPath();
  ctx.arc(px,py-20,64,aim-1+sw,aim+.4+sw);ctx.stroke();}
 if(mouse.rdown){ctx.strokeStyle='#7fd4ff';ctx.lineWidth=5;ctx.beginPath();
  ctx.arc(px,py-18,48,aim-1.1,aim+1.1);ctx.stroke();label(ctx,px,py-92,'BLOCKING',14,'#7fd4ff');}
 label(ctx,px,py-(G.p.mount?152:84),'You · Lv '+G.level+(G.p.mount?' · '+G.mountDef.name:''),17,'#fff');
 // projectiles + floaters
 for(const pr of G.projectiles){const[x,y]=S(pr.x,pr.y);
  ctx.fillStyle=pr.color;ctx.beginPath();ctx.arc(x,y,pr.kind==='spell'?10:5,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();}
 ctx.font='800 20px system-ui';ctx.textAlign='center';
 for(const f of G.floaters){const[x,y]=S(f.x,f.y);ctx.fillStyle=f.color;ctx.fillText(f.text,x,y);}
 drawWeather(ctx,G,time);}
let last=performance.now();
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 if(!shot&&!G.panel){updatePlayer(G,dt);updateCombat(G,dt,now);updateWorld(G,dt,now);}
 else if(shot){G.p.walk+=dt*7;G.p.moving=true;}
 drawWorld(now);
 drawHUD(ctx,G);drawMinimap(ctx,G);drawPanels(ctx,G);
 requestAnimationFrame(frame);}
requestAnimationFrame(frame);
