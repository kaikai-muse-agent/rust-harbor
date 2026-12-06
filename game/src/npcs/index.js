// NPC registry: five named people, each with a memory — topics they have
// already answered never repeat, and new topics appear as the story moves.
import { npc as laoMao } from './lao-mao.js';
import { npc as grannyLu } from './granny-lu.js';
import { npc as tongya } from './tongya.js';
import { npc as atan } from './atan.js';
import { npc as xiaoman } from './xiaoman.js';

export const NPCS = [laoMao, grannyLu, tongya, atan, xiaoman];
export const NPC_COUNT = NPCS.length;
export function npcById(id) { return NPCS.find((n) => n.id === id) || null; }
