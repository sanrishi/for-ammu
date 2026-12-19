/**
 * Tiny dependency-free confetti engine.
 * One fixed, pointer-transparent canvas is created lazily and shared by the
 * whole page. Every burst is cheap (transform-free 2D canvas, DPR aware).
 */

const PALETTE = [
  '#E7B7C5', '#D9A6B0', '#F3D9A4', '#C9A46A', '#E8DDF7',
  '#FFF6E8', '#A8B9A4', '#B97C8B', '#F7C9D4',
]

const GOLD_PALETTE = ['#F3D9A4', '#E7C588', '#FFF3D6', '#E9B7C4', '#F8E7EC', '#D9A6B0']

let canvas = null
let ctx = null
let particles = []
let rafId = null
let dpr = 1
let vw = 0
let vh = 0
const timeouts = new Set()

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function ensureCanvas() {
  if (canvas) return
  canvas = document.createElement('canvas')
  canvas.className = 'confetti-canvas'
  canvas.setAttribute('aria-hidden', 'true')
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '400',
  })
  document.body.appendChild(canvas)
  ctx = canvas.getContext('2d')
  resize()
  window.addEventListener('resize', resize)
}

function resize() {
  if (!canvas) return
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  vw = window.innerWidth
  vh = window.innerHeight
  canvas.width = Math.round(vw * dpr)
  canvas.height = Math.round(vh * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

function drawStar(c, r) {
  c.beginPath()
  for (let i = 0; i < 8; i += 1) {
    const radius = i % 2 === 0 ? r : r * 0.36
    const angle = (i * Math.PI) / 4
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (i === 0) c.moveTo(x, y)
    else c.lineTo(x, y)
  }
  c.closePath()
  c.fill()
}

function drawParticle(p) {
  ctx.save()
  ctx.translate(p.x, p.y)
  ctx.rotate(p.rot)
  ctx.globalAlpha = p.alpha
  ctx.fillStyle = p.color
  if (p.shape === 'circle') {
    ctx.beginPath()
    ctx.arc(0, 0, p.w * 0.5, 0, Math.PI * 2)
    ctx.fill()
  } else if (p.shape === 'star') {
    drawStar(ctx, p.w * 0.85)
  } else {
    // ribbon / paper strip with a gentle flutter
    ctx.scale(1, Math.max(0.2, Math.abs(Math.cos(p.flip))))
    ctx.beginPath()
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(-p.w / 2, -p.h / 2, p.w, p.h, Math.min(2, p.w / 3))
    } else {
      ctx.rect(-p.w / 2, -p.h / 2, p.w, p.h)
    }
    ctx.fill()
  }
  ctx.restore()
}

function tick() {
  if (!ctx) return
  ctx.clearRect(0, 0, vw, vh)
  for (let i = particles.length - 1; i >= 0; i -= 1) {
    const p = particles[i]
    p.age += 1
    p.vy += p.gravity
    p.vx *= p.drag
    p.vy *= p.drag
    p.x += p.vx + Math.sin((p.age + p.seed) * 0.05) * p.sway
    p.y += p.vy
    p.rot += p.vr
    p.flip += p.flipSpeed
    const remaining = p.ttl - p.age
    if (remaining < 26) p.alpha = Math.max(0, p.baseAlpha * (remaining / 26))
    if (p.age >= p.ttl || p.y > vh + 60) {
      particles.splice(i, 1)
      continue
    }
    drawParticle(p)
  }
  if (particles.length > 0) {
    rafId = requestAnimationFrame(tick)
  } else {
    rafId = null
    ctx.clearRect(0, 0, vw, vh)
  }
}

function makeParticle(x, y, opts) {
  const {
    angle = -90,
    spread = 70,
    power = 10,
    colors = PALETTE,
    shapes = ['rect', 'rect', 'circle', 'star'],
    gravity = 0.26,
    drag = 0.986,
    ttl = [80, 150],
    size = [5, 11],
    alpha = 0.95,
  } = opts
  const rad = ((angle + (Math.random() - 0.5) * spread) * Math.PI) / 180
  const velocity = power * (0.45 + Math.random() * 0.75)
  const w = size[0] + Math.random() * (size[1] - size[0])
  const h = shapes.includes('star') ? w : w * (0.35 + Math.random() * 0.9)
  return {
    x,
    y,
    vx: Math.cos(rad) * velocity + (Math.random() - 0.5) * 1.6,
    vy: Math.sin(rad) * velocity + (Math.random() - 0.5) * 1.2,
    w,
    h,
    shape: shapes[Math.floor(Math.random() * shapes.length)],
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.24,
    flip: Math.random() * Math.PI * 2,
    flipSpeed: 0.06 + Math.random() * 0.12,
    gravity,
    drag,
    sway: 0.2 + Math.random() * 0.45,
    seed: Math.random() * 100,
    age: 0,
    ttl: ttl[0] + Math.random() * (ttl[1] - ttl[0]),
    baseAlpha: alpha,
    alpha,
  }
}

/** Fire a burst of confetti from a point (viewport coordinates). */
export function burst(x, y, opts = {}) {
  if (typeof window === 'undefined') return
  if (prefersReducedMotion()) return
  ensureCanvas()
  if (!vw || !vh) resize()
  const { count = 26, delay = 0 } = opts
  const fire = () => {
    for (let i = 0; i < count; i += 1) {
      particles.push(makeParticle(x, y, opts))
    }
    if (!rafId) rafId = requestAnimationFrame(tick)
  }
  if (delay > 0) {
    const id = setTimeout(() => {
      timeouts.delete(id)
      fire()
    }, delay)
    timeouts.add(id)
  } else {
    fire()
  }
}

/** Soft golden sparkle dust — used for the envelope openings. */
export function sparkleBurst(x, y, opts = {}) {
  if (prefersReducedMotion()) return
  burst(x, y, {
    count: 34,
    spread: 360,
    power: 8.2,
    colors: GOLD_PALETTE,
    shapes: ['star', 'circle', 'star', 'star'],
    gravity: 0.045,
    drag: 0.955,
    ttl: [60, 105],
    size: [4, 10],
    alpha: 1,
    ...opts,
  })
}

/** A short, joyful multi-burst celebration. */
export function celebrate(intensity = 'full') {
  if (typeof window === 'undefined') return
  if (prefersReducedMotion()) return
  ensureCanvas()
  const cx = vw / 2
  const big = intensity === 'full'
  // centre pop
  burst(cx, vh * 0.42, {
    count: big ? 60 : 30,
    spread: 360,
    power: big ? 13 : 9,
    shapes: ['rect', 'circle', 'star', 'rect'],
    ttl: [110, 190],
    size: [6, 12],
  })
  // left & right cannons, staggered
  burst(vw * 0.06, vh * 0.78, {
    count: big ? 42 : 22,
    angle: -62,
    spread: 46,
    power: big ? 18 : 13,
    ttl: [120, 200],
  })
  burst(vw * 0.94, vh * 0.78, {
    count: big ? 42 : 22,
    angle: -118,
    spread: 46,
    power: big ? 18 : 13,
    ttl: [120, 200],
  })
  if (big) {
    burst(vw * 0.2, vh * 0.9, {
      count: 26, angle: -78, spread: 34, power: 20, ttl: [110, 180], delay: 350,
    })
    burst(vw * 0.8, vh * 0.9, {
      count: 26, angle: -102, spread: 34, power: 20, ttl: [110, 180], delay: 420,
    })
    burst(cx, vh * 0.3, {
      count: 34, spread: 360, power: 9, colors: GOLD_PALETTE,
      shapes: ['star', 'circle', 'star'], gravity: 0.08, drag: 0.96, ttl: [70, 120], delay: 700, size: [5, 10],
    })
  }
}

/** Gentle celebratory rain from the top of the screen. */
export function gentleRain(count = 34) {
  if (typeof window === 'undefined' || prefersReducedMotion()) return
  ensureCanvas()
  for (let i = 0; i < count; i += 1) {
    const x = Math.random() * vw
    const y = -30 - Math.random() * 160
    const p = makeParticle(x, y, {
      angle: 90,
      spread: 24,
      power: 2.2,
      gravity: 0.045,
      drag: 0.995,
      ttl: [240, 360],
      size: [5, 10],
      alpha: 0.85,
    })
    p.vx = (Math.random() - 0.5) * 0.8
    p.vy = 0.4 + Math.random() * 0.8
    particles.push(p)
  }
  if (!rafId) rafId = requestAnimationFrame(tick)
}

/** Remove every particle (used on replay). */
export function clearConfetti() {
  particles = []
  timeouts.forEach((id) => clearTimeout(id))
  timeouts.clear()
  if (ctx) ctx.clearRect(0, 0, vw, vh)
}
