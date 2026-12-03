// Web Audio synthesized arcade / cyber sound effects (no audio files needed)
let ctx
const ac = () => {
  ctx ||= new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}
function osc(type, f0, f1, dur, peak = 0.25, delay = 0) {
  const c = ac(), t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(f0, t)
  o.frequency.exponentialRampToValueAtTime(Math.max(f1, 20), t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(peak, t + 0.008)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(c.destination)
  o.start(t); o.stop(t + dur + 0.05)
}
function noise(dur, peak = 0.2, hp = 2000) {
  const c = ac(), len = c.sampleRate * dur, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len)
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain()
  s.buffer = buf; f.type = 'highpass'; f.frequency.value = hp; g.gain.value = peak
  s.connect(f).connect(g).connect(c.destination); s.start()
}
export const SFX = {
  laser: () => { osc('sawtooth', 2000, 110, 0.35, 0.22); osc('square', 1000, 60, 0.3, 0.1) },
  pop: () => { osc('square', 280, 900, 0.1, 0.22); osc('sine', 900, 1500, 0.1, 0.2, 0.07) },
  drop: () => { osc('sine', 190, 30, 0.9, 0.8); osc('triangle', 95, 28, 0.9, 0.4); noise(0.25, 0.15, 3000) },
  powerup: () => [523, 659, 784, 1047, 1319].forEach((f, i) => osc('square', f, f * 1.004, 0.12, 0.15, i * 0.06)),
  coin: () => { osc('square', 988, 990, 0.08, 0.18); osc('square', 1319, 1322, 0.4, 0.18, 0.08) },
  wrong: () => { osc('sawtooth', 220, 70, 0.3, 0.2); osc('square', 160, 55, 0.35, 0.12, 0.05) },
  fanfare: () => { [392, 523, 659, 784].forEach((f, i) => osc('sawtooth', f, f * 1.003, 0.2, 0.12, i * 0.09)); osc('sine', 120, 40, 0.7, 0.5, 0.3); noise(0.2, 0.1, 5000) },
}
