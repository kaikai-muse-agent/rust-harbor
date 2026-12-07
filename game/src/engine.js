// The engine: verb coin, walk-then-use, inventory drag-and-drop combining,
// overlays (map / clue board / lock code / ending), staging and self-test.
// One rule everywhere: click → the hero walks over → the action runs at once.
import { createState, hasItem, addItem, removeItem, solvePuzzle, addClue, setFlag, solvedCount, remembers } from './state.js';
import { ITEMS, RECIPES, findRecipe, FAIL_LINES } from './items.js';
import { SCENES, sceneById } from './scenes/index.js';
import { PUZZLES } from './puzzles/index.js';
import { openDialogue, closeDialogue, askTopicById, dialogueOpen } from './dialogue.js';
import { nextHint, objectiveText } from './hints.js';
import { CLUES, LOCK_CODE, clueList, chainRows } from './clueboard.js';
import { mapNodes } from './map.js';
import { draw, hotspotAt, visibleHotspots } from './render.js';
import { verbLabel, nextVerb } from './feel/cursor.js';
import { sfx, setMuted, isMuted } from './feel/audio.js';
import { burst, floatText } from './feel/particles.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const state = createState();
let hover = null;
let frame = 0;
let pendingAction = null;
let instant = false;

const el = (id) => document.getElementById(id);

const api = {
  state,
  say(msg) { toast(msg); },
  take(itemId) {
    addItem(state, itemId);
    sfx.pickup();
    burst(state.player.x, state.player.y - 60, '#ffcf6e');
    floatText(state.player.x - 40, state.player.y - 90, `+ ${ITEMS[itemId].name}`);
    refreshUI();
  },
  give(itemId) { addItem(state, itemId); refreshUI(); },
  removeItem(itemId) { removeItem(state, itemId); refreshUI(); },
  solve(id) {
    if (solvePuzzle(state, id)) {
      sfx.unlock();
      burst(state.player.x, state.player.y - 60, '#8fd694', 22);
      const p = PUZZLES.find((x) => x.id === id);
      if (p) toast(`✓ 解开：${p.title} —— ${p.reward}`);
      refreshUI();
    }
  },
  addClue(id) { addClue(state, id); refreshUI(); },
  openDialogue(npcId) { openDialogue(npcId, api); },
  openOverlay(kind, data) { openOverlay(kind, data); },
  travel(sceneId) { travel(sceneId); },
};

function toast(msg, ms = 4200) {
  if (!msg) return;
  const t = el('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), ms);
}

function refreshUI() {
  el('obj-text').textContent = objectiveText(state);
  el('scene-name').textContent = sceneById(state.scene).name;
  renderInventory();
  const sel = el('selected-item');
  if (state.selectedItem) {
    sel.textContent = `已选：${ITEMS[state.selectedItem].name} · 再点场景使用，或点另一物品组合`;
    sel.classList.add('has');
  } else {
    sel.textContent = '未选物品 · 点物品栏选中，再点场景使用';
    sel.classList.remove('has');
  }
  for (const v of ['look', 'use', 'talk']) {
    el(`verb-${v}`).classList.toggle('active', state.verb === v);
  }
}

function renderInventory() {
  const box = el('inv-slots');
  box.innerHTML = '';
  if (state.inventory.length === 0) {
    const d = document.createElement('div');
    d.className = 'inv-empty';
    d.textContent = '空空如也——先在修理铺里找找东西。';
    box.appendChild(d);
    return;
  }
  for (const id of state.inventory) {
    const item = ITEMS[id];
    const slot = document.createElement('div');
    slot.className = 'inv-slot' + (state.selectedItem === id ? ' selected' : '');
    slot.draggable = true;
    slot.dataset.item = id;
    slot.innerHTML = `<div class="glyph">${item.glyph}</div><div class="iname">${item.name}</div>`;
    slot.title = item.look;
    slot.addEventListener('click', () => {
      if (state.selectedItem && state.selectedItem !== id) {
        openCombinePreview(state.selectedItem, id);
        return;
      }
      state.selectedItem = state.selectedItem === id ? null : id;
      sfx.click();
      refreshUI();
    });
    slot.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', id);
    });
    slot.addEventListener('dragover', (e) => e.preventDefault());
    slot.addEventListener('drop', (e) => {
      e.preventDefault();
      const other = e.dataTransfer.getData('text/plain');
      if (other && other !== id) openCombinePreview(other, id);
    });
    box.appendChild(slot);
  }
}

