// Tiny procedural sound effects via the Web Audio API — no asset files.
let ctx = null
let muted = false

function ac() {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)()
    } catch {
      ctx = null
    }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume()
  return ctx
}

export function initAudio() {
  ac()
}

export function setMuted(m) {
  muted = m
}
export function isMuted() {
  return muted
}

function tone(freq, dur, type = 'sine', gain = 0.08, when = 0) {
  const c = ac()
  if (!c || muted) return
  const t = c.currentTime + when
  const osc = c.createOscillator()
  const g = c.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(gain, t + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  osc.connect(g).connect(c.destination)
  osc.start(t)
  osc.stop(t + dur + 0.02)
}

export function playCoin() {
  tone(880, 0.09, 'square', 0.05)
  tone(1320, 0.12, 'square', 0.045, 0.05)
}

export function playVisit() {
  tone(523, 0.14, 'triangle', 0.07)
  tone(659, 0.14, 'triangle', 0.07, 0.08)
  tone(784, 0.22, 'triangle', 0.07, 0.16)
}

export function playEngine() {
  // soft start blip
  tone(180, 0.18, 'sawtooth', 0.03)
}

export function playComplete() {
  const notes = [523, 659, 784, 1046, 1318]
  notes.forEach((n, i) => tone(n, 0.3, 'triangle', 0.08, i * 0.12))
}
