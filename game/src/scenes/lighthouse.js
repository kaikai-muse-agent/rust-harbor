// 灯塔 — lens, socket, logbook, crank, Granny Lu.
import { PALETTES, skyGradient, fogBands, drawHero, drawNpc } from '../feel/palette.js';
import { npcById } from '../npcs/index.js';

export const scene = {
  id: 'lighthouse',
  name: '灯塔',
  desc: '雾港的灯塔，灭了三天了。',
  paint(ctx, S, frame) {
    const P = PALETTES.lighthouse;
    skyGradient(ctx, P, 720);
    ctx.fillStyle = '#1a2230'; ctx.fillRect(0, 520, 1280, 200);
    // tower — focal point
    ctx.fillStyle = '#c8ccd6';
    ctx.beginPath();
    ctx.moveTo(560, 520); ctx.lineTo(600, 140); ctx.lineTo(680, 140); ctx.lineTo(720, 520);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c94a3d'; ctx.fillRect(575, 420, 130, 34); ctx.fillRect(590, 300, 100, 34);
    // lamp room
    ctx.fillStyle = '#2a3448'; ctx.fillRect(580, 60, 120, 90);
    ctx.fillStyle = S.solved['p05-lighthouse-light'] ? '#ffe9a0' : '#3a4458';
    ctx.beginPath(); ctx.arc(640, 105, 26, 0, Math.PI * 2); ctx.fill();
    if (S.solved['p05-lighthouse-light']) {
      // beam to the bridge tower
      const g = ctx.createLinearGradient(640, 105, 1200, 200);
      g.addColorStop(0, 'rgba(255,233,160,0.5)');
      g.addColorStop(1, 'rgba(255,233,160,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(640, 90); ctx.lineTo(1240, 150); ctx.lineTo(1240, 260); ctx.lineTo(640, 120); ctx.closePath(); ctx.fill();
    }
    // crank
    ctx.strokeStyle = '#8a97ab'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(900, 480, 30, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(900, 480); ctx.lineTo(930, 450); ctx.stroke();
    // logbook on a stand
    ctx.fillStyle = '#6b4a2f'; ctx.fillRect(340, 460, 90, 70);
    ctx.fillStyle = '#f2e3b8'; ctx.fillRect(350, 440, 70, 30);
    // lens on a crate
    if (!S.flags['lens-taken']) {
      ctx.fillStyle = '#7d8aa0';
      ctx.beginPath(); ctx.arc(460, 500, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath(); ctx.arc(452, 492, 10, 0, Math.PI * 2); ctx.fill();
    }
    // socket
    ctx.fillStyle = '#4a505e'; ctx.fillRect(590, 150, 100, 26);
    fogBands(ctx, P, 11);
    const lu = npcById('granny-lu');
    drawNpc(ctx, lu.x, lu.y, lu.coat, lu.hat, 60);
    drawHero(ctx, S.player.x, S.player.y, S.player.walking, frame);
  },
  hotspots(S) {
    return [
      { id: 'lens', label: '透镜', x: 430, y: 470, w: 60, h: 60,
        look: '灯塔的大透镜，蒙着一层雾盐，擦干净才能聚光。',
        take: 'lens' },
      { id: 'socket', label: '灯座', x: 580, y: 60, w: 120, h: 110,
        look: S.solved['p05-lighthouse-light'] ? '灯座里灯泡亮着，透镜聚着光——灯塔重新亮起来了。' : '灯座空着。灯泡烧了，透镜也还没装回去。',
        useItem(api, itemId) {
          if (itemId === 'spare-bulb' && !S.flags['bulb-in']) {
            S.flags['bulb-in'] = true;
            api.removeItem('spare-bulb');
            api.say('备用灯泡装进灯座。还差透镜——干净的透镜装回去，灯就亮了。');
            if (S.flags['lens-in']) api.solve('p05-lighthouse-light');
            return true;
          }
          if (itemId === 'clean-lens' && !S.flags['lens-in']) {
            S.flags['lens-in'] = true;
            api.removeItem('clean-lens');
            api.say('干净透镜装回透镜座。');
            if (S.flags['bulb-in']) {
              api.solve('p05-lighthouse-light');
              api.say('灯泡一亮，透镜把光聚成一道雪亮的光束——灯塔重新亮起来了！');
            }
            return true;
          }
          return false;
        } },
      { id: 'logbook', label: '值班日志', x: 340, y: 430, w: 90, h: 60,
        look: '值班日志，芦婆婆的字：”雾起第三日，灯灭。桥塔数字待光照。招牌数字待人看。表盘数字待汽鸣。”' },
      { id: 'crank', label: '曲柄', x: 868, y: 448, w: 70, h: 70,
        look: '摇透镜角度的曲柄。芦婆婆说：摇它，光会自己找桥塔。',
        use(api) {
          if (!S.solved['p05-lighthouse-light']) return '灯还没亮，摇曲柄也没用。先把灯点亮。';
          if (S.solved['p06-focus']) return '光束已经对准桥塔了，数字 4 亮在塔身上。';
          api.solve('p06-focus');
          S.flags['digit1-known'] = true;
          api.addClue('digit1');
          api.say('曲柄摇了三圈，光束缓缓转过去，照亮了桥塔——塔身上刻着数字 4！线索钉上了线索板。');
          return true;
        } },
      { id: 'granny-lu', label: '芦婆婆', x: 270, y: 490, w: 70, h: 80,
        look: '芦婆婆裹着披肩，守了这灯塔四十年。',
        talk: 'granny-lu' },
    ];
  },
};