function failLine() {
  const i = (state.failIndex || 0) % FAIL_LINES.length;
  state.failIndex = (state.failIndex || 0) + 1;
  sfx.fail();
  toast(FAIL_LINES[i]);
}

function lookText(h) {
  return typeof h.look === 'function' ? h.look(state) : (h.look || h.label);
}

function executeHotspot(h, verb, itemId) {
  if (verb === 'look') {
    sfx.click();
    toast(lookText(h));
    return;
  }
  if (verb === 'talk') {
    if (h.talk) { openDialogue(h.talk, api); return; }
    toast('没什么可说的，先看看它吧。');
    return;
  }
  // verb === 'use'
  if (itemId) {
    if (h.useItem) {
      const handled = h.useItem(api, itemId);
      if (handled) { state.selectedItem = null; refreshUI(); return; }
    }
    failLine();
    state.selectedItem = null;
    refreshUI();
    return;
  }
  if (h.take && !hasItem(state, h.take)) {
    api.take(h.take);
    toast(`拿到${ITEMS[h.take].name}。`);
    return;
  }
  if (h.use) {
    const msg = h.use(api);
    if (msg) toast(msg);
    refreshUI();
    return;
  }
  if (h.talk) { openDialogue(h.talk, api); return; }
  toast(lookText(h));
}

function clickHotspot(h, verb, itemId) {
  if (instant) {
    state.player.x = Math.max(40, Math.min(1240, h.x + h.w / 2));
    executeHotspot(h, verb, itemId);
    return;
  }
  pendingAction = { h, verb, itemId };
  state.player.targetX = Math.max(40, Math.min(1240, h.x + h.w / 2));
  state.player.walking = true;
}

function travel(sceneId) {
  const s = sceneById(sceneId);
  if (!s) return;
  closeDialogue();
  closeOverlay();
  state.scene = sceneId;
  state.player.x = 640;
  state.player.targetX = null;
  state.player.walking = false;
  pendingAction = null;
  sfx.click();
  refreshUI();
}

function combineItems(a, b) {
  const r = findRecipe(a, b);
  if (!r) { failLine(); return false; }
  removeItem(state, a);
  removeItem(state, b);
  addItem(state, r.result);
  state.selectedItem = null;
  sfx.combine();
  burst(state.player.x, state.player.y - 60, '#ffcf6e', 22);
  floatText(state.player.x - 60, state.player.y - 90, `合成：${ITEMS[r.result].name}！`);
  toast(`${r.message}（${r.clue}）`);
  refreshUI();
  return true;
}

function openCombinePreview(a, b) {
  const r = findRecipe(a, b);
  const card = el('overlay-card');
  if (!r) {
    card.innerHTML = `<h2>组合</h2><p>${ITEMS[a].glyph} ${ITEMS[a].name} ＋ ${ITEMS[b].glyph} ${ITEMS[b].name}</p><p>${FAIL_LINES[(state.failIndex || 0) % FAIL_LINES.length]}</p><button type="button" id="ov-close">知道了</button>`;
    el('overlay').classList.remove('hidden');
    el('ov-close').addEventListener('click', closeOverlay);
    sfx.fail();
    return;
  }
  card.innerHTML = `<h2>组合</h2><p style="font-size:22px">${ITEMS[a].glyph} ${ITEMS[a].name} ＋ ${ITEMS[b].glyph} ${ITEMS[b].name} → ${ITEMS[r.result].glyph} ${ITEMS[r.result].name}</p><p>${r.clue}</p><p>合成后得到：<b>${ITEMS[r.result].name}</b>——${ITEMS[r.result].look}</p><button type="button" class="primary" id="ov-combine">合成！</button><button type="button" id="ov-close">再想想</button>`;
  el('overlay').classList.remove('hidden');
  el('ov-combine').addEventListener('click', () => { closeOverlay(); combineItems(a, b); });
  el('ov-close').addEventListener('click', closeOverlay);
  sfx.click();
}

