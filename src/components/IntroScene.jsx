import { useCallback, useEffect, useRef, useState } from 'react'
import { intro } from '../data/ammu-content.js'
import Envelope from './Envelope.jsx'
import { FloatingPetals } from './Floating.jsx'
import { Heart, Sparkle } from './Icons.jsx'
import { prefersReducedMotion, sparkleBurst } from '../lib/confetti.js'
import { asset } from '../lib/asset.js'

/* twinkling star dust that dances around the envelope as it opens */
const TWINKLES = [
  { x: -7, y: 20, size: 18, delay: 0.2, tone: 'gold', rot: -12 },
  { x: 5, y: 2, size: 13, delay: 0.42, tone: 'peach', rot: 18 },
  { x: 20, y: -18, size: 21, delay: 0.55, tone: 'gold', rot: 8 },
  { x: 35, y: -27, size: 12, delay: 0.76, tone: 'rose', rot: -20 },
  { x: 50, y: -36, size: 28, delay: 0.64, tone: 'gold', rot: 0 },
  { x: 65, y: -25, size: 14, delay: 0.86, tone: 'peach', rot: 22 },
  { x: 81, y: -17, size: 20, delay: 0.48, tone: 'gold', rot: -10 },
  { x: 98, y: 3, size: 13, delay: 0.68, tone: 'rose', rot: 16 },
  { x: 107, y: 26, size: 17, delay: 0.34, tone: 'gold', rot: 6 },
  { x: 101, y: 58, size: 12, delay: 0.95, tone: 'peach', rot: -18 },
  { x: 88, y: 90, size: 16, delay: 0.8, tone: 'gold', rot: 14 },
  { x: 68, y: 105, size: 11, delay: 1.08, tone: 'rose', rot: -8 },
  { x: 24, y: 103, size: 15, delay: 1.0, tone: 'gold', rot: 10 },
  { x: 2, y: 84, size: 12, delay: 0.9, tone: 'peach', rot: -16 },
  { x: -7, y: 54, size: 16, delay: 0.6, tone: 'rose', rot: 12 },
  { x: 26, y: -7, size: 6, delay: 0.4, tone: 'gold', rot: 0, dot: true },
  { x: 58, y: -8, size: 5, delay: 0.82, tone: 'peach', rot: 0, dot: true },
  { x: 75, y: 9, size: 6, delay: 1.12, tone: 'gold', rot: 0, dot: true },
  { x: 14, y: 72, size: 5, delay: 1.18, tone: 'rose', rot: 0, dot: true },
  { x: 92, y: 70, size: 6, delay: 0.72, tone: 'peach', rot: 0, dot: true },
  { x: 42, y: -16, size: 5, delay: 1.05, tone: 'gold', rot: 0, dot: true },
]

const SPARK_DUST = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * 360 + (i % 2 ? 9 : -7)
  return {
    angle,
    dist: 84 + ((i * 37) % 96),
    delay: (i % 5) * 0.06,
    size: i % 3 === 0 ? 12 : i % 3 === 1 ? 8 : 5,
    star: i % 2 === 0,
  }
})

