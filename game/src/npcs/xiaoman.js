// 小满 · 雾中旅人 — a kid waiting on the ferry. She hears the fog bell
// from the deck, and she is the last voice before the finale.
export const npc = {
  id: 'xiaoman',
  name: '小满',
  title: '雾中旅人',
  coat: '#2a5a6e',
  hat: 'none',
  scene: 'ferry',
  x: 880,
  y: 540,
  greeting(state) {
    if (state.flags['met-xiaoman']) return '小满晃着腿：”阿锈姐姐，船什么时候开呀？”';
    return '小满坐在船舷上，晃着腿：”你是来修船的吗？我等这班船等了三天了。”';
  },
  topics(state) {
    const list = [
      {
        id: 'waiting', label: '你在等什么？',
        lines: [
          { who: '阿锈', text: '小满，你在等什么？' },
          { who: '小满', text: '等船开。我奶奶在对岸，答应我雾散之前给我做鱼汤。' },
          { who: '小满', text: '雾要是今天不散，鱼汤就凉啦。' },
          { who: '阿锈', text: '放心，姐姐今天一定让船开走。' },
        ],
      },
      {
        id: 'bell', label: '你听见雾铃了吗？',
        lines: [
          { who: '阿锈', text: '码头的雾铃，你听见了吗？' },
          { who: '小满', text: '听见啦！叮叮当当的，雾里传得可远了。' },
          { who: '小满', text: '船长说，有铃声的地方就有码头，就不会迷路。' },
        ],
      },
      {
        id: 'scared', label: '你怕不怕？',
        lines: [
          { who: '阿锈', text: '一个人在船上，你怕不怕？' },
          { who: '小满', text: '不怕。雾里虽然什么都看不见，但我知道船会开的。' },
          { who: '小满', text: '因为你来了呀，阿锈姐姐。' },
          { who: '阿锈', text: '……等船开了，我请你吃糖。' },
        ],
      },
      {
        id: 'finale', label: '准备好了吗？',
        lines: [
          { who: '阿锈', text: '小满，准备好了吗？桥闸一开，船就走了。' },
          { who: '小满', text: '准备好啦！拉闸、鸣笛、转舵——我都背下来了！' },
          { who: '小满', text: '阿锈姐姐，你是最棒的修理工！' },
        ],
      },
    ];
    if (state.solved['p09-foghorn']) {
      list.push({
        id: 'after-horn', label: '刚才的雾号听见了吗？',
        lines: [
          { who: '阿锈', text: '小满，刚才的雾号你听见了吗？' },
          { who: '小满', text: '听见啦！呜——好大一声，渡船都回了一声长鸣！' },
          { who: '阿锈', text: '那是我们在喊：雾港的船要回家了。' },
        ],
      });
    }
    if (state.solved['p10-fogbell']) {
      list.push({
        id: 'after-bell', label: '码头的雾铃挂好了。',
        lines: [
          { who: '阿锈', text: '小满，码头的雾铃挂好了，你听见了吗？' },
          { who: '小满', text: '听见啦，叮叮当当的，雾里传得可远了！' },
          { who: '小满', text: '以后船在雾里迷路，跟着铃声就能找到码头了，对吧？' },
        ],
      });
    }
    return list;
  },
};
