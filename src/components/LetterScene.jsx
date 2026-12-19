import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { intro, letter } from '../data/ammu-content.js'
import Envelope from './Envelope.jsx'
import { Heart, ReplayIcon, Sparkle, Sprig, WaxSeal } from './Icons.jsx'
import { prefersReducedMotion, sparkleBurst } from '../lib/confetti.js'
import { asset } from '../lib/asset.js'

const OPENING_MS = 1150

const PHASE_ANNOUNCEMENT = {
  closed: '',
  opening: 'Opening your letter…',
  writing: 'Your letter is unfolding.',
  done: 'The whole letter is revealed.',
}

/**
 * Scene 06 — a wax-sealed envelope that lifts open to reveal a stationery
 * card, then writes the letter out letter by letter. The full text is always
 * available to assistive tech (and can be shown instantly with the skip
 * button), and reduced-motion visitors get the finished letter right away.
 */
export default function LetterScene() {
  const [phase, setPhase] = useState('closed')
  const [typed, setTyped] = useState(0)
  const openTimer = useRef(null)
  const ctaRef = useRef(null)
  const envRef = useRef(null)

  const layout = useMemo(() => {
    const segments = [
      { key: 'greeting', role: 'greeting', text: letter.greeting },
      ...letter.paragraphs.map((text, i) => ({ key: `para-${i}`, role: 'para', text })),
      { key: 'closing', role: 'closing', text: letter.closing },
      { key: 'signoff', role: 'signoff', text: letter.signOff },
    ]
    let cursor = 0
    const items = segments.map((segment) => {
      const start = cursor
      cursor += segment.text.length
      return { ...segment, start, end: cursor }
    })
    return { items, total: cursor }
  }, [])

  const total = layout.total
  const paperActive = phase === 'writing' || phase === 'done'

  useEffect(
    () => () => {
      clearTimeout(openTimer.current)
    },
    [],
  )

  /* the typewriter: time-based so it always finishes at a calm, steady pace */
  useEffect(() => {
    if (phase !== 'writing') return undefined

    const duration = Math.min(8400, Math.max(4800, total * 19))
    const startedAt = performance.now()
    let raf = 0

    const step = (now) => {
      const progress = Math.min(1, (now - startedAt) / duration)
      setTyped(Math.min(total, Math.ceil(progress * total)))
      if (progress < 1) {
        raf = requestAnimationFrame(step)
      } else {
        setPhase('done')
      }
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [phase, total])

  const openLetter = useCallback(() => {
    if (phase !== 'closed') return

    // keep keyboard focus on a real control when the envelope overlay is used
    if (document.activeElement !== ctaRef.current) {
      requestAnimationFrame(() => ctaRef.current?.focus({ preventScroll: true }))
    }

    if (prefersReducedMotion()) {
      setTyped(total)
      setPhase('done')
      return
    }

    clearTimeout(openTimer.current)
    setPhase('opening')
    openTimer.current = setTimeout(() => {
      // the flap has opened and the letter is rising — let a little gold dust follow
      const el = envRef.current
      if (el) {
        const rect = el.getBoundingClientRect()
        sparkleBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.34, { count: 30, power: 7.4 })
      }
      setTyped(0)
      setPhase('writing')
    }, OPENING_MS)
  }, [phase, total])

  const skipTyping = useCallback(() => {
    clearTimeout(openTimer.current)
    setTyped(total)
    setPhase('done')
  }, [total])

  const resetLetter = useCallback(() => {
    clearTimeout(openTimer.current)
    setTyped(0)
    setPhase('closed')
  }, [])

  const handlePrimary = () => {
    if (phase === 'closed') openLetter()
    else if (phase === 'writing') skipTyping()
    else if (phase === 'done') resetLetter()
  }

  const ctaLabel =
    phase === 'writing' ? letter.typingSkip : phase === 'done' ? letter.ctaAgain : letter.cta

  const renderSegment = (segment) => {
    const visibleLength = Math.max(0, Math.min(segment.text.length, typed - segment.start))
    const visible = segment.text.slice(0, visibleLength)
    const rest = segment.text.slice(visibleLength)
    const caretHere = phase === 'writing' && typed >= segment.start && typed < segment.end

    return (
      <>
        {visible}
        {caretHere ? <span className="letter__caret" /> : null}
        {rest ? <span className="letter__rest">{rest}</span> : null}
      </>
    )
  }

  return (
    <section id="letter" className={`scene letter is-${phase}`} aria-labelledby="letter-title">
      <div className="letter__bg" aria-hidden="true">
        <div className="letter__glow letter__glow--a" />
        <div className="letter__glow letter__glow--b" />
        <img
          className="letter__print"
          src={asset('/assets/illustrations/botanical-roses-white.jpg')}
          alt=""
          width="746"
          height="1024"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="container letter__inner">
        <div className="letter__copy">
          <p className="eyebrow" data-reveal="up">
            <Sparkle size={9} />
            <span>{letter.eyebrow}</span>
            <Sparkle size={9} />
          </p>

          <h2 id="letter-title" className="letter__title" data-reveal="up" style={{ '--delay': '0.08s' }}>
            {letter.headingTop} <em>{letter.headingEm}</em>
          </h2>

          <p className="letter__intro" data-reveal="up" style={{ '--delay': '0.16s' }}>
            {letter.intro}
          </p>

          <div className="letter__actions" data-reveal="up" style={{ '--delay': '0.24s' }}>
            <button
              type="button"
              ref={ctaRef}
              className={`btn btn--lg letter__cta ${phase === 'done' ? 'btn--outline' : 'btn--primary'} ${phase === 'opening' ? 'is-waiting' : ''}`.trim()}
              onClick={handlePrimary}
              aria-disabled={phase === 'opening'}
            >
              <span>{ctaLabel}</span>
              <span className="btn__icon">
                {phase === 'done' ? (
                  <ReplayIcon size={15} />
                ) : phase === 'closed' ? (
                  <Heart size={13} />
                ) : (
                  <Sparkle size={14} />
                )}
              </span>
            </button>
          </div>

          <figure className="letter__keepsake" data-reveal="up" style={{ '--delay': '0.32s' }}>
            <span className="letter__keepsake-tape" aria-hidden="true" />
            <img
              src={letter.photo}
              alt={letter.photoAlt}
              width="1024"
              height="720"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <Heart size={10} />
              {letter.envelopeFrom}
            </figcaption>
          </figure>

          <Sprig className="letter__copy-sprig" size={92} />
        </div>

        <div className="letter__stage" data-reveal="zoom" style={{ '--delay': '0.18s' }}>
          <div className="letter__stage-backdrop" aria-hidden="true">
            <span className="letter__stage-halo" />
            <span className="letter__stage-ring" />
          </div>

          {/* the sealed envelope (shared component) */}
          <div className={`letter__env-layer is-${phase}`}>
            <div className="letter__env-inner" ref={envRef}>
              <Envelope
                open={phase !== 'closed'}
                sealLetter={intro.sealLetter}
                to={letter.envelopeTo}
                note={letter.envelopeNote}
              />
            </div>
            {phase === 'closed' ? (
              <button
                type="button"
                className="letter__env-hit"
                onClick={openLetter}
                aria-label={`${letter.cta} — open the sealed envelope`}
              />
            ) : null}
          </div>

          {/* the stationery card */}
          <article
            className={`letter__paper ${paperActive ? 'is-active' : ''}`.trim()}
            aria-hidden={!paperActive}
            aria-label="A little letter for Ammu"
          >
            <div className="sr-only">
              <p>{letter.greeting}</p>
              {letter.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <p>{letter.closing}</p>
              <p>{letter.signOff}</p>
            </div>

            <div className="letter__paper-frieze" aria-hidden="true" />
            <Sprig className="letter__paper-sprig" size={58} />

            <div className="letter__paper-content" aria-hidden="true">
              <div className="letter__paper-head">
                <span className="letter__paper-seal">
                  <WaxSeal letter={intro.sealLetter} size={54} />
                </span>
                <span className="letter__kicker">{letter.stationeryKicker}</span>
              </div>

              {layout.items.map((segment) => {
                if (segment.role === 'greeting') {
                  return (
                    <p key={segment.key} className="letter__greeting">
                      {renderSegment(segment)}
                    </p>
                  )
                }
                if (segment.role === 'para') {
                  return (
                    <p key={segment.key} className="letter__para">
                      {renderSegment(segment)}
                    </p>
                  )
                }
                if (segment.role === 'closing') {
                  return (
                    <p key={segment.key} className="letter__closing">
                      {renderSegment(segment)}
                    </p>
                  )
                }
                return (
                  <p key={segment.key} className="letter__signoff">
                    {renderSegment(segment)}
                  </p>
                )
              })}
            </div>
          </article>

          <p className="sr-only" aria-live="polite">
            {PHASE_ANNOUNCEMENT[phase]}
          </p>
        </div>
      </div>
    </section>
  )
}
