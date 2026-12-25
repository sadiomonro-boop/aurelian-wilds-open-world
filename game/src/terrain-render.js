// Terrain + parallax horizon + day/night, weather, season tint rendering.
import {REGIONS,ROADS,RIVER,LANDMARKS} from './data-world.js';
export const hash=(x,y)=>{let n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n);};
export function skyColors(t){ // t 0..1 day cycle
 const stops=[[0,'#1b2a4a','#3a4a7a'],[.22,'#f2a65a','#f7d08a'],[.35,'#7ec8e8','#cfeef8'],
 [.62,'#6fb8e0','#e8f4f8'],[.78,'#e87a4a','#f2b07a'],[.9,'#2a3560','#5a4a7a'],[1,'#1b2a4a','#3a4a7a']];
 for(let i=0;i<stops.length-1;i++){const a=stops[i],b=stops[i+1];
  if(t>=a[0]&&t<=b[0]){const f=(t-a[0])/(b[0]-a[0]);return[mix(a[1],b[1],f),mix(a[2],b[2],f)];}}
 return['#7ec8e8','#cfeef8'];}
export function mix(a,b,f){const pa=[1,3,5].map(i=>parseInt(a.substr(i,2),16)),pb=[1,3,5].map(i=>parseInt(b.substr(i,2),16));
 return '#'+pa.map((v,i)=>Math.round(v+(pb[i]-v)*f).toString(16).padStart(2,'0')).join('');}
export function drawHorizon(ctx,cam,t,season){
 const[sky1,sky2]=skyColors(t);const g=ctx.createLinearGradient(0,0,0,190);
 g.addColorStop(0,sky1);g.addColorStop(1,sky2);ctx.fillStyle=g;ctx.fillRect(0,0,1280,190);
 // sun / moon
 const ang=t*Math.PI*2-Math.PI/2,sx=640+Math.cos(ang)*480,sy=150+Math.sin(ang)*110;
 ctx.fillStyle=t>.28&&t<.82?'#fff3b0':'#e8ecf8';ctx.beginPath();ctx.arc(sx,Math.max(34,sy),26,0,7);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.85)';
 for(let i=0;i<9;i++){const cx=((i*230-cam.x*.06)%1500+1500)%1500-110,cy=28+hash(i,3)*70;
  ctx.beginPath();ctx.ellipse(cx,cy,52,15,0,0,7);ctx.ellipse(cx+34,cy+5,38,12,0,0,7);ctx.fill();}
 // parallax peaks, towers, dragon silhouette
 for(const[layer,base,col,amp]of[[.12,190,'rgba(90,110,150,.55)',95],[.25,196,'rgba(60,85,110,.75)',70]]){
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,base);
  for(let x=0;x<=1280;x+=64){const wx=x+cam.x*layer;ctx.lineTo(x,base-18-hash(Math.floor(wx/64),layer*10)*amp);}
  ctx.lineTo(1280,base);ctx.closePath();ctx.fill();}
 ctx.fillStyle='rgba(40,55,80,.9)';
 for(const tx of[180,640,1080]){const x=((tx-cam.x*.25)%1400+1400)%1400-60;
  ctx.fillRect(x,96,20,96);ctx.beginPath();ctx.moveTo(x-6,98);ctx.lineTo(x+10,66);ctx.lineTo(x+26,98);ctx.fill();}
 const dx=((900-cam.x*.18+performance.now()*.008)%1600+1600)%1600-160,dy=64+Math.sin(performance.now()*.001)*8;
 ctx.fillStyle='rgba(30,35,60,.85)';ctx.beginPath();
 ctx.moveTo(dx,dy);ctx.lineTo(dx+34,dy-16);ctx.lineTo(dx+52,dy-2);ctx.lineTo(dx+86,dy-20);
 ctx.lineTo(dx+70,dy+6);ctx.lineTo(dx+96,dy+10);ctx.lineTo(dx+58,dy+12);ctx.lineTo(dx+30,dy+8);ctx.closePath();ctx.fill();
 if(season==='winter'){ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(0,0,1280,190);}}
