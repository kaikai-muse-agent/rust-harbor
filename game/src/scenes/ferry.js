// 雾中渡船 — the finale scene. Gate lever, whistle, wheel, Xiaoman.
import { PALETTES, skyGradient, fogBands, drawHero, drawNpc } from '../feel/palette.js';
import { npcById } from '../npcs/index.js';

export const scene = {
  id: 'ferry',
  name: '雾中渡船',
  desc: '末班渡船，等在雾里。',
  paint(ctx, S, frame) {
    const P = PALETTES.ferry;
    skyGradient(ctx, P, 720);
    // deck
    ctx.fillStyle = '#3a2f26'; ctx.fillRect(0, 500, 1280, 220);
    ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
    for (let x = 0; x < 1280; x += 110) { ctx.beginPath(); ctx.moveTo(x, 500); ctx.lineTo(x, 720); ctx.stroke(); }
    // wheelhouse — focal point
    ctx.fillStyle = '#2a3448'; ctx.fillRect(480, 240, 320, 260);
    ctx.fillStyle = '#ffe9a0';
    for (let i = 0; i < 3; i += 1) ctx.fillRect(510 + i * 90, 280, 60, 60);
    ctx.fillStyle = '#c98f2e'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('末班渡船 · 雾港', 640, 350);
    ctx.textAlign = 'left';
    // wheel
    ctx.strokeStyle = '#c9a86e'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(640, 430, 44, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(640, 386); ctx.lineTo(640, 474); ctx.moveTo(596, 430); ctx.lineTo(684, 430); ctx.stroke();
    // whistle
    ctx.fillStyle = '#8a97ab';
    ctx.beginPath(); ctx.moveTo(1020, 300); ctx.lineTo(1080, 320); ctx.lineTo(1080, 360); ctx.lineTo(1020, 380); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#c98f2e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(1060, 340); ctx.lineTo(1120, 340); ctx.stroke();
    // gate lever
    ctx.fillStyle = '#3a3f4a'; ctx.fillRect(200, 420, 60, 90);
    ctx.strokeStyle = S.flags['gate-open'] ? '#8fd694' : '#c94a3d'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(230, 420); ctx.lineTo(S.flags['gate-open'] ? 270 : 190, 360); ctx.stroke();
    // rails
    ctx.strokeStyle = '#8a97ab'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 500); ctx.lineTo(1280, 500); ctx.stroke();
    for (let x = 40; x < 1280; x += 120) { ctx.beginPath(); ctx.moveTo(x, 500); ctx.lineTo(x, 470); ctx.stroke(); }
    if (S.ended) {
      ctx.fillStyle = 'rgba(255,233,160,0.18)';
      ctx.fillRect(0, 0, 1280, 720);
    }
    fogBands(ctx, P, 17);
    const xm = npcById('xiaoman');
    drawNpc(ctx, xm.x, xm.y, xm.coat, xm.hat, 54);
    drawHero(ctx, S.player.x, S.player.y, S.player.walking, frame);
  },
  hotspots(S) {
    return [
      { id: 'gate-lever', label: '桥闸', x: 190, y: 350, w: 90, h: 160,
        look: S.flags['gate-open'] ? '桥闸已经拉开了，吊桥缓缓放下。' : '桥闸，锁着。钥匙孔是黄铜的——老茅的钥匙能开它。',
        use(api) {
          if (S.flags['gate-open']) return '桥闸已经开了。';
          return '桥闸锁着，得用钥匙开。';
        },
        useItem(api, itemId) {
          if (itemId === 'bridge-key' && !S.flags['gate-open']) {
            S.flags['gate-open'] = true;
            api.removeItem('bridge-key');
            api.say('钥匙一转，桥闸"哐"地弹开，吊桥缓缓放下——还差汽笛和船舵！');
            return true;
          }
          return false;
        } },
      { id: 'whistle', label: '汽笛', x: 1010, y: 290, w: 120, h: 100,
        look: '汽笛，铜的。拉响它，全港都听得见。',
        use(api) {
          if (!S.flags['gate-open']) return '桥闸还没开，鸣笛也没用——先开桥闸。';
          if (S.flags['whistle-blown']) return '汽笛已经响过了，声音还在雾里飘着。';
          S.flags['whistle-blown'] = true;
          api.say('汽笛"呜——"地响起来，雾都被震开了。最后一步：转舵！');
          return true;
        } },
      { id: 'wheel', label: '船舵', x: 590, y: 380, w: 100, h: 100,
        look: '船舵，木头的，磨得发亮。船长说：船自己知道路，只要有人转舵。',
        use(api) {
          if (!S.flags['gate-open'] || !S.flags['whistle-blown']) return '还不到转舵的时候——先开桥闸，再鸣汽笛。';
          api.solve('p12-finale');
          S.ended = true;
          api.openOverlay('ending');
          return '';
        } },
      { id: 'xiaoman', label: '小满', x: 850, y: 480, w: 70, h: 70,
        look: '小满坐在船舷上，晃着腿，等船开。',
        talk: 'xiaoman' },
      { id: 'deck', label: '甲板', x: 300, y: 500, w: 400, h: 100,
        look: '甲板被雾打湿了，亮晶晶的。行李堆在角落里，都是要赶这班船的人。' },
    ];
  },
};
