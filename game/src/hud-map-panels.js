// HUD, compass, minimap, full map, journal/skills/craft/inventory panels.
import {REGIONS,LANDMARKS,ROADS,RIVER,SHRINES} from './data-world.js';
import {SPELLS,ITEMS,RARITY,SKILLS,RECIPES,ACHIEVEMENTS,CAMP_UPGRADES} from './data-items.js';
import {FACTIONS} from './data-quests.js';
export function panel(ctx,x,y,w,h,title){
 ctx.fillStyle='rgba(14,24,38,.88)';ctx.strokeStyle='rgba(232,200,90,.85)';ctx.lineWidth=2;
 ctx.beginPath();ctx.roundRect(x,y,w,h,12);ctx.fill();ctx.stroke();
 if(title){ctx.fillStyle='#ffe9a0';ctx.font='700 19px system-ui';ctx.textAlign='left';ctx.fillText(title,x+16,y+28);}}
export function bar(ctx,x,y,w,h,frac,color,labelText){
 ctx.fillStyle='rgba(0,0,0,.62)';ctx.beginPath();ctx.roundRect(x,y,w,h,6);ctx.fill();
 ctx.fillStyle=color;if(frac>0){ctx.beginPath();ctx.roundRect(x+2,y+2,(w-4)*Math.min(1,frac),h-4,5);ctx.fill();}
 ctx.fillStyle='#fff';ctx.font='700 14px system-ui';ctx.textAlign='left';ctx.fillText(labelText,x+8,y+h-4);}
export function drawHUD(ctx,G){
 const p=G.p;
 panel(ctx,16,14,330,118,'');
 ctx.fillStyle='#fff';ctx.font='800 21px Georgia';ctx.textAlign='left';
 ctx.fillText('⚔ Aurelian Wilds',30,42);
 ctx.font='600 15px system-ui';ctx.fillStyle='#cfe2f2';
 ctx.fillText(`Lv ${G.level} Ranger · ${G.region.name}`,30,64);
 bar(ctx,30,72,290,17,p.hp/p.maxhp,'#e84a5a',`HP ${Math.ceil(p.hp)}/${p.maxhp}`);
 bar(ctx,30,93,290,15,p.stam/100,'#58c96b',`Stamina ${Math.ceil(p.stam)}`);
 bar(ctx,30,111,290,15,p.mana/100,'#4a9fe8',`Mana ${Math.ceil(p.mana)}`);
 // compass
 panel(ctx,470,14,340,46,'');
 const dirs=['N','NE','E','SE','S','SW','W','NW'];
 ctx.textAlign='center';ctx.font='800 19px system-ui';
 dirs.forEach((d,i)=>{const x=640+((i*72-G.heading*114.6+288)%576+576)%576-288;
  if(x>492&&x<788){ctx.fillStyle=d==='N'?'#ff7a6a':'#fff';ctx.fillText(d,x,44);
   ctx.fillRect(x-1,48,2,7);}});
 ctx.fillStyle='#ffe9a0';ctx.beginPath();ctx.moveTo(640,58);ctx.lineTo(632,48);ctx.lineTo(648,48);ctx.fill();
 // clock / weather / coins
 panel(ctx,1032,14,232,74,'');
 ctx.fillStyle='#fff';ctx.font='700 18px system-ui';ctx.textAlign='left';
 const hh=Math.floor(G.dayT*24),mm=Math.floor((G.dayT*24-hh)*60);
 ctx.fillText(`${G.weatherIcon} ${G.weather} · ${G.season}`,1048,42);
 ctx.fillText(`🕐 ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}  🪙 ${G.coins}`,1048,68);
 // quest tracker
 const q=G.activeQuest;
 panel(ctx,918,100,346,118,'📜 QUEST TRACKER');
 ctx.fillStyle='#fff';ctx.font='700 18px system-ui';ctx.fillText(q.name,934,158);
 ctx.font='500 16px system-ui';ctx.fillStyle='#d6e6f2';
 wrap(ctx,q.obj,934,182,314,20);
 const dist=Math.round(Math.hypot(q.x-p.x,q.y-p.y));
 ctx.fillStyle='#ffe9a0';ctx.font='800 18px system-ui';
 ctx.fillText(`◆ ${dist} m  ·  +${q.reward} coins`,934,214);
 // hotbar
 panel(ctx,372,636,536,70,'');
 const slots=['⚔ Sword','🏹 Bow',...SPELLS.map(s=>s.name.split(' ')[0]),'🧪 Potion','🐎 Mount'];
 slots.forEach((s,i)=>{const x=388+i*64;
  ctx.fillStyle=i===G.hotbar?'rgba(232,200,90,.9)':'rgba(255,255,255,.14)';
  ctx.beginPath();ctx.roundRect(x,646,54,50,8);ctx.fill();
  ctx.fillStyle=i===G.hotbar?'#222':'#fff';ctx.font='700 12px system-ui';ctx.textAlign='center';
  ctx.fillText(s.split(' ')[0],x+27,668);ctx.font='600 10px system-ui';
  ctx.fillText(s.split(' ').slice(1).join(' ')||'',x+27,686);
  ctx.textAlign='left';ctx.font='800 11px system-ui';ctx.fillText(String(i+1),x+5,658);});
 if(G.toast){panel(ctx,390,150,500,58,'');ctx.fillStyle='#ffe9a0';ctx.font='800 21px system-ui';
  ctx.textAlign='center';ctx.fillText(G.toast,640,187);}
 if(G.dialogue){panel(ctx,36,508,580,116,G.dialogue.name+' · '+G.dialogue.role);
  ctx.fillStyle='#fff';ctx.font='500 19px Georgia';ctx.textAlign='left';
  wrap(ctx,'“'+G.dialogue.line+'”  [E] talk · [B] shop',58,566,536,24);}}
