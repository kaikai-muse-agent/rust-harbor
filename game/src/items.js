// All 22 items. Every item has a "look" line, so examining anything teaches
// something; crafted items only exist after their recipe, never before.
export const ITEMS = {
  'oil-can': { name: '机油壶', glyph: '🛢️', look: '半壶机油，壶嘴还滴着。雾港的铁家伙没它都转不动。' },
  screwdriver: { name: '螺丝刀', glyph: '🪛', look: '一字螺丝刀，柄上刻着"阿锈"两个字，是你爸留下的。' },
  bulb: { name: '灯泡', glyph: '💡', look: '一只钨丝灯泡，完好无损。台灯正等着它。' },
  'rusty-gear': { name: '生锈齿轮', glyph: '⚙️', look: '从齿轮箱里抠出来的旧齿轮，锈得牙都咬不上了。先上油。' },
  'oiled-gear': { name: '润滑齿轮', glyph: '⚙️', look: '上了油的齿轮，转起来滑溜溜的，锈味也没了。' },
  'copper-gear': { name: '铜齿轮', glyph: '⚙️', look: '铜牙摊上的铜齿轮，齿口整齐，跟图纸上的尺寸一模一样。' },
  'gear-assembly': { name: '齿轮组', glyph: '⚙️', look: '一对咬合严丝合缝的齿轮组。装进齿轮箱，吊桥就能动了。' },
  lens: { name: '透镜', glyph: '🔍', look: '灯塔的大透镜，蒙着一层雾盐，擦干净才能聚光。' },
  rag: { name: '抹布', glyph: '🧣', look: '一块洗得发白的抹布，擦透镜正好。' },
  'clean-lens': { name: '干净透镜', glyph: '🔍', look: '擦得透亮的透镜，对着光能晃瞎眼。装回灯座就能聚光。' },
  'spare-bulb': { name: '备用灯泡', glyph: '💡', look: '铜牙压箱底的备用灯泡，灯塔灯座正缺这么一个。' },
  'dried-fish': { name: '鱼干', glyph: '🐟', look: '晒得硬邦邦的鱼干，铜牙拿它当零嘴，也当硬通货。' },
  coal: { name: '煤块', glyph: '⬛', look: '一块乌黑的煤，锅炉房的口粮。' },
  matches: { name: '火柴', glyph: '🔥', look: '一盒受潮的火柴，划得着，但得省着用。' },
  bellows: { name: '风箱', glyph: '🌬️', look: '老风箱，拉起来呼呼响，锅炉就靠它喘气。' },
  'fog-horn': { name: '雾号喇叭', glyph: '📯', look: '码头的雾号喇叭，铜皮的，线断了，喊不出声。' },
  wire: { name: '电线', glyph: '🔌', look: '一截包着布的电线，够把喇叭重新接上。' },
  'wired-horn': { name: '接线喇叭', glyph: '📯', look: '接好线的雾号喇叭，拧上去就能朝雾里喊话。' },
  rope: { name: '绳索', glyph: '🪢', look: '一盘结实的麻绳，系船、挂铃都靠它。' },
  'copper-bell': { name: '铜铃', glyph: '🔔', look: '一枚小铜铃，摇起来清脆，雾里能传很远。' },
  'fog-bell': { name: '雾铃', glyph: '🔔', look: '绳索系好的雾铃，挂上码头柱，雾夜里的船就找得到方向。' },
  'bridge-key': { name: '桥闸钥匙', glyph: '🗝️', look: '老茅给的桥闸钥匙，黄铜的，沉甸甸的——全港的信任都在这上头。' },
};

export const ITEM_COUNT = Object.keys(ITEMS).length;

