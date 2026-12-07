// 阿炭 · 锅炉工 — he minds the ferry's boiler and reads the pressure
// gauge that hides the third digit of the bridge-lock code.
export const npc = {
  id: 'atan',
  name: '阿炭',
  title: '锅炉工',
  coat: '#3a3a3a',
  hat: 'bandana',
  scene: 'boiler',
  x: 900,
  y: 560,
  greeting(state) {
    if (state.flags['met-atan']) return '阿炭擦了擦脸上的煤灰：”阿锈，锅炉就等你的火了。”';
    return '阿炭蹲在锅炉边，满脸煤灰：”锅炉凉透了，没火，没汽，船就是一堆铁。”';
  },
  topics(state) {
    const list = [
      {
        id: 'how-to-light', label: '锅炉怎么点？',
        lines: [
          { who: '阿锈', text: '锅炉怎么点？' },
          { who: '阿炭', text: '先拿火柴点煤块，再拉风箱送风。火要风才旺，风要匀才稳。' },
          { who: '阿炭', text: '火柴在市场摊位上，煤堆就在你脚边，风箱挂墙上——都齐了再动手。' },
        ],
      },
      {
        id: 'gauge', label: '压力表上的数字？',
        lines: [
          { who: '阿锈', text: '压力表上的数字是什么意思？' },
          { who: '阿炭', text: '锅炉烧旺了，指针会停在一个数上——那是你爸当年记下的安全压。' },
          { who: '阿炭', text: '他说那数字也是桥锁密码的一位。烧旺了你自己看。' },
        ],
      },
      {
        id: 'coal', label: '煤够吗？',
        lines: [
          { who: '阿锈', text: '煤够烧到开船吗？' },
          { who: '阿炭', text: '够。这一堆煤，烧到雾散都烧不完。' },
          { who: '阿炭', text: '就怕火点不着——火柴受了潮，你划的时候手稳一点。' },
        ],
      },
    ];
    if (state.flags['coal-in'] && !state.flags['coal-lit']) {
      list.push({
        id: 'coal-ready', label: '煤放进去了，等火柴。',
        lines: [
          { who: '阿锈', text: '阿炭，煤放进锅炉了，就等火柴了。' },
          { who: '阿炭', text: '煤是好煤，干透了。你划火柴的时候手稳一点，别让风给吹了。' },
          { who: '阿锈', text: '点着了我就拉风箱，火要风才旺，对吧？' },
        ],
      });
    }
    if (state.solved['p08-boiler']) {
      list.push({
        id: 'after-boiler', label: '锅炉烧旺了！',
        lines: [
          { who: '阿锈', text: '阿炭，锅炉烧旺了，蒸汽顶得压力表直转！' },
          { who: '阿炭', text: '听这动静，船有劲了。表盘上的数字你看见了吧？那是你爸记的安全压。' },
          { who: '阿锈', text: '看见了——桥锁密码的第三位，我记下了。' },
        ],
      });
    }
    return list;
  },
};