export function wrap(ctx,text,x,y,maxW,lh){const words=text.split(' ');let line='',yy=y;
 for(const w of words){if(ctx.measureText(line+w).width>maxW){ctx.fillText(line,x,yy);line='';yy+=lh;}line+=w+' ';}
 ctx.fillText(line,x,yy);return yy;}
export function drawMinimap(ctx,G){
 const x=1046,y=462,s=218;panel(ctx,x-8,y-8,s+16,s+16,'');
 ctx.save();ctx.beginPath();ctx.roundRect(x,y,s,s,10);ctx.clip();
 for(const r of REGIONS){ctx.fillStyle=r.c;ctx.fillRect(x+r.x/6000*s,y+r.y/4500*s,2000/6000*s,1500/4500*s);}
 ctx.strokeStyle='#4a9fd8';ctx.lineWidth=5;ctx.beginPath();
 RIVER.forEach(([rx,ry],i)=>i?ctx.lineTo(x+rx/6000*s,y+ry/4500*s):ctx.moveTo(x+rx/6000*s,y+ry/4500*s));ctx.stroke();
 ctx.strokeStyle='rgba(255,240,200,.9)';ctx.lineWidth=2.4;
 for(const road of ROADS){ctx.beginPath();road.forEach(([rx,ry],i)=>
  i?ctx.lineTo(x+rx/6000*s,y+ry/4500*s):ctx.moveTo(x+rx/6000*s,y+ry/4500*s));ctx.stroke();}
 // route line to quest
 ctx.strokeStyle='#ffd75a';ctx.lineWidth=3.4;ctx.setLineDash([7,5]);ctx.beginPath();
 ctx.moveTo(x+G.p.x/6000*s,y+G.p.y/4500*s);ctx.lineTo(x+G.activeQuest.x/6000*s,y+G.activeQuest.y/4500*s);ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle='#fff';for(const l of LANDMARKS){ctx.beginPath();ctx.arc(x+l.x/6000*s,y+l.y/4500*s,2.6,0,7);ctx.fill();}
 ctx.fillStyle='#ffd75a';ctx.font='800 19px system-ui';ctx.textAlign='center';
 ctx.fillText('◆',x+G.activeQuest.x/6000*s,y+G.activeQuest.y/4500*s+6);
 ctx.save();ctx.translate(x+G.p.x/6000*s,y+G.p.y/4500*s);ctx.rotate(G.heading);
 ctx.fillStyle='#ff4444';ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(8,9);ctx.lineTo(-8,9);ctx.fill();
 ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();ctx.restore();ctx.restore();
 ctx.fillStyle='#fff';ctx.font='800 15px system-ui';ctx.textAlign='center';
 ctx.fillText('MAP · '+G.region.name,x+s/2,y-14);}
