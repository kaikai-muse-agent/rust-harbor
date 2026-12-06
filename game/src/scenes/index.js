// Scene registry: 7 scenes — one hub, four branch scenes, one boiler room and
// the finale deck. Every scene stays reachable from the map, always.
import { scene as workshop } from './workshop.js';
import { scene as bridge } from './bridge.js';
import { scene as lighthouse } from './lighthouse.js';
import { scene as market } from './market.js';
import { scene as pier } from './pier.js';
import { scene as boiler } from './boiler.js';
import { scene as ferry } from './ferry.js';

export const SCENES = [workshop, bridge, lighthouse, market, pier, boiler, ferry];
export const SCENE_COUNT = SCENES.length;
export function sceneById(id) { return SCENES.find((s) => s.id === id) || null; }
