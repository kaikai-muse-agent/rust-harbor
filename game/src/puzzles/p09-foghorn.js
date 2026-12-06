// P09 · 修好雾号 — wire the horn, then sound it so the ferry answers.
export const puzzle = {
  id: 'p09-foghorn',
  title: '修好雾号',
  motive: '雾太浓，渡船听不见码头，码头也听不见渡船。',
  obstacle: '雾号喇叭的线断了，喊不出声。',
  clue: '电线在锅炉房的架子上；接好线，把喇叭拧回雾号座。',
  solution: '雾号喇叭＋电线 → 接线喇叭；接线喇叭装上雾号座，再拉响它。',
  reward: '雾号响彻雾港，渡船回了一声长鸣——船还在，人在等。',
  hintTiers: [
    '喇叭在码头，线在锅炉房——先把两样都拿到手。',
    '物品栏里把喇叭和电线拖到一起。',
    '接好的喇叭装上码头的雾号座，再点一下拉响。',
  ],
};
