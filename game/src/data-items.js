// Item, spell, recipe, skill and achievement tables.
export const RARITY=[['Common','#c8c8c8'],['Fine','#6fbf73'],['Rare','#5aa8d8'],['Epic','#b07fe0'],['Legendary','#e8a83a']];
export const rarityName=i=>RARITY[i][0];
const I=(name,kind,rarity,power)=>({name,kind,rarity,power});
export const ITEMS=[
 I('Traveler Sword','weapon',0,8),I('Thornwood Bow','weapon',1,12),I('Obsidian Blade','weapon',3,26),
 I('Sunspire Staff','weapon',4,34),I('Frostveil Spear','weapon',2,18),I('Cove Cutlass','weapon',1,13),
 I('Leather Armor','armor',0,4),I('Warden Cloak','armor',2,10),I('Cinder Plate','armor',3,16),
 I('Aurora Robe','armor',4,14),I('Oak Shield','shield',0,5),I('Tide Shield','shield',2,11),
 I('Health Potion','potion',0,50),I('Mana Draught','potion',0,40),I('Stamina Tonic','potion',1,60),
 I('Ember Elixir','potion',3,100),I('Trail Rations','food',0,25),I('Delta Fish Stew','food',1,45),
 I('Glimmercap Soup','food',2,60),I('Starpetal','material',2,1),I('Iron Ore','material',0,1),
 I('Moonspore','material',1,1),I('Dragon Scale','material',4,1),I('Saffron Silk','material',2,1)];
export const SPELLS=[
 {name:'Ember Bolt',key:'1',mana:10,color:'#ff8a3a',dmg:22},
 {name:'Frost Shard',key:'2',mana:12,color:'#7fd4ff',dmg:20},
 {name:'Thorn Snare',key:'3',mana:14,color:'#6fbf73',dmg:14},
 {name:'Storm Lance',key:'4',mana:20,color:'#ffe85a',dmg:34}];
export const RECIPES=[
 {name:'Cook: Fish Stew',station:'campfire',needs:'Delta Fish x2',kind:'cooking'},
 {name:'Cook: Glimmercap Soup',station:'campfire',needs:'Glimmercap x3',kind:'cooking'},
 {name:'Brew: Health Potion',station:'alchemy',needs:'Moonspore + Herb',kind:'alchemy'},
 {name:'Brew: Ember Elixir',station:'alchemy',needs:'Ember + Starpetal',kind:'alchemy'},
 {name:'Forge: Obsidian Blade',station:'forge',needs:'Obsidian x3 + Iron',kind:'crafting'},
 {name:'Craft: Warden Cloak',station:'loom',needs:'Saffron Silk x2',kind:'crafting'},
 {name:'Craft: Trail Rations',station:'campfire',needs:'Wheat + Salt',kind:'cooking'},
 {name:'Brew: Stamina Tonic',station:'alchemy',needs:'Honey + Mint',kind:'alchemy'}];
export const SKILLS=['Swift Stride','Iron Lungs','Blade Mastery','Deadeye','Arcane Flow','Thick Skin',
 'Beast Friend','Master Angler','Green Thumb','Night Owl','Treasure Sense','Dragonheart']
 .map((n,i)=>({name:n,branch:['Body','Body','Blade','Blade','Magic','Body','Wild','Wild','Wild','Wild','Wild','Magic'][i],tier:1+(i%3)}));
export const ACHIEVEMENTS=['First Steps','Region Hopper','Landmark Hunter','Quest Hero','Boss Slayer',
 'Master Crafter','Rich Traveler','Star Collector','Shrine Pilgrim','Season Crowned']
 .map(n=>({name:n,done:false}));
export const CAMP_UPGRADES=['Campfire','Tent','Cooking Pot','Alchemy Stand','Stable Post','Watch Lantern','Garden Plot','Stone Hearth'];
export const campLevel=owned=>1+Math.floor(owned/3);
export const itemCounts=()=>({items:ITEMS.length,spells:SPELLS.length,recipes:RECIPES.length,
 skills:SKILLS.length,achievements:ACHIEVEMENTS.length,camp:CAMP_UPGRADES.length});
