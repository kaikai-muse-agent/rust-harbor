// P11 · 桥锁密码 — clue-board deduction: three digits from three scenes.
export const puzzle = {
  id: 'p11-lockcode',
  title: '桥锁密码',
  motive: '吊桥的铁锁上了三位密码，没它桥放不下来。',
  obstacle: '密码没人记得，只散在三个地方：光束、招牌、表盘。',
  clue: '第一位在灯塔光束照亮的桥塔上；第二位在市场招牌的幌子上；第三位在锅炉烧旺后的压力表上。',
  solution: '在桥锁上输入三位密码（线索板上钉着三条线索）。',
  reward: '铁锁弹开，吊桥的最后一道关卡解除。',
  hintTiers: [
    '三位数字，三个地方：灯塔、市场、锅炉房。',
    '先办三件事：灯塔对焦、看市场招牌、把锅炉烧旺。',
    '线索板上钉着三条线索，照着输进桥锁。',
  ],
};
