// Puzzle registry and dependency graph. Read this before touching a puzzle:
//   p02-toolbox → p01-lamp → p03-gears (needs p07-trade) → p04-winch
//   p07-trade → p05-lighthouse-light → p06-focus → p11-lockcode (digit 1)
//   p07-trade → p08-boiler → p11-lockcode (digit 3); market sign → digit 2
//   p09-foghorn, p10-fogbell run in parallel; p11-lockcode → p12-finale.
// No inverted puzzles: every solution is met only after its problem is known.
// No dead ends: every scene stays reachable, every item stays fetchable.
// Numbered chain, one line per puzzle (clue → action → payoff):
//   P02 撬开工具箱：工作台半壶机油 → 机油壶用在工具箱上 → 拿到灯泡与螺丝刀
//   P01 点亮台灯：工具箱里的完好灯泡 → 灯泡装进台灯 → 灯光照亮图纸，得线索：吊桥缺一对齿轮
//   P07 以物易物：码头鱼干桶的鱼干 → 鱼干跟铜牙换 → 换到铜齿轮与备用灯泡
//   P03 拼好齿轮组：图纸“一旧一新，咬合才转” → 旧齿轮上油＋铜齿轮拼成齿轮组，装进齿轮箱 → 吊桥传动修好
//   P04 绞盘上油：机油壶还没用完 → 机油壶用在绞盘上 → 绞盘转动，桥面落下一截
//   P05 点亮灯塔：备用灯泡＋蒙雾盐的透镜 → 灯泡进灯座，干净透镜装回 → 灯塔亮起，芦婆婆讲出光束数字的秘密
//   P06 灯塔对焦：芦婆婆“摇曲柄，光会自己找桥塔” → 摇曲柄对准桥塔 → 光束照亮桥塔数字——桥锁密码第 1 位（4）
//   P08 锅炉点火：市场火柴＋锅炉边煤堆＋墙上风箱 → 火柴点煤，风箱送风 → 锅炉烧旺，压力表数字是桥锁密码第 3 位（2）
//   P09 修好雾号：锅炉房架子上的电线 → 喇叭＋电线接好，装上雾号座再拉响 → 雾号响彻雾港，渡船回长鸣
//   P10 挂起雾铃：市场铜铃＋码头绳索 → 绳索＋铜铃合成雾铃，挂上系船柱 → 雾铃轻响，小满在船上都听见了
//   P11 桥锁密码：三位数字分藏光束（4）／招牌（7）／表盘（2） → 桥锁输入 472 → 铁锁弹开，最后一道关卡解除
//   P12 雾散之前：老茅“先拉闸，再鸣笛，最后把舵” → 桥闸钥匙开闸 → 鸣笛 → 转舵 → 渡船离港，雾散了
// NPC memory: greetings change after first meeting (met-* flags); asked
// topics disappear; Lao Mao's take-key topic appears only once p03 and p04
// are both solved, and he remembers both repairs when he hands over the key.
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
