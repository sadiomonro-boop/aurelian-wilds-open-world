// Gameplay systems: movement weight, mounts, combat, magic, NPC schedules,
// quests, gathering (fishing/farming), shrines, collectibles, achievements.
import {keys,mouse,sfx,saveGame} from './input-audio-save.js';
import {SPELLS} from './data-items.js';
import {ACHIEVEMENTS} from './data-items.js';
import {RIVER,SHRINES,regionAt} from './data-world.js';
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function nearRiver(x,y){let m=1e9;for(let i=0;i<RIVER.length-1;i++){
 const[a,b]=[RIVER[i],RIVER[i+1]],vx=b[0]-a[0],vy=b[1]-a[1];
 const t=Math.max(0,Math.min(1,((x-a[0])*vx+(y-a[1])*vy)/(vx*vx+vy*vy)));
 m=Math.min(m,Math.hypot(x-(a[0]+vx*t),y-(a[1]+vy*t)));}return m<70;}
export function updatePlayer(G,dt){
 const p=G.p;let ax=0,ay=0;
 if(keys['a']||keys['arrowleft'])ax-=1;if(keys['d']||keys['arrowright'])ax+=1;
 if(keys['w']||keys['arrowup'])ay-=1;if(keys['s']||keys['arrowdown'])ay+=1;
 const len=Math.hypot(ax,ay)||1;ax/=len;ay/=len;
 const swimming=!p.mount&&nearRiver(p.x,p.y);
 const climbing=!p.mount&&G.region.id==='snow'&&ay<0;
 let speed=p.mount?G.mountDef.speed:235;
 if(swimming)speed=130;if(climbing)speed=110;
 const sprint=(keys['shift'])&&p.stam>1&&!p.mount;
 if(sprint){speed*=1.55;p.stam=Math.max(0,p.stam-26*dt);}else p.stam=Math.min(100,p.stam+15*dt);
 p.mana=Math.min(100,p.mana+9*dt);
 // acceleration with weight; glider keeps lift momentum
 const accel=p.mount==='glider'?1.6:5.2;
 p.vx+=(ax*speed-p.vx)*Math.min(1,accel*dt);
 p.vy+=(ay*speed-p.vy)*Math.min(1,accel*dt);
 if(G.dodgeT>0){p.vx+=G.dodgeX*520*dt*8;p.vy+=G.dodgeY*520*dt*8;G.dodgeT-=dt;}
 p.x=Math.max(40,Math.min(5960,p.x+p.vx*dt));
 p.y=Math.max(40,Math.min(4460,p.y+p.vy*dt));
 p.moving=Math.hypot(p.vx,p.vy)>24;
 if(p.moving){p.face=p.vx<0?-1:1;G.heading=Math.atan2(p.vx,-p.vy);p.walk+=dt*Math.hypot(p.vx,p.vy)*.045;}
 p.swimming=swimming;p.climbing=climbing;
 G.region=regionAt(p.x,p.y);
 if(G.region!==G.lastRegion){G.lastRegion=G.region;G.toast='✦ '+G.region.name;G.toastT=2.6;
  ACHIEVEMENTS[1].done=true;sfx.discover();}
 // companion fox trails behind, sniffs collectibles
 const fox=G.fox,fx=p.x-p.face*86,fy=p.y+44;
 fox.x+=(fx-fox.x)*Math.min(1,3.2*dt);fox.y+=(fy-fox.y)*Math.min(1,3.2*dt);
 if(Math.abs(fox.x-p.x)>4)fox.face=fox.x<p.x?1:-1;
 // camera follow + look-ahead
 const tx=p.x+p.vx*.42-640,ty=p.y+p.vy*.42-330;
 G.cam.x+=(Math.max(0,Math.min(4720,tx))-G.cam.x)*Math.min(1,4.5*dt);
 G.cam.y+=(Math.max(0,Math.min(3900,ty))-G.cam.y)*Math.min(1,4.5*dt);}
export function toggleMount(G){
 const p=G.p;
 if(p.mount){G.toast='Dismounted '+G.mountDef.name;p.mount=null;return;}
 // context mount: water -> skiff, high ground / glider key -> glider, else horse
 p.mount=nearRiver(p.x,p.y)?'skiff':(keys['g']?'glider':'horse');
 G.mountDef=G.mounts.find(m=>m.id===p.mount);
 G.toast=G.mountDef.icon+' Riding '+G.mountDef.name+' ('+G.mountDef.terrain+')';G.toastT=2.4;sfx.pickup();}
