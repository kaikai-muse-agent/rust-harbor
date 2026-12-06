// P08 · 锅炉点火 — two steps: light the coal, then work the bellows.
export const puzzle = {
  id: 'p08-boiler',
  title: '锅炉点火',
  motive: '渡船的锅炉凉了，没蒸汽就开不动。',
  obstacle: '煤是冷的，风箱也没人拉。',
  clue: '火柴在市场摊位上，煤堆就在锅炉边，风箱挂在墙上。',
  solution: '火柴点煤块；风箱拉起来给锅炉送风。',
  reward: '锅炉烧旺，蒸汽顶起压力表，表盘上的数字是桥锁密码的第三位。',
  hintTiers: [
    '锅炉要火：先找火柴，再找煤。',
    '火柴在市场摊位上，煤块在锅炉房的煤堆里。',
    '点着煤之后，拉风箱——火要风才旺。',
  ],
};
