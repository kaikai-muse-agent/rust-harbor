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
