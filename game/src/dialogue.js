// Dialogue engine: topic lists with memory. A topic asked once disappears
// (or changes); NPCs remember what you did — the lock-key topic only appears
// after the gears and the winch are both fixed.
import { npcById } from './npcs/index.js';
import { remember, remembers, addItem, removeItem, solvePuzzle, setFlag } from './state.js';
import { sfx } from './feel/audio.js';

let currentNpc = null;
let currentTopic = null;

function el(id) { return document.getElementById(id); }

export function openDialogue(npcId, api) {
  const npc = npcById(npcId);
  if (!npc) return;
  currentNpc = npc;
  currentTopic = null;
  const metKey = { 'lao-mao': 'met-mao', 'granny-lu': 'met-lu', tongya: 'met-tongya', atan: 'met-atan', xiaoman: 'met-xiaoman' }[npc.id];
  setFlag(api.state, metKey);
  drawPortrait(npc);
  el('dlg-name').textContent = `${npc.name} · ${npc.title}`;
  el('dlg-line').textContent = npc.greeting(api.state);
  renderTopics(api);
  el('dlg').classList.remove('hidden');
  sfx.talk();
}

export function closeDialogue() {
  el('dlg').classList.add('hidden');
  currentNpc = null;
  currentTopic = null;
}

function renderTopics(api) {
  const box = el('dlg-options');
  box.innerHTML = '';
  const topics = currentNpc.topics(api.state).filter((t) => !remembers(api.state, currentNpc.id, t.id));
  if (topics.length === 0) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '（没什么可问的了）告辞。';
    btn.addEventListener('click', closeDialogue);
    box.appendChild(btn);
    return;
  }
  for (const topic of topics) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = topic.label;
    btn.addEventListener('click', () => askTopic(topic, api));
    box.appendChild(btn);
  }
  const leave = document.createElement('button');
  leave.type = 'button';
  leave.textContent = '告辞。';
  leave.addEventListener('click', closeDialogue);
  box.appendChild(leave);
}

function askTopic(topic, api) {
  currentTopic = topic;
  if (topic.requiresItem && !api.state.inventory.includes(topic.requiresItem)) {
    el('dlg-line').textContent = '铜牙摆摆手：”没鱼干免谈——这是规矩。先去码头拿鱼干。”';
    sfx.fail();
    return;
  }
  const text = topic.lines.map((l) => `${l.who}：${l.text}`).join('\n');
  el('dlg-line').textContent = text;
  remember(api.state, currentNpc.id, topic.id);
  sfx.talk();
  if (topic.action === 'give-key') {
    addItem(api.state, 'bridge-key');
    setFlag(api.state, 'got-key');
    api.say('老茅把桥闸钥匙塞进你手里——黄铜的，沉甸甸的。');
  }
  if (topic.action === 'trade') {
    removeItem(api.state, 'dried-fish');
    addItem(api.state, 'copper-gear');
    addItem(api.state, 'spare-bulb');
    solvePuzzle(api.state, 'p07-trade');
    api.say('换到铜齿轮和备用灯泡！齿轮组与灯塔都有了着落。');
  }
  renderTopics(api);
}

function drawPortrait(npc) {
  const c = el('portrait');
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 120, 120);
  ctx.fillStyle = '#22304a';
  ctx.fillRect(0, 0, 120, 120);
  ctx.fillStyle = npc.coat;
  ctx.beginPath();
  ctx.arc(60, 88, 34, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(26, 88, 68, 32);
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(60, 52, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = npc.coat;
  ctx.beginPath(); ctx.arc(60, 46, 24, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#2a2113';
  ctx.beginPath(); ctx.arc(52, 52, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(68, 52, 3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2a2113'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(60, 62, 8, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.fillStyle = '#ffcf6e';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(npc.name, 60, 112);
  ctx.textAlign = 'left';
}

export function dialogueOpen() { return currentNpc !== null; }

// Test/driving helper: open the NPC's dialogue and ask one topic by id.
export function askTopicById(npcId, topicId, api) {
  const npc = npcById(npcId);
  if (!npc) throw new Error(`no npc ${npcId}`);
  if (!currentNpc || currentNpc.id !== npcId) openDialogue(npcId, api);
  const topic = npc.topics(api.state).find((t) => t.id === topicId);
  if (!topic) throw new Error(`no topic ${topicId} for ${npcId} (asked already or not available yet)`);
  askTopic(topic, api);
}