function openOverlay(kind, data) {
  const card = el('overlay-card');
  const ov = el('overlay');
  if (kind === 'map') {
    const nodes = mapNodes(state);
    const solved = PUZZLES.map((p) => `<li class="${state.solved[p.id] ? 'done' : 'todo'}">${state.solved[p.id] ? '✓' : '·'} ${p.title}</li>`).join('');
    card.innerHTML = `<h2>雾港地图</h2><p>七个地方，随时可去——卡住一处，就换一处。</p><div class="map-grid">${nodes.map((n) => `<div class="map-node${n.current ? ' current' : ''}" data-scene="${n.id}"><div class="mn-name">${n.name}${n.current ? '（你在这里）' : ''}</div><div class="mn-desc">${n.desc}</div></div>`).join('')}</div><h2>解谜清单 ${solvedCount(state)}/12</h2><ul class="check-list">${solved}</ul><button type="button" id="ov-close">关上地图</button>`;
    ov.classList.remove('hidden');
    card.querySelectorAll('.map-node').forEach((n) => n.addEventListener('click', () => travel(n.dataset.scene)));
    el('ov-close').addEventListener('click', closeOverlay);
  } else if (kind === 'clues') {
    const clues = clueList(state);
    const rows = chainRows(state);
    card.innerHTML = `<h2>📌 线索板 · CLUE BOARD</h2><p>找到的证据都钉在这里。桥锁密码的三位数字，各在一处：灯塔的光、市场的招牌、锅炉的表盘。</p><div class="clue-grid">${clues.length ? clues.map((c) => `<div class="clue-card"><div class="clue-title">${c.title}</div><div class="clue-text">${c.text}</div></div>`).join('') : '<p>板子上还是空的——先去修好台灯，照亮图纸。</p>'}</div><h2>十二谜题链 · 已解 ${solvedCount(state)}/12</h2><p>修桥的路全钉在这张表上：每题一行，线索 → 动作 → 回报；解开一行，绿一行。</p><div class="chain-list">${rows.map((r) => `<div class="chain-row${r.solved ? ' done' : ''}"><div class="chain-no">${r.no}</div><div class="chain-body"><div class="chain-title">${r.solved ? '✓' : '○'} ${r.title}</div><div class="chain-flow">${r.clue} → ${r.action} → ${r.payoff}</div></div><div class="chain-state">${r.solved ? '已解' : '待解'}</div></div>`).join('')}</div><p>桥锁密码：${state.flags['digit1-known'] ? '4' : '?'} ${state.flags['digit2-known'] ? '7' : '?'} ${state.flags['digit3-known'] ? '2' : '?'}</p><button type="button" id="ov-close">关上线索板</button>`;
    ov.classList.remove('hidden');
    el('ov-close').addEventListener('click', closeOverlay);
  } else if (kind === 'lockcode') {
    card.innerHTML = `<h2>桥锁 · 三位密码</h2><p>铁锁上的密码盘。线索板上钉着三条线索：灯塔的光、市场的招牌、锅炉的表盘。</p><div class="code-row"><input id="code-0" maxlength="1" inputmode="numeric"><input id="code-1" maxlength="1" inputmode="numeric"><input id="code-2" maxlength="1" inputmode="numeric"><button type="button" class="primary" id="ov-unlock">开锁</button></div><p id="lock-msg"></p><button type="button" id="ov-close">先不开了</button>`;
    ov.classList.remove('hidden');
    el('ov-unlock').addEventListener('click', () => {
      const digits = [0, 1, 2].map((i) => el(`code-${i}`).value.trim());
      if (digits.join('') === LOCK_CODE.join('')) {
        closeOverlay();
        solvePuzzle(state, 'p11-lockcode');
        sfx.unlock();
        toast('铁锁"咔哒"弹开！吊桥最后一道关卡解除了——去渡船上，拉闸、鸣笛、转舵！');
        refreshUI();
      } else {
        el('lock-msg').textContent = '不对。密码盘纹丝不动——再去线索板上对对三条线索。';
        sfx.fail();
      }
    });
    el('ov-close').addEventListener('click', closeOverlay);
  } else if (kind === 'ending') {
    const mins = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
    const solved = PUZZLES.map((p) => `<li class="done">✓ ${p.title}</li>`).join('');
    card.innerHTML = `<h2>雾散了 —— 渡船离港</h2><p>桥闸开了，汽笛响了，船舵转了。渡船载着全港的人，穿过雾，往对岸去了。小满在船头朝你挥手，喊得整条港都听得见：”阿锈姐姐是最棒的修理工！”</p><p>老茅在桥头点了烟，芦婆婆的灯塔还亮着，铜牙数着鱼干，阿炭擦着煤灰——雾港的这一天，是你修好的。</p><ul class="check-list">${solved}</ul><p>用时约 ${mins} 分钟 · 提示用了 ${state.hintsUsed} 次 · 解开 ${solvedCount(state)}/12 个谜题</p><button type="button" class="primary" id="ov-again">再修一次</button>`;
    ov.classList.remove('hidden');
    el('ov-again').addEventListener('click', () => window.location.reload());
  } else if (kind === 'combine') {
    openCombinePreview(data.a, data.b);
    return;
  }
  sfx.click();
}

