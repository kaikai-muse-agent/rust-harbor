// 老茅 · 渡口守桥人 — the bridge keeper. He knew Axiu's father, and he
// holds the bridge-gate key until the gears and the winch are fixed.
export const npc = {
  id: 'lao-mao',
  name: '老茅',
  title: '渡口守桥人',
  coat: '#4a3a28',
  hat: 'cap',
  scene: 'bridge',
  x: 900,
  y: 540,
  greeting(state) {
    if (state.flags['met-mao']) return '老茅朝你点点头：”回来了，阿锈。桥还是老样子，卡着呢。”';
    return '老茅蹲在桥头，烟斗一明一灭：”哟，阿锈。你爸当年也是这么个点儿来修桥的。”';
  },
  topics(state) {
    const list = [
      {
        id: 'bridge-broken', label: '吊桥怎么了？',
        lines: [
          { who: '阿锈', text: '茅伯，吊桥到底卡哪儿了？' },
          { who: '老茅', text: '齿轮箱里少一对齿轮，绞盘轴也锈死了。两样都修好，桥才能放下来。' },
          { who: '阿锈', text: '图纸我看过了，一旧一新两枚齿轮——旧的在齿轮箱里，新得去铜牙那儿换。' },
          { who: '老茅', text: '对喽。绞盘记得上油，空手摇它，磨出火星也没用。' },
        ],
      },
      {
        id: 'father', label: '你认识我爸？',
        lines: [
          { who: '阿锈', text: '你刚才说我爸也这么修过桥？' },
          { who: '老茅', text: '何止修过。这桥上的每一颗铆钉，你爸都摸过。' },
          { who: '老茅', text: '他常说：修桥修的不是铁，是人心。桥通了，人心里就通了。' },
          { who: '阿锈', text: '……我记住了。' },
        ],
      },
      {
        id: 'fog', label: '雾什么时候散？',
        lines: [
          { who: '阿锈', text: '雾还有多久散？' },
          { who: '老茅', text: '三小时。雾一散，潮水就改道，渡船再想走就得等明天。' },
          { who: '老茅', text: '所以啊，丫头，咱们没多少时间磨蹭。' },
        ],
      },
      {
        id: 'key', label: '桥闸钥匙呢？',
        lines: [
          { who: '阿锈', text: '茅伯，桥闸钥匙在你那儿吧？' },
          { who: '老茅', text: '在我这儿。齿轮和绞盘都修好，我就给你——钥匙只交给能把桥修好的人。' },
          { who: '老茅', text: '这是你爸立的规矩，不是我立的。' },
        ],
      },
    ];
    if (state.solved['p03-gears'] && !state.solved['p04-winch']) {
      list.push({
        id: 'after-gears', label: '齿轮装好了，绞盘呢？',
        lines: [
          { who: '阿锈', text: '茅伯，齿轮组装进去了，咬合得严丝合缝。' },
          { who: '老茅', text: '听见了，桥身都轻轻震了一下。你爸当年装齿轮，也是这个动静。' },
          { who: '阿锈', text: '那绞盘呢？还卡着？' },
          { who: '老茅', text: '卡着呢。绞盘轴锈死了，机油壶再给它喂一口，摇起来就顺了。' },
        ],
      });
    }
    if (state.solved['p04-winch'] && !state.solved['p03-gears']) {
      list.push({
        id: 'after-winch', label: '绞盘转起来了，齿轮呢？',
        lines: [
          { who: '阿锈', text: '茅伯，绞盘转起来了，桥面都落下一截。' },
          { who: '老茅', text: '转得是不错。可齿轮箱还空着——没齿轮咬合，桥面落下来也收不回去。' },
          { who: '阿锈', text: '齿轮组我正在拼，一旧一新，马上就好。' },
        ],
      });
    }
    if (state.solved['p03-gears'] && state.solved['p04-winch'] && !state.flags['got-key']) {
      list.push({
        id: 'take-key', label: '（齿轮和绞盘都修好了）拿钥匙',
        lines: [
          { who: '老茅', text: '齿轮咬合得严丝合缝，绞盘转得比新的时候还顺。' },
          { who: '老茅', text: '拿去吧，桥闸钥匙。你爸要是看见，得乐一晚上。' },
          { who: '阿锈', text: '谢了，茅伯。等船走了，我请你喝酒。' },
        ],
        action: 'give-key',
      });
    }
    return list;
  },
};
