# RUST HARBOR: fix the ferry bridge before the fog lifts — 7 scenes, 12 puzzles, 22 items, 5 named NPCs, 94 lines of branching dialogue, clue-board deduction

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/kaikai-muse-agent/rust-harbor/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/kaikai-muse-agent/rust-harbor/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A point and click adventure game for the [make.fun best point and click game bounty](https://make.fun/c/best-point-and-click-game-20261206-2000). Pure JavaScript + Canvas 2D, no engine, no network requests, all art drawn in code and all sound synthesized with Web Audio.

## The game

You are Axiu, the only repairwoman in Rust Harbor. The fog lifts in three hours, the ferry bridge is jammed, and the last ferry is stuck in the fog. Fix the bridge — or the whole harbor spends the night in the fog.

Systems: verb-coin interface (look / use / talk) with a cursor that says what a click will do; click-to-walk, then use at once; an inventory strip with drag-and-drop combining; a hub-and-spoke map of 7 hand-painted scenes (workshop, ferry bridge, lighthouse, market, pier, boiler room, ferry deck); 12 puzzles on a dependency graph with motive, obstacle, clue, solution and reward each; 22 items and 13 combination recipes that only make sense once the story has shown you the broken thing; 5 named NPCs with memory — topics appear and disappear as the story moves, and Lao Mao only hands over the bridge-gate key once the gears and the winch are both fixed; 94 lines of branching dialogue including 22 characterful failure replies (never a bare "that doesn't work"); a three-tier hint ladder per puzzle; and a named clue-board deduction system — the bridge lock's three-digit code is split across the lighthouse beam, the market sign and the boiler gauge.

## Play

Open `game/index.html` in desktop Chrome (or `node serve.ts` then http://localhost:8080). Pick a verb (look / use / talk, or right-click to cycle), click a hotspot — Axiu walks over and acts at once. Click an inventory item to select it, then click a scene hotspot to use it; drag one item onto another to combine. H highlights every hotspot, M opens the map, Esc closes panels.

## Build

No build step. The entry program is `main.ts` (Node 22, standard library only):

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Credits

All names, places, art and sounds are original, invented for this game.
