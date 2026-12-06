// The map: all seven scenes, always reachable. No dead ends, no locked doors
// — if you are stuck on one line, go work another.
import { SCENES } from './scenes/index.js';

export function mapNodes(state) {
  return SCENES.map((s) => ({
    id: s.id,
    name: s.name,
    desc: s.desc,
    current: state.scene === s.id,
  }));
}
