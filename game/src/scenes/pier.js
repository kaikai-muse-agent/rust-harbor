// 雾中码头 — fog horn seat, bollard, fish barrel, rope coil, the ferry.
import { PALETTES, skyGradient, fogBands, drawHero } from '../feel/palette.js';

export const scene = {
  id: 'pier',
  name: '雾中码头',
  desc: '雾最浓的地方，船影在雾里若隐若现。',
  paint(ctx, S, frame) {
    const P = PALETTES.pier;
    skyGradient(ctx, P, 720);
    // planks
    ctx.fillStyle = '#4a3a28';
    ctx.fillRect(0, 470, 1280, 250);
    ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
    for (let x = 0; x < 1280; x += 90) { ctx.beginPath(); ctx.moveTo(x, 470); ctx.lineTo(x, 720); ctx.stroke(); }
    // ferry silhouette in the fog
    ctx.fillStyle = 'rgba(40,50,60,0.85)';
    ctx.fillRect(820, 380, 340, 90);
    ctx.fillRect(900, 320, 160, 70);
    ctx.fillStyle = 'rgba(255,233,160,0.7)';
    for (let i = 0; i < 4; i += 1) ctx.fillRect(850 + i * 70, 410, 34, 26);
    // fog horn seat
    ctx.fillStyle = '#3a3f4a'; ctx.fillRect(180, 400, 70, 90);
    if (S.flags['horn-mounted']) {
      ctx.fillStyle = '#c98f2e';
      ctx.beginPath(); ctx.moveTo(215, 360); ctx.lineTo(275, 380); ctx.lineTo(275, 420); ctx.lineTo(215, 440); ctx.closePath(); ctx.fill();
    } else {
      ctx.fillStyle = '#5a5148';
      ctx.font = 'bold 14px sans-serif'; ctx.fillText('雾号座', 185, 445);
    }
    // bollard
    ctx.fillStyle = '#2a2f2b'; ctx.fillRect(420, 430, 50, 70);
    ctx.fillStyle = '#6e7d8a'; ctx.fillRect(410, 420, 70, 16);
    if (S.flags['bell-hung']) {
      ctx.strokeStyle = '#c98f2e'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(445, 420); ctx.lineTo(445, 400); ctx.stroke();
      ctx.fillStyle = '#c98f2e';
      ctx.beginPath(); ctx.arc(445, 398, 12, Math.PI, 0); ctx.fill();
    }
    // fish barrel
    ctx.fillStyle = '#6b4a2f';
    ctx.beginPath(); ctx.ellipse(640, 490, 46, 34, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c98f2e'; ctx.font = 'bold 14px sans-serif'; ctx.fillText('鱼干', 626, 470);
    // rope coil
    ctx.strokeStyle = '#c9a86e'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(1050, 500, 34, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(1050, 500, 20, 0, Math.PI * 2); ctx.stroke();
    // fog horn lying on the planks
    if (!S.flags['horn-taken']) {
      ctx.fillStyle = '#c98f2e';
      ctx.beginPath(); ctx.moveTo(300, 520); ctx.lineTo(350, 530); ctx.lineTo(350, 550); ctx.lineTo(300, 560); ctx.closePath(); ctx.fill();
    }
    fogBands(ctx, P, 9);
    drawHero(ctx, S.player.x, S.player.y, S.player.walking, frame);
  },
  hotspots(S) {
    return [
      { id: 'horn-seat', label: '雾号座', x: 180, y: 390, w: 90, h: 100,
        look: S.flags['horn-mounted'] ? '雾号喇叭装在座上，朝雾里张着口。拉一下，就能喊。' : '雾号座，空的。喇叭就躺在不远处的木板上，线断了。',
        use(api) {
          if (!S.flags['horn-mounted']) return '雾号座是空的——先把喇叭装上去。';
          if (S.solved['p09-foghorn']) return '雾号已经响过了，渡船回了一声长鸣。';
          api.solve('p09-foghorn');
          api.say('阿锈拉下绳索，雾号"呜——"地响起来，雾都被震开了。远处，渡船回了一声长鸣！');
          return true;
        },
        useItem(api, itemId) {
          if (itemId === 'wired-horn' && !S.flags['horn-mounted']) {
            S.flags['horn-mounted'] = true;
            api.removeItem('wired-horn');
            api.say('接线喇叭拧上雾号座，严丝合缝。拉一下绳索就能响。');
            return true;
          }
          return false;
        } },
      { id: 'horn', label: '雾号喇叭', x: 295, y: 515, w: 60, h: 50,
        look: '码头的雾号喇叭，铜皮的，线断了，喊不出声。',
        take: 'fog-horn' },
      { id: 'bollard', label: '系船柱', x: 410, y: 420, w: 70, h: 80,
        look: S.flags['bell-hung'] ? '雾铃挂在系船柱上，在雾里轻轻响。船靠铃声找得到码头。' : '系船柱，粗得抱不住。雾夜里，船靠铃声找它。',
        useItem(api, itemId) {
          if (itemId === 'fog-bell' && !S.flags['bell-hung']) {
            S.flags['bell-hung'] = true;
            api.removeItem('fog-bell');
            api.solve('p10-fogbell');
            api.say('雾铃挂上系船柱，"叮"一声，雾里传出轻轻的回响。');
            return true;
          }
          return false;
        } },
      { id: 'fishbarrel', label: '鱼干桶', x: 594, y: 450, w: 92, h: 70,
        look: '鱼干桶，渔民晒的鱼干堆在里头，硬邦邦的——铜牙只认这个。',
        use(api) {
          if (S.flags['fish-taken']) return '鱼干桶空了，剩几片鱼鳞。';
          S.flags['fish-taken'] = true;
          api.take('dried-fish');
          api.say('从鱼干桶里拿了一条晒得硬邦邦的鱼干。铜牙就认这个。');
          return '';
        } },
      { id: 'coil', label: '绳索', x: 1010, y: 460, w: 80, h: 80,
        look: '一盘结实的麻绳，系船、挂铃都靠它。',
        take: 'rope' },
      { id: 'ferry-view', label: '雾中的渡船', x: 820, y: 320, w: 340, h: 160,
        look: '渡船停在雾里，灯亮着，人影在甲板上走动。它在等桥修好，等雾散，等一声汽笛。' },
    ];
  },
};