export function drawFullMap(ctx,G){
 ctx.fillStyle='rgba(8,14,24,.72)';ctx.fillRect(0,0,1280,720);
 panel(ctx,90,36,1100,648,'🗺 AURELIAN WILDS — 9 REGIONS · 36 LANDMARKS · 12 SHRINES');
 const x=130,y=92,w=1020,h=540;
 for(const r of REGIONS){ctx.fillStyle=r.c;ctx.fillRect(x+r.x/6000*w,y+r.y/4500*h,2000/6000*w,1500/4500*h);
  ctx.strokeStyle='rgba(255,255,255,.5)';ctx.strokeRect(x+r.x/6000*w,y+r.y/4500*h,2000/6000*w,1500/4500*h);
  ctx.fillStyle='rgba(20,30,20,.82)';ctx.font='800 19px Georgia';ctx.textAlign='center';
  ctx.fillText(r.icon+' '+r.name,x+(r.x+1000)/6000*w,y+(r.y+180)/4500*h);}
 ctx.strokeStyle='#3a8fd0';ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();
 RIVER.forEach(([rx,ry],i)=>i?ctx.lineTo(x+rx/6000*w,y+ry/4500*h):ctx.moveTo(x+rx/6000*w,y+ry/4500*h));ctx.stroke();
 ctx.strokeStyle='#f2e2b8';ctx.lineWidth=4;
 for(const road of ROADS){ctx.beginPath();road.forEach(([rx,ry],i)=>
  i?ctx.lineTo(x+rx/6000*w,y+ry/4500*h):ctx.moveTo(x+rx/6000*w,y+ry/4500*h));ctx.stroke();}
 ctx.strokeStyle='#ffd75a';ctx.lineWidth=4;ctx.setLineDash([10,7]);ctx.beginPath();
 ctx.moveTo(x+G.p.x/6000*w,y+G.p.y/4500*h);ctx.lineTo(x+G.activeQuest.x/6000*w,y+G.activeQuest.y/4500*h);ctx.stroke();ctx.setLineDash([]);
 ctx.font='600 13px system-ui';
 for(const l of LANDMARKS){const lx=x+l.x/6000*w,ly=y+l.y/4500*h;
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(lx,ly,4,0,7);ctx.fill();
  ctx.fillStyle='rgba(10,18,28,.85)';ctx.textAlign='left';ctx.fillText(l.name,lx+7,ly+4);}
 ctx.fillStyle='#7fd4ff';ctx.font='15px system-ui';
 for(const s of SHRINES)ctx.fillText('✦',x+s.x/6000*w-6,y+s.y/4500*h+5);
 ctx.fillStyle='#ffd75a';ctx.font='800 26px system-ui';ctx.textAlign='center';
 ctx.fillText('◆ QUEST',x+G.activeQuest.x/6000*w,y+G.activeQuest.y/4500*h-12);
 ctx.fillStyle='#ff4444';ctx.beginPath();ctx.arc(x+G.p.x/6000*w,y+G.p.y/4500*h,10,0,7);ctx.fill();
 ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();
 ctx.fillStyle='#fff';ctx.font='800 17px system-ui';
 ctx.fillText('YOU ARE HERE · route to “'+G.activeQuest.name+'” · [M] close · click shrine ✦ to fast-travel',640,668);}
