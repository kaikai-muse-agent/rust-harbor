// P02 · 撬开工具箱 — tutorial: teaches USE an item on a hotspot.
export const puzzle = {
  id: 'p02-toolbox',
  title: '撬开工具箱',
  motive: '工具箱里装着全套家当，灯泡和螺丝刀都在里面。',
  obstacle: '箱盖锈死了，硬掰掰不动。',
  clue: '工作台上放着半壶机油，雾港的铁家伙没它都转不动。',
  solution: '机油壶用在工具箱上，再打开它。',
  reward: '拿到灯泡与螺丝刀。',
  hintTiers: [
    '箱盖是锈住的，不是锁住的——想想什么能对付锈。',
    '工作台上的机油壶就是干这个的。',
    '选中机油壶，再点工具箱。',
  ],
};
