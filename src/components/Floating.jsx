import { PetalShape } from './Icons.jsx'

const PETAL_PRESETS = [
  { x: '5%', s: 20, d: '19s', delay: '-2s', drift: '70px', spin: '300deg', o: 0.72, flip: '4.2s' },
  { x: '16%', s: 13, d: '24s', delay: '-11s', drift: '-40px', spin: '-260deg', o: 0.6, flip: '5.4s' },
  { x: '29%', s: 24, d: '21s', delay: '-7s', drift: '100px', spin: '340deg', o: 0.55, flip: '4.8s' },
  { x: '43%', s: 14, d: '27s', delay: '-16s', drift: '40px', spin: '280deg', o: 0.62, flip: '5.8s' },
  { x: '57%', s: 18, d: '20s', delay: '-4s', drift: '-80px', spin: '-320deg', o: 0.66, flip: '4.4s' },
  { x: '69%', s: 26, d: '25s', delay: '-13s', drift: '60px', spin: '320deg', o: 0.5, flip: '5.2s' },
  { x: '81%', s: 15, d: '22s', delay: '-9s', drift: '-60px', spin: '-290deg', o: 0.68, flip: '4.6s' },
  { x: '92%', s: 21, d: '18s', delay: '-1s', drift: '50px', spin: '350deg', o: 0.58, flip: '5.6s' },
  { x: '36%', s: 11, d: '29s', delay: '-20s', drift: '-30px', spin: '240deg', o: 0.5, flip: '6.2s' },
  { x: '75%', s: 12, d: '30s', delay: '-24s', drift: '80px', spin: '-250deg', o: 0.48, flip: '6s' },
]

/** Soft rose petals drifting slowly down a section. Purely decorative. */
export function FloatingPetals({ count = 8, className = '' }) {
  return (
    <div className={`petals ${className}`.trim()} aria-hidden="true">
      {PETAL_PRESETS.slice(0, count).map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            '--x': p.x,
            '--s': `${p.s}px`,
            '--dur': p.d,
            '--delay': p.delay,
            '--drift': p.drift,
            '--spin': p.spin,
            '--o': p.o,
            '--flip': p.flip,
          }}
        >
          <PetalShape />
        </span>
      ))}
    </div>
  )
}

/** Deterministic tiny stars / fireflies for the night scenes. */
export function StarField({ count = 46, className = '', variant = 'dot' }) {
  let seed = 987654321
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
  const stars = Array.from({ length: count }, (_, i) => {
    const depth = rand()
    return {
      id: i,
      left: `${(rand() * 100).toFixed(2)}%`,
      top: `${(rand() * 100).toFixed(2)}%`,
      size: +(1.2 + depth * 2.8 + (i % 7 === 0 ? 1.4 : 0)).toFixed(2),
      delay: `${(rand() * 7).toFixed(2)}s`,
      dur: `${(3.4 + rand() * 4.6).toFixed(2)}s`,
      opacity: +(0.35 + rand() * 0.6).toFixed(2),
      gold: i % 5 === 0,
    }
  })
  return (
    <div className={`star-field star-field--${variant} ${className}`.trim()} aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className={`star-field__dot ${s.gold ? 'is-gold' : ''}`}
          style={{
            left: s.left,
            top: s.top,
            '--size': `${s.size}px`,
            '--delay': s.delay,
            '--dur': s.dur,
            '--o': s.opacity,
          }}
        />
      ))}
    </div>
  )
}
