// 芦婆婆 · 灯塔守夜人 — she has kept the light for forty years and knows
// the beam hides the first digit of the bridge-lock code.
export const npc = {
  id: 'granny-lu',
  name: '芦婆婆',
  title: '灯塔守夜人',
  coat: '#5a3a6e',
  hat: 'shawl',
  scene: 'lighthouse',
  x: 300,
  y: 560,
  greeting(state) {
    if (state.flags['met-lu']) return '芦婆婆眯着眼笑：”小阿锈，灯塔的灯可全指望你了。”';
    return '芦婆婆裹着披肩站在塔门边：”灯塔灭了三天了，雾里的船都快忘了回家的路。”';
  },
  topics(state) {
    return [
      {
        id: 'light', label: '灯塔的灯怎么灭的？',
        lines: [
          { who: '阿锈', text: '婆婆，灯怎么灭的？' },
          { who: '芦婆婆', text: '灯泡烧了，透镜又蒙了雾盐。两样毛病凑一块儿，神仙也点不亮。' },
          { who: '芦婆婆', text: '灯泡得找铜牙换，透镜你自己擦——抹布在你修理铺的架子上。' },
        ],
      },
      {
        id: 'beam', label: '光束能照到桥塔？',
        lines: [
          { who: '阿锈', text: '灯亮了以后，光能照到桥塔吗？' },
          { who: '芦婆婆', text: '能。把透镜摇正了，光束会自己找桥塔。' },
          { who: '芦婆婆', text: '你爸当年在桥塔上刻了个数字，说是留给修桥的人的。光一照，你就看见了。' },
          { who: '阿锈', text: '数字……是桥锁密码的第一位，对吧？' },
          { who: '芦婆婆', text: '聪明。剩下的两位，一个在市场招牌上，一个在锅炉表盘上。' },
        ],
      },
      {
        id: 'years', label: '你守了多久？',
        lines: [
          { who: '阿锈', text: '婆婆，你守这灯塔多少年了？' },
          { who: '芦婆婆', text: '四十年。灯亮的时候，整个雾港都是暖的。' },
          { who: '芦婆婆', text: '你小时候还爬上来过，偷吃我放在窗台上的糖。' },
          { who: '阿锈', text: '……那糖现在还有吗？' },
          { who: '芦婆婆', text: '修好灯再说，馋丫头。' },
        ],
      },
    ];
  },
};
