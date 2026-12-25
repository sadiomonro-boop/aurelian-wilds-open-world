// Drawing landmarks, buildings, NPCs, enemies, bosses, mounts, player + companion.
export function label(ctx,x,y,text,size=17,color='#fff'){
 ctx.font=`700 ${size}px system-ui`;ctx.textAlign='center';
 ctx.fillStyle='rgba(12,20,30,.72)';const w=ctx.measureText(text).width+16;
 ctx.beginPath();ctx.roundRect(x-w/2,y-size-7,w,size+13,7);ctx.fill();
 ctx.fillStyle=color;ctx.fillText(text,x,y);}
export function drawLandmark(ctx,l,sx,sy){
 ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(sx,sy+34,52,13,0,0,7);ctx.fill();
 const stone='#cfc4ae',dark='#8a7d68',roof='#a84a3a',gold='#e8c85a';
 const tower=(h,w=34)=>{ctx.fillStyle=stone;ctx.fillRect(sx-w/2,sy-h,w,h+34);
  ctx.fillStyle=roof;ctx.beginPath();ctx.moveTo(sx-w/2-9,sy-h);ctx.lineTo(sx,sy-h-42);ctx.lineTo(sx+w/2+9,sy-h);ctx.fill();
  ctx.fillStyle='#ffe9a0';ctx.fillRect(sx-6,sy-h+22,12,16);};
 const house=(w=76,h=48)=>{ctx.fillStyle='#e8dcc2';ctx.fillRect(sx-w/2,sy-h+34,w,h);
  ctx.fillStyle=roof;ctx.beginPath();ctx.moveTo(sx-w/2-10,sy-h+36);ctx.lineTo(sx,sy-h-8);ctx.lineTo(sx+w/2+10,sy-h+36);ctx.fill();
  ctx.fillStyle='#6b4a2e';ctx.fillRect(sx-9,sy+8,18,26);ctx.fillStyle='#ffe9a0';ctx.fillRect(sx-w/2+10,sy-h+48,14,14);ctx.fillRect(sx+w/2-24,sy-h+48,14,14);};
 switch(l.kind){
  case 'lighthouse':ctx.fillStyle='#f2ede2';ctx.fillRect(sx-17,sy-118,34,152);
   ctx.fillStyle='#c94a3a';ctx.fillRect(sx-17,sy-92,34,24);ctx.fillRect(sx-17,sy-44,34,24);
   ctx.fillStyle=gold;ctx.beginPath();ctx.arc(sx,sy-130,15,0,7);ctx.fill();
   ctx.fillStyle='rgba(255,240,170,.4)';ctx.beginPath();ctx.moveTo(sx,sy-130);ctx.lineTo(sx-210,sy-86);ctx.lineTo(sx-210,sy-170);ctx.fill();break;
  case 'cathedral':house(120,86);tower(150,40);ctx.fillStyle=gold;ctx.beginPath();ctx.arc(sx,sy-196,13,0,7);ctx.fill();break;
  case 'tower':case 'forge':tower(118);if(l.kind==='forge'){ctx.fillStyle='#ff8a3a';ctx.beginPath();ctx.arc(sx+34,sy+16,15,0,7);ctx.fill();}break;
  case 'gate':ctx.fillStyle=stone;ctx.fillRect(sx-64,sy-78,34,112);ctx.fillRect(sx+30,sy-78,34,112);
   ctx.fillRect(sx-70,sy-104,140,34);ctx.fillStyle=gold;ctx.beginPath();ctx.arc(sx,sy-122,16,0,7);ctx.fill();break;
  case 'arch':ctx.strokeStyle='#b8a888';ctx.lineWidth=24;ctx.beginPath();ctx.arc(sx,sy+30,72,Math.PI,0);ctx.stroke();
   ctx.fillStyle=gold;ctx.beginPath();ctx.arc(sx,sy-52,12,0,7);ctx.fill();break;
  case 'windmill':tower(96,42);ctx.strokeStyle='#f2e8d2';ctx.lineWidth=9;
   for(let i=0;i<4;i++){const a=i*Math.PI/2+.6;ctx.beginPath();ctx.moveTo(sx,sy-112);
    ctx.lineTo(sx+Math.cos(a)*66,sy-112+Math.sin(a)*66);ctx.stroke();}break;
  case 'volcano':ctx.fillStyle='#6e4f3e';ctx.beginPath();ctx.moveTo(sx-96,sy+36);ctx.lineTo(sx-24,sy-104);
   ctx.lineTo(sx+24,sy-104);ctx.lineTo(sx+96,sy+36);ctx.fill();ctx.fillStyle='#ff6a2a';
   ctx.beginPath();ctx.ellipse(sx,sy-102,25,9,0,0,7);ctx.fill();
   ctx.strokeStyle='#ff8a3a';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(sx,sy-98);ctx.quadraticCurveTo(sx+18,sy-30,sx+44,sy+32);ctx.stroke();break;
  case 'tree':ctx.fillStyle='#5a3d24';ctx.fillRect(sx-13,sy-64,26,100);
   ctx.fillStyle='#2e6b38';for(const[dx,dy,r]of[[0,-104,58],[-44,-70,40],[44,-70,40],[0,-66,46]]){
    ctx.beginPath();ctx.arc(sx+dx,sy+dy,r,0,7);ctx.fill();}
   ctx.fillStyle='#ffd75a';for(let i=0;i<9;i++){ctx.beginPath();ctx.arc(sx-44+(i*23)%88,sy-124+(i*17)%62,4,0,7);ctx.fill();}break;
  case 'statue':ctx.fillStyle='#9a8f7d';ctx.fillRect(sx-24,sy-96,48,128);ctx.beginPath();ctx.arc(sx,sy-116,24,0,7);ctx.fill();
   ctx.fillRect(sx-62,sy-78,38,15);ctx.fillRect(sx+24,sy-78,38,15);break;
  case 'bones':ctx.strokeStyle='#f0e8d4';ctx.lineWidth=10;
   for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(sx-60+i*24,sy+26,46-i*3,Math.PI,0);ctx.stroke();}
   ctx.fillStyle='#f0e8d4';ctx.beginPath();ctx.ellipse(sx+92,sy-6,30,19,.4,0,7);ctx.fill();break;
  case 'falls':ctx.fillStyle='#8a97a3';ctx.fillRect(sx-58,sy-92,116,126);
   ctx.fillStyle='#7fd4ff';ctx.fillRect(sx-20,sy-92,40,126);
   ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.ellipse(sx,sy+38,52,13,0,0,7);ctx.fill();break;
  case 'temple':case 'ruin':ctx.fillStyle=stone;for(let i=-2;i<=2;i++)ctx.fillRect(sx+i*34-9,sy-72,18,106);
   ctx.beginPath();ctx.moveTo(sx-96,sy-72);ctx.lineTo(sx,sy-118);ctx.lineTo(sx+96,sy-72);ctx.fill();break;
  case 'oasis':ctx.fillStyle='#4ab8d8';ctx.beginPath();ctx.ellipse(sx,sy+22,84,26,0,0,7);ctx.fill();
   for(const dx of[-66,58]){ctx.strokeStyle='#7a5a34';ctx.lineWidth=8;ctx.beginPath();
    ctx.moveTo(sx+dx,sy+18);ctx.quadraticCurveTo(sx+dx+8,sy-44,sx+dx+20,sy-74);ctx.stroke();
    ctx.strokeStyle='#4d9a4d';ctx.lineWidth=6;for(let i=0;i<5;i++){const a=-.4-i*.55;ctx.beginPath();
     ctx.moveTo(sx+dx+20,sy-74);ctx.lineTo(sx+dx+20+Math.cos(a)*48,sy-74+Math.sin(a)*30);ctx.stroke();}}break;
  case 'dock':ctx.fillStyle='#8a6844';ctx.fillRect(sx-76,sy+8,152,16);
   for(let i=-3;i<=3;i++)ctx.fillRect(sx+i*22-3,sy+8,7,34);house(64,42);break;
  case 'cave':case 'hollow':ctx.fillStyle='#6b7280';ctx.beginPath();ctx.arc(sx,sy+34,74,Math.PI,0);ctx.fill();
   ctx.fillStyle='#141a24';ctx.beginPath();ctx.arc(sx,sy+34,42,Math.PI,0);ctx.fill();break;
  case 'ring':for(let i=0;i<7;i++){const a=i/7*Math.PI*2,rx=sx+Math.cos(a)*72,ry=sy+Math.sin(a)*28;
    ctx.fillStyle='#e8e0d0';ctx.fillRect(rx-5,ry-16,10,22);ctx.fillStyle='#b07fe0';
    ctx.beginPath();ctx.arc(rx,ry-16,22,Math.PI,0);ctx.fill();}break;
  case 'market':house(92,54);ctx.fillStyle='#c94a6a';ctx.beginPath();
   ctx.moveTo(sx-58,sy-16);ctx.lineTo(sx,sy-52);ctx.lineTo(sx+58,sy-16);ctx.fill();break;
  case 'lake':case 'pool':case 'marsh':ctx.fillStyle=l.kind==='pool'?'#ff9a5a':'#6fc4e8';
   ctx.beginPath();ctx.ellipse(sx,sy+18,92,30,0,0,7);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.65)';ctx.beginPath();ctx.ellipse(sx-24,sy+10,38,9,0,0,7);ctx.fill();break;
  case 'bridge':ctx.strokeStyle='#8a6844';ctx.lineWidth=18;ctx.beginPath();ctx.arc(sx,sy+44,86,Math.PI*1.12,Math.PI*1.88);ctx.stroke();break;
  case 'sign':ctx.fillStyle='#6b4a2e';ctx.fillRect(sx-4,sy-58,8,92);
   ctx.fillStyle='#c9a86a';ctx.fillRect(sx-44,sy-58,88,17);ctx.fillRect(sx-36,sy-36,72,15);break;
  case 'stones':ctx.fillStyle='#9aa3a8';for(let i=-2;i<=2;i++){ctx.save();ctx.translate(sx+i*30,sy);
    ctx.rotate(i*.09);ctx.fillRect(-10,-58-Math.abs(i)*-8,20,92);ctx.restore();}break;
  case 'shrine':ctx.fillStyle=stone;ctx.fillRect(sx-30,sy-8,60,42);ctx.fillStyle='#7fd4ff';
   ctx.beginPath();ctx.moveTo(sx,sy-78);ctx.lineTo(sx+17,sy-30);ctx.lineTo(sx-17,sy-30);ctx.fill();break;
  default:house();}
 label(ctx,sx,sy-138,l.name,17,'#ffe9a0');}
