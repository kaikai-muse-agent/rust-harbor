// Puzzle registry and dependency graph. Read this before touching a puzzle:
//   p02-toolbox → p01-lamp → p03-gears (needs p07-trade) → p04-winch
//   p07-trade → p05-lighthouse-light → p06-focus → p11-lockcode (digit 1)
//   p07-trade → p08-boiler → p11-lockcode (digit 3); market sign → digit 2
//   p09-foghorn, p10-fogbell run in parallel; p11-lockcode → p12-finale.
// No inverted puzzles: every solution is met only after its problem is known.
// No dead ends: every scene stays reachable, every item stays fetchable.
import { puzzle as p01 } from './p01-lamp.js';
import { puzzle as p02 } from './p02-toolbox.js';
import { puzzle as p03 } from './p03-gears.js';
import { puzzle as p04 } from './p04-winch.js';
import { puzzle as p05 } from './p05-lighthouse-light.js';
import { puzzle as p06 } from './p06-focus.js';
import { puzzle as p07 } from './p07-trade.js';
import { puzzle as p08 } from './p08-boiler.js';
import { puzzle as p09 } from './p09-foghorn.js';
import { puzzle as p10 } from './p10-fogbell.js';
import { puzzle as p11 } from './p11-lockcode.js';
import { puzzle as p12 } from './p12-finale.js';

export const PUZZLES = [p01, p02, p03, p04, p05, p06, p07, p08, p09, p10, p11, p12];
export const PUZZLE_COUNT = PUZZLES.length;
export function puzzleById(id) { return PUZZLES.find((p) => p.id === id) || null; }
export const PUZZLE_ORDER = PUZZLES.map((p) => p.id);
