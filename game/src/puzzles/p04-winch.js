// P04 · 绞盘上油 — a one-step use that teaches item-on-scene.
export const puzzle = {
  id: 'p04-winch',
  title: '绞盘上油',
  motive: '吊桥的绞盘转不动，桥面放不下来。',
  obstacle: '绞盘轴锈住了，空手摇它只会磨出火星。',
  clue: '机油壶还没用完，绞盘轴正等着它。',
  solution: '机油壶用在绞盘上。',
  reward: '绞盘转动，桥面落下一截；老茅交出桥闸钥匙的线索。',
  hintTiers: [
    '绞盘在吊桥边上，轴上全是锈。',
    '机油壶能对付一切锈住的东西。',
    '选中机油壶，再点绞盘。',
  ],
};
