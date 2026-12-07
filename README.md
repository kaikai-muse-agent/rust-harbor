# RUST HARBOR: fix the ferry bridge before the fog lifts — 7 scenes, 12 puzzles, 22 items, 5 named NPCs, 140 lines of branching dialogue, clue-board deduction

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/kaikai-muse-agent/rust-harbor/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/kaikai-muse-agent/rust-harbor/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A point and click adventure game for the [make.fun best point and click game bounty](https://make.fun/c/best-point-and-click-game-20261206-2000). Pure JavaScript + Canvas 2D, no engine, no network requests, all art drawn in code and all sound synthesized with Web Audio.

## The game

You are Axiu, the only repairwoman in Rust Harbor. The fog lifts in three hours, the ferry bridge is jammed, and the last ferry is stuck in the fog. Fix the bridge — or the whole harbor spends the night in the fog.

Systems: verb-coin interface (look / use / talk) with a cursor that says what a click will do; click-to-walk, then use at once; an inventory strip with drag-and-drop combining; a hub-and-spoke map of 7 hand-painted scenes (workshop, ferry bridge, lighthouse, market, pier, boiler room, ferry deck); 12 puzzles on a dependency graph with motive, obstacle, clue, solution and reward each; 22 items and 13 combination recipes that only make sense once the story has shown you the broken thing; 5 named NPCs with memory — topics appear and disappear as the story moves, and Lao Mao only hands over the bridge-gate key once the gears and the winch are both fixed; 140 lines of branching dialogue including 35 characterful failure replies (never a bare "that doesn't work"); a three-tier hint ladder per puzzle; and a named clue-board deduction system — the board renders the full numbered 12-puzzle chain, one row per puzzle (clue → action → payoff, solved rows marked ✓ 已解, unsolved rows ○ 待解), and the bridge lock's three-digit code is split across the lighthouse beam, the market sign and the boiler gauge.

## Puzzle dependency chain (12 puzzles, one line each: clue → action → payoff)

Dependency order: P02 → P01 → P07 → P03 → P04 → P05 → P06 → P08 → P11, with P09 and P10 running in parallel, then P11 → P12.

1. **P02 撬开工具箱**：工作台上半壶机油 → 机油壶用在工具箱上 → 拿到灯泡与螺丝刀
2. **P01 点亮台灯**：工具箱里一只完好的灯泡 → 灯泡装进台灯 → 灯光照亮图纸，得线索：吊桥缺一对齿轮
3. **P07 以物易物**：码头鱼干桶里晒得硬邦邦的鱼干 → 鱼干跟铜牙换 → 换到铜齿轮与备用灯泡
4. **P03 拼好齿轮组**：图纸说“一旧一新，咬合才转” → 生锈齿轮＋机油壶 → 润滑齿轮，润滑齿轮＋铜齿轮 → 齿轮组，装进齿轮箱 → 吊桥传动修好
5. **P04 绞盘上油**：机油壶还没用完，绞盘轴正等着它 → 机油壶用在绞盘上 → 绞盘转动，桥面落下一截
6. **P05 点亮灯塔**：备用灯泡在铜牙手里，透镜蒙着雾盐 → 灯泡装进灯座，擦干净的透镜装回 → 灯塔重新亮起，芦婆婆讲出光束数字的秘密
7. **P06 灯塔对焦**：芦婆婆说“摇曲柄，光会自己找桥塔” → 摇动灯塔边的曲柄 → 光束照亮桥塔上的数字——桥锁密码第 1 位（4）
8. **P08 锅炉点火**：火柴在市场摊位上，煤堆在锅炉边，风箱挂在墙上 → 火柴点煤，风箱送风 → 锅炉烧旺，压力表上的数字是桥锁密码第 3 位（2）
9. **P09 修好雾号**：电线在锅炉房的架子上 → 雾号喇叭＋电线 → 接线喇叭，装上雾号座再拉响 → 雾号响彻雾港，渡船回了一声长鸣
10. **P10 挂起雾铃**：铜铃在市场摊上，绳索盘在码头 → 绳索＋铜铃 → 雾铃，挂上码头的系船柱 → 雾铃轻轻响，小满在船上都听见了
11. **P11 桥锁密码**：三位数字分藏三处——灯塔光束照亮的桥塔（4）、市场招牌的幌子（7）、锅炉烧旺后的压力表（2） → 桥锁输入 472 → 铁锁弹开，吊桥最后一道关卡解除
12. **P12 雾散之前**：老茅的话“先拉闸，再鸣笛，最后把舵” → 桥闸钥匙开桥闸 → 拉响汽笛 → 转动船舵 → 渡船离港，雾散了

## NPC memory (who remembers what you did)

- **老茅（渡口守桥人）**：第一次见面后问候就变了（“回来了，阿锈”）；只有齿轮和绞盘都修好后，“拿钥匙”话题才出现——他记得两样都修好了（“齿轮咬合得严丝合缝，绞盘转得比新的时候还顺”），这才交出桥闸钥匙；齿轮与绞盘只修好一样时，他会分别记着哪样修好了、哪样还卡着（两段新对话只在中间状态出现）；他还记得阿锈的爸爸当年也是这么修桥的。
- **铜牙（市场摊主）**：再见面就问“鱼干带了吗？”——记得上次的交易；只收晒得硬邦邦的鱼干，别的一概不换；交易完成后他记得这笔买卖（“鱼干的成色我认，货的成色你认”）；铜铃卖出后挂上码头，他也记得铃的来历。
- **芦婆婆（灯塔守夜人）**：见过面后问候变了；灯塔重新亮起后，她才讲出光束数字的秘密；灯亮后光还没聚到桥塔时，她先提醒你摇慢点；对焦后她记得桥塔数字终于被人看见（“藏了这么多年，终于有人看见了”）。
- **阿炭（锅炉房）**：见过面后问候变了（“锅炉就等你的火了”）；煤放进锅炉还没点着时，他会催你划火柴手稳一点；锅炉烧旺后他记得表盘数字是你爸记的安全压。
- **小满（渡船上的孩子）**：见过面后问候变了；雾铃挂好后她听得见铃声；雾号响过、雾铃挂好后，她都记得自己在船上听见了；终幕前她背得出“拉闸、鸣笛、转舵”。
- **通用**：问过的话题就消失，不再重复问；每个 NPC 的问候语在第一次见面后都会换成“记得你”的版本。

## v2 notes

v2 changes only two things over v1: the bridge cover scene is re-lit from foggy night to warm morning light (same composition, hotspots, NPC, dialogue bubble, HUD and inventory baseline), and this README plus the puzzle registry now carry the numbered 12-puzzle dependency chain and the NPC memory list above. No puzzle logic, dialogue, items or NPC behaviour changed.

## v3 notes

v3 changes only two things over v2: NPC dialogue density (94 → 140 lines — 10 new state-gated memory-arc topics, +33 topic lines, one per NPC pair; failure replies 22 → 35) and the clue board now renders the numbered 12-puzzle chain in-game (one row per puzzle: clue → action → payoff, solved/unsolved marked). Dialogue count = topic lines (100) + one greeting per NPC (5) + failure replies (35) = 140, counted from the code. No title, cover lighting, scenes, puzzle solutions, items, recipes, HUD, inventory, objectives or 2/12 baseline changed. Autotest 12/12, 53 checks, 0 JS errors.

## Play

Open `game/index.html` in desktop Chrome (or `node serve.ts` then http://localhost:8080). Pick a verb (look / use / talk, or right-click to cycle), click a hotspot — Axiu walks over and acts at once. Click an inventory item to select it, then click a scene hotspot to use it; drag one item onto another to combine. H highlights every hotspot, M opens the map, Esc closes panels.

## Build

No build step. The entry program is `main.ts` (Node 22, standard library only):

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Credits

All names, places, art and sounds are original, invented for this game.
