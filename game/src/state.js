// Game state: one object, everything the world remembers. Flags only ever
// grow — nothing becomes un-winnable, nothing is consumed while still useful.
export function createState() {
  return {
    scene: 'workshop',
    player: { x: 640, y: 560, targetX: null, walking: false },
    inventory: [],
    flags: {},
    solved: {},
    clues: [],
    hintsUsed: 0,
    hintLevel: {},
    verb: 'use',
    selectedItem: null,
    showHotspots: false,
    startedAt: Date.now(),
    ended: false,
    dialogueMemory: {},
  };
}

export function hasItem(state, id) { return state.inventory.includes(id); }
export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}
export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
}
export function setFlag(state, key, value = true) { state.flags[key] = value; }
export function getFlag(state, key) { return !!state.flags[key]; }
export function solvePuzzle(state, id) {
  if (state.solved[id]) return false;
  state.solved[id] = true;
  return true;
}
export function isSolved(state, id) { return !!state.solved[id]; }
export function addClue(state, id) {
  if (!state.clues.includes(id)) state.clues.push(id);
}
export function solvedCount(state) { return Object.keys(state.solved).length; }
export function remember(state, npc, topic) {
  state.dialogueMemory[`${npc}:${topic}`] = true;
}
export function remembers(state, npc, topic) {
  return !!state.dialogueMemory[`${npc}:${topic}`];
}