export function updateCombat(G,dt,time){
 const p=G.p;
 if(G.attackCd>0)G.attackCd-=dt;
 if(mouse.clicked&&G.attackCd<=0&&!G.panel){
  G.attackCd=.38;G.swingT=.22;
  const aim=Math.atan2(mouse.y-360,mouse.x-640);
  if(G.hotbar===1){G.projectiles.push({x:p.x,y:p.y,vx:Math.cos(aim)*720,vy:Math.sin(aim)*720,
    dmg:18,color:'#e8d8a8',kind:'arrow',life:1.1});sfx.hit();}
  else{let hit=false;for(const e of G.enemies){if(dist(p,e)<118){hurtEnemy(G,e,26);hit=true;}}
   sfx.hit();if(hit)G.shake=.18;}}
 mouse.clicked=false;
 for(const pr of G.projectiles){pr.x+=pr.vx*dt;pr.y+=pr.vy*dt;pr.life-=dt;
  for(const e of G.enemies)if(pr.life>0&&dist(pr,e)<46){hurtEnemy(G,e,pr.dmg);pr.life=0;}}
 G.projectiles=G.projectiles.filter(pr=>pr.life>0);
 for(const e of G.enemies){
  if(e.hp<=0)continue;const d=dist(p,e);
  if(d<560&&d>54){e.x+=(p.x-e.x)/d*e.speed*dt;e.y+=(p.y-e.y)/d*e.speed*dt;}
  e.atkCd-=dt;
  if(d<76&&e.atkCd<=0){e.atkCd=1.15;
   const blocked=mouse.rdown;
   const dmg=blocked?Math.ceil(e.dmg*.25):e.dmg;
   p.hp-=dmg;G.floaters.push({x:p.x,y:p.y-60,text:(blocked?'BLOCKED -':'-')+dmg,color:blocked?'#7fd4ff':'#ff8a7a',t:1});
   G.shake=.22;sfx.hit();
   if(p.hp<=0){p.hp=p.maxhp*.6;p.x=2860;p.y=2860;G.toast='You wake at Pilgrim Crossroads';G.toastT=3;}}}
 G.enemies=G.enemies.filter(e=>e.hp>0||e.deadT>time-4000);
 for(const f of G.floaters){f.y-=34*dt;f.t-=dt;}
 G.floaters=G.floaters.filter(f=>f.t>0);
 if(G.swingT>0)G.swingT-=dt;if(G.shake>0)G.shake-=dt;}
export function hurtEnemy(G,e,dmg){
 e.hp-=dmg;G.floaters.push({x:e.x,y:e.y-80,text:'-'+dmg,color:'#ffd75a',t:.9});
 if(e.hp<=0&&!e.deadT){e.deadT=performance.now();G.coins+=e.boss?400:25;G.xp+=e.boss?300:40;
  G.toast=(e.boss?'★ BOSS SLAIN: ':'Slain: ')+e.name+'  +'+(e.boss?400:25)+' coins';G.toastT=3;
  if(e.boss)ACHIEVEMENTS[4].done=true;sfx.quest();checkLevel(G);}}
export function castSpell(G,i){
 const s=SPELLS[i];if(!s||G.p.mana<s.mana)return;G.p.mana-=s.mana;G.hotbar=2+i;
 const aim=Math.atan2(mouse.y-360,mouse.x-640);
 G.projectiles.push({x:G.p.x,y:G.p.y-10,vx:Math.cos(aim)*640,vy:Math.sin(aim)*640,
  dmg:s.dmg,color:s.color,kind:'spell',life:1.3});
 G.toast='✨ '+s.name;G.toastT=1.2;sfx.pickup();}
export function checkLevel(G){while(G.xp>=G.level*120){G.xp-=G.level*120;G.level++;
 G.skillPoints++;G.p.maxhp+=14;G.p.hp=G.p.maxhp;G.toast='★ Level '+G.level+'! +1 skill point';G.toastT=3;sfx.quest();}}