export function drawPerson(ctx,x,y,color,scale=1,bob=0,face=1){
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x,y+24*scale,17*scale,6*scale,0,0,7);ctx.fill();
 ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x-13*scale,y+24*scale+bob);
 ctx.lineTo(x-8*scale,y-14*scale+bob);ctx.lineTo(x+8*scale,y-14*scale+bob);ctx.lineTo(x+13*scale,y+24*scale+bob);ctx.fill();
 ctx.fillStyle='#f2c49b';ctx.beginPath();ctx.arc(x,y-24*scale+bob,11*scale,0,7);ctx.fill();
 ctx.fillStyle='#3a2c20';ctx.beginPath();ctx.arc(x,y-29*scale+bob,11*scale,Math.PI,0);ctx.fill();
 ctx.fillStyle='#222';ctx.beginPath();ctx.arc(x+face*4*scale,y-23*scale+bob,1.8*scale,0,7);ctx.fill();
 ctx.fillStyle='#e8c85a';ctx.fillRect(x-9*scale,y-13*scale+bob,18*scale,4*scale); // scarf / collar trim
 ctx.strokeStyle='#d8dee8';ctx.lineWidth=3*scale;ctx.beginPath(); // belted sword at hip
 ctx.moveTo(x-11*scale,y+6*scale+bob);ctx.lineTo(x-20*scale,y+22*scale+bob);ctx.stroke();}
