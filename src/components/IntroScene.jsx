import { useCallback, useEffect, useRef, useState } from 'react'
import { intro } from '../data/ammu-content.js'
import Envelope from './Envelope.jsx'
import { FloatingPetals } from './Floating.jsx'
import { Heart, Sparkle } from './Icons.jsx'
import { prefersReducedMotion, sparkleBurst } from '../lib/confetti.js'
import { asset } from '../lib/asset.js'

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

    // flap lifts (≈1s), letter rises (≈1.5s) → release a little shower of sparkles
    later(() => {
      const el = envRef.current
      if (el) {
        const rect = el.getBoundingClientRect()
        sparkleBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.4)
      }
    }, 1080)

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
