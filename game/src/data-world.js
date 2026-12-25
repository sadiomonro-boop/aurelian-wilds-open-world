// World data tables: regions, landmarks, shrines, collectibles. Counts here are the title counts.
export const WORLD={w:6000,h:4500,name:'Aurelian Wilds'};
// 9 regions in a 3x3 continent, each 2000x1500.
export const REGIONS=[
 {id:'snow',name:'Frostveil Pass',x:0,y:0,c:'#dfe9f2',c2:'#b9cfe2',tree:'#5b7d8c',icon:'❄'},
 {id:'capital',name:'Aurelia Capital',x:2000,y:0,c:'#cdb98a',c2:'#b39d68',tree:'#7a8f4f',icon:'♜'},
 {id:'volcano',name:'Cinder Flats',x:4000,y:0,c:'#8a6a58',c2:'#6e4f3e',tree:'#4a3a32',icon:'♨'},
 {id:'forest',name:'Thornwood Forest',x:0,y:1500,c:'#5f8f52',c2:'#47703d',tree:'#2e5b33',icon:'♣'},
 {id:'meadow',name:'Sunmeadow Vale',x:2000,y:1500,c:'#9fbf5e',c2:'#7fa348',tree:'#4d7a38',icon:'✿'},
 {id:'desert',name:'Saffron Desert',x:4000,y:1500,c:'#e3c37e',c2:'#cda75c',tree:'#a8874a',icon:'☀'},
 {id:'mushroom',name:'Glimmercap Grove',x:0,y:3000,c:'#6f7fa8',c2:'#55648c',tree:'#8e6bb8',icon:'🍄'},
 {id:'delta',name:'River Delta',x:2000,y:3000,c:'#7fae6b',c2:'#5d8f55',tree:'#3f7a4d',icon:'≈'},
 {id:'coast',name:'Saltwind Coast',x:4000,y:3000,c:'#d9c48f',c2:'#bfa76e',tree:'#5d8f6b',icon:'⚓'}];
export const regionAt=(x,y)=>REGIONS.find(r=>x>=r.x&&x<r.x+2000&&y>=r.y&&y<r.y+1500)||REGIONS[4];
export const REGION_DANGER={snow:4,capital:1,volcano:5,forest:3,meadow:1,desert:4,mushroom:3,delta:2,coast:2};
// 36 labelled landmarks: [name, x, y, kind]
const L=(n,x,y,k)=>({name:n,x,y,kind:k});
export const LANDMARKS=[
 L('Frostveil Shrine',420,380,'shrine'),L('Icefall Gate',980,300,'arch'),L('Aurora Watchtower',1560,520,'tower'),L('Frozen Lake Miren',760,980,'lake'),
 L('Aurelia Grand Gate',3000,420,'gate'),L('Sunspire Cathedral',3320,760,'cathedral'),L('Royal Stables',2660,920,'stable'),L('Clocktower Market',3020,1120,'market'),
 L('Cinder Maw',4700,420,'volcano'),L('Obsidian Forge',5260,700,'forge'),L('Ashen Colossus',5620,1080,'statue'),L('Ember Pools',4520,1160,'pool'),
 L('Thornwood Heart',900,2050,'tree'),L('Elder Stag Stones',420,2520,'stones'),L('Mossy Ruin',1520,2380,'ruin'),L('Hunter Lodge',1180,2820,'lodge'),
 L('Windmill of Bells',2560,1960,'windmill'),L('Sunmeadow Farm',3380,2140,'farm'),L('Broken Crown Arch',3000,2580,'arch'),L('Pilgrim Crossroads',2860,2860,'sign'),
 L('Saffron Oasis',4700,1980,'oasis'),L('Dune Serpent Bones',5400,2320,'bones'),L('Sunken Temple',4920,2780,'temple'),L('Mirage Bazaar',5580,2820,'market'),
 L('Glimmercap Ring',820,3480,'ring'),L('Moonspore Hollow',1420,3860,'cave'),L('Firefly Falls',460,4120,'falls'),L('Witch Hut',1640,4240,'hut'),
 L('Delta Ferry Dock',2520,3460,'dock'),L('Reed Village',3220,3720,'village'),L('Heron Marsh',2780,4180,'marsh'),L('Old Mill Bridge',3560,3320,'bridge'),
 L('Saltwind Lighthouse',5480,3380,'lighthouse'),L('Pirate Cove',4720,3960,'cove'),L('Tidepool Grotto',5280,4280,'cave'),L('Harbor of Gulls',4380,3520,'dock')];
// 12 fast-travel shrines (subset points, own table)
export const SHRINES=LANDMARKS.filter(l=>['shrine','gate','oasis','lighthouse','windmill','temple','ring','dock','cathedral','forge','tree','falls'].includes(l.kind))
 .slice(0,12).map((l,i)=>({id:i,name:l.name+' Shrine',x:l.x+90,y:l.y+70}));
// Roads: polylines linking capital to every region hub (route choice on map)
export const ROADS=[
 [[3000,1120],[2860,1960],[2860,2860],[3220,3720]],[[2860,2860],[1180,2820],[900,2050]],
 [[3000,1120],[1560,760],[760,980]],[[3000,1120],[4520,1160],[4700,1980],[4920,2780]],
 [[3220,3720],[4380,3520],[5480,3380]],[[2860,2860],[4700,1980]],[[1180,2820],[820,3480],[460,4120]],
 [[3220,3720],[2780,4180]],[[3000,420],[3000,1120]]];
// River: snow lake -> meadow -> delta -> coast (skiff route)
export const RIVER=[[760,980],[1500,1500],[2300,2100],[2860,2860],[3000,3600],[3600,3900],[4380,3800],[5200,4000],[6000,4100]];
// 60 collectible starpetals, deterministic scatter
export const COLLECTIBLES=Array.from({length:60},(_,i)=>({id:i,x:180+((i*977)%5640),y:180+((i*613)%4140),got:false}));
// 10 caves / dungeons
export const DUNGEONS=['Moonspore Hollow','Tidepool Grotto','Cinder Maw Depths','Sunken Temple Vault','Thornroot Burrow',
 'Frostveil Crypt','Dune Serpent Den','Pirate Cove Cache','Ashen Colossus Tomb','Glimmercap Undercroft']
 .map((n,i)=>({name:n,x:500+((i*1237)%5000),y:500+((i*887)%3500),floors:2+(i%3)}));
export const COUNTS={regions:REGIONS.length,landmarks:LANDMARKS.length,shrines:SHRINES.length,
 collectibles:COLLECTIBLES.length,dungeons:DUNGEONS.length};
