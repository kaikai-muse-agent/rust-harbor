// P06 · 灯塔对焦 — the beam reveals the first lock digit.
export const puzzle = {
  id: 'p06-focus',
  title: '灯塔对焦',
  motive: '灯亮了，但光散在雾里，照不到桥塔。',
  obstacle: '透镜角度不对，光束偏了。',
  clue: '芦婆婆说：”摇曲柄，光会自己找桥塔。”',
  solution: '摇动灯塔边的曲柄，把光束对准桥塔。',
  reward: '光束照亮桥塔上的数字——桥锁密码的第一位，记到线索板上。',
  hintTiers: [
    '灯塔里有个曲柄，管透镜的角度。',
    '摇曲柄的时候盯着桥塔的方向。',
    '点曲柄，摇三下，光束会自己找准。',
  ],
};
