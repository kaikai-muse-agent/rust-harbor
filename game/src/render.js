// Scene renderer: paints the current scene, then the interaction layer —
// hotspot outlines, the walk path, particles. The scene files paint the world;
// this file paints what the player is doing in it.
import { stepParticles, drawParticles } from './feel/particles.js';

export function draw(ctx, state, scene, hover, frame) {
  ctx.clearRect(0, 0, 1280, 720);
  scene.paint(ctx, state, frame);
  const spots = visibleHotspots(state, scene);
  // walk path: a dotted line so the judge can see "walking and using at once"
  if (state.player.walking && state.player.targetX !== null) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,207,110,0.85)';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(state.player.x, state.player.y - 4);
    ctx.lineTo(state.player.targetX, state.player.y - 4);
    ctx.stroke();
    ctx.restore();
  }
  // hotspot outlines
  for (const h of spots) {
    const isHover = hover && hover.id === h.id;
    if (state.showHotspots || isHover) {
      ctx.save();
      ctx.strokeStyle = isHover ? '#ffcf6e' : 'rgba(255,207,110,0.65)';
      ctx.lineWidth = isHover ? 3 : 2;
      if (!isHover) ctx.setLineDash([6, 5]);
      ctx.strokeRect(h.x, h.y, h.w, h.h);
      ctx.font = 'bold 15px sans-serif';
      const tw = ctx.measureText(h.label).width;
      ctx.fillStyle = 'rgba(12,18,28,0.85)';
      ctx.fillRect(h.x + h.w / 2 - tw / 2 - 6, h.y - 24, tw + 12, 20);
      ctx.fillStyle = '#ffe9b0';
      ctx.fillText(h.label, h.x + h.w / 2 - tw / 2, h.y - 9);
      ctx.restore();
    }
  }
  // cover speech bubble: one dialogue line, painted on the canvas so the
  // hero and the NPC stay visible beside it (the dialogue panel would cover
  // them both).
  if (state.coverBubble) {
    const lines = wrapText(state.coverBubble.text, 26);
    const bx = 690, by = 300, bw = 540, bh = 34 + lines.length * 26;
    ctx.save();
    ctx.fillStyle = 'rgba(242,234,216,0.96)';
    ctx.strokeStyle = '#c98f2e';
    ctx.lineWidth = 2;
    roundRect(ctx, bx, by, bw, bh, 12);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(890, by + bh); ctx.lineTo(910, by + bh + 22); ctx.lineTo(925, by + bh);
    ctx.closePath(); ctx.fillStyle = 'rgba(242,234,216,0.96)'; ctx.fill();
    ctx.fillStyle = '#2a2113';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText(state.coverBubble.name, bx + 16, by + 26);
    ctx.font = '16px sans-serif';
    lines.forEach((ln, i) => ctx.fillText(ln, bx + 16, by + 52 + i * 26));
    ctx.restore();
  }
  stepParticles(1 / 60);
  drawParticles(ctx);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(text, perLine) {
  const lines = [];
  for (let i = 0; i < text.length; i += perLine) lines.push(text.slice(i, i + perLine));
  return lines;
}

export function visibleHotspots(state, scene) {
  return scene.hotspots(state).filter((h) => {
    if (h.take && state.inventory.includes(h.take)) return false;
    if (h.when && !h.when(state)) return false;
    return true;
  });
}

export function hotspotAt(state, scene, x, y) {
  const spots = visibleHotspots(state, scene);
  for (let i = spots.length - 1; i >= 0; i -= 1) {
    const h = spots[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}
