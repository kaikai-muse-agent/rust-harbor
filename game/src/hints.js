// Three-tier hints, one ladder per puzzle: direction, then relationship,
// then the next action. Hints never fail you and never contradict the facts.
import { PUZZLES, puzzleById} from './puzzles/index.js';
import { solvedCount} from './state.js';

export function currentPuzzle(state) {
for (const p of PUZZLES) {
if (!state.solved[p.id]) return p;
}
return null;
}

export function nextHint(state) {
const p = currentPuzzle(state);
if (!p) return '全都修好了——去渡船上，拉闸、鸣笛、转舵！';
const level = (state.hintLevel[p.id] || 0) + 1;
state.hintLevel[p.id] = Math.min(level, 3);
state.hintsUsed += 1;
const tier = p.hintTiers[Math.min(level, 3) - 1];
return `${tier}`;
}

export function objectiveText(state) {
const p = currentPuzzle(state);
if (!p) return '都修好了！去雾中渡船，拉闸、鸣笛、转舵，让船开走。';
return `${p.title}：${p.motive}（已解 ${solvedCount(state)}/12）`;
}
