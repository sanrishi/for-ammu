import { useCallback, useEffect, useRef, useState } from 'react'
import { wish } from '../data/ammu-content.js'
import CakeSvg from './CakeSvg.jsx'
import { CANDLES } from '../lib/candles.js'
import { ArrowRight, Sparkle } from './Icons.jsx'
import { celebrate, gentleRain, prefersReducedMotion, sparkleBurst } from '../lib/confetti.js'

export default function WishScene({ onNext, onAllBlown }) {
  const [blown, setBlown] = useState(() => CANDLES.map(() => false))
  const stageRef = useRef(null)
  const anyBlown = blown.some(Boolean)
  const remaining = blown.filter((b) => !b).length
  const allBlown = remaining === 0

  // `onAllBlown` runs straight from the tap so the next song may start within the
  // user gesture (mobile browsers require that for audio playback).
  const blowCandle = useCallback(
    (id) => {
      if (blown[id]) return
      const next = blown.map((isOut, i) => (i === id ? true : isOut))
      if (next.every(Boolean)) onAllBlown?.()
      setBlown(next)
    },
    [blown, onAllBlown],
  )

  const blowAll = useCallback(() => {
    if (allBlown) return
    onAllBlown?.()
    setBlown(CANDLES.map(() => true))
  }, [allBlown, onAllBlown])

  // the moment all candles go out → confetti and a little rain of joy
  useEffect(() => {
    if (!allBlown) return undefined
    const t1 = setTimeout(() => {
      if (prefersReducedMotion()) return
      const rect = stageRef.current?.getBoundingClientRect()
      celebrate('full')
      if (rect) sparkleBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.3)
    }, 380)
    const t2 = setTimeout(() => gentleRain(22), 1700)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [allBlown])

  return (
    <section
      id="wish"
      className={`scene wish ${allBlown ? 'is-wished' : ''}`.trim()}
      aria-labelledby="wish-title"
    >
      <div className="wish__bg" aria-hidden="true">
        <div className="wish__bokeh" />
        <div className="wish__glow wish__glow--warm" />
        <div className="wish__glow wish__glow--rose" />
        <div className="wish__grain" />
      </div>

      <div className="container wish__grid">
        <div className="wish__copy">
          <p className="eyebrow eyebrow--gold" data-reveal="up">
            <Sparkle size={9} />
            <span>{wish.eyebrow}</span>
            <Sparkle size={9} />
          </p>

          <h2 id="wish-title" className="wish__title" data-reveal="up" style={{ '--delay': '0.08s' }}>
            {wish.headingTop} <em>{wish.headingEm}</em>
            <Sparkle className="wish__title-spark" size={20} />
          </h2>

          <p className="wish__instructions" data-reveal="up" style={{ '--delay': '0.16s' }}>
            <span>{wish.instructions}</span>
            <span className="wish__hand">{wish.hint}</span>
          </p>

          <div className={`wish__message ${allBlown ? 'is-visible' : ''}`.trim()} aria-live="polite">
            <span className="wish__message-rule" aria-hidden="true" />
            <p className="wish__message-main">{wish.wishMessage}</p>
            <p className="wish__message-sub">{wish.wishSubmessage}</p>
          </div>

          <div className="wish__actions">
            {anyBlown && !allBlown ? (
              <button type="button" className="wish__blow-all" onClick={blowAll}>
                Blow out the rest
              </button>
            ) : null}

            <button
              type="button"
              className={`btn btn--cream btn--lg wish__next ${allBlown ? 'is-visible' : ''}`.trim()}
              onClick={onNext}
              tabIndex={allBlown ? 0 : -1}
              aria-hidden={!allBlown}
            >
              <span>{wish.nextCta}</span>
              <span className="btn__icon">
                <ArrowRight size={15} />
              </span>
            </button>
          </div>
        </div>

        <div className="wish__stage" data-reveal="zoom" style={{ '--delay': '0.14s' }}>
          <figure className="wish__photo" aria-hidden="true">
            <img src={wish.photo} alt="" loading="lazy" decoding="async" width="1024" height="683" />
          </figure>

          <div className={`cake-wrap ${allBlown ? 'is-wished' : ''}`.trim()} ref={stageRef}>
            <div className="cake-wrap__halo" aria-hidden="true" />
            <CakeSvg />

            {CANDLES.map((c) => {
              const out = blown[c.id]
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`flame ${out ? 'is-out' : ''}`.trim()}
                  style={{
                    left: `${c.flameLeft}%`,
                    top: `${c.flameTop}%`,
                    '--fd': `${c.id * 0.23}s`,
                  }}
                  onClick={() => blowCandle(c.id)}
                  disabled={out || allBlown}
                  aria-label={out ? `Candle ${c.id + 1} is blown out` : `Blow out candle ${c.id + 1}`}
                >
                  <span className="flame__glow" aria-hidden="true" />
                  <svg className="flame__svg" viewBox="0 0 40 64" aria-hidden="true">
                    <defs>
                      <radialGradient id={`flameGrad-${c.id}`} cx="50%" cy="72%" r="66%">
                        <stop offset="0%" stopColor="#FFFBE9" />
                        <stop offset="34%" stopColor="#FFE291" />
                        <stop offset="72%" stopColor="#FFB65A" />
                        <stop offset="100%" stopColor="#F18A4B" stopOpacity="0.9" />
                      </radialGradient>
                    </defs>
                    <path
                      className="flame__outer"
                      d="M20 3C26 14 32 22 31 33c-1 10-5 17-11 17s-11-7-12-17c-1-11 5-19 12-30Z"
                      fill={`url(#flameGrad-${c.id})`}
                    />
                    <path
                      className="flame__inner"
                      d="M20 22c4 6 6 11 5 16-1 5-2.5 8-5 8s-3.5-3-4.5-8c-1-5 1-10 4.5-16Z"
                      fill="#FFFBE6"
                      opacity="0.92"
                    />
                    <path d="M20 47v11" stroke="#4A2E3A" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                  <span className="flame__smoke" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </button>
              )
            })}
          </div>

          <p className="wish__counter" aria-live="polite">
            {allBlown ? (
              <span className="wish__counter-done">
                <Sparkle size={10} /> {wish.blownLabel} <Sparkle size={10} />
              </span>
            ) : (
              <span>
                <b>{remaining}</b> {wish.litLabel}
              </span>
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