function closeOverlay() {
  el('overlay').classList.add('hidden');
}

// ---- input ----
function canvasPos(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (1280 / r.width), y: (e.clientY - r.top) * (720 / r.height) };
}

canvas.addEventListener('mousemove', (e) => {
  const p = canvasPos(e);
  const scene = sceneById(state.scene);
  hover = hotspotAt(state, scene, p.x, p.y);
  const tip = el('cursor-tip');
  if (hover) {
    const itemName = state.selectedItem ? ITEMS[state.selectedItem].name : null;
    tip.textContent = itemName ? `用 ${itemName} → ${hover.label}` : verbLabel(state.verb, hover.label);
    tip.style.left = `${e.clientX - canvas.getBoundingClientRect().left}px`;
    tip.style.top = `${e.clientY - canvas.getBoundingClientRect().top}px`;
    tip.classList.remove('hidden');
  } else {
    tip.classList.add('hidden');
  }
});

canvas.addEventListener('click', (e) => {
  if (dialogueOpen() || !el('overlay').classList.contains('hidden')) return;
  const p = canvasPos(e);
  const scene = sceneById(state.scene);
  const h = hotspotAt(state, scene, p.x, p.y);
  if (h) {
    clickHotspot(h, state.verb, state.selectedItem);
  } else {
    pendingAction = null;
    state.player.targetX = Math.max(40, Math.min(1240, p.x));
    state.player.walking = true;
  }
});

canvas.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  state.verb = nextVerb(state.verb);
  refreshUI();
});

canvas.addEventListener('dragover', (e) => e.preventDefault());
canvas.addEventListener('drop', (e) => {
  e.preventDefault();
  const itemId = e.dataTransfer.getData('text/plain');
  if (!itemId) return;
  const p = canvasPos(e);
  const scene = sceneById(state.scene);
  const h = hotspotAt(state, scene, p.x, p.y);
  if (h) {
    state.selectedItem = itemId;
    clickHotspot(h, 'use', itemId);
  }
});

