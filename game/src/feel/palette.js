// One palette per scene: every background is painted from its own signature
// colours, so no two rooms are a re-tint of the same room.
export const PALETTES = {
  workshop: { sky: ['#2b3648', '#171d29'], fog: 'rgba(190,200,215,0.10)', ground: '#3a2f26', accent: '#ffcf6e', wood: '#6b4a2f', metal: '#8a97ab' },
  // v2: bridge re-lit from foggy night to warm morning light — bright sky,
  // pale warm fog, sunlit wood and metal, so the cover reads at 768x480.
  bridge: { sky: ['#ffe7ae', '#ffbe78'], fog: 'rgba(255,226,170,0.10)', ground: '#6b4a2e', accent: '#ff9a3d', wood: '#a06a35', metal: '#b9c4d6' },
  lighthouse: { sky: ['#1e2c4a', '#0e1526'], fog: 'rgba(220,225,240,0.10)', ground: '#232a38', accent: '#ffe9a0', wood: '#4a3826', metal: '#b9c4d6' },
  market: { sky: ['#4a3040', '#1e1420'], fog: 'rgba(255,190,150,0.10)', ground: '#33261e', accent: '#ff6e6e', wood: '#7a4a2a', metal: '#c9a86e' },
  pier: { sky: ['#26343e', '#101820'], fog: 'rgba(200,215,225,0.22)', ground: '#2a2f2b', accent: '#7fd4c9', wood: '#4a3a28', metal: '#6e7d8a' },
  boiler: { sky: ['#3a2418', '#180f0a'], fog: 'rgba(255,150,80,0.10)', ground: '#2e2018', accent: '#ff7a3d', wood: '#5d3a22', metal: '#9a8a7a' },
  ferry: { sky: ['#2c3a55', '#121a2a'], fog: 'rgba(200,215,230,0.20)', ground: '#2c2a26', accent: '#ffd76e', wood: '#6b4a2f', metal: '#8a97ab' },
};

export function skyGradient(ctx, palette, height) {
  const g = ctx.createLinearGradient(0, 0, 0, height);
  g.addColorStop(0, palette.sky[0]);
  g.addColorStop(1, palette.sky[1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, height);
}

export function fogBands(ctx, palette, seed) {
  ctx.save();
  for (let i = 0; i < 5; i += 1) {
    const y = 120 + i * 90 + ((seed * 37 + i * 53) % 40);
    ctx.fillStyle = palette.fog;
    ctx.beginPath();
    ctx.ellipse(640, y, 700 - i * 60, 26 + i * 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Draw a simple readable figure: hooded repairwoman with an orange scarf.
// Silhouette-first: dark coat, orange scarf, tool belt — readable at a glance.
export function drawHero(ctx, x, y, walking, frame) {
  const bob = walking ? Math.sin(frame / 90) * 3 : 0;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.fillStyle = '#232c3d'; // coat
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.lineTo(-13, -58); ctx.lineTo(13, -58); ctx.lineTo(16, 0);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ff7a1f'; // scarf
  ctx.fillRect(-14, -56, 28, 7);
  ctx.fillRect(10, -50, 6, 22);
  ctx.fillStyle = '#e8c9a0'; // face
  ctx.beginPath(); ctx.arc(0, -68, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c3a4a'; // hood
  ctx.beginPath(); ctx.arc(0, -70, 13, Math.PI, 0); ctx.fill();
  ctx.fillRect(-13, -72, 26, 6);
  ctx.strokeStyle = '#c98f2e'; ctx.lineWidth = 3; // tool belt
  ctx.beginPath(); ctx.moveTo(-15, -22); ctx.lineTo(15, -22); ctx.stroke();
  ctx.fillStyle = '#c98f2e';
  ctx.fillRect(-18, -12, 5, 10); ctx.fillRect(13, -12, 5, 10);
  ctx.restore();
}

// Generic NPC figure: coat colour, hat style and height vary per person.
export function drawNpc(ctx, x, y, coat, hat, tall) {
  const h = tall || 62;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.lineTo(-12, -h); ctx.lineTo(12, -h); ctx.lineTo(15, 0);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(0, -h - 10, 10, 0, Math.PI * 2); ctx.fill();
  if (hat === 'cap') {
    ctx.fillStyle = '#3a2c1c';
    ctx.beginPath(); ctx.arc(0, -h - 12, 11, Math.PI, 0); ctx.fill();
    ctx.fillRect(-11, -h - 13, 26, 4);
  } else if (hat === 'shawl') {
    ctx.fillStyle = '#7a5a8a';
    ctx.beginPath(); ctx.arc(0, -h - 9, 13, Math.PI, 0); ctx.fill();
    ctx.fillRect(-13, -h - 10, 26, 14);
  } else if (hat === 'beanie') {
    ctx.fillStyle = '#c94a3d';
    ctx.beginPath(); ctx.arc(0, -h - 11, 11, Math.PI, 0); ctx.fill();
  } else if (hat === 'bandana') {
    ctx.fillStyle = '#3d6e8a';
    ctx.beginPath(); ctx.arc(0, -h - 11, 11, Math.PI, 0); ctx.fill();
  } else {
    ctx.fillStyle = '#e8c9a0';
    ctx.beginPath(); ctx.arc(0, -h - 11, 8, Math.PI, 0); ctx.fill();
  }
  ctx.restore();
}
