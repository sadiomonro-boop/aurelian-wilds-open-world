// Quest tables: 12 main + 20 side + 8 bounties + 8 treasure maps = 48 quests.
const Q=(kind,name,obj,x,y,reward)=>({kind,name,obj,x,y,reward,done:false});
export const QUESTS=[
 // Main chain (12) — the Crown of Seasons arc
 Q('main','A Letter for the Capital','Reach Aurelia Grand Gate',3000,420,50),
 Q('main','The Sunspire Bell','Ring the cathedral bell at dawn',3320,760,80),
 Q('main','Thorns in the Wood','Clear Thornwood Heart',900,2050,120),
 Q('main','The Broken Crown','Pass the Broken Crown Arch',3000,2580,100),
 Q('main','Salt and Sail','Take the skiff to Saltwind Lighthouse',5480,3380,150),
 Q('main','Cinder Rising','Scout the Cinder Maw',4700,420,180),
 Q('main','The Frozen Crown','Claim the Frostveil Shrine',420,380,200),
 Q('main','Serpent of the Dunes','Face the Dune Serpent Bones',5400,2320,220),
 Q('main','Glimmercap Prophecy','Enter the Glimmercap Ring',820,3480,240),
 Q('main','The Delta Accord','Unite Reed Village and the Ferry Dock',3220,3720,260),
 Q('main','Forge of Seasons','Rekindle the Obsidian Forge',5260,700,320),
 Q('main','Crown of Seasons','Crown the year at Sunspire Cathedral',3320,760,600),
 // Side quests (20)
 Q('side','Lost Lambs of Sunmeadow','Find 3 lambs near the farm',3380,2140,40),
 Q('side','Bells in the Wind','Repair the Windmill of Bells',2560,1960,45),
 Q('side','Herons at Dusk','Count herons in the marsh',2780,4180,35),
 Q('side','The Witch\'s Tea','Bring moonspores to the Witch Hut',1640,4240,60),
 Q('side','Ice Fishing','Catch a Miren trout',760,980,55),
 Q('side','Oasis Water','Escort the water cart to the oasis',4700,1980,70),
 Q('side','Gull Trouble','Shoo gulls at the Harbor',4380,3520,30),
 Q('side','Stag Stones','Light the Elder Stag Stones',420,2520,65),
 Q('side','Market Day','Deliver crates to Clocktower Market',3020,1120,40),
 Q('side','Ember Bath','Soak in the Ember Pools',4520,1160,35),
 Q('side','Pirate Parley','Negotiate at Pirate Cove',4720,3960,90),
 Q('side','Aurora Watch','Watch aurora from the tower',1560,520,75),
 Q('side','Mossy Names','Read the Mossy Ruin inscriptions',1520,2380,50),
 Q('side','Mill Bridge Toll','Fix the Old Mill Bridge',3560,3320,60),
 Q('side','Firefly Jar','Fill a jar at Firefly Falls',460,4120,45),
 Q('side','Stable Hand','Groom horses at Royal Stables',2660,920,40),
 Q('side','Mirage Prices','Haggle at Mirage Bazaar',5580,2820,55),
 Q('side','Colossus Shadow','Measure the Ashen Colossus',5620,1080,80),
 Q('side','Reed Boats','Launch a reed boat at the dock',2520,3460,45),
 Q('side','Crossroads Signs','Repaint Pilgrim Crossroads signs',2860,2860,30),
 // Bounties (8)
 Q('bounty','Bounty: Thorn Boar','Slay the Thorn Boar',1100,2300,120),
 Q('bounty','Bounty: Ash Wraith','Banish the Ash Wraith',5000,900,180),
 Q('bounty','Bounty: Dune Stalker','Hunt the Dune Stalker',5100,2500,160),
 Q('bounty','Bounty: Frost Revenant','Shatter the Frost Revenant',900,600,170),
 Q('bounty','Bounty: Cove Captain','Defeat the Cove Captain',4720,3960,150),
 Q('bounty','Bounty: Spore Mother','Burn the Spore Mother',1200,3900,140),
 Q('bounty','Bounty: Marsh Hydra','Slay the Marsh Hydra',2900,4100,190),
 Q('bounty','Bounty: Clockwork Knight','Stop the Clockwork Knight',3100,1000,200),
 // Treasure maps (8)
 Q('treasure','Map: Under the Arch','Dig beneath Broken Crown Arch',3050,2620,150),
 Q('treasure','Map: Lighthouse Rocks','Search the lighthouse rocks',5520,3440,160),
 Q('treasure','Map: Frozen Shore','Dig on Lake Miren shore',820,1040,140),
 Q('treasure','Map: Serpent Ribs','Dig inside the serpent ribs',5440,2380,200),
 Q('treasure','Map: Cathedral Crypt','Open the cathedral crypt',3360,820,220),
 Q('treasure','Map: Firefly Pool','Dive at Firefly Falls pool',500,4180,130),
 Q('treasure','Map: Oasis Palm','Dig by the tallest oasis palm',4740,2040,150),
 Q('treasure','Map: Colossus Foot','Dig at the Colossus foot',5660,1140,210)];
export const QUEST_KINDS={main:'Main story',side:'Side quest',bounty:'Bounty',treasure:'Treasure map'};
export const FACTIONS=[
 {id:'crown',name:'Crown of Aurelia',rep:10,color:'#e8c85a'},
 {id:'wardens',name:'Thornwood Wardens',rep:0,color:'#6fbf73'},
 {id:'tide',name:'Tidecallers Guild',rep:0,color:'#5aa8d8'},
 {id:'ember',name:'Ember Covenant',rep:0,color:'#e07a4a'}];
export const factionPerk=f=>f.rep>=25?'Honored: shop prices -15%':f.rep>=10?'Friendly: free inn rest':'Neutral';
export const questCounts=()=>({total:QUESTS.length,
 main:QUESTS.filter(q=>q.kind==='main').length,side:QUESTS.filter(q=>q.kind==='side').length,
 bounty:QUESTS.filter(q=>q.kind==='bounty').length,treasure:QUESTS.filter(q=>q.kind==='treasure').length});