for (const v of ['look', 'use', 'talk']) {
  el(`verb-${v}`).addEventListener('click', () => { state.verb = v; sfx.click(); refreshUI(); });
}
el('btn-map').addEventListener('click', () => openOverlay('map'));
el('btn-clues').addEventListener('click', () => openOverlay('clues'));
el('btn-hint').addEventListener('click', () => toast(nextHint(state), 5200));
el('btn-hotspots').addEventListener('click', () => {
  state.showHotspots = !state.showHotspots;
  el('btn-hotspots').classList.toggle('on', state.showHotspots);
  refreshUI();
});
el('btn-sound').addEventListener('click', () => {
  setMuted(!isMuted());
  el('btn-sound').textContent = isMuted() ? '🔇 音效' : '🔊 音效';
});
el('dlg-close').addEventListener('click', closeDialogue);

document.addEventListener('keydown', (e) => {
  if (e.key === 'h' || e.key === 'H') el('btn-hotspots').click();
  if (e.key === 'm' || e.key === 'M') openOverlay('map');
  if (e.key === 'Escape') { closeOverlay(); closeDialogue(); }
  if (e.key === '1') { state.verb = 'look'; refreshUI(); }
  if (e.key === '2') { state.verb = 'use'; refreshUI(); }
  if (e.key === '3') { state.verb = 'talk'; refreshUI(); }
});

window.addEventListener('error', (e) => { el('err').textContent = String(e.message || e.error); });
window.addEventListener('unhandledrejection', (e) => { el('err').textContent = String(e.reason); });

// ---- main loop ----
function tick() {
  frame += 1;
  if (state.player.walking && state.player.targetX !== null) {
    const dx = state.player.targetX - state.player.x;
    const step = 7;
    if (Math.abs(dx) <= step) {
      state.player.x = state.player.targetX;
      state.player.walking = false;
      state.player.targetX = null;
      if (pendingAction) {
        const a = pendingAction;
        pendingAction = null;
        executeHotspot(a.h, a.verb, a.itemId);
      }
    } else {
      state.player.x += Math.sign(dx) * step;
      if (frame % 18 === 0) sfx.step();
    }
  }
  draw(ctx, state, sceneById(state.scene), hover, frame);
  requestAnimationFrame(tick);
}

// ---- staging for screenshots (?shot=) ----
function stageShot(name) {
  instant = true;
  state.inventory = ['oil-can', 'rusty-gear', 'copper-gear', 'screwdriver', 'bulb'];
  state.solved = { 'p02-toolbox': true, 'p01-lamp': true };
  state.clues = ['gear-diagram'];
  state.flags = { 'met-mao': true };
  state.showHotspots = true;
  el('btn-hotspots').classList.add('on');
  if (name === 'cover') {
    state.scene = 'bridge';
    state.player.x = 430;
    state.player.walking = true;
    state.player.targetX = 300;
    state.selectedItem = 'oil-can';
    hover = { id: 'winch' };
    state.coverBubble = { name: '老茅 · 渡口守桥人', text: '”齿轮箱里少一对齿轮，绞盘轴也锈死了。两样都修好，桥才能放下来。”' };
  } else if (name === 'combine') {
    state.scene = 'workshop';
    state.player.x = 640;
    openCombinePreview('rusty-gear', 'oil-can');
  } else if (name === 'dialogue') {
    state.scene = 'lighthouse';
    state.player.x = 500;
    openDialogue('granny-lu', api);
  } else if (name === 'map') {
    state.scene = 'workshop';
    state.player.x = 640;
    openOverlay('map');
  }
  refreshUI();
}

// ---- self-test: full playthrough (?autotest=1) ----
function testClick(id, verb = 'use', itemId = null) {
  const scene = sceneById(state.scene);
  const h = scene.hotspots(state).find((x) => x.id === id);
  if (!h) throw new Error(`hotspot ${id} not in scene ${state.scene}`);
  state.selectedItem = itemId;
  clickHotspot(h, verb, itemId);
  state.selectedItem = null;
}

