// Input (keyboard+mouse), procedural WebAudio, localStorage save.
export const keys={},mouse={x:640,y:360,down:false,rdown:false,clicked:false};
export function initInput(cv,onKey){
 addEventListener('keydown',e=>{if(e.key.startsWith('Arrow')||e.key===' ')e.preventDefault();
  keys[e.key.toLowerCase()]=true;onKey&&onKey(e.key.toLowerCase());});
 addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
 cv.addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect();
  mouse.x=(e.clientX-r.left)*1280/r.width;mouse.y=(e.clientY-r.top)*720/r.height;});
 cv.addEventListener('mousedown',e=>{if(e.button===0){mouse.down=true;mouse.clicked=true;}if(e.button===2)mouse.rdown=true;initAudio();});
 addEventListener('mouseup',e=>{if(e.button===0)mouse.down=false;if(e.button===2)mouse.rdown=false;});
 cv.addEventListener('contextmenu',e=>e.preventDefault());}
let AC=null;
export function initAudio(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();}
export function tone(f,d=0.15,type='sine',g=0.06){if(!AC)return;const o=AC.createOscillator(),v=AC.createGain();
 o.type=type;o.frequency.value=f;v.gain.setValueAtTime(g,AC.currentTime);
 v.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+d);o.connect(v).connect(AC.destination);o.start();o.stop(AC.currentTime+d);}
export const sfx={step:()=>tone(90,.05,'triangle',.02),hit:()=>tone(160,.08,'square',.05),pickup:()=>{tone(880,.12);setTimeout(()=>tone(1320,.15),70);},
 quest:()=>{[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.22),i*110));},
 discover:()=>{[392,523,659].forEach((f,i)=>setTimeout(()=>tone(f,.3),i*130));},
 splash:()=>tone(300,.2,'triangle',.04),coin:()=>tone(1560,.09,'square',.035)};
export function saveGame(G){try{localStorage.setItem('aurelian-wilds',JSON.stringify(
 {x:G.p.x,y:G.p.y,coins:G.coins,level:G.level,quests:G.quests.map(q=>q.done),got:G.collect.map(c=>c.got)}));}catch(e){}}
export function loadGame(G){try{const s=JSON.parse(localStorage.getItem('aurelian-wilds'));if(!s)return false;
 G.p.x=s.x;G.p.y=s.y;G.coins=s.coins;G.level=s.level;
 s.quests.forEach((d,i)=>{if(G.quests[i])G.quests[i].done=d;});
 s.got.forEach((d,i)=>{if(G.collect[i])G.collect[i].got=d;});return true;}catch(e){return false;}}
