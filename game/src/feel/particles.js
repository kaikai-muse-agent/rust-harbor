// Floating feedback: pickup sparkles, combine flashes and drifting text.
// Particles live on the canvas overlay so a frozen frame still shows the juice.
export const particles = [];

export function burst(x, y, color, count = 14) {
  for (let i = 0; i < count; i += 1) {
    const a = Math.random() * Math.PI * 2;
    const speed = 30 + Math.random() * 90;
    particles.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 40, life: 0.7, max: 0.7, color, size: 2 + Math.random() * 3 });
  }
}

export function floatText(x, y, text, color = '#ffe9b0') {
  particles.push({ x, y, vx: 0, vy: -34, life: 1.4, max: 1.4, text, color, size: 18 });
}

export function stepParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i -= 1) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (!p.text) p.vy += 60 * dt;
  }
}

export function drawParticles(ctx) {
  for (const p of particles) {
    const alpha = Math.max(0, p.life / p.max);
    ctx.save();
    ctx.globalAlpha = alpha;
    if (p.text) {
      ctx.font = 'bold 18px sans-serif';
      ctx.fillStyle = p.color;
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 3;
      ctx.strokeText(p.text, p.x, p.y);
      ctx.fillText(p.text, p.x, p.y);
    } else {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