function runAutotest() {
  instant = true;
  const log = [];
  const check = (cond, msg) => { if (!cond) throw new Error(`CHECK FAILED: ${msg}`); log.push(`ok ${msg}`); };
  try {
    travel('workshop');
    testClick('oil', 'use'); check(hasItem(state, 'oil-can'), 'take oil-can');
    testClick('rag', 'use'); check(hasItem(state, 'rag'), 'take rag');
    testClick('toolbox', 'use', 'oil-can'); check(state.solved['p02-toolbox'], 'p02 toolbox');
    check(hasItem(state, 'bulb') && hasItem(state, 'screwdriver'), 'toolbox gives bulb+screwdriver');
    testClick('lamp', 'use', 'bulb'); check(state.solved['p01-lamp'], 'p01 lamp');
    travel('bridge');
    testClick('gearbox', 'use'); check(hasItem(state, 'rusty-gear'), 'take rusty-gear');
    check(combineItems('rusty-gear', 'oil-can'), 'combine rusty+oil');
    check(hasItem(state, 'oiled-gear'), 'oiled-gear crafted');
    travel('pier');
    testClick('fishbarrel', 'use'); check(hasItem(state, 'dried-fish'), 'take dried-fish');
    testClick('coil', 'use'); check(hasItem(state, 'rope'), 'take rope');
    testClick('horn', 'use'); check(hasItem(state, 'fog-horn'), 'take fog-horn');
    travel('market');
    askTopicById('tongya', 'trade', api); check(state.solved['p07-trade'], 'p07 trade');
    check(hasItem(state, 'copper-gear') && hasItem(state, 'spare-bulb'), 'trade gives copper-gear+spare-bulb');
    askTopicById('tongya', 'after-trade', api); check(remembers(state, 'tongya', 'after-trade'), 'tongya remembers the trade');
    testClick('sign', 'use'); check(state.flags['digit2-known'], 'digit2 from sign');
    testClick('matches', 'use'); check(hasItem(state, 'matches'), 'take matches');
    testClick('bell', 'use'); check(hasItem(state, 'copper-bell'), 'take copper-bell');
    check(combineItems('oiled-gear', 'copper-gear'), 'combine gears');
    travel('bridge');
    testClick('gearbox', 'use', 'gear-assembly'); check(state.solved['p03-gears'], 'p03 gears');
    askTopicById('lao-mao', 'after-gears', api); check(remembers(state, 'lao-mao', 'after-gears'), 'lao-mao remembers gears fixed, winch still stuck');
    testClick('winch', 'use', 'oil-can'); check(state.solved['p04-winch'], 'p04 winch');
    askTopicById('lao-mao', 'take-key', api); check(hasItem(state, 'bridge-key'), 'bridge-key from Lao Mao');
    travel('lighthouse');
    testClick('lens', 'use'); check(hasItem(state, 'lens'), 'take lens');
    check(combineItems('lens', 'rag'), 'combine lens+rag');
    testClick('socket', 'use', 'spare-bulb'); check(state.flags['bulb-in'], 'bulb in socket');
    testClick('socket', 'use', 'clean-lens'); check(state.solved['p05-lighthouse-light'], 'p05 lighthouse light');
    askTopicById('granny-lu', 'after-light', api); check(remembers(state, 'granny-lu', 'after-light'), 'granny-lu remembers light on, beam not aimed');
    testClick('crank', 'use'); check(state.solved['p06-focus'], 'p06 focus');
    check(state.flags['digit1-known'], 'digit1 from beam');
    askTopicById('granny-lu', 'after-focus', api); check(remembers(state, 'granny-lu', 'after-focus'), 'granny-lu remembers beam on the tower digit');
    travel('boiler');
    testClick('coalpile', 'use'); check(hasItem(state, 'coal'), 'take coal');
    testClick('bellows', 'use'); check(hasItem(state, 'bellows'), 'take bellows');
    testClick('wire', 'use'); check(hasItem(state, 'wire'), 'take wire');
    testClick('boiler', 'use', 'coal'); check(state.flags['coal-in'], 'coal in boiler');
    askTopicById('atan', 'coal-ready', api); check(remembers(state, 'atan', 'coal-ready'), 'atan remembers coal in, waiting for a match');
    testClick('boiler', 'use', 'matches'); check(state.flags['coal-lit'], 'coal lit');
    testClick('boiler', 'use', 'bellows'); check(state.solved['p08-boiler'], 'p08 boiler');
    check(state.flags['digit3-known'], 'digit3 from gauge');
    askTopicById('atan', 'after-boiler', api); check(remembers(state, 'atan', 'after-boiler'), 'atan remembers boiler roaring, gauge digit');
    travel('pier');
    check(combineItems('fog-horn', 'wire'), 'combine horn+wire');
    testClick('horn-seat', 'use', 'wired-horn'); check(state.flags['horn-mounted'], 'horn mounted');
    testClick('horn-seat', 'use'); check(state.solved['p09-foghorn'], 'p09 foghorn');
    askTopicById('xiaoman', 'after-horn', api); check(remembers(state, 'xiaoman', 'after-horn'), 'xiaoman heard the foghorn');
    check(combineItems('rope', 'copper-bell'), 'combine rope+bell');
    testClick('bollard', 'use', 'fog-bell'); check(state.solved['p10-fogbell'], 'p10 fogbell');
    askTopicById('xiaoman', 'after-bell', api); check(remembers(state, 'xiaoman', 'after-bell'), 'xiaoman heard the fog bell');
    askTopicById('tongya', 'bell-sold', api); check(remembers(state, 'tongya', 'bell-sold'), 'tongya remembers selling the copper bell');
    travel('bridge');
    openOverlay('lockcode');
    el('code-0').value = '4'; el('code-1').value = '7'; el('code-2').value = '2';
    el('ov-unlock').click(); check(state.solved['p11-lockcode'], 'p11 lockcode 472');
    travel('ferry');
    testClick('gate-lever', 'use', 'bridge-key'); check(state.flags['gate-open'], 'gate open');
    testClick('whistle', 'use'); check(state.flags['whistle-blown'], 'whistle blown');
    testClick('wheel', 'use'); check(state.solved['p12-finale'], 'p12 finale');
    check(state.ended === true, 'ending reached');
    check(solvedCount(state) === 12, `all 12 puzzles solved (got ${solvedCount(state)})`);
    el('test-result').textContent = `AUTOTEST PASS: 12/12 puzzles, ${log.length} checks, 0 errors`;
  } catch (err) {
    el('test-result').textContent = `AUTOTEST FAIL: ${err.message} | passed ${log.length} checks`;
    el('err').textContent = String(err.message);
  }
}

// ---- boot ----
export function startGame() {
  const params = new URLSearchParams(window.location.search);
  el('btn-start').addEventListener('click', () => {
    el('title-screen').classList.add('hidden');
    refreshUI();
  });
  if (params.has('shot') || params.has('autotest')) {
    el('title-screen').classList.add('hidden');
    refreshUI();
    if (params.has('shot')) stageShot(params.get('shot'));
    if (params.has('autotest')) setTimeout(runAutotest, 300);
  }
  refreshUI();
  requestAnimationFrame(tick);
}

window.__game = {
  state: () => state,
  travel,
  clickHotspot: (id, verb, itemId) => testClick(id, verb, itemId),
  combine: combineItems,
  talk: (npcId, topicId) => askTopicById(npcId, topicId, api),
  enterCode: (digits) => {
    openOverlay('lockcode');
    digits.split('').forEach((d, i) => { el(`code-${i}`).value = d; });
    el('ov-unlock').click();
  },
  solvedCount: () => solvedCount(state),
};