export function drawTerrain(ctx,cam,G){
 const seasonTint={spring:'rgba(120,220,120,.05)',summer:'rgba(255,220,90,.05)',autumn:'rgba(230,140,60,.09)',winter:'rgba(200,225,255,.14)'}[G.season];
 for(const r of REGIONS){const x=r.x-cam.x,y=r.y-cam.y+150;if(x>1280||y>720||x+2000<0||y+1500<0)continue;
  const g=ctx.createLinearGradient(x,y,x+2000,y+1500);g.addColorStop(0,r.c);g.addColorStop(1,r.c2);
  ctx.fillStyle=g;ctx.fillRect(Math.max(0,x),Math.max(150,y),Math.min(1280,x+2000)-Math.max(0,x),720-Math.max(150,y));
  // texture patches + region name on ground
  ctx.fillStyle='rgba(255,255,255,.07)';
  for(let i=0;i<26;i++){const px=x+hash(r.x+i,r.y)*2000,py=y+hash(r.y+i,r.x)*1500;
   if(px>-80&&px<1360&&py>140&&py<760){ctx.beginPath();ctx.ellipse(px,py,60+hash(i,r.x)*90,22+hash(i,r.y)*30,hash(i,9),0,7);ctx.fill();}}
  const nx=x+1000,ny=y+760;
  if(nx>0&&nx<1280&&ny>170&&ny<700){ctx.font='700 30px Georgia';ctx.textAlign='center';
   ctx.fillStyle='rgba(255,255,255,.20)';ctx.fillText(r.icon+' '+r.name.toUpperCase(),nx,ny);}}
 ctx.fillStyle=seasonTint;ctx.fillRect(0,150,1280,570);
 // river (skiff route)
 ctx.strokeStyle='#4a9fd8';ctx.lineWidth=64;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
 RIVER.forEach(([x,y],i)=>i?ctx.lineTo(x-cam.x,y-cam.y+150):ctx.moveTo(x-cam.x,y-cam.y+150));ctx.stroke();
 ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=5;ctx.setLineDash([26,34]);ctx.stroke();ctx.setLineDash([]);
 // roads
 for(const road of ROADS){ctx.strokeStyle='#c9a86a';ctx.lineWidth=26;ctx.beginPath();
  road.forEach(([x,y],i)=>i?ctx.lineTo(x-cam.x,y-cam.y+150):ctx.moveTo(x-cam.x,y-cam.y+150));ctx.stroke();
  ctx.strokeStyle='rgba(120,85,40,.55)';ctx.lineWidth=3;ctx.setLineDash([14,18]);ctx.stroke();ctx.setLineDash([]);}
 // sea at coast east/south edge
 ctx.fillStyle='rgba(58,140,200,.75)';
 if(5600-cam.x<1280)ctx.fillRect(Math.max(0,5600-cam.x),150,1280,570);
 // trees / rocks / cacti / mushrooms by region, deterministic
 const x0=Math.floor(cam.x/90)*90,y0=Math.floor(cam.y/90)*90;
 for(let gx=x0;gx<cam.x+1400;gx+=90)for(let gy=y0;gy<cam.y+800;gy+=90){
  if(gx<0||gy<0||gx>6000||gy>4500)continue;const h=hash(gx,gy);if(h<.42)continue;
  const r=REGIONS.find(q=>gx>=q.x&&gx<q.x+2000&&gy>=q.y&&gy<q.y+1500);if(!r)continue;
  const sx=gx-cam.x+hash(gy,gx)*50,sy=gy-cam.y+150+hash(gx*2,gy)*50;if(sy<160)continue;
  drawFlora(ctx,sx,sy,r,h);}}
