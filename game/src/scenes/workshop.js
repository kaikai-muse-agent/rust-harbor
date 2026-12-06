// 修理铺 — the hub. Workbench, toolbox, lamp, clue board, rag shelf, door.
import { PALETTES, skyGradient, fogBands, drawHero } from '../feel/palette.js';

export const scene = {
  id: 'workshop',
  name: '修理铺',
  desc: '阿锈的修理铺，雾港的心脏。',
  paint(ctx, S, frame) {
    const P = PALETTES.workshop;
    skyGradient(ctx, P, 720);
    ctx.fillStyle = '#2a2118';
    ctx.fillRect(0, 480, 1280, 240);
    // window with foggy light
    ctx.fillStyle = '#c8a86e';
    ctx.fillRect(880, 120, 260, 220);
    ctx.fillStyle = 'rgba(220,230,245,0.75)';
    ctx.fillRect(895, 135, 230, 190);
    ctx.strokeStyle = '#2a2118'; ctx.lineWidth = 8;
    ctx.strokeRect(880, 120, 260, 220);
    ctx.beginPath(); ctx.moveTo(1010, 135); ctx.lineTo(1010, 325); ctx.moveTo(895, 230); ctx.lineTo(1125, 230); ctx.stroke();
    // shelves with jars and parts
    ctx.fillStyle = P.wood;
    ctx.fillRect(80, 200, 320, 14); ctx.fillRect(80, 300, 320, 14);
    ctx.fillStyle = '#8a97ab';
    for (let i = 0; i < 5; i += 1) ctx.fillRect(100 + i * 58, 158, 34, 42);
    ctx.fillStyle = '#c98f2e';
    for (let i = 0; i < 4; i += 1) ctx.fillRect(110 + i * 70, 268, 40, 32);
    // workbench — the focal point
    ctx.fillStyle = '#4a3018';
    ctx.fillRect(420, 430, 440, 26);
    ctx.fillRect(440, 456, 20, 110); ctx.fillRect(820, 456, 20, 110);
    ctx.fillStyle = '#8a97ab';
    ctx.fillRect(480, 400, 60, 30); ctx.fillRect(560, 405, 40, 25);
    ctx.fillStyle = '#ffcf6e';
    ctx.beginPath(); ctx.arc(700, 392, 12, 0, Math.PI * 2); ctx.fill();
    // lamp on the bench
    ctx.strokeStyle = '#3a2c1c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(760, 430); ctx.lineTo(760, 380); ctx.stroke();
    ctx.fillStyle = S.solved['p01-lamp'] ? '#ffe9a0' : '#5a5148';
    ctx.beginPath(); ctx.arc(760, 372, 16, 0, Math.PI * 2); ctx.fill();
    if (S.solved['p01-lamp']) {
      ctx.fillStyle = 'rgba(255,233,160,0.25)';
      ctx.beginPath(); ctx.arc(760, 372, 70, 0, Math.PI * 2); ctx.fill();
    }
    // toolbox under the bench
    ctx.fillStyle = S.solved['p02-toolbox'] ? '#7a5a3a' : '#8a2a2a';
    ctx.fillRect(600, 470, 120, 60);
    ctx.fillStyle = '#c98f2e'; ctx.fillRect(650, 470, 20, 14);
    // clue board on the wall
    ctx.fillStyle = '#6b4a2f'; ctx.fillRect(60, 380, 200, 130);
    ctx.fillStyle = '#f2e3b8'; ctx.fillRect(70, 390, 180, 110);
    ctx.fillStyle = '#c94a3d'; ctx.fillRect(90, 405, 50, 30);
    ctx.fillStyle = '#3d6e8a'; ctx.fillRect(160, 405, 50, 30);
    ctx.fillStyle = '#2a8a4a'; ctx.fillRect(120, 450, 50, 30);
    // door
    ctx.fillStyle = '#3a2c1c'; ctx.fillRect(1150, 300, 110, 240);
    ctx.fillStyle = '#c98f2e'; ctx.beginPath(); ctx.arc(1240, 420, 6, 0, Math.PI * 2); ctx.fill();
    fogBands(ctx, P, 3);
    drawHero(ctx, S.player.x, S.player.y, S.player.walking, frame);
  },
  hotspots(S) {
    return [
      { id: 'workbench', label: '工作台', x: 420, y: 400, w: 440, h: 160,
        look: '工作台上摊着吊桥的图纸，边角卷了起来。图纸上画着一对齿轮，旁边写着：”一旧一新，咬合才转。”' },
      { id: 'toolbox', label: S.solved['p02-toolbox'] ? '工具箱（已打开）' : '工具箱', x: 600, y: 470, w: 120, h: 60,
        look: S.solved['p02-toolbox'] ? '工具箱敞着，里面空了——灯泡和螺丝刀都已经拿走了。' : '红漆工具箱，箱盖锈死了。里面装着全套家当，灯泡和螺丝刀都在里头。',
        use(api) {
          if (S.solved['p02-toolbox']) return '工具箱已经打开了，里面没东西了。';
          return '箱盖锈死了，硬掰掰不动。得找点能对付锈的东西——比如机油。';
        },
        useItem(api, itemId) {
          if (itemId === 'oil-can' && !S.solved['p02-toolbox']) {
            api.solve('p02-toolbox');
            api.take('bulb'); api.take('screwdriver');
            api.say('机油渗进锈缝，箱盖"咔"一声弹开——拿到灯泡和螺丝刀！');
            return true;
          }
          return false;
        } },
      { id: 'lamp', label: '台灯', x: 730, y: 340, w: 70, h: 100,
        look: S.solved['p01-lamp'] ? '台灯亮着暖黄的光，图纸上的字清清楚楚。' : '台灯，没灯泡，亮不起来。铺子里暗得看不清图纸。',
        useItem(api, itemId) {
          if (itemId === 'bulb' && !S.solved['p01-lamp']) {
            api.solve('p01-lamp');
            api.removeItem('bulb');
            api.addClue('gear-diagram');
            api.say('灯泡拧进去，台灯亮了！图纸照亮了：吊桥缺一对齿轮，一旧一新。线索钉上了线索板。');
            return true;
          }
          return false;
        } },
      { id: 'clueboard', label: '线索板', x: 60, y: 380, w: 200, h: 130,
        look: '墙上的线索板，钉着阿锈收集的证据。点它可以打开线索板细看。',
        use(api) { api.openOverlay('clues'); return ''; } },
      { id: 'rag', label: '抹布', x: 100, y: 260, w: 120, h: 40,
        look: '一块洗得发白的抹布，挂在架子上。擦透镜正好。',
        take: 'rag' },
      { id: 'oil', label: '机油壶', x: 480, y: 395, w: 70, h: 40,
        look: '半壶机油，壶嘴还滴着。雾港的铁家伙没它都转不动。',
        take: 'oil-can' },
      { id: 'door', label: '出门（地图）', x: 1150, y: 300, w: 110, h: 240,
        look: '门外雾蒙蒙的，渡口、灯塔、市场、码头、锅炉房、渡船，都在这雾里。',
        use(api) { api.openOverlay('map'); return ''; } },
    ];
  },
};
