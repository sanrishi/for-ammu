import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import IntroScene from './components/IntroScene.jsx'
import HeroScene from './components/HeroScene.jsx'
import WishScene from './components/WishScene.jsx'
import MemoriesScene from './components/MemoriesScene.jsx'
import AdoreScene from './components/AdoreScene.jsx'
import LetterScene from './components/LetterScene.jsx'
import FinaleScene from './components/FinaleScene.jsx'
import { useRevealObserver } from './hooks/useReveal.js'
import { clearConfetti, prefersReducedMotion } from './lib/confetti.js'

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  const [introMounted, setIntroMounted] = useState(true)
  const [replayKey, setReplayKey] = useState(0)

  useRevealObserver(introDone, replayKey)

  /* hold the page still while the envelope gate is in front of it */
  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('is-locked', !introDone)
    return () => html.classList.remove('is-locked')
  }, [introDone])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleEntered = useCallback(() => setIntroDone(true), [])
  const handleIntroFinished = useCallback(() => {
    setIntroMounted(false)
    // hand keyboard focus to the first button of the birthday scene
    requestAnimationFrame(() => {
      const active = document.activeElement
      if (!active || active === document.body) {
        document.querySelector('#hero .hero__actions .btn')?.focus({ preventScroll: true })
      }
    })
  }, [])

  const scrollToId = useCallback((id) => {
    const target = document.getElementById(id)
    if (!target) return
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [])

  const goToWish = useCallback(() => scrollToId('wish'), [scrollToId])
  const goToMemories = useCallback(() => scrollToId('memories'), [scrollToId])

  const handleReplay = useCallback(() => {
    clearConfetti()
    setReplayKey((key) => key + 1)
    setIntroDone(false)
    setIntroMounted(true)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  return (
    <>
      <Header visible={introDone} />

      {introMounted ? (
        <IntroScene onEntered={handleEntered} onFinished={handleIntroFinished} />
      ) : null}

      <div
        id="site"
        key={`site-${replayKey}`}
        className={`site ${introDone ? 'is-entered' : ''}`.trim()}
        inert={!introDone}
      >
        <main>
          <HeroScene active={introDone} onNext={goToWish} />
          <WishScene onNext={goToMemories} />
          <MemoriesScene />
          <AdoreScene />
          <LetterScene />
          <FinaleScene onReplay={handleReplay} />
        </main>
      </div>
    </>
  )
}
