/**
 * A tiny generative ambient lullaby, built entirely with the Web Audio API.
 * No audio files, no licensing worries — just soft pads and occasional
 * music-box chimes. It opens with the site and plays until the birthday song
 * takes over (or the visitor mutes the music).
 */

const CHORDS = [
  [53, 57, 60, 64, 67], // Fmaj9
  [50, 53, 57, 60, 64], // Dm9
  [46, 53, 57, 62, 65], // Bbmaj7
  [48, 55, 60, 62, 64], // C6/9
]

const CHIME_NOTES = [72, 74, 77, 79, 81, 84, 86, 89] // F major pentatonic

const CHORD_LENGTH = 6.4 // seconds

// Building the reverb graph takes a few dozen milliseconds; let the tap's first
// animation frames paint before the lullaby fades in.
const GRAPH_DELAY_MS = 900

const midiToHz = (m) => 440 * 2 ** ((m - 69) / 12)

function makeReverbImpulse(ctx, seconds = 2.8) {
  const rate = ctx.sampleRate
  const length = Math.max(1, Math.floor(rate * seconds))
  const impulse = ctx.createBuffer(2, length, rate)
  // Smooth exponential tail, energy-normalised by hand so the convolver can skip
  // its own (heavier) normalisation pass. Both loops are a handful of milliseconds.
  const fall = Math.exp(-5.2 / length)
  let energy = 0
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel)
    let amp = 1
    for (let i = 0; i < length; i += 1) {
      const sample = (Math.random() * 2 - 1) * amp
      data[i] = sample
      energy += sample * sample
      amp *= fall
    }
  }
  const scale = 1 / Math.sqrt(energy || 1)
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel)
    for (let i = 0; i < length; i += 1) data[i] *= scale
  }
  return impulse
}

export function createAmbient() {
  let ctx = null
  let graphReady = false
  let master = null
  let wet = null
  let dry = null
  let padInput = null
  let running = false
  let wantRunning = false
  let startToken = 0
  let chordTimer = null
  let chordIndex = 0
  let buildTimer = null
  let suspendTimer = null
  const liveTimeouts = new Set()

  function ensureContext() {
    if (ctx) return true
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return false
    // Created inside the user gesture (or when autoplay is already allowed).
    ctx = new AC()
    return true
  }

  function buildGraph() {
    master = ctx.createGain()
    master.gain.value = 0.0001
    master.connect(ctx.destination)

    const convolver = ctx.createConvolver()
    convolver.normalize = false
    convolver.buffer = makeReverbImpulse(ctx)

    wet = ctx.createGain()
    wet.gain.value = 0.5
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

    graphReady = true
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

  function launch(token) {
    if (token !== startToken || !wantRunning || !running || !ctx) return
    if (!graphReady) buildGraph()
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

  async function start() {
    if (running) return true
    if (!ctx && !ensureContext()) return false
    wantRunning = true
    const token = (startToken += 1)
    if (suspendTimer) {
      clearTimeout(suspendTimer)
      suspendTimer = null
    }
    if (buildTimer) {
      clearTimeout(buildTimer)
      buildTimer = null
    }
    try {
      await ctx.resume()
    } catch {
      if (token === startToken) wantRunning = false
      return false
    }
    // stop() (or another start()) happened while we were waiting for the browser
    if (token !== startToken || !wantRunning || !ctx) return false
    running = true
    if (graphReady) {
      launch(token)
    } else {
      buildTimer = setTimeout(() => {
        buildTimer = null
        launch(token)
      }, GRAPH_DELAY_MS)
    }
    return true
  }

  function stop() {
    wantRunning = false
    startToken += 1
    if (buildTimer) {
      clearTimeout(buildTimer)
      buildTimer = null
    }
    if (!ctx || !running) return
    running = false
    if (chordTimer) clearInterval(chordTimer)
    chordTimer = null
    liveTimeouts.forEach((id) => clearTimeout(id))
    liveTimeouts.clear()

    if (!master) {
      // graph had not been built yet — just park the context again
      if (ctx.state === 'running') ctx.suspend().catch(() => {})
      return
    }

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
    wantRunning = false
    startToken += 1
    if (buildTimer) {
      clearTimeout(buildTimer)
      buildTimer = null
    }
    if (chordTimer) clearInterval(chordTimer)
    chordTimer = null
    liveTimeouts.forEach((id) => clearTimeout(id))
    liveTimeouts.clear()
    if (suspendTimer) clearTimeout(suspendTimer)
    suspendTimer = null
    running = false
    graphReady = false
    if (ctx) ctx.close().catch(() => {})
    ctx = null
    master = null
    wet = null
    dry = null
    padInput = null
  }

  return { start, stop, dispose, get running() { return running } }
}
