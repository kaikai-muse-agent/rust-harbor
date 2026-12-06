// Screenshot staging: each shot is a real game state reached through the
// game's own code — same inventory baseline, same objective chain, four
// different moments. The cover is the bridge mid-game: hero walking to the
// winch, oil-can selected, Lao Mao talking, hotspots outlined.
import { sceneById } from './scenes/index.js';

export const SHOT_DEFS = [
  { name: '1-cover.jpg', query: '?shot=cover' },
  { name: '2-combine.jpg', query: '?shot=combine' },
  { name: '3-dialogue.jpg', query: '?shot=dialogue' },
  { name: '4-map.jpg', query: '?shot=map' },
];

export function shotScene(name) {
  if (name === 'cover') return sceneById('bridge');
  if (name === 'dialogue') return sceneById('lighthouse');
  return sceneById('workshop');
}
