/**
 * A tiny generative ambient lullaby, built entirely with the Web Audio API.
 * No audio files, no licensing worries — just soft pads and occasional
 * music-box chimes. It only ever starts after the visitor presses play.
 */

const CHORDS = [
  [53, 57, 60, 64, 67], // Fmaj9
  [50, 53, 57, 60, 64], // Dm9
  [46, 53, 57, 62, 65], // Bbmaj7
  [48, 55, 60, 62, 64], // C6/9
]

const CHIME_NOTES = [72, 74, 77, 79, 81, 84, 86, 89] // F major pentatonic

const CHORD_LENGTH = 6.4 // seconds

const midiToHz = (m) => 440 * 2 ** ((m - 69) / 12)

function makeReverbImpulse(ctx, seconds = 3.6, decay = 2.4) {
  const rate = ctx.sampleRate
  const length = Math.floor(rate * seconds)
  const impulse = ctx.createBuffer(2, length, rate)
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel)
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** decay
    }
  }
  return impulse
}

export function createAmbient() {
  let ctx = null
  let master = null
  let wet = null
  let dry = null
  let padInput = null
  let running = false
  let chordTimer = null
  let chordIndex = 0
  let suspendTimer = null
  const liveTimeouts = new Set()

  function build() {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return false
    ctx = new AC()

    master = ctx.createGain()
    master.gain.value = 0.0001
    master.connect(ctx.destination)

    const convolver = ctx.createConvolver()
    convolver.buffer = makeReverbImpulse(ctx)

    wet = ctx.createGain()
    wet.gain.value = 0.62
    wet.connect(convolver)
    convolver.connect(master)

    dry = ctx.createGain()
    dry.gain.value = 0.55
    dry.connect(master)

    // shared low-pass for the pad voices
    const padFilter = ctx.createBiquadFilter()
    padFilter.type = 'lowpass'
    padFilter.frequency.value = 1150
    padFilter.Q.value = 0.4
    padInput = ctx.createGain()
    padInput.gain.value = 1
    padInput.connect(padFilter)
    padFilter.connect(dry)
    padFilter.connect(wet)

    return true
  }

  function playPadChord(notes, startAt, duration) {
    notes.forEach((midi, index) => {
      const freq = midiToHz(midi)
      const voiceLevel = (index === 0 ? 0.05 : 0.036) // root a touch louder
      const attack = 2.6
      const release = 3.4

      const env = ctx.createGain()
      env.gain.setValueAtTime(0.0001, startAt)
      env.gain.linearRampToValueAtTime(voiceLevel, startAt + attack)
      env.gain.setValueAtTime(voiceLevel, startAt + duration - 0.4)
      env.gain.exponentialRampToValueAtTime(0.0001, startAt + duration + release)
      env.connect(padInput)

      const oscA = ctx.createOscillator()
      oscA.type = 'triangle'
      oscA.frequency.value = freq
      oscA.detune.value = -5

      const oscB = ctx.createOscillator()
      oscB.type = 'sine'
      oscB.frequency.value = freq
      oscB.detune.value = 6
      const bLevel = ctx.createGain()
      bLevel.gain.value = 0.55

      oscA.connect(env)
      oscB.connect(bLevel)
      bLevel.connect(env)

      const stopAt = startAt + duration + release + 0.2
      oscA.start(startAt)
      oscB.start(startAt)
      oscA.stop(stopAt)
      oscB.stop(stopAt)
    })
  }

  function scheduleNextChord() {
    if (!running) return
    const startAt = ctx.currentTime + 0.08
    playPadChord(CHORDS[chordIndex % CHORDS.length], startAt, CHORD_LENGTH)
    // a faint high shimmer an octave above the root
    const root = CHORDS[chordIndex % CHORDS.length][0] + 24
    playChime(midiToHz(root), startAt + 0.2, 0.018, 3.6)
    chordIndex += 1
  }

  function playChime(freq, startAt, level = 0.06, decay = 2.8) {
    if (!ctx) return
    const env = ctx.createGain()
    env.gain.setValueAtTime(0.0001, startAt)
    env.gain.linearRampToValueAtTime(level, startAt + 0.012)
    env.gain.exponentialRampToValueAtTime(0.0001, startAt + decay)

    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = freq

    const harmonic = ctx.createOscillator()
    harmonic.type = 'sine'
    harmonic.frequency.value = freq * 2.004
    const harmonicLevel = ctx.createGain()
    harmonicLevel.gain.value = 0.22

    let out = env
    if (ctx.createStereoPanner) {
      const panner = ctx.createStereoPanner()
      panner.pan.value = (Math.random() - 0.5) * 1.1
      env.connect(panner)
      out = panner
    }
    out.connect(dry)
    out.connect(wet)

    osc.connect(env)
    harmonic.connect(harmonicLevel)
    harmonicLevel.connect(env)

    osc.start(startAt)
    harmonic.start(startAt)
    osc.stop(startAt + decay + 0.1)
    harmonic.stop(startAt + decay + 0.1)
  }

  function scheduleChime() {
    if (!running) return
    const note = CHIME_NOTES[Math.floor(Math.random() * CHIME_NOTES.length)]
    const when = ctx.currentTime + 0.05
    playChime(midiToHz(note), when, 0.055 + Math.random() * 0.025, 2.6 + Math.random() * 0.8)
    // occasionally add a soft answering note a moment later
    if (Math.random() > 0.55) {
      const partner = CHIME_NOTES[Math.floor(Math.random() * CHIME_NOTES.length)]
      playChime(midiToHz(partner), when + 0.28 + Math.random() * 0.25, 0.035, 2.4)
    }
    const wait = 1400 + Math.random() * 2300
    const id = setTimeout(() => {
      liveTimeouts.delete(id)
      scheduleChime()
    }, wait)
    liveTimeouts.add(id)
  }

  async function start() {
    if (running) return
    if (!ctx && !build()) return
    if (suspendTimer) {
      clearTimeout(suspendTimer)
      suspendTimer = null
    }
    try {
      await ctx.resume()
    } catch {
      /* ignore */
    }
    running = true
    const now = ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now)
    master.gain.linearRampToValueAtTime(0.85, now + 2.2)

    chordIndex = 0
    scheduleNextChord()
    chordTimer = setInterval(scheduleNextChord, CHORD_LENGTH * 1000)
    const firstChime = setTimeout(() => {
      liveTimeouts.delete(firstChime)
      scheduleChime()
    }, 1700)
    liveTimeouts.add(firstChime)
  }

  function stop() {
    if (!ctx || !running) return
    running = false
    if (chordTimer) clearInterval(chordTimer)
    chordTimer = null
    liveTimeouts.forEach((id) => clearTimeout(id))
    liveTimeouts.clear()

    const now = ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(master.gain.value, now)
    master.gain.linearRampToValueAtTime(0.0001, now + 0.9)
    suspendTimer = setTimeout(() => {
      suspendTimer = null
      if (!running && ctx && ctx.state === 'running') {
        ctx.suspend().catch(() => {})
      }
    }, 1100)
  }

  function dispose() {
    if (chordTimer) clearInterval(chordTimer)
    liveTimeouts.forEach((id) => clearTimeout(id))
    liveTimeouts.clear()
    if (suspendTimer) clearTimeout(suspendTimer)
    running = false
    if (ctx) ctx.close().catch(() => {})
    ctx = null
  }

  return { start, stop, dispose, get running() { return running } }
}
