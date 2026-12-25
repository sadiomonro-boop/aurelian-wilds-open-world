# aurelian-wilds-open-world

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/sadiomonro-boop/aurelian-wilds-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/sadiomonro-boop/aurelian-wilds-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**Aurelian Wilds** — a 6000×4500 open world with 9 regions, 36 labelled landmarks, 48 quests
(12 main + 20 side + 8 bounties + 8 treasure maps), 24 NPCs with schedules, dialogue and shops,
4 factions, 9 enemy types, 3 bosses, 3 mounts (horse, river skiff, sky glider), a fox companion,
12 fast-travel shrines, 10 caves/dungeons, 60 collectibles, 24 items in 5 rarities, 4 spells,
8 crafting/cooking/alchemy recipes, 12 skill perks, 10 achievements and 8 camp upgrades.
Day/night, weather and seasons; swimming, climbing, melee/bow/spell combat with dodge and block;
fishing, farming and foraging; minimap + full map with route line; localStorage save;
procedural WebAudio sound. Keyboard + mouse, no network, static files only.

Controls: WASD/arrows move · Shift sprint · E mount/interact · F gather/fish · LMB attack ·
RMB block · Space dodge · 1–4 spells · 5 potion · 6 mount · Q track quest · M map ·
K skills · J journal · I inventory · C crafting · B shop · R rest at camp · P save.

## Run it

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
# deterministic screenshot states: ?shot=cover  ?shot=boss  ?shot=town  ?shot=map
```

Or hand the entry in with Node 22: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>
