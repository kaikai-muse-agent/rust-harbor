// 旧货市场 — Tongya's stall, the sign with digit 2, matches, copper bell.
import { PALETTES, skyGradient, fogBands, drawHero, drawNpc } from '../feel/palette.js';
import { npcById } from '../npcs/index.js';

export const scene = {
  id: 'market',
  name: '旧货市场',
  desc: '雾港的旧货市场，霓虹与锈味混在一起。',
  paint(ctx, S, frame) {
    const P = PALETTES.market;
    skyGradient(ctx, P, 720);
    ctx.fillStyle = '#241a14'; ctx.fillRect(0, 500, 1280, 220);
    // awnings row
    const cols = ['#c94a3d', '#c98f2e', '#3d6e8a', '#2a8a4a'];
    for (let i = 0; i < 4; i += 1) {
      ctx.fillStyle = cols[i];
      ctx.fillRect(60 + i * 300, 180, 260, 40);
      for (let j = 0; j < 6; j += 1) {
        ctx.fillStyle = j % 2 ? 'rgba(255,255,255,0.25)' : cols[i];
        ctx.fillRect(60 + i * 300 + j * 44, 180, 44, 40);
      }
    }
    // stall — focal point
    ctx.fillStyle = '#6b4a2f'; ctx.fillRect(520, 380, 260, 26);
    ctx.fillRect(540, 406, 18, 110); ctx.fillRect(740, 406, 18, 110);
    ctx.fillStyle = '#8a97ab';
    ctx.fillRect(560, 350, 40, 30); ctx.fillRect(620, 352, 50, 28); ctx.fillRect(690, 348, 36, 32);
    // sign with digit 2
    ctx.fillStyle = '#f2e3b8'; ctx.fillRect(560, 240, 180, 70);
    ctx.strokeStyle = '#c94a3d'; ctx.lineWidth = 4; ctx.strokeRect(560, 240, 180, 70);
    ctx.fillStyle = '#c94a3d'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('铜牙旧货', 650, 272);
    ctx.fillStyle = '#2a2113'; ctx.font = 'bold 22px sans-serif';
    ctx.fillText('开张 · 7', 650, 300);
    ctx.textAlign = 'left';
    // matches on the stall
    if (!S.flags['matches-taken']) {
      ctx.fillStyle = '#c94a3d'; ctx.fillRect(720, 360, 26, 18);
      ctx.fillStyle = '#f2e3b8'; ctx.fillRect(722, 362, 22, 14);
    }
    // copper bell hanging
    if (!S.flags['bell-taken']) {
      ctx.strokeStyle = '#c98f2e'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(880, 220); ctx.lineTo(880, 250); ctx.stroke();
      ctx.fillStyle = '#c98f2e';
      ctx.beginPath(); ctx.arc(880, 268, 18, Math.PI, 0); ctx.fill();
      ctx.fillRect(862, 268, 36, 6);
    }
    // paper lanterns
    for (let i = 0; i < 3; i += 1) {
      ctx.fillStyle = '#ff6e6e';
      ctx.beginPath(); ctx.ellipse(180 + i * 420, 300, 26, 34, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe9a0'; ctx.fillRect(172 + i * 420, 296, 16, 8);
    }
    fogBands(ctx, P, 5);
    const ty = npcById('tongya');
    drawNpc(ctx, ty.x, ty.y, ty.coat, ty.hat, 64);
    drawHero(ctx, S.player.x, S.player.y, S.player.walking, frame);
  },
  hotspots(S) {
    return [
      { id: 'stall', label: '铜牙的摊子', x: 520, y: 340, w: 260, h: 180,
        look: '摊子上堆满了旧货：齿轮、灯泡、铜铃、收音机……铜牙坐在后头，只收鱼干。',
        talk: 'tongya' },
      { id: 'sign', label: '招牌', x: 560, y: 240, w: 180, h: 70,
        look: '招牌上写着"铜牙旧货"，下面一行小字："开张 · 7"。铜牙说那是他开张那年的年份尾数——也是桥锁密码的一位。',
        use(api) {
          if (!S.flags['digit2-known']) {
            S.flags['digit2-known'] = true;
            api.addClue('digit2');
            api.say('招牌上的数字是 7——桥锁密码的第二位。线索钉上了线索板。');
          } else {
            api.say('招牌上的数字是 7，桥锁密码的第二位，已经记在线索板上了。');
          }
          return '';
        } },
      { id: 'matches', label: '火柴', x: 715, y: 355, w: 36, h: 26,
        look: '一盒受潮的火柴，摊在摊子边上。铜牙摆摆手：”拿去拿去，点锅炉用得上。”',
        take: 'matches' },
      { id: 'bell', label: '铜铃', x: 858, y: 240, w: 46, h: 46,
        look: '一枚小铜铃，摇起来清脆，雾里能传很远。',
        take: 'copper-bell' },
      { id: 'lanterns', label: '纸灯笼', x: 150, y: 260, w: 60, h: 80,
        look: '红纸灯笼，雾里的一团暖。市场晚上就靠它们照亮。' },
    ];
  },
};