export function drawHorse(ctx,x,y,face=1,gallop=0){
 ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(x,y+34,52,11,0,0,7);ctx.fill();
 ctx.strokeStyle='#7a4f2e';ctx.lineWidth=10;ctx.lineCap='round';
 for(const[dx,ph]of[[-34,0],[-20,3],[26,3],[40,0]]){ctx.beginPath();ctx.moveTo(x+dx*face,y+8);
  ctx.lineTo(x+(dx+Math.sin(gallop+ph)*13)*face,y+36);ctx.stroke();}
 ctx.fillStyle='#96683c';ctx.beginPath();ctx.ellipse(x,y,54,25,0,0,7);ctx.fill();
 ctx.save();ctx.translate(x+46*face,y-18);ctx.rotate(-.55*face);
 ctx.fillStyle='#96683c';ctx.fillRect(-11,-34,22,44);ctx.beginPath();ctx.ellipse(6*face,-38,19,11,.5*face,0,7);ctx.fill();
 ctx.fillStyle='#4a3220';ctx.fillRect(-16*face,-46,9,46);ctx.restore();
 ctx.strokeStyle='#4a3220';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(x-52*face,y-8);
 ctx.quadraticCurveTo(x-72*face,y+12,x-64*face,y+34);ctx.stroke();
 ctx.fillStyle='#a83a4a';ctx.fillRect(x-24,y-27,48,15);ctx.fillStyle='#e8c85a';ctx.fillRect(x-24,y-15,48,4);}
