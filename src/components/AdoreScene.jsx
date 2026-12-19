import { useCallback, useState } from 'react'
import { adore } from '../data/ammu-content.js'
import { CardIcon, Heart, Sparkle } from './Icons.jsx'
import { asset } from '../lib/asset.js'

function TurnGlyph({ size = 13 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 12a8 8 0 0 1-13.7 5.6M4 12a8 8 0 0 1 13.7-5.6" />
      <path d="M18 2.8v4.4h-4.4M6 21.2v-4.4h4.4" />
    </svg>
  )
}

export default function AdoreScene() {
  const [flipped, setFlipped] = useState({})

  const toggleCard = useCallback((id) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }))
  }, [])

  const turned = adore.cards.filter((card) => flipped[card.id]).length

  return (
    <section id="adore" className="scene adore" aria-labelledby="adore-title">
      <div className="adore__bg" aria-hidden="true">
        <div className="adore__glow adore__glow--a" />
        <div className="adore__glow adore__glow--b" />
        <div className="adore__dots" />
        <img
          className="adore__bloom adore__bloom--left"
          src={asset('/assets/illustrations/botanical-rose-pink.jpg')}
          alt=""
          width="739"
          height="1024"
          loading="lazy"
          decoding="async"
        />
        <img
          className="adore__bloom adore__bloom--right"
          src={asset('/assets/illustrations/botanical-rose-red.jpg')}
          alt=""
          width="768"
          height="1024"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="container adore__inner">
        <header className="adore__head">
          <p className="eyebrow" data-reveal="up">
            <Sparkle size={9} />
            <span>{adore.eyebrow}</span>
            <Sparkle size={9} />
          </p>
          <h2 id="adore-title" className="adore__title" data-reveal="up" style={{ '--delay': '0.08s' }}>
            {adore.headingTop} <em>{adore.headingEm}</em>
          </h2>
          <p className="adore__hint" data-reveal="up" style={{ '--delay': '0.16s' }}>
            <span className="adore__hint-icon" aria-hidden="true">
              <TurnGlyph size={13} />
            </span>
            <span>{adore.hint}</span>
          </p>
        </header>

        <div className="adore__grid">
          {adore.cards.map((card, i) => {
            const isFlipped = Boolean(flipped[card.id])
            return (
              <div
                key={card.id}
                className={`adore-card-wrap tint-${card.tint}`}
                data-reveal="up"
                style={{ '--delay': `${(i % 4) * 0.08}s` }}
              >
                <button
                  type="button"
                  className={`adore-card ${isFlipped ? 'is-flipped' : ''}`.trim()}
                  onClick={() => toggleCard(card.id)}
                  aria-pressed={isFlipped}
                  aria-label={
                    isFlipped
                      ? `${card.title}. ${card.message} Tap to turn the card back.`
                      : `${card.title}. Tap to turn the card over.`
                  }
                >
                  <span className="adore-card__inner">
                    <span className="adore-card__face adore-card__front" aria-hidden={isFlipped}>
                      <span className="adore-card__no" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="adore-card__icon">
                        <CardIcon name={card.icon} size={27} />
                      </span>
                      <span className="adore-card__title">{card.title}</span>
                      <span className="adore-card__turn" aria-hidden="true">
                        <span>turn over</span>
                        <TurnGlyph size={12} />
                      </span>
                      <Sparkle className="adore-card__corner" size={13} />
                    </span>

                    <span className="adore-card__face adore-card__back" aria-hidden={!isFlipped}>
                      <span className="adore-card__back-quote" aria-hidden="true">
                        &ldquo;
                      </span>
                      <span className="adore-card__back-icon" aria-hidden="true">
                        <CardIcon name={card.icon} size={18} />
                      </span>
                      <span className="adore-card__message">{card.message}</span>
                      <span className="adore-card__back-foot" aria-hidden="true">
                        <span className="adore-card__back-rule" />
                        <Heart size={11} />
                        <span className="adore-card__back-rule" />
                      </span>
                      <span className="adore-card__sheen" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </div>
            )
          })}
        </div>

        <div className="adore__progress" aria-hidden="true">
          <span
            className="adore__progress-fill"
            style={{ transform: `scaleX(${turned / adore.cards.length})` }}
          />
        </div>
      </div>
    </section>
  )
}
