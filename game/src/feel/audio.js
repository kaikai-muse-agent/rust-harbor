// Program-synthesized sound effects: every blip is an oscillator, no audio files.
let audioCtx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ctx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, dur, type, vol, when = 0) {
  if (muted) return;
  const ac = ctx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, ac.currentTime + when);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + when + dur);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(ac.currentTime + when);
  osc.stop(ac.currentTime + when + dur);
}

export const sfx = {
  pickup() { tone(660, 0.12, 'sine', 0.18); tone(880, 0.14, 'sine', 0.15, 0.07); },
  combine() { tone(523, 0.12, 'triangle', 0.2); tone(659, 0.12, 'triangle', 0.2, 0.08); tone(784, 0.2, 'triangle', 0.2, 0.16); },
  unlock() { [392, 523, 659, 784].forEach((f, i) => tone(f, 0.18, 'triangle', 0.2, i * 0.09)); },
  fail() { tone(220, 0.18, 'square', 0.08); tone(180, 0.22, 'square', 0.08, 0.1); },
  talk() { tone(440, 0.06, 'sine', 0.1); tone(520, 0.06, 'sine', 0.1, 0.06); },
  step() { tone(140, 0.05, 'sine', 0.06); },
  horn() { tone(196, 0.5, 'sawtooth', 0.12); tone(147, 0.5, 'sawtooth', 0.1, 0.05); },
  click() { tone(800, 0.05, 'sine', 0.1); },
  steam() { tone(1200, 0.4, 'sine', 0.05); tone(900, 0.4, 'sine', 0.04, 0.1); },
};