export function drawSkiff(ctx,x,y,face=1){
 ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(x-58*face,y+24,58,10,0,0,7);ctx.fill();
 ctx.fillStyle='#8a5a34';ctx.beginPath();ctx.moveTo(x-66,y+8);ctx.lineTo(x+66,y+8);
 ctx.lineTo(x+44,y+30);ctx.lineTo(x-44,y+30);ctx.fill();
 ctx.strokeStyle='#6b4a2e';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,y+8);ctx.lineTo(x,y-74);ctx.stroke();
 ctx.fillStyle='#f7efdc';ctx.beginPath();ctx.moveTo(x+4,y-72);ctx.lineTo(x+4,y-6);ctx.lineTo(x+52*face,y-8);ctx.fill();
 ctx.fillStyle='#c94a3a';ctx.beginPath();ctx.moveTo(x,y-74);ctx.lineTo(x+30*face,y-66);ctx.lineTo(x,y-56);ctx.fill();}
export function drawGlider(ctx,x,y,face=1){
 ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(x,y+96,44,9,0,0,7);ctx.fill();
 ctx.fillStyle='#e86a4a';ctx.beginPath();ctx.moveTo(x-84,y-34);ctx.quadraticCurveTo(x,y-62,x+84,y-34);
 ctx.quadraticCurveTo(x,y-18,x-84,y-34);ctx.fill();
 ctx.strokeStyle='#444';ctx.lineWidth=3;for(const dx of[-66,-24,24,66]){ctx.beginPath();
  ctx.moveTo(x+dx,y-30);ctx.lineTo(x,y+2);ctx.stroke();}}
