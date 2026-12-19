import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, CloseIcon, Heart } from './Icons.jsx'

const pad = (n) => String(n).padStart(2, '0')

/**
 * Fullscreen memory viewer. Rendered through a portal on <body>, so it sits
 * above the fixed header and is never clipped by a section.
 *  – Esc closes, ← / → browse, Tab stays inside, focus returns to the trigger
 *  – swipe left / right on touch screens
 */
export default function Lightbox({ items, index, onClose, onIndexChange }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const touchStart = useRef(null)
  const item = items[index]
  const total = items.length

  const go = useCallback(
    (dir) => {
      onIndexChange((index + dir + total) % total)
    },
    [index, total, onIndexChange],
  )

  /* lock the page behind the viewer */
  useEffect(() => {
    const html = document.documentElement
    html.classList.add('lightbox-open')
    return () => html.classList.remove('lightbox-open')
  }, [])

  /* focus moves in on open and returns to the polaroid on close */
  useEffect(() => {
    const previous = document.activeElement
    const raf = requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      cancelAnimationFrame(raf)
      if (previous && typeof previous.focus === 'function' && document.contains(previous)) {
        previous.focus({ preventScroll: true })
      }
    }
  }, [])

  /* keyboard: close, browse, keep Tab inside the dialog */
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        go(1)
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        go(-1)
        return
      }
      if (event.key === 'Tab') {
        const root = dialogRef.current
        if (!root) return
        const focusables = Array.from(root.querySelectorAll('button:not([disabled])'))
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        const active = document.activeElement
        if (event.shiftKey) {
          if (active === first || !root.contains(active)) {
            event.preventDefault()
            last.focus()
          }
        } else if (active === last || !root.contains(active)) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [go, onClose])

  const onBackdropDown = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  const onTouchStart = (event) => {
    const touch = event.changedTouches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const onTouchEnd = (event) => {
    if (!touchStart.current) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - touchStart.current.x
    const dy = touch.clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      go(dx < 0 ? 1 : -1)
    }
  }

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Memory viewer: ${item.title}`}
      ref={dialogRef}
      onMouseDown={onBackdropDown}
    >
      <div className="lightbox__glow" aria-hidden="true" />

      <div className="lightbox__top">
        <span className="lightbox__count" aria-hidden="true">
          <b>{pad(index + 1)}</b>
          <i />
          {pad(total)}
        </span>
        <button
          type="button"
          ref={closeRef}
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close memory viewer"
        >
          <CloseIcon size={20} />
        </button>
      </div>

      <div className="lightbox__body" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={() => go(-1)}
          aria-label="Previous memory"
        >
          <ChevronLeft size={24} />
        </button>

        <figure className="lightbox__figure" key={item.id}>
          <div className="lightbox__photo">
            <img src={item.src} alt={item.alt} width="960" height="1200" decoding="async" />
          </div>
          <figcaption className="lightbox__cap">
            <span className="lightbox__tag">{item.tag}</span>
            <p className="lightbox__title">{item.title}</p>
            <p className="lightbox__note">{item.note}</p>
            <span className="lightbox__heart" aria-hidden="true">
              <Heart size={11} />
            </span>
          </figcaption>
        </figure>

        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={() => go(1)}
          aria-label="Next memory"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="lightbox__dots">
        {items.map((m, i) => (
          <button
            key={m.id}
            type="button"
            className={`lightbox__dot ${i === index ? 'is-active' : ''}`.trim()}
            onClick={() => onIndexChange(i)}
            aria-label={`View memory ${i + 1}: ${m.title}`}
            aria-current={i === index ? 'true' : undefined}
          >
            <span />
          </button>
        ))}
      </div>
    </div>,
    document.body,
  )
}
