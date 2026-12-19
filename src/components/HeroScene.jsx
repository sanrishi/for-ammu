import { hero } from '../data/ammu-content.js'
import { FloatingPetals } from './Floating.jsx'
import { ArrowDown, ArrowRight, Heart, Sparkle, Sprig } from './Icons.jsx'

export default function HeroScene({ active, onNext }) {
  return (
    <section
      id="hero"
      className={`scene hero ${active ? 'is-active' : ''}`.trim()}
      aria-labelledby="hero-title"
    >
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grain" />
        <div className="hero__glow hero__glow--a" />
        <div className="hero__glow hero__glow--b" />
        <FloatingPetals count={6} />
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow heroAnim" style={{ '--d': '0.05s' }}>
            <Sparkle size={9} />
            <span>{hero.eyebrow}</span>
            <Sparkle size={9} />
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__line heroAnim" style={{ '--d': '0.14s' }}>
              {hero.titleLine1}
            </span>
            <span className="hero__line hero__line--em heroAnim" style={{ '--d': '0.26s' }}>
              <em>{hero.titleEm}</em>
              <svg className="hero__doodle" viewBox="0 0 120 22" aria-hidden="true">
                <path
                  d="M4 14C26 5 56 4 86 9c10 2 20 4 30 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M16 20c22-7 46-8 72-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </svg>
            </span>
            <span className="hero__line heroAnim" style={{ '--d': '0.38s' }}>
              {hero.titleLine3}
              <Sparkle className="hero__title-spark" size={24} />
            </span>
          </h1>

          <p className="hero__subtitle heroAnim" style={{ '--d': '0.52s' }}>
            {hero.subtitle}
          </p>

          <div className="hero__actions heroAnim" style={{ '--d': '0.64s' }}>
            <button type="button" className="btn btn--primary btn--lg" onClick={onNext}>
              <span>{hero.cta}</span>
              <span className="btn__icon">
                <ArrowRight size={15} />
              </span>
            </button>
            <span className="hero__handnote">
              <Heart size={12} />
              {hero.littleNote}
            </span>
          </div>
        </div>

        <div className="hero__visual">
          <Sprig className="hero__sprig" size={150} />
          <span className="hero__ring" aria-hidden="true" />

          <div className="hero__arch heroAnim" style={{ '--d': '0.3s' }}>
            <div className="hero__arch-inner">
              <img
                src={hero.image}
                alt={hero.imageAlt}
                width="1024"
                height="683"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>

          <div className="hero__polaroid heroAnim" style={{ '--d': '0.68s' }}>
            <span className="hero__polaroid-tape" aria-hidden="true" />
            <div className="hero__polaroid-img">
              <img
                src={hero.polaroidImage}
                alt={hero.polaroidAlt}
                width="1024"
                height="741"
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="hero__polaroid-cap">
              {hero.polaroidCaption}
              <Heart size={11} />
            </span>
          </div>

          <div className="hero__stamp heroAnim" style={{ '--d': '0.82s' }} aria-hidden="true">
            <svg viewBox="0 0 120 120" className="hero__stamp-text">
              <defs>
                <path id="heroStampPath" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" />
              </defs>
              <text>
                <textPath href="#heroStampPath" textLength="281" lengthAdjust="spacing">
                  {hero.stampText}
                </textPath>
              </text>
            </svg>
            <span className="hero__stamp-heart">
              <Heart size={18} />
            </span>
          </div>

          <Sparkle className="hero__spark hero__spark--1" size={22} />
          <Sparkle className="hero__spark hero__spark--2" size={14} />
          <Sparkle className="hero__spark hero__spark--3" size={16} />
        </div>
      </div>

      <button
        type="button"
        className="hero__scroll"
        onClick={onNext}
        aria-label={`${hero.scrollHint} — go to the next surprise`}
      >
        <span>{hero.scrollHint}</span>
        <span className="hero__scroll-arrow" aria-hidden="true">
          <ArrowDown size={14} />
        </span>
      </button>
    </section>
  )
}