function drawFlora(ctx,x,y,r,h){
 ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(x,y+16,20,6,0,0,7);ctx.fill();
 if(r.id==='desert'){ctx.strokeStyle='#5d8f4d';ctx.lineWidth=9;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x,y+16);ctx.lineTo(x,y-26);ctx.moveTo(x,y-8);ctx.lineTo(x-14,y-8);ctx.lineTo(x-14,y-22);
  ctx.moveTo(x,y-14);ctx.lineTo(x+14,y-14);ctx.lineTo(x+14,y-28);ctx.stroke();return;}
 if(r.id==='mushroom'){ctx.fillStyle='#e8e0d0';ctx.fillRect(x-5,y-8,10,24);
  ctx.fillStyle=h>.7?'#b07fe0':'#7fb8e0';ctx.beginPath();ctx.arc(x,y-8,24,Math.PI,0);ctx.fill();
  ctx.fillStyle='#fff';[[x-10,y-20],[x+6,y-26],[x+12,y-14]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(a,b,3.4,0,7);ctx.fill();});return;}
 if(r.id==='snow'||r.id==='volcano'){ctx.fillStyle=r.id==='snow'?'#eef4fa':'#5a463c';
  ctx.beginPath();ctx.moveTo(x-22,y+16);ctx.lineTo(x,y-30-h*22);ctx.lineTo(x+22,y+16);ctx.fill();return;}
 if((r.id==='capital'||r.id==='meadow')&&h>.86){ // scattered cottages / farmhouses
  ctx.fillStyle='#efe3c8';ctx.fillRect(x-30,y-16,60,40);
  ctx.fillStyle=h>.93?'#a84a3a':'#7a5a8c';ctx.beginPath();
  ctx.moveTo(x-38,y-14);ctx.lineTo(x,y-46);ctx.lineTo(x+38,y-14);ctx.fill();
  ctx.fillStyle='#6b4a2e';ctx.fillRect(x-7,y+2,14,22);
  ctx.fillStyle='#ffe9a0';ctx.fillRect(x-22,y-6,11,11);ctx.fillRect(x+12,y-6,11,11);return;}
 const sc=.8+h*.55;
 ctx.fillStyle='#6b4a2e';ctx.fillRect(x-4*sc,y-4,8*sc,22*sc);
 ctx.fillStyle=r.tree;for(const[dx,dy,rad]of[[0,-26,26],[-17,-12,18],[17,-12,18]]){
  ctx.beginPath();ctx.arc(x+dx*sc,y+dy*sc,rad*sc,0,7);ctx.fill();}
 ctx.fillStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.arc(x-8*sc,y-34*sc,10*sc,0,7);ctx.fill();
 ctx.fillStyle=h>.75?'#ffb8d8':'#fff3a0'; // wildflowers at the roots
 for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(x-24+i*15,y+20+((i*7)%9),3,0,7);ctx.fill();}}
export function drawWeather(ctx,G,time){
 if(G.weather==='rain'||G.weather==='storm'){ctx.strokeStyle='rgba(180,215,255,.65)';ctx.lineWidth=2;ctx.beginPath();
  for(let i=0;i<130;i++){const x=(hash(i,1)*1400+time*.55)%1400-60,y=(hash(i,2)*720+time*1.1)%720;
   ctx.moveTo(x,y);ctx.lineTo(x-7,y+20);}ctx.stroke();
  if(G.weather==='storm'&&Math.sin(time*.004)>.997){ctx.fillStyle='rgba(255,255,240,.16)';ctx.fillRect(0,0,1280,720);}}
 if(G.weather==='snow'){ctx.fillStyle='rgba(255,255,255,.9)';
  for(let i=0;i<110;i++){const x=(hash(i,5)*1280+Math.sin(time*.001+i)*24+1280)%1280,y=(hash(i,6)*720+time*.12)%720;
   ctx.beginPath();ctx.arc(x,y,2.6,0,7);ctx.fill();}}
 if(G.weather==='fog'){ctx.fillStyle='rgba(225,235,240,.34)';
  for(let i=0;i<7;i++){ctx.beginPath();ctx.ellipse((i*240+time*.02)%1500-110,300+i*58,260,44,0,0,7);ctx.fill();}}
 const night=G.dayT<.2||G.dayT>.88;
 if(night){ctx.fillStyle='rgba(10,16,44,.38)';ctx.fillRect(0,0,1280,720);}}
export {LANDMARKS};
