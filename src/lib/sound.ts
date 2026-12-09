/** Tiny WebAudio synth — no audio files needed. Mute state lives in memory only. */
let ctx: AudioContext | null = null;
let muted = false;
const listeners = new Set<(m: boolean) => void>();

export const isMuted = () => muted;
export function setMuted(m: boolean) {
  muted = m;
  listeners.forEach((l) => l(m));
}
export function onMuteChange(l: (m: boolean) => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

export function tone(freq: number, duration = 0.1, type: OscillatorType = 'sine', volume = 0.15, slideTo?: number) {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const t = ac.currentTime;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + duration);
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + duration + 0.02);
}

export const sfx = {
  click: () => tone(660, 0.05, 'square', 0.06),
  good: () => tone(880, 0.12, 'sine', 0.15, 1320),
  bad: () => tone(220, 0.25, 'sawtooth', 0.1, 110),
  pop: () => tone(520, 0.08, 'triangle', 0.15, 900),
  hit: () => tone(300, 0.06, 'square', 0.08),
  boom: () => tone(140, 0.4, 'sawtooth', 0.15, 40),
  win: () => {
    [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.15, 'triangle', 0.15), i * 110));
  },
  lose: () => {
    [392, 330, 262].forEach((f, i) => setTimeout(() => tone(f, 0.2, 'sawtooth', 0.08), i * 150));
  },
};
