import { useCallback, useRef, useState } from 'react'
import { memories, memoriesSection } from '../data/ammu-content.js'
import { ArrowRight, Heart, Sparkle } from './Icons.jsx'
import Lightbox from './Lightbox.jsx'
import { prefersReducedMotion } from '../lib/confetti.js'

function ZoomGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5M8 10.5h5M10.5 8v5" />
    </svg>
  )
}

export default function MemoriesScene() {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [active, setActive] = useState(0)
  const gridRef = useRef(null)
  const scrollTick = useRef(0)

  const handleScroll = useCallback(() => {
    if (scrollTick.current) return
    scrollTick.current = requestAnimationFrame(() => {
      scrollTick.current = 0
      const grid = gridRef.current
      if (!grid) return
      const center = grid.scrollLeft + grid.clientWidth / 2
      let best = 0
      let bestDist = Infinity
      Array.from(grid.children).forEach((child, i) => {
        const dist = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center)
        if (dist < bestDist) {
          bestDist = dist
          best = i
        }
      })
      setActive(best)
    })
  }, [])

  const scrollToCard = useCallback((i) => {
    const grid = gridRef.current
    const child = grid?.children[i]
    if (!grid || !child) return
    grid.scrollTo({
      left: child.offsetLeft - (grid.clientWidth - child.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }, [])

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  return (
    <section id="memories" className="scene memories" aria-labelledby="memories-title">
      <div className="memories__bg" aria-hidden="true">
        <div className="memories__paper" />
        <div className="memories__wash memories__wash--a" />
        <div className="memories__wash memories__wash--b" />
      </div>

      <div className="container memories__inner">
        <header className="memories__head">
          <p className="eyebrow" data-reveal="up">
            <Sparkle size={9} />
            <span>{memoriesSection.eyebrow}</span>
            <Sparkle size={9} />
          </p>
          <h2 id="memories-title" className="memories__title" data-reveal="up" style={{ '--delay': '0.08s' }}>
            {memoriesSection.headingTop} <em>{memoriesSection.headingEm}</em>
          </h2>
          <p className="memories__intro" data-reveal="up" style={{ '--delay': '0.16s' }}>
            {memoriesSection.intro}
          </p>
        </header>

        <div className="memories__decor">
          <figure className="memories__collage" data-reveal="left">
            <span className="memories__decor-tape" aria-hidden="true" />
            <img
              src={memoriesSection.decorations.collage}
              alt={memoriesSection.decorations.collageAlt}
              width="1024"
              height="680"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <p className="memories__note" data-reveal="zoom" style={{ '--delay': '0.1s' }}>
            <Heart size={11} />
            <span>{memoriesSection.decorations.note}</span>
            <Heart size={11} />
          </p>

          <figure className="memories__wreath" data-reveal="right">
            <img
              src={memoriesSection.decorations.wreath}
              alt={memoriesSection.decorations.wreathAlt}
              width="900"
              height="893"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>

        <div
          className="memories__grid"
          ref={gridRef}
          onScroll={handleScroll}
          role="list"
          aria-label="Photo memories"
        >
          {memories.map((m, i) => (
            <div
              className="memories__item"
              key={m.id}
              role="listitem"
              data-reveal="up"
              style={{ '--delay': `${(i % 3) * 0.09}s` }}
            >
              <button
                type="button"
                className={`memory memory--${m.tape}`}
                onClick={() => setLightboxIndex(i)}
                aria-label={`${m.title}, ${m.tag} — open photo in viewer`}
                aria-haspopup="dialog"
              >
                <span className={`memory__tape memory__tape--${m.tape}`} aria-hidden="true" />
                <span className="memory__frame">
                  <span className="memory__photo">
                    <img
                      src={m.src}
                      alt={m.alt}
                      width="960"
                      height="1200"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="memory__zoom" aria-hidden="true">
                      <ZoomGlyph />
                    </span>
                  </span>
                  <span className="memory__caption">
                    <span className="memory__title">{m.title}</span>
                    <span className="memory__tag">{m.tag}</span>
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>

        <div className="memories__mobile-bar">
          <p className="memories__swipe">
            <span className="memories__swipe-arrow" aria-hidden="true">
              <ArrowRight size={13} />
            </span>
            {memoriesSection.swipeHint}
          </p>
          <div className="memories__dots" role="group" aria-label="Choose a memory">
            {memories.map((m, i) => (
              <button
                key={m.id}
                type="button"
                className={`memories__dot ${active === i ? 'is-active' : ''}`.trim()}
                onClick={() => scrollToCard(i)}
                aria-label={`Scroll to ${m.title}`}
                aria-current={active === i ? 'true' : undefined}
              >
                <span />
              </button>
            ))}
          </div>
        </div>
      </div>

      {lightboxIndex !== null ? (
        <Lightbox
          items={memories}
          index={lightboxIndex}
          onClose={closeLightbox}
          onIndexChange={setLightboxIndex}
        />
      ) : null}
    </section>
  )
}
