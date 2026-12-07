// 渡口吊桥 — the main puzzle site. Winch, gear box, bridge lock, tower.
import { PALETTES, skyGradient, fogBands, drawHero, drawNpc } from '../feel/palette.js';
import { npcById } from '../npcs/index.js';

export const scene = {
  id: 'bridge',
  name: '渡口吊桥',
  desc: '雾港的吊桥，卡死在半空。',
  paint(ctx, S, frame) {
    const P = PALETTES.bridge;
    skyGradient(ctx, P, 720);
    // v2: warm morning sun, top right — the light source for the whole cover.
    ctx.save();
    const glow = ctx.createRadialGradient(1080, 90, 10, 1080, 90, 190);
    glow.addColorStop(0, 'rgba(255,214,120,0.85)');
    glow.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(880, -110, 400, 400);
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath(); ctx.arc(1080, 90, 46, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // river, sunlit
    ctx.fillStyle = '#7fb2c0';
    ctx.fillRect(0, 560, 1280, 160);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    for (let i = 0; i < 6; i += 1) ctx.fillRect(80 + i * 200, 600 + (i % 2) * 40, 120, 4);
    // bridge tower — focal point, warm timber brown in morning light
    ctx.fillStyle = '#6e5138';
    ctx.fillRect(560, 120, 40, 440); ctx.fillRect(680, 120, 40, 440);
    ctx.fillStyle = '#7d5f43'; ctx.fillRect(540, 100, 200, 30);
    ctx.fillStyle = '#ffd76e';
    ctx.font = 'bold 34px sans-serif'; ctx.textAlign = 'center';
    if (S.flags['digit1-known']) ctx.fillText('4', 640, 200);
    ctx.textAlign = 'left';
    // cables
    ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(560, 130); ctx.lineTo(200, 480); ctx.moveTo(720, 130); ctx.lineTo(1080, 480); ctx.stroke();
    // bridge deck, half lowered
    ctx.fillStyle = P.wood;
    ctx.save();
    ctx.translate(640, 500); ctx.rotate(S.solved['p04-winch'] ? -0.06 : -0.22);
    ctx.fillRect(-420, 0, 840, 26);
    ctx.restore();
    // winch
    ctx.fillStyle = P.metal;
    ctx.beginPath(); ctx.arc(300, 480, 42, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#4a3826'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(300, 480, 42, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(300, 480); ctx.lineTo(330, 450); ctx.stroke();
    // gear box
    ctx.fillStyle = S.solved['p03-gears'] ? '#5a7a9a' : '#8a4a2e';
    ctx.fillRect(180, 440, 90, 80);
    ctx.fillStyle = '#ffd76e'; ctx.font = 'bold 16px sans-serif'; ctx.fillText('齿轮箱', 185, 470);
    // bridge lock
    ctx.fillStyle = '#4a3826'; ctx.fillRect(980, 430, 90, 100);
    ctx.fillStyle = S.solved['p11-lockcode'] ? '#8fd694' : '#c94a3d';
    ctx.beginPath(); ctx.arc(1025, 470, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2ead8'; ctx.font = 'bold 15px sans-serif'; ctx.fillText('桥锁', 995, 515);
    // fog lantern, lit warm in the morning sun
    ctx.fillStyle = '#5a4632'; ctx.fillRect(1120, 380, 10, 120);
    ctx.save();
    const halo = ctx.createRadialGradient(1125, 372, 4, 1125, 372, 52);
    halo.addColorStop(0, 'rgba(255,176,61,0.75)');
    halo.addColorStop(1, 'rgba(255,176,61,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(1073, 320, 104, 104);
    ctx.restore();
    ctx.fillStyle = '#ffc44d';
    ctx.beginPath(); ctx.arc(1125, 372, 16, 0, Math.PI * 2); ctx.fill();
    fogBands(ctx, P, 7);
    const mao = npcById('lao-mao');
    drawNpc(ctx, mao.x, mao.y, mao.coat, mao.hat, 66);
    drawHero(ctx, S.player.x, S.player.y, S.player.walking, frame);
  },
  hotspots(S) {
    return [
      { id: 'gearbox', label: '齿轮箱', x: 180, y: 440, w: 90, h: 80,
        look: S.solved['p03-gears'] ? '齿轮箱里，一对齿轮咬合得严丝合缝，转起来滑溜溜的。' : '齿轮箱敞着，里面少一对齿轮。图纸上说：一旧一新，咬合才转。',
        use(api) {
          if (S.solved['p03-gears']) return '齿轮组装好了，咬合得严丝合缝。';
          if (!api.state.inventory.includes('rusty-gear')) {
            api.take('rusty-gear');
            return '阿锈伸手进齿轮箱，抠出一枚生锈的旧齿轮——锈得牙都咬不上了，得先上油。';
          }
          return '旧齿轮已经抠出来了。上油，再跟铜齿轮拼成一组，装回来。';
        },
        useItem(api, itemId) {
          if (itemId === 'gear-assembly' && !S.solved['p03-gears']) {
            api.solve('p03-gears');
            api.removeItem('gear-assembly');
            api.say('齿轮组装进齿轮箱，"咔哒"一声咬合住了！吊桥的传动部分修好了。');
            return true;
          }
          return false;
        } },
      { id: 'winch', label: '绞盘', x: 255, y: 435, w: 95, h: 95,
        look: S.solved['p04-winch'] ? '绞盘转得顺滑，桥面落下了一截。' : '绞盘，轴锈死了。空手摇它只会磨出火星。',
        use(api) {
          if (S.solved['p04-winch']) return '绞盘已经转起来了，桥面落下了一截。';
          return '绞盘轴锈死了，摇不动。得上油。';
        },
        useItem(api, itemId) {
          if (itemId === 'oil-can' && !S.solved['p04-winch']) {
            api.solve('p04-winch');
            api.say('机油顺着轴渗进去，绞盘"吱呀"一声转了起来，桥面落下了一截！');
            return true;
          }
          return false;
        } },
      { id: 'bridgelock', label: '桥锁', x: 980, y: 430, w: 90, h: 100,
        look: S.solved['p11-lockcode'] ? '桥锁弹开了，吊桥最后一道关卡解除了。' : '桥锁，三位密码。没人记得密码，只散在三个地方：光束、招牌、表盘。',
        use(api) {
          if (S.solved['p11-lockcode']) return '桥锁已经开了。';
          api.openOverlay('lockcode');
          return '';
        } },
      { id: 'tower', label: '桥塔', x: 540, y: 100, w: 200, h: 200,
        look: S.flags['digit1-known'] ? '桥塔上刻着一个数字：4。灯塔的光束照亮了它——桥锁密码的第一位。' : '桥塔高耸入雾，上面好像刻着什么，可雾太浓看不清。灯塔的光或许能照亮它。' },
      { id: 'lantern', label: '雾灯', x: 1105, y: 350, w: 40, h: 50,
        look: '一盏雾灯，橘黄色的光在晨雾里晕开。雾港的清晨，全靠这点光撑着。' },
      { id: 'lao-mao', label: '老茅', x: 870, y: 470, w: 70, h: 80,
        look: '老茅蹲在桥头，烟斗一明一灭。他守这座桥守了半辈子。',
        talk: 'lao-mao' },
    ];
  },
};
