import { useCallback, useEffect, useRef, useState } from 'react'
import { createAmbient } from '../lib/ambient.js'
import { Heart } from './Icons.jsx'

function NoteIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18V6l10-2v12" />
      <circle cx="6.5" cy="18" r="2.6" />
      <circle cx="16.5" cy="16" r="2.6" />
    </svg>
  )
}

export default function Header({ visible }) {
  const [playing, setPlaying] = useState(false)
  const ambientRef = useRef(null)

  useEffect(
    () => () => {
      ambientRef.current?.dispose()
      ambientRef.current = null
    },
    [],
  )

  const toggleMusic = useCallback(async () => {
    try {
      if (!ambientRef.current) ambientRef.current = createAmbient()
      const ambient = ambientRef.current
      if (playing) {
        ambient.stop()
        setPlaying(false)
      } else {
        await ambient.start()
        setPlaying(true)
      }
    } catch {
      setPlaying(false)
    }
  }, [playing])

  return (
    <header className={`site-header ${visible ? 'is-visible' : ''}`.trim()}>
      <a
        className="site-header__brand"
        href="#hero"
        aria-label="A Little World for Ammu — back to the top"
        tabIndex={visible ? 0 : -1}
      >
        <span className="site-header__mark" aria-hidden="true">
          <Heart size={13} />
        </span>
        <span className="site-header__name">
          Ammu&rsquo;s <em>little world</em>
        </span>
      </a>

      <button
        type="button"
        className={`music-toggle ${playing ? 'is-playing' : ''}`.trim()}
        onClick={toggleMusic}
        aria-pressed={playing}
        aria-label={playing ? 'Turn ambient music off' : 'Turn ambient music on'}
      >
        <span className="music-toggle__icon" aria-hidden="true">
          {playing ? (
            <span className="equalizer">
              <i />
              <i />
              <i />
              <i />
            </span>
          ) : (
            <NoteIcon />
          )}
        </span>
        <span className="music-toggle__label">{playing ? 'Music on' : 'Music off'}</span>
      </button>
    </header>
  )
}
