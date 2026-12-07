// The clue board: the game's one named unique mechanism. Evidence you find
// is pinned here; the three lock digits come together on this board.
export const CLUES = {
  'gear-diagram': { title: '吊桥图纸', text: '一旧一新两枚齿轮，咬合才转。旧齿轮在齿轮箱里，新齿轮在铜牙手里。' },
  digit1: { title: '桥塔数字', text: '灯塔光束照亮的桥塔上刻着：4 —— 桥锁密码第一位。' },
  digit2: { title: '招牌数字', text: '市场招牌"开张 · 7" —— 桥锁密码第二位。' },
  digit3: { title: '表盘数字', text: '锅炉烧旺后，压力表指针停在：2 —— 桥锁密码第三位。' },
};

export const LOCK_CODE = ['4', '7', '2'];

export function clueList(state) {
  return state.clues.map((id) => CLUES[id]).filter(Boolean);
}

// The 12-puzzle numbered chain, rendered on the clue board: one row per
// puzzle, clue → action → payoff, solved/unsolved states kept distinct.
// Same order and wording as the registry in puzzles/index.js and the README;
// rendering only — no puzzle logic lives here.
export const PUZZLE_CHAIN = [
  { id: 'p02-toolbox', no: 'P02', title: '撬开工具箱', clue: '工作台半壶机油', action: '机油壶用在工具箱上', payoff: '拿到灯泡与螺丝刀' },
  { id: 'p01-lamp', no: 'P01', title: '点亮台灯', clue: '工具箱里的完好灯泡', action: '灯泡装进台灯', payoff: '灯光照亮图纸，得线索：吊桥缺一对齿轮' },
  { id: 'p07-trade', no: 'P07', title: '以物易物', clue: '码头鱼干桶的鱼干', action: '鱼干跟铜牙换', payoff: '换到铜齿轮与备用灯泡' },
  { id: 'p03-gears', no: 'P03', title: '拼好齿轮组', clue: '图纸“一旧一新，咬合才转”', action: '旧齿轮上油＋铜齿轮拼成齿轮组，装进齿轮箱', payoff: '吊桥传动修好' },
  { id: 'p04-winch', no: 'P04', title: '绞盘上油', clue: '机油壶还没用完', action: '机油壶用在绞盘上', payoff: '绞盘转动，桥面落下一截' },
  { id: 'p05-lighthouse-light', no: 'P05', title: '点亮灯塔', clue: '备用灯泡＋蒙雾盐的透镜', action: '灯泡进灯座，干净透镜装回', payoff: '灯塔亮起，芦婆婆讲出光束数字的秘密' },
  { id: 'p06-focus', no: 'P06', title: '灯塔对焦', clue: '芦婆婆“摇曲柄，光会自己找桥塔”', action: '摇曲柄对准桥塔', payoff: '光束照亮桥塔数字——桥锁密码第 1 位（4）' },
  { id: 'p08-boiler', no: 'P08', title: '锅炉点火', clue: '市场火柴＋锅炉边煤堆＋墙上风箱', action: '火柴点煤，风箱送风', payoff: '锅炉烧旺，压力表数字是桥锁密码第 3 位（2）' },
  { id: 'p09-foghorn', no: 'P09', title: '修好雾号', clue: '锅炉房架子上的电线', action: '喇叭＋电线接好，装上雾号座再拉响', payoff: '雾号响彻雾港，渡船回长鸣' },
  { id: 'p10-fogbell', no: 'P10', title: '挂起雾铃', clue: '市场铜铃＋码头绳索', action: '绳索＋铜铃合成雾铃，挂上系船柱', payoff: '雾铃轻响，小满在船上都听见了' },
  { id: 'p11-lockcode', no: 'P11', title: '桥锁密码', clue: '三位数字分藏光束（4）／招牌（7）／表盘（2）', action: '桥锁输入 472', payoff: '铁锁弹开，最后一道关卡解除' },
  { id: 'p12-finale', no: 'P12', title: '雾散之前', clue: '老茅“先拉闸，再鸣笛，最后把舵”', action: '桥闸钥匙开闸 → 鸣笛 → 转舵', payoff: '渡船离港，雾散了' },
];

export function chainRows(state) {
  return PUZZLE_CHAIN.map((r) => ({ ...r, solved: !!state.solved[r.id] }));
}
