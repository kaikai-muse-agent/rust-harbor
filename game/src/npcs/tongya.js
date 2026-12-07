// 铜牙 · 旧货商 — the market trader. He trades only in dried fish, and
// his stall sign hides the second digit of the bridge-lock code.
export const npc = {
  id: 'tongya',
  name: '铜牙',
  title: '旧货商',
  coat: '#6e3a2a',
  hat: 'beanie',
  scene: 'market',
  x: 640,
  y: 540,
  greeting(state) {
    if (state.flags['met-tongya']) return '铜牙咧嘴一笑，露出那颗铜牙：”阿锈，又来啦？鱼干带了吗？”';
    return '铜牙盘腿坐在摊子后头：”买还是换？先说好，我这儿不收钱，只收鱼干。”';
  },
  topics(state) {
    const list = [
      {
        id: 'trade', label: '换东西（鱼干换齿轮和灯泡）',
        lines: [
          { who: '阿锈', text: '铜牙，我要铜齿轮和备用灯泡。' },
          { who: '铜牙', text: '有鱼干就有货，没鱼干免谈——这是规矩。' },
          { who: '阿锈', text: '鱼干我带来了，码头晒的那种，硬邦邦的。' },
          { who: '铜牙', text: '成色不错！齿轮归你，灯泡也归你。拿去修你的桥吧，阿锈。' },
        ],
        action: 'trade',
        requiresItem: 'dried-fish',
      },
      {
        id: 'gear-from', label: '铜齿轮哪来的？',
        lines: [
          { who: '阿锈', text: '这铜齿轮哪来的？齿口这么整齐。' },
          { who: '铜牙', text: '一艘沉船上捞的。船沉了，齿轮没沉——好东西命硬。' },
          { who: '铜牙', text: '跟你图纸上的尺寸一模一样，我早量过了。' },
        ],
      },
      {
        id: 'sign', label: '你招牌上的数字是？',
        lines: [
          { who: '阿锈', text: '铜牙，你招牌上那个数字是什么意思？' },
          { who: '铜牙', text: '哦，那个啊。我开张那年的年份尾数——图个吉利。' },
          { who: '铜牙', text: '不过你爸说过，那数字也是桥锁密码的一位。至于是第几位，你自己琢磨。' },
          { who: '阿锈', text: '……我记下了。' },
        ],
      },
      {
        id: 'fish', label: '为什么只收鱼干？',
        lines: [
          { who: '阿锈', text: '为什么你只收鱼干，不收钱？' },
          { who: '铜牙', text: '钱会贬值，鱼干不会——饿的时候，鱼干就是钱。' },
          { who: '铜牙', text: '再说了，雾港的鱼干，全港都认。' },
        ],
      },
    ];
    if (state.solved['p07-trade']) {
      list.push({
        id: 'after-trade', label: '上回换的东西好用。',
        lines: [
          { who: '阿锈', text: '铜牙，齿轮和灯泡都好用，桥和灯塔有着落了。' },
          { who: '铜牙', text: '鱼干的成色我认，货的成色你认——这笔买卖，两边都不亏。' },
          { who: '阿锈', text: '下回我还拿鱼干来换。' },
          { who: '铜牙', text: '下回涨价。开玩笑的——老主顾，永远一个价。' },
        ],
      });
    }
    if (state.solved['p10-fogbell']) {
      list.push({
        id: 'bell-sold', label: '那枚铜铃挂上码头了。',
        lines: [
          { who: '阿锈', text: '铜牙，你卖我的那枚铜铃，挂上码头了，雾里传得老远。' },
          { who: '铜牙', text: '那铃是我从一艘旧船上拆的，音色正。挂出去，总比躺摊上强。' },
          { who: '阿锈', text: '小满在船上都听见了，说像有人在雾里敲门。' },
        ],
      });
    }
    return list;
  },
};