export function updateWorld(G,dt,time){
 // day/night + weather + seasons advance
 G.dayT=(G.dayT+dt/420)%1;
 G.weatherT-=dt;if(G.weatherT<=0){G.weatherT=55+Math.random()*50;
  G.weather=['clear','rain','fog','snow','storm','clear'][Math.floor(Math.random()*6)];
  G.weatherIcon={clear:'☀',rain:'🌧',fog:'🌫',snow:'❄',storm:'⛈'}[G.weather];}
 G.seasonT-=dt;if(G.seasonT<=0){G.seasonT=600;
  G.season=['spring','summer','autumn','winter'][
   (['spring','summer','autumn','winter'].indexOf(G.season)+1)%4];}
 // NPC daily schedules: wander near home by day, return at night
 for(const n of G.npcs){const day=G.dayT>.25&&G.dayT<.85;
  const tx=day?n.home[0]+Math.sin(time*.00022+n.phase)*130:n.home[0];
  const ty=day?n.home[1]+Math.cos(time*.00019+n.phase)*86:n.home[1];
  n.x+=(tx-n.x)*Math.min(1,dt*.7);n.y+=(ty-n.y)*Math.min(1,dt*.7);}
 G.dialogue=G.npcs.find(n=>dist(G.p,n)<96)||null;
 // quest completion by reaching objective
 const q=G.activeQuest;
 if(q&&!q.done&&Math.hypot(G.p.x-q.x,G.p.y-q.y)<92){
  q.done=true;G.coins+=q.reward;G.xp+=70;
  G.toast='✓ Quest complete: '+q.name+'  +'+q.reward+' coins';G.toastT=3.4;sfx.quest();
  if(G.quests.filter(x=>x.done).length>=10)ACHIEVEMENTS[3].done=true;
  const next=G.quests.find(x=>!x.done);if(next)G.activeQuest=next;checkLevel(G);saveGame(G);}
 // collectibles (fox widens radius)
 for(const c of G.collect)if(!c.got&&Math.hypot(G.p.x-c.x,G.p.y-c.y)<64){
  c.got=true;G.coins+=12;G.floaters.push({x:c.x,y:c.y-40,text:'✿ Starpetal +12',color:'#ffb8e0',t:1.1});sfx.coin();
  if(G.collect.filter(x=>x.got).length>=20)ACHIEVEMENTS[7].done=true;}
 // landmark discovery
 for(const l of G.landmarks)if(!l.seen&&Math.hypot(G.p.x-l.x,G.p.y-l.y)<240){
  l.seen=true;G.toast='✦ Discovered: '+l.name;G.toastT=2.8;sfx.discover();
  if(G.landmarks.filter(x=>x.seen).length>=12)ACHIEVEMENTS[2].done=true;}
 if(G.toastT>0){G.toastT-=dt;if(G.toastT<=0)G.toast=null;}}
export function interact(G){
 // E: mount/dismount, shrine fast-travel hint, fish, farm, camp
 const shrine=SHRINES.find(s=>Math.hypot(G.p.x-s.x,G.p.y-s.y)<100);
 if(shrine){G.p.hp=G.p.maxhp;G.p.mana=100;G.toast='✦ '+shrine.name+' — rested. [M] map, click a shrine to fast-travel';
  G.toastT=3;ACHIEVEMENTS[8].done=true;sfx.discover();saveGame(G);return;}
 if(nearRiver(G.p.x,G.p.y)&&!G.p.mount&&keys['f']){G.coins+=18;
  G.toast='🎣 Caught a Delta trout! +18 coins';G.toastT=2.4;sfx.coin();return;}
 toggleMount(G);}
export function restAtCamp(G){ // housing: sleep at your camp, heal + save
 G.p.hp=G.p.maxhp;G.p.stam=100;G.p.mana=100;G.dayT=.3;
 G.toast='🏕 Rested at camp until dawn — fully healed';G.toastT=2.6;sfx.discover();saveGame(G);}
export function gather(G){
 // F: fish by water, farm in meadow, forage in forest/grove
 if(nearRiver(G.p.x,G.p.y)){G.toast='🎣 Fishing… caught a silver perch +18 coins';G.coins+=18;}
 else if(G.region.id==='meadow'){const y=G.season==='autumn'?22:14;
  G.toast='🌾 Harvested sunwheat +'+y+' coins'+(G.season==='autumn'?' (harvest season!)':'');G.coins+=y;}
 else if(G.region.id==='forest'||G.region.id==='mushroom'){G.toast='🍄 Foraged glimmercaps +16 coins';G.coins+=16;}
 else if(G.region.id==='desert'){G.toast='🌵 Gathered saffron spice +20 coins';G.coins+=20;}
 else G.toast='Nothing to gather here — try water, farm, forest or desert';
 G.toastT=2.4;sfx.coin();}
