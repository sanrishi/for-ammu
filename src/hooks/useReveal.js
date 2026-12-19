import { useEffect } from 'react'

/**
 * Adds `.is-in` to every `[data-reveal]` element inside `#site` as it scrolls
 * into view. Re-runs when the gate lifts (`active`) or the world is replayed
 * (`replayKey`), so the scroll story starts fresh each time.
 */
export function useRevealObserver(active, replayKey) {
  useEffect(() => {
    if (!active) return undefined
    const root = document.getElementById('site')
    if (!root) return undefined

    const nodes = Array.from(root.querySelectorAll('[data-reveal]'))
    if (nodes.length === 0) return undefined

    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-in'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    )

    // a frame's delay lets the browser settle the freshly-active layout
    let raf = requestAnimationFrame(() => {
      nodes.forEach((node) => observer.observe(node))
    })

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [active, replayKey])
}