export default function IntroScene({ onEntered, onFinished }) {
  const [open, setOpen] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const envRef = useRef(null)
  const timers = useRef([])
  const startedRef = useRef(false)

  useEffect(() => {
    const list = timers.current
    return () => {
      list.forEach((id) => clearTimeout(id))
    }
  }, [])

  const begin = useCallback(() => {
    if (startedRef.current) return
    startedRef.current = true
    const reduced = prefersReducedMotion()
    const later = (fn, ms) => {
      timers.current.push(setTimeout(fn, ms))
    }

    setOpen(true)

    if (reduced) {
      later(() => {
        setLeaving(true)
        onEntered?.()
      }, 420)
      later(() => onFinished?.(), 1300)
      return
    }

    // flap lifts (≈1s) while the letter rises (≈1.5s) → two little showers of gold dust
    later(() => {
      const el = envRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      sparkleBurst(cx, rect.top + rect.height * 0.34, { count: 42, power: 8.6, size: [4, 10.5] })
      sparkleBurst(cx, rect.top + rect.height * 0.02, {
        count: 22,
        power: 6.2,
        ttl: [50, 90],
        size: [3, 8],
        delay: 340,
      })
    }, 960)

    // let the moment breathe, then dissolve the gate into the birthday hero
    later(() => {
      setLeaving(true)
      onEntered?.()
    }, 2350)

    later(() => onFinished?.(), 3400)
  }, [onEntered, onFinished])

  return (
    <div
      className={`intro ${open ? 'is-open' : ''} ${leaving ? 'is-leaving' : ''}`.trim()}
      role="dialog"
      aria-modal="true"
      aria-label={`${intro.eyebrow} — open your surprise`}
    >
      {/* atmospheric backdrop */}
      <div className="intro__bg" aria-hidden="true">
        <div className="intro__grain" />
        <div className="intro__glow intro__glow--a" />
        <div className="intro__glow intro__glow--b" />
        <div className="intro__glow intro__glow--c" />

        <figure className="intro__photo intro__photo--left">
          <img src={asset('/assets/flowers/peony-bouquet.jpg')} alt="" loading="eager" decoding="async" />
        </figure>

        <figure className="intro__print intro__print--right">
          <img src={asset('/assets/illustrations/botanical-rose-red.jpg')} alt="" loading="eager" decoding="async" />
          <figcaption>roses are for you</figcaption>
        </figure>

        <figure className="intro__photo intro__photo--corner">
          <img src={asset('/assets/flowers/peonies-closeup.jpg')} alt="" loading="eager" decoding="async" />
        </figure>

        <FloatingPetals count={8} />
      </div>

      <div className="intro__content">
        <p className="intro__eyebrow">
          <Sparkle size={10} />
          <span>{intro.eyebrow}</span>
          <Sparkle size={10} />
        </p>

        <h2 className="intro__title">
          <span>{intro.headingTop}</span>
          <em>{intro.headingEm}</em>
        </h2>

        <p className="intro__sub">{intro.subtext}</p>

        <div className="intro__envelope-wrap">
          <span className="intro__rays" aria-hidden="true" />
          <button
            ref={envRef}
            type="button"
            className="intro__env-btn"
            onClick={begin}
            disabled={open}
            aria-label={intro.envelopeAria}
          >
            <Envelope
              open={open}
              sealLetter={intro.sealLetter}
              to={intro.letterTo}
              note={intro.letterNote}
              className="envelope--intro"
            />
            <span className="intro__shine" aria-hidden="true" />
            <span className="intro__burst" aria-hidden="true">
              {SPARK_DUST.map((d, i) => (
                <span
                  key={i}
                  className={`intro__spark ${d.star ? 'is-star' : 'is-dot'}`}
                  style={{
                    '--a': `${d.angle}deg`,
                    '--dist': `${d.dist}px`,
                    '--delay': `${d.delay}s`,
                    '--sz': `${d.size}px`,
                  }}
                >
                  {d.star ? <Sparkle size={d.size} /> : <i />}
                </span>
              ))}
            </span>
          </button>
          <div className="intro__twinkles" aria-hidden="true">
            {TWINKLES.map((t, i) => (
              <span
                key={i}
                className={`intro__twinkle intro__twinkle--${t.tone} ${t.dot ? 'is-dot' : 'is-star'}`}
                style={{
                  '--x': `${t.x}%`,
                  '--y': `${t.y}%`,
                  '--sz': `${t.size}px`,
                  '--delay': `${t.delay}s`,
                  '--rot': `${t.rot}deg`,
                }}
              >
                {t.dot ? <i /> : <Sparkle size={t.size} />}
              </span>
            ))}
          </div>
        </div>

        <div className="intro__actions">
          <button type="button" className="btn btn--primary btn--lg" onClick={begin} disabled={open}>
            <span>{intro.cta}</span>
            <span className="btn__icon">
              <Heart size={13} />
            </span>
          </button>
        </div>

        <p className="intro__foot">
          <span className="intro__foot-line" />
          {intro.footnote}
          <span className="intro__foot-line" />
        </p>
      </div>
    </div>
  )
}
