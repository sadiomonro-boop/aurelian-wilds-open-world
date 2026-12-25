// Actor tables: 24 NPCs, 9 enemy types, 3 bosses, 3 mounts, companion.
const N=(name,role,x,y,line,shop)=>({name,role,x,y,home:[x,y],line,shop:shop||null,phase:Math.random()*6});
export const NPCS=[
 N('Mira','Innkeeper',2960,1180,'Rooms, stew, and rumors — pick two.', 'inn'),
 N('Tomas','Blacksmith',3120,1040,'Steel remembers every road.', 'smith'),
 N('Elowen','Herbalist',900,2700,'Thornwood gives to patient hands.', 'herbs'),
 N('Bram','Stablemaster',2660,980,'A good horse halves any journey.', 'stable'),
 N('Sef','Ferryman',2520,3520,'River decides, I just steer.', 'ferry'),
 N('Ines','Lighthouse Keeper',5450,3440,'Storms knock; I answer with light.', null),
 N('Old Fen','Fisher',3220,3780,'Delta fish bite at bell-time.', 'fish'),
 N('Yara','Bazaar Trader',5560,2880,'Mirage prices, real goods!', 'bazaar'),
 N('Captain Rho','Guard Captain',3000,520,'Capital sleeps safe tonight.', null),
 N('Pell','Windmill Keeper',2560,2020,'Bells tell the wind\'s mood.', null),
 N('Sister Alba','Priestess',3320,820,'Dawn forgives early risers.', 'shrine'),
 N('Dain','Forge Master',5260,760,'Obsidian cuts winter itself.', 'smith'),
 N('Witch Hazel','Witch',1640,4300,'Tea first. Prophecy second.', 'herbs'),
 N('Rook','Hunter',1180,2880,'Boar sign by the old stones.', 'hunt'),
 N('Nia','Farmer',3380,2200,'Lambs again. Always lambs.', 'farm'),
 N('Odo','Cartographer',3020,1240,'Every road I draw, I walk.', 'maps'),
 N('Vex','Pirate Quartermaster',4720,4020,'Parley pays better than plunder.', 'bazaar'),
 N('Lumi','Aurora Seer',1560,580,'Sky writes; I merely read.', null),
 N('Garrick','Inn Bard',2920,1220,'A song for every region!', 'inn'),
 N('Tamsin','Alchemist',3180,1160,'Potions, poisons, perfumes.', 'alchemy'),
 N('Haldor','Ice Fisher',760,1040,'Miren trout fear no hook.', 'fish'),
 N('Sana','Oasis Keeper',4700,2040,'Shade is currency here.', 'inn'),
 N('Bryn','Mushroom Gatherer',900,3560,'Glimmercaps hum at night.', 'herbs'),
 N('Marco','Harbor Master',4380,3580,'Gulls own this harbor. I rent.', 'ferry')];
const E=(name,hp,dmg,speed,color,shape)=>({name,hp,dmg,speed,color,shape});
export const ENEMY_TYPES=[
 E('Thorn Boar',60,10,90,'#7a5a3a','boar'),E('Ash Wraith',90,16,70,'#9a8fa8','wraith'),
 E('Dune Stalker',80,14,120,'#c9a45c','scorpion'),E('Frost Revenant',110,18,60,'#a8d4e8','wraith'),
 E('Cove Raider',85,13,95,'#8c4a4a','human'),E('Spore Shambler',100,12,50,'#8e6bb8','shroom'),
 E('Marsh Hydra Pup',130,15,55,'#4d8f6b','hydra'),E('Clockwork Sentry',120,17,65,'#b8a86a','golem'),
 E('Ember Imp',55,11,130,'#e07a4a','imp')];
export const BOSSES=[
 E('BOSS · Cinder Dragon Vharok',900,34,80,'#c94a2e','dragon'),
 E('BOSS · Frost Giant Ymirra',1100,38,45,'#7fb8d8','giant'),
 E('BOSS · Dune Serpent Saffra',1000,36,95,'#d8a83a','serpent')];
export const MOUNTS=[
 {id:'horse',name:'Aurelian Horse',speed:430,terrain:'land',icon:'🐎'},
 {id:'skiff',name:'River Skiff',speed:480,terrain:'water',icon:'⛵'},
 {id:'glider',name:'Sky Glider',speed:560,terrain:'air',icon:'🪂'}];
export const COMPANION={name:'Pip the Fox',icon:'🦊',perk:'Finds collectibles +20% radius',loyalty:7};
export const actorCounts=()=>({npcs:NPCS.length,enemies:ENEMY_TYPES.length,bosses:BOSSES.length,mounts:MOUNTS.length});
export const shopkeepers=()=>NPCS.filter(n=>n.shop);