// Item + item recipes. Each one is motivated by a story clue, never blind
// trial: the recipe only makes sense once you have seen the broken thing.
export const RECIPES = [
  { a: 'rusty-gear', b: 'oil-can', result: 'oiled-gear', message: '机油渗进锈缝，齿轮转起来了。', clue: '齿轮箱里那枚旧齿轮锈死了，得先上油。' },
  { a: 'oiled-gear', b: 'copper-gear', result: 'gear-assembly', message: '两枚齿轮咬合在一起，严丝合缝——齿轮组拼好了！', clue: '图纸上说：吊桥要一对齿轮，一旧一新。' },
  { a: 'lens', b: 'rag', result: 'clean-lens', message: '抹布一擦，透镜亮得能照见人影。', clue: '透镜蒙了雾盐，擦干净才能聚光。' },
  { a: 'fog-horn', b: 'wire', result: 'wired-horn', message: '电线接上，喇叭里传来一声轻响——通了。', clue: '喇叭的线断了，接上就能喊。' },
  { a: 'rope', b: 'copper-bell', result: 'fog-bell', message: '绳索穿过铜铃，雾铃做好了。', clue: '雾夜里船靠铃声找码头。' },
];

export function findRecipe(a, b) {
  return RECIPES.find((r) => (r.a === a && r.b === b) || (r.a === b && r.b === a)) || null;
}

// Characterful failure replies: never a bare "that doesn't work".
export const FAIL_LINES = [
  '阿锈试了试，摇摇头：”这俩凑一块儿，雾都替你尴尬。”',
  '”不行，”阿锈嘟囔，”这就跟拿鱼竿修灯塔一样，没谱。”',
  '东西互相看了一眼，决定谁也不理谁。',
  '阿锈比划了一下，又放下了：”这主意连雾都骗不过。”',
  '”要真是这么简单，”阿锈说，”老茅早修好了。”',
  '一声轻响，什么也没发生——除了阿锈叹了口气。',
  '阿锈挠挠头：”我修的是桥，不是魔术。”',
  '这组合让一旁的雾都凝固了一秒。',
  '”别闹，”阿锈把东西收好，”正经修桥呢。”',
  '试了，没成。阿锈在心里把这个主意划掉了。',
  '”嗯……不，”阿锈说，”这俩八字不合。”',
  '东西纹丝不动，仿佛在说：你再想想。',
  '阿锈咧咧嘴：”我爷爷修了四十年桥，也没这么修过。”',
  '一声闷响，然后是长久的沉默。',
  '”这办法，”阿锈认真地说，”只在梦里管用。”',
  '阿锈把东西分开：”它们俩互相看不上。”',
  '雾从窗缝飘进来，像是在摇头。',
  '”不行不行，”阿锈摆手，”桥听了都要笑出锈来。”',
  '阿锈试了三次，第三次比前两次更不行。',
  '”我倒是想，”阿锈说，”可物理不答应。”',
  '东西在她手里待了一会儿，又各回各位。',
  '阿锈叹了口气，把这个主意记在了"别再试"的清单上。',
  '阿锈把两样东西碰了碰，又分开：”它们俩一个说东，一个说西。”',
  '”这组合，”阿锈叹了口气，”我爸修了二十年桥，也没这么修过。”',
  '东西在她手里转了一圈，又老老实实回到了原位。',
  '阿锈眯起眼：”要这么修得通，雾港早没雾了。”',
  '”别急，”阿锈自言自语，”修桥得按图纸来，不能靠猜。”',
  '一声脆响，什么也没拼上——除了阿锈的耐心。',
  '阿锈摇摇头：”这两样凑一块儿，连老茅的烟斗都要灭了。”',
  '”嗯，不对，”阿锈说，”这就像拿鱼干当钥匙开桥锁。”',
  '阿锈试了试，又试了试，然后决定先去喝口水。',
  '东西互相瞪了一眼，谁也不肯先让步。',
  '”这主意，”阿锈认真地说，”雾听了都要散一会儿。”',
  '阿锈把东西放回原处：”还是按老法子，一步一步来。”',
  '”不行，”阿锈咧咧嘴，”这俩加起来，还不如半壶机油。”',
];

export const FAIL_COUNT = FAIL_LINES.length;
