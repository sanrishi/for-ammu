import { useCallback, useEffect, useRef, useState } from 'react'
import { credits, finale } from '../data/ammu-content.js'
import { StarField } from './Floating.jsx'
import { Heart, ReplayIcon, Sparkle } from './Icons.jsx'
import { celebrate, gentleRain, sparkleBurst } from '../lib/confetti.js'
import { asset } from '../lib/asset.js'

export default function FinaleScene({ onReplay }) {
  const [revealed, setRevealed] = useState(false)
  const starRef = useRef(null)
  const rainTimer = useRef(null)

  useEffect(
    () => () => {
      clearTimeout(rainTimer.current)
    },
    [],
  )

  const handleStar = useCallback(() => {
    const rect = starRef.current?.getBoundingClientRect()
    const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const cy = rect ? rect.top + rect.height / 2 : window.innerHeight / 2

    if (revealed) {
      sparkleBurst(cx, cy)
      return
    }

    setRevealed(true)
    sparkleBurst(cx, cy)
    celebrate('full')
    clearTimeout(rainTimer.current)
    rainTimer.current = setTimeout(() => gentleRain(26), 950)
  }, [revealed])

  return (
    <section
      id="finale"
      className={`scene finale ${revealed ? 'is-revealed' : ''}`.trim()}
      aria-labelledby="finale-title"
    >
      <div className="finale__bg" aria-hidden="true">
        <div className="finale__sky" />
        <div className="finale__veil" />
        <div className="finale__aurora" />
        <StarField count={64} />
        <div className="finale__moon" />
        <img
          className="finale__floral finale__floral--left"
          src={asset('/assets/illustrations/rose-line-art.jpg')}
          alt=""
          width="1024"
          height="1024"
          loading="lazy"
          decoding="async"
        />
        <img
          className="finale__floral finale__floral--right"
          src={asset('/assets/illustrations/rose-engraving.jpg')}
          alt=""
          width="683"
          height="1024"
          loading="lazy"
          decoding="async"
        />
        <div className="finale__vignette" />
      </div>

      <div className="container finale__inner">
        <p className="eyebrow eyebrow--gold" data-reveal="up">
          <Sparkle size={9} />
          <span>{finale.eyebrow}</span>
          <Sparkle size={9} />
        </p>

        <h2 id="finale-title" className="finale__title" data-reveal="up" style={{ '--delay': '0.08s' }}>
          {finale.headingTop} <em>{finale.headingEm}</em>
        </h2>

        <p className="finale__message" data-reveal="up" style={{ '--delay': '0.16s' }}>
          {finale.message}
        </p>

        <div className="finale__star-stage" data-reveal="zoom" style={{ '--delay': '0.24s' }}>
          <p className={`finale__star-hint ${revealed ? 'is-hidden' : ''}`.trim()} aria-hidden={revealed}>
            <span>{finale.starHint}</span>
            <svg className="finale__hint-arrow" viewBox="0 0 30 40" aria-hidden="true">
              <path
                d="M6 5c14 4 21 16 18 30"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M17 28l7 9 7-9"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </p>

          <button
            type="button"
            ref={starRef}
            className={`finale__star ${revealed ? 'is-found' : ''}`.trim()}
            onClick={handleStar}
            aria-label={finale.starAria}
            aria-expanded={revealed}
            aria-controls="finale-secret"
          >
            <span className="finale__star-halo" aria-hidden="true" />
            <span className="finale__star-ring" aria-hidden="true" />
            <span className="finale__star-ring finale__star-ring--2" aria-hidden="true" />
            <svg className="finale__star-svg" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <radialGradient id="finaleStarGold" cx="42%" cy="36%" r="72%">
                  <stop offset="0%" stopColor="#FFFEF4" />
                  <stop offset="34%" stopColor="#FFEFC0" />
                  <stop offset="72%" stopColor="#F4CB7B" />
                  <stop offset="100%" stopColor="#DCA254" />
                </radialGradient>
              </defs>
              <path
                d="M60 4c5.8 30.2 25.8 50.2 56 56-30.2 5.8-50.2 25.8-56 56-5.8-30.2-25.8-50.2-56-56 30.2-5.8 50.2-25.8 56-56Z"
                fill="url(#finaleStarGold)"
              />
              <path
                d="M60 31c2.6 15 14 26.4 29 29-15 2.6-26.4 14-31 29-2.6-15-14-26.4-29-29 15-2.6 26.4-14 31-29Z"
                fill="#FFFDF2"
                opacity="0.5"
              />
              <circle cx="60" cy="58" r="7" fill="#FFFFFF" opacity="0.9" />
            </svg>
            <Sparkle className="finale__star-spark finale__star-spark--1" size={13} />
            <Sparkle className="finale__star-spark finale__star-spark--2" size={9} />
            <Sparkle className="finale__star-spark finale__star-spark--3" size={11} />
          </button>
        </div>

        <div className="finale__secret" id="finale-secret" aria-live="polite" aria-atomic="true">
          {revealed ? (
            <div className="finale__secret-card">
              <p className="finale__secret-kicker">
                <Sparkle size={8} />
                <span>{finale.secretKicker}</span>
                <Sparkle size={8} />
              </p>
              <p className="finale__secret-lead">{finale.hiddenLead}</p>
              <p className="finale__secret-message">{finale.hiddenMessage}</p>
            </div>
          ) : null}
        </div>

        {revealed ? (
          <div className="finale__cheer">
            <h3 className="finale__cheer-title">{finale.celebrationTitle}</h3>
            <p className="finale__cheer-sub">{finale.celebrationSub}</p>
          </div>
        ) : null}

        <footer className="finale__footer">
          <p className="finale__footer-note">
            <Heart size={11} />
            <span>{finale.footer}</span>
          </p>
          <button type="button" className="finale__replay" onClick={onReplay}>
            <ReplayIcon size={14} />
            <span>{finale.replay}</span>
          </button>

          <details className="finale__credits">
            <summary>{credits.summary}</summary>
            <div className="finale__credits-body">
              {credits.paragraphs.map((segments, i) => (
                <p key={i}>
                  {segments.map((segment, j) =>
                    segment.href ? (
                      <a key={j} href={segment.href} target="_blank" rel="noopener noreferrer">
                        {segment.t}
                      </a>
                    ) : (
                      <span key={j}>{segment.t}</span>
                    ),
                  )}
                </p>
              ))}
            </div>
          </details>
        </footer>
      </div>
    </section>
  )
}