export function drawPanels(ctx,G){
 if(G.panel==='map'){drawFullMap(ctx,G);return;}
 if(!G.panel)return;
 ctx.fillStyle='rgba(8,14,24,.42)';ctx.fillRect(0,0,1280,720);
 if(G.panel==='skills'){panel(ctx,240,70,800,580,'🌿 SKILL TREE — 12 PERKS · '+G.skillPoints+' points');
  SKILLS.forEach((s,i)=>{const x=280+(i%4)*190,y=140+Math.floor(i/4)*150;
   ctx.fillStyle=G.learned.includes(s.name)?'rgba(88,201,107,.9)':'rgba(255,255,255,.14)';
   ctx.beginPath();ctx.roundRect(x,y,170,120,12);ctx.fill();
   ctx.fillStyle='#fff';ctx.font='800 18px system-ui';ctx.textAlign='center';
   wrap(ctx,s.name,x+85,y+42,150,22);ctx.font='600 15px system-ui';
   ctx.fillText(s.branch+' · Tier '+s.tier,x+85,y+96);});
  ctx.fillStyle='#ffe9a0';ctx.font='700 17px system-ui';ctx.fillText('[K] close · click a perk to learn it',640,626);}
 if(G.panel==='journal'){panel(ctx,190,56,900,608,'📖 JOURNAL — 48 QUESTS · FACTIONS · ACHIEVEMENTS');
  ctx.textAlign='left';ctx.font='700 17px system-ui';
  G.quests.slice(0,16).forEach((q,i)=>{ctx.fillStyle=q.done?'#7fd88a':q===G.activeQuest?'#ffe9a0':'#d6e6f2';
   ctx.fillText((q.done?'✓ ':'◆ ')+q.name+'  ['+q.kind+']',226,116+i*26);});
  ctx.fillStyle='#fff';ctx.font='800 18px system-ui';ctx.fillText('Factions & reputation',700,116);
  FACTIONS.forEach((f,i)=>{ctx.fillStyle=f.color;ctx.font='700 17px system-ui';
   ctx.fillText(f.name+': '+f.rep,700,150+i*30);bar(ctx,700,158+i*30,300,11,(f.rep+50)/150,f.color,'');});
  ctx.fillStyle='#fff';ctx.font='800 18px system-ui';ctx.fillText('Achievements',700,300);
  ACHIEVEMENTS.forEach((a,i)=>{ctx.fillStyle=a.done?'#7fd88a':'#9fb4c8';ctx.font='600 16px system-ui';
   ctx.fillText((a.done?'★ ':'☆ ')+a.name,700,332+i*27);});
  ctx.fillStyle='#ffe9a0';ctx.font='700 17px system-ui';
  ctx.fillText(`Completion ${G.completion()}% · Starpetals ${G.collect.filter(c=>c.got).length}/60 · [J] close`,226,636);}
 if(G.panel==='craft'){panel(ctx,250,76,780,568,'🔨 CRAFTING · COOKING · ALCHEMY — 8 RECIPES');
  RECIPES.forEach((r,i)=>{const y=138+i*58;
   ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.roundRect(290,y-28,700,48,10);ctx.fill();
   ctx.fillStyle='#fff';ctx.font='700 19px system-ui';ctx.textAlign='left';ctx.fillText(r.name,312,y+3);
   ctx.fillStyle='#cfe2f2';ctx.font='600 16px system-ui';ctx.textAlign='right';
   ctx.fillText(r.needs+' @ '+r.station,968,y+3);});
  ctx.fillStyle='#ffe9a0';ctx.font='700 17px system-ui';ctx.textAlign='center';
  ctx.fillText('Camp upgrades: '+CAMP_UPGRADES.join(' · ')+'  [C] close',640,622);}
 if(G.panel==='bag'){panel(ctx,250,64,780,592,'🎒 INVENTORY & EQUIPMENT — 24 ITEMS · 5 RARITIES');
  ITEMS.forEach((it,i)=>{const x=286+(i%4)*186,y=122+Math.floor(i/4)*76;
   ctx.fillStyle='rgba(255,255,255,.11)';ctx.beginPath();ctx.roundRect(x,y,172,64,10);ctx.fill();
   ctx.fillStyle=RARITY[it.rarity][1];ctx.font='800 15px system-ui';ctx.textAlign='left';
   wrap(ctx,it.name,x+10,y+24,154,18);ctx.fillStyle='#cfe2f2';ctx.font='600 13px system-ui';
   ctx.fillText(RARITY[it.rarity][0]+' '+it.kind+' · '+it.power,x+10,y+56);});
  ctx.fillStyle='#ffe9a0';ctx.font='700 17px system-ui';ctx.textAlign='center';
  ctx.fillText('[I] close · equipped: Obsidian Blade · Warden Cloak · Tide Shield',640,630);}
 if(G.panel==='shop'&&G.shopNpc){panel(ctx,660,110,560,500,'🛒 '+G.shopNpc.name+' — '+G.shopNpc.role+' shop');
  ITEMS.slice(0,8).forEach((it,i)=>{const y=176+i*48;
   ctx.fillStyle='#fff';ctx.font='700 18px system-ui';ctx.textAlign='left';ctx.fillText(it.name,700,y);
   ctx.fillStyle='#ffe9a0';ctx.textAlign='right';ctx.fillText('🪙 '+(20+it.power*4),1180,y);});
  ctx.fillStyle='#cfe2f2';ctx.font='700 17px system-ui';ctx.textAlign='center';
  ctx.fillText('Your coins: '+G.coins+' · [B] close',940,578);}}
