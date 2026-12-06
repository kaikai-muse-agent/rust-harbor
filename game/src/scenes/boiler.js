// 锅炉房 — boiler, coal pile, bellows, pressure gauge, Atan, wire rack.
import { PALETTES, skyGradient, fogBands, drawHero, drawNpc } from '../feel/palette.js';
import { npcById } from '../npcs/index.js';

export const scene = {
  id: 'boiler',
  name: '锅炉房',
  desc: '渡船的锅炉房，热气与煤灰混在一起。',
  paint(ctx, S, frame) {
    const P = PALETTES.boiler;
    skyGradient(ctx, P, 720);
    ctx.fillStyle = '#241812'; ctx.fillRect(0, 500, 1280, 220);
    // boiler — focal point, big round body
    ctx.fillStyle = '#3a3f4a';
    ctx.beginPath(); ctx.arc(420, 380, 150, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4a505e';
    ctx.beginPath(); ctx.arc(420, 380, 110, 0, Math.PI * 2); ctx.fill();
    // fire door
    ctx.fillStyle = S.solved['p08-boiler'] ? '#ff7a3d' : '#1a1210';
    ctx.fillRect(380, 420, 80, 60);
    if (S.solved['p08-boiler']) {
      ctx.fillStyle = 'rgba(255,122,61,0.3)';
      ctx.beginPath(); ctx.arc(420, 450, 90, 0, Math.PI * 2); ctx.fill();
    }
    // pipes
    ctx.strokeStyle = '#6e7d8a'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.moveTo(420, 230); ctx.lineTo(420, 120); ctx.lineTo(900, 120); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(560, 380); ctx.lineTo(760, 380); ctx.stroke();
    // pressure gauge
    ctx.fillStyle = '#f2e3b8';
    ctx.beginPath(); ctx.arc(760, 380, 34, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2a2113'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(760, 380, 34, 0, Math.PI * 2); ctx.stroke();
    if (S.solved['p08-boiler']) {
      ctx.fillStyle = '#c94a3d'; ctx.font = 'bold 24px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('2', 760, 390);
      ctx.textAlign = 'left';
    }
    ctx.strokeStyle = '#c94a3d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(760, 380); ctx.lineTo(S.solved['p08-boiler'] ? 782 : 740, 360); ctx.stroke();
    // coal pile
    ctx.fillStyle = '#14100c';
    ctx.beginPath(); ctx.moveTo(950, 520); ctx.lineTo(1030, 420); ctx.lineTo(1130, 520); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2a2a2a';
    ctx.beginPath(); ctx.arc(1040, 480, 14, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(1080, 460, 12, 0, Math.PI * 2); ctx.fill();
    // bellows on the wall
    if (!S.flags['bellows-taken']) {
      ctx.fillStyle = '#8a5a2a';
      ctx.beginPath(); ctx.moveTo(170, 300); ctx.lineTo(230, 320); ctx.lineTo(230, 400); ctx.lineTo(170, 420); ctx.closePath(); ctx.fill();
    }
    // wire rack
    if (!S.flags['wire-taken']) {
      ctx.strokeStyle = '#c9a86e'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(1200, 300, 26, 0, Math.PI * 2); ctx.stroke();
    }
    // steam
    if (S.solved['p08-boiler']) {
      ctx.fillStyle = 'rgba(230,235,245,0.35)';
      ctx.beginPath(); ctx.ellipse(700, 200, 60, 90, 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(760, 160, 46, 70, -0.2, 0, Math.PI * 2); ctx.fill();
    }
    fogBands(ctx, P, 13);
    const at = npcById('atan');
    drawNpc(ctx, at.x, at.y, at.coat, at.hat, 62);
    drawHero(ctx, S.player.x, S.player.y, S.player.walking, frame);
  },
  hotspots(S) {
    return [
      { id: 'boiler', label: '锅炉', x: 270, y: 230, w: 300, h: 300,
        look: S.solved['p08-boiler'] ? '锅炉烧得正旺，火门里透着红光，蒸汽顶得压力表直转。' : '锅炉凉透了，火门黑洞洞的。没火，没汽，船就是一堆铁。',
        use(api) {
          if (S.solved['p08-boiler']) return '锅炉烧得正旺，蒸汽足足的。';
          return '锅炉是凉的。先拿火柴点煤，再拉风箱。';
        },
        useItem(api, itemId) {
          if (itemId === 'matches' && !S.flags['coal-lit']) {
            if (!S.flags['coal-in']) return '锅炉里还没煤呢——先把煤块放进去。';
            S.flags['coal-lit'] = true;
            api.removeItem('matches');
            api.say('火柴"哧"一声划着，煤块冒起一缕青烟。还差风——拉风箱！');
            return true;
          }
          if (itemId === 'coal' && !S.flags['coal-in']) {
            S.flags['coal-in'] = true;
            api.removeItem('coal');
            api.say('煤块铲进锅炉。点火吧。');
            return true;
          }
          if (itemId === 'bellows' && S.flags['coal-lit'] && !S.solved['p08-boiler']) {
            api.solve('p08-boiler');
            S.flags['digit3-known'] = true;
            api.addClue('digit3');
            api.say('风箱一拉，火"轰"地旺起来！蒸汽顶起压力表，指针停在数字 2 上——桥锁密码的第三位，记到线索板上了。');
            return true;
          }
          return false;
        } },
      { id: 'coalpile', label: '煤堆', x: 950, y: 420, w: 180, h: 100,
        look: '一堆乌黑的煤，烧到雾散都烧不完。',
        take: 'coal' },
      { id: 'bellows', label: '风箱', x: 160, y: 290, w: 80, h: 140,
        look: '老风箱，拉起来呼呼响，锅炉就靠它喘气。煤点着之后，把它用在锅炉上。',
        take: 'bellows' },
      { id: 'gauge', label: '压力表', x: 724, y: 344, w: 72, h: 72,
        look: S.solved['p08-boiler'] ? '压力表指针停在数字 2 上——那是你爸当年记下的安全压，也是桥锁密码的第三位。' : '压力表，指针趴在零上。锅炉烧旺了，指针会自己停在一个数上。' },
      { id: 'wire', label: '电线', x: 1170, y: 270, w: 60, h: 60,
        look: '一截包着布的电线，盘在架子上。够把喇叭重新接上。',
        take: 'wire' },
      { id: 'atan', label: '阿炭', x: 870, y: 490, w: 70, h: 80,
        look: '阿炭蹲在锅炉边，满脸煤灰。',
        talk: 'atan' },
    ];
  },
};
