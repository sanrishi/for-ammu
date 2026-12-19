/**
 * Music director for the site.
 *
 * Two tracks share one on/off switch:
 *   1. "ambient"  — the generative Web Audio lullaby (src/lib/ambient.js), default on.
 *   2. "song"     — the birthday track (public/sound/…), switched in the moment all
 *                   candles have been blown out.
 *
 * Browsers only allow audio after a user gesture, so the UI starts in the "on"
 * state and playback begins automatically on the first tap / key press (or
 * immediately when the browser's autoplay policy already allows sound).
 */

import { createAmbient } from './ambient.js'
import { asset } from './asset.js'

const SONG_URL = asset('/sound/atlasaudio-birthday-606219.mp3')
const SONG_VOLUME = 0.42
const SONG_FADE_IN_MS = 1500
const SONG_FADE_OUT_MS = 800
const FADE_STEP_MS = 40

// Let the tap's first animation frames paint before audio starts up, and wait
// until the envelope is open before fetching the MP3.
const UNLOCK_DELAY_MS = 150
const SONG_PRELOAD_DELAY_MS = 1800

const clampVolume = (value) => Math.max(0, Math.min(1, value))

/** Chrome lets us ask whether sound may start without a gesture; other browsers wait for one. */
function autoplayAllowed() {
  if (typeof navigator === 'undefined' || typeof navigator.getAutoplayPolicy !== 'function') return false
  try {
    return navigator.getAutoplayPolicy('audiocontext') === 'allowed'
  } catch {
    return false
  }
}

/**
 * Safari (especially on iPhone / iPad) only unlocks Web Audio when the context is
 * created or resumed synchronously inside the gesture handler. Chromium, Firefox
 * and Android browsers keep the activation around, so they can start a beat later.
 */
function needsSyncUnlock() {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent || ''
  const touchApple = /iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  if (touchApple) return true
  return /safari/i.test(ua) && !/chrome|chromium|crios|fxios|android|edg/i.test(ua)
}

export function createMusic() {
  let ambient = null
  let song = null
  let track = 'ambient'
  let enabled = true
  let disposed = false
  let fadeTimer = null
  let unlockTimer = null
  let preloadTimer = null
  let playToken = 0

  function getSong() {
    if (song) return song
    song = new Audio()
    song.preload = 'auto'
    song.loop = true
    song.volume = 0
    song.src = SONG_URL
    return song
  }

  function scheduleSongPreload() {
    if (disposed || song || preloadTimer) return
    preloadTimer = setTimeout(() => {
      preloadTimer = null
      if (!disposed && enabled) getSong()
    }, SONG_PRELOAD_DELAY_MS)
  }

  function cancelFade() {
    if (fadeTimer) {
      clearInterval(fadeTimer)
      fadeTimer = null
    }
  }

  function fadeSong(target, ms, onDone) {
    const el = getSong()
    cancelFade()
    const from = el.volume
    const to = clampVolume(target)
    if (ms <= 0 || Math.abs(to - from) < 0.005) {
      el.volume = to
      onDone?.()
      return
    }
    const startedAt = performance.now()
    fadeTimer = setInterval(() => {
      if (disposed) {
        cancelFade()
        return
      }
      const progress = Math.min(1, (performance.now() - startedAt) / ms)
      el.volume = clampVolume(from + (to - from) * progress)
      if (progress >= 1) {
        cancelFade()
        onDone?.()
      }
    }, FADE_STEP_MS)
  }

  function startAmbient() {
    if (disposed || !enabled || track !== 'ambient') return
    if (!ambient) ambient = createAmbient()
    ambient.start().catch(() => {})
  }

  function startSong() {
    if (disposed || !enabled || track !== 'song') return
    const el = getSong()
    if (!el.paused) {
      if (el.volume < SONG_VOLUME - 0.005) fadeSong(SONG_VOLUME, SONG_FADE_IN_MS)
      return
    }
    const token = (playToken += 1)
    el.volume = 0
    let promise
    try {
      promise = el.play()
    } catch {
      return
    }
    fadeSong(SONG_VOLUME, SONG_FADE_IN_MS)
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => {
        // Autoplay blocked (or the file could not load): stay at zero and let the
        // next user gesture retry through `unlock()`.
        if (token !== playToken || disposed) return
        if (enabled && track === 'song' && el.paused) {
          cancelFade()
          el.volume = 0
        }
      })
    }
  }

  function stopSong(reset = false) {
    if (!song) return
    if (song.paused) {
      cancelFade()
      song.volume = 0
      if (reset) song.currentTime = 0
      return
    }
    fadeSong(0, SONG_FADE_OUT_MS, () => {
      if (enabled && track === 'song') return
      song.pause()
      song.volume = 0
      if (reset) {
        try {
          song.currentTime = 0
        } catch {
          /* ignore */
        }
      }
    })
  }

  function sync() {
    if (disposed || !enabled) return
    if (track === 'song') startSong()
    else startAmbient()
  }

  function setEnabled(next) {
    if (disposed) return
    enabled = Boolean(next)
    if (enabled) {
      sync()
      if (track === 'ambient') scheduleSongPreload()
    } else {
      ambient?.stop()
      stopSong()
    }
  }

  /**
   * Called once on page load. Starts straight away only when the browser's autoplay
   * policy permits it — otherwise the first gesture (`unlock`) starts playback, which
   * avoids Chrome's blocked-AudioContext console warning.
   */
  function open() {
    if (!autoplayAllowed() || disposed) return
    sync()
    scheduleSongPreload()
  }

  function scheduleUnlock() {
    if (unlockTimer || disposed) return
    unlockTimer = setTimeout(() => {
      unlockTimer = null
      if (disposed || !enabled) return
      sync()
      scheduleSongPreload()
    }, UNLOCK_DELAY_MS)
  }

  /** Called on tap / click / key press so gesture-gated audio can begin. */
  function unlock() {
    if (disposed) return
    if (needsSyncUnlock()) {
      if (!enabled) return
      sync()
      scheduleSongPreload()
      return
    }
    scheduleUnlock()
  }

  /** Cross-fade from the ambient lullaby to the birthday song (all candles out). */
  function switchToSong() {
    if (disposed || track === 'song') return
    track = 'song'
    getSong()
    ambient?.stop()
    if (enabled) startSong()
  }

  /** Go back to the opening lullaby (used when she replays the little world). */
  function switchToAmbient() {
    if (disposed) return
    const leavingSong = track === 'song'
    track = 'ambient'
    if (leavingSong) stopSong(true)
    if (enabled) startAmbient()
  }

  function dispose() {
    if (disposed) return
    disposed = true
    if (unlockTimer) {
      clearTimeout(unlockTimer)
      unlockTimer = null
    }
    if (preloadTimer) {
      clearTimeout(preloadTimer)
      preloadTimer = null
    }
    cancelFade()
    ambient?.dispose()
    ambient = null
    if (song) {
      song.pause()
      song = null
    }
  }

  return {
    open,
    setEnabled,
    unlock,
    switchToSong,
    switchToAmbient,
    dispose,
    get enabled() {
      return enabled
    },
    get track() {
      return track
    },
  }
}