export function drawEnemy(ctx,e,sx,sy,time){
 const s=e.boss?2.1:1.15,bob=Math.sin(time*.006+e.x)*3;
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(sx,sy+30*s,30*s,9*s,0,0,7);ctx.fill();
 ctx.fillStyle=e.color;
 if(e.shape==='dragon'||e.shape==='serpent'){
  // wings first (behind body), swept up with membrane scallops
  ctx.fillStyle='rgba(120,40,28,.92)';
  ctx.beginPath();ctx.moveTo(sx-6,sy-16);ctx.lineTo(sx-96,sy-104);ctx.lineTo(sx-52,sy-58);
  ctx.lineTo(sx-78,sy-34);ctx.lineTo(sx-30,sy-30);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(sx+22,sy-18);ctx.lineTo(sx+96,sy-96);ctx.lineTo(sx+66,sy-50);
  ctx.lineTo(sx+88,sy-26);ctx.lineTo(sx+44,sy-26);ctx.closePath();ctx.fill();
  // tail with spade tip
  ctx.strokeStyle=e.color;ctx.lineWidth=15;ctx.lineCap='round';ctx.beginPath();
  ctx.moveTo(sx-58,sy+4);ctx.quadraticCurveTo(sx-116,sy+22,sx-142,sy-16);ctx.stroke();
  ctx.fillStyle=e.color;ctx.beginPath();ctx.moveTo(sx-142,sy-34);ctx.lineTo(sx-126,sy-8);ctx.lineTo(sx-156,sy-4);ctx.fill();
  // body + belly plates + legs
  ctx.beginPath();ctx.ellipse(sx,sy,66,27,0,0,7);ctx.fill();
  ctx.fillStyle='#f2c49b';ctx.beginPath();ctx.ellipse(sx+8,sy+13,44,13,0,0,7);ctx.fill();
  ctx.strokeStyle=e.color;ctx.lineWidth=13;
  for(const dx of[-38,34]){ctx.beginPath();ctx.moveTo(sx+dx,sy+16);ctx.lineTo(sx+dx-6,sy+44);ctx.stroke();}
  // neck, horned head, jaw, eye, fire breath glow
  ctx.strokeStyle=e.color;ctx.lineWidth=24;ctx.beginPath();
  ctx.moveTo(sx+48,sy-8);ctx.quadraticCurveTo(sx+78,sy-38,sx+92,sy-58);ctx.stroke();
  ctx.fillStyle=e.color;ctx.beginPath();ctx.ellipse(sx+104,sy-62,27,16,.35,0,7);ctx.fill();
  ctx.fillStyle='#f2e2c8';for(const dx of[-14,2]){ctx.beginPath();
   ctx.moveTo(sx+92+dx,sy-74);ctx.lineTo(sx+84+dx,sy-98);ctx.lineTo(sx+104+dx,sy-76);ctx.fill();}
  ctx.fillStyle='#ffd75a';ctx.beginPath();ctx.arc(sx+108,sy-66,4.6,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,140,50,.85)';ctx.beginPath();
  ctx.moveTo(sx+126,sy-54);ctx.lineTo(sx+186,sy-38);ctx.lineTo(sx+128,sy-40);ctx.fill();
  // back spikes
  ctx.fillStyle='#7a2e1e';for(let i=0;i<6;i++){const dx=-48+i*19;
   ctx.beginPath();ctx.moveTo(sx+dx,sy-22);ctx.lineTo(sx+dx+8,sy-42);ctx.lineTo(sx+dx+16,sy-20);ctx.fill();}}
 else if(e.shape==='boar'||e.shape==='scorpion'){ctx.beginPath();ctx.ellipse(sx,sy+bob,36*s,22*s,0,0,7);ctx.fill();
  ctx.beginPath();ctx.arc(sx+34*s,sy-4+bob,16*s,0,7);ctx.fill();
  ctx.strokeStyle=e.color;ctx.lineWidth=7*s;ctx.beginPath();ctx.moveTo(sx-34*s,sy-8);
  ctx.quadraticCurveTo(sx-58*s,sy-40*s,sx-40*s,sy-54*s);ctx.stroke();}
 else{ctx.beginPath();ctx.moveTo(sx-24*s,sy+30*s);ctx.lineTo(sx-15*s,sy-30*s+bob);
  ctx.lineTo(sx+15*s,sy-30*s+bob);ctx.lineTo(sx+24*s,sy+30*s);ctx.fill();
  ctx.beginPath();ctx.arc(sx,sy-44*s+bob,16*s,0,7);ctx.fill();
  ctx.fillStyle='#ff4444';ctx.beginPath();ctx.arc(sx-6*s,sy-46*s+bob,3*s,0,7);
  ctx.arc(sx+6*s,sy-46*s+bob,3*s,0,7);ctx.fill();}
 // hp bar + name
 const w=e.boss?190:92;ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(sx-w/2,sy-86*s,w,e.boss?15:10);
 ctx.fillStyle=e.boss?'#ff5a3a':'#e84a4a';ctx.fillRect(sx-w/2+2,sy-86*s+2,(w-4)*Math.max(0,e.hp/e.maxhp),e.boss?11:6);
 label(ctx,sx,sy-92*s,e.name,e.boss?20:15,e.boss?'#ffb09a':'#ffd0c8');}
export function drawFox(ctx,x,y,face=1,time=0){
 const bob=Math.abs(Math.sin(time*.012))*4;
 ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x,y+16,22,6,0,0,7);ctx.fill();
 ctx.fillStyle='#e07a2e';ctx.beginPath();ctx.ellipse(x,y-bob,24,13,0,0,7);ctx.fill();
 ctx.beginPath();ctx.arc(x+22*face,y-10-bob,11,0,7);ctx.fill();
 ctx.beginPath();ctx.moveTo(x+14*face,y-18-bob);ctx.lineTo(x+18*face,y-30-bob);ctx.lineTo(x+24*face,y-18-bob);ctx.fill();
 ctx.strokeStyle='#e07a2e';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();
 ctx.moveTo(x-22*face,y-4-bob);ctx.quadraticCurveTo(x-40*face,y-16-bob,x-44*face,y+2-bob);ctx.stroke();
 ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x-42*face,y-2-bob);ctx.lineTo(x-46*face,y+4-bob);ctx.stroke();}
