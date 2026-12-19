import { useId } from 'react'
import { CANDLES, CANDLE_H, VIEW_W, VIEW_H } from '../lib/candles.js'

/**
 * Hand-built illustrated birthday cake.
 * Everything is vector: two tiers, pearl piping, cream drips, peonies,
 * gold stand and five slim taper candles. The flames themselves live in
 * WishScene as HTML buttons so they are easy to tap and keyboard friendly.
 */

function arcPoints(cx, cy, rx, ry, count, inset = 0) {
  // points along the lower (front) half of an ellipse, evenly spaced by angle
  return Array.from({ length: count }, (_, i) => {
    const t = Math.PI - (Math.PI * (i + 0.5)) / count
    return { x: cx + (rx - inset) * Math.cos(t), y: cy + (ry - inset * 0.35) * Math.sin(t) }
  })
}

function Peony({ cx, cy, r, palette, rotate = 0 }) {
  const petals = (count, distance, prx, pry, startAngle) =>
    Array.from({ length: count }, (_, i) => {
      const a = (360 / count) * i + startAngle + rotate
      const rad = (a * Math.PI) / 180
      return {
        cx: cx + Math.cos(rad) * distance,
        cy: cy + Math.sin(rad) * distance,
        a,
        rx: prx,
        ry: pry,
      }
    })

  const outer = petals(7, r * 0.54, r * 0.56, r * 0.4, 0)
  const mid = petals(6, r * 0.32, r * 0.36, r * 0.27, 24)
  const inner = petals(5, r * 0.15, r * 0.2, r * 0.16, 10)

  return (
    <g>
      {outer.map((p, i) => (
        <ellipse
          key={`o${i}`}
          cx={p.cx}
          cy={p.cy}
          rx={p.rx}
          ry={p.ry}
          transform={`rotate(${p.a} ${p.cx} ${p.cy})`}
          fill={palette[0]}
          stroke={palette[3]}
          strokeOpacity="0.22"
          strokeWidth="0.9"
        />
      ))}
      {mid.map((p, i) => (
        <ellipse
          key={`m${i}`}
          cx={p.cx}
          cy={p.cy}
          rx={p.rx}
          ry={p.ry}
          transform={`rotate(${p.a} ${p.cx} ${p.cy})`}
          fill={palette[1]}
          stroke={palette[3]}
          strokeOpacity="0.2"
          strokeWidth="0.8"
        />
      ))}
      {inner.map((p, i) => (
        <ellipse
          key={`i${i}`}
          cx={p.cx}
          cy={p.cy}
          rx={p.rx}
          ry={p.ry}
          transform={`rotate(${p.a} ${p.cx} ${p.cy})`}
          fill={palette[2]}
        />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.17} fill={palette[3]} />
      <circle cx={cx - r * 0.05} cy={cy - r * 0.05} r={r * 0.08} fill="#FFF7EC" opacity="0.75" />
    </g>
  )
}

function Leaf({ x, y, rot = 0, scale = 1, fill = '#9DB097' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <path d="M0 0C13 -15 33 -17 48 -2 33 13 13 13 0 0Z" fill={fill} />
      <path d="M4 0C18 -1 32 -2 44 -2" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" />
    </g>
  )
}

const PEONY_ROSE = ['#F1C5D0', '#E8ACBC', '#F9E0E6', '#D48FA4']
const PEONY_BLUSH = ['#F9E5E5', '#F2CDD1', '#FFF5F1', '#E6B5B8']
const PEONY_DEEP = ['#EAB4C4', '#DC9DB1', '#F6D8E0', '#C67D96']
const PEONY_CREAM = ['#FFF4E6', '#F8E3CE', '#FFFBF4', '#E6C4A4']

export default function CakeSvg({ className = '' }) {
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '')

  const baseBeads = arcPoints(260, 472, 176, 38, 21, 4)
  const rimBeads = arcPoints(260, 386, 172, 36, 27, 3)
  const topBeads = arcPoints(260, 372, 102, 24, 15, 2)

  // white icing drips along the top tier
  const dripXs = [172, 196, 222, 248, 274, 300, 326, 348]
  const dripLens = [26, 14, 34, 22, 38, 16, 30, 20]
  const drips = dripXs.map((x, i) => {
    const dx = (x - 260) / 104
    const y = 290 + 26 * Math.sqrt(Math.max(0, 1 - dx * dx))
    return { x, y, len: dripLens[i] }
  })

  return (
    <svg
      className={`cake-svg ${className}`.trim()}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      role="img"
      aria-label="An illustrated two-tier pink and cream birthday cake with five lit candles and peonies"
    >
      <defs>
        <linearGradient id={`pinkTier-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#DCA7B8" />
          <stop offset="16%" stopColor="#EFC9D4" />
          <stop offset="48%" stopColor="#F9E2E9" />
          <stop offset="80%" stopColor="#F0C8D4" />
          <stop offset="100%" stopColor="#D69EB0" />
        </linearGradient>
        <linearGradient id={`pinkTop-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF2F5" />
          <stop offset="100%" stopColor="#F5D4DE" />
        </linearGradient>
        <linearGradient id={`creamTier-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E1C9B2" />
          <stop offset="18%" stopColor="#F8EADB" />
          <stop offset="50%" stopColor="#FFF9F1" />
          <stop offset="82%" stopColor="#F4E1CE" />
          <stop offset="100%" stopColor="#DDC2AA" />
        </linearGradient>
        <linearGradient id={`creamTop-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F6E6D5" />
        </linearGradient>
        <linearGradient id={`gold-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B78D55" />
          <stop offset="28%" stopColor="#EAD09C" />
          <stop offset="55%" stopColor="#FBF0D6" />
          <stop offset="80%" stopColor="#E2C188" />
          <stop offset="100%" stopColor="#B0864F" />
        </linearGradient>
        <radialGradient id={`pearl-${uid}`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FBF0E3" />
          <stop offset="100%" stopColor="#E7CEBA" />
        </radialGradient>
        <linearGradient id={`icing-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F8EBDD" />
        </linearGradient>
        <linearGradient id={`candleShade-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,.55)" />
          <stop offset="45%" stopColor="rgba(255,255,255,0)" />
          <stop offset="100%" stopColor="rgba(99,61,85,.18)" />
        </linearGradient>
        <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(20,10,20,.55)" />
          <stop offset="100%" stopColor="rgba(20,10,20,0)" />
        </radialGradient>
      </defs>

      {/* floor shadow */}
      <ellipse cx="260" cy="574" rx="212" ry="30" fill={`url(#shadow-${uid})`} />

      {/* cake stand */}
      <ellipse cx="260" cy="583" rx="82" ry="12" fill={`url(#gold-${uid})`} opacity="0.95" />
      <ellipse cx="260" cy="580" rx="70" ry="8" fill="#F6E4C4" opacity="0.5" />
      <path d="M236 532H284L290 576C276 585 244 585 230 576Z" fill={`url(#gold-${uid})`} />
      <path d="M243 538L248 572M277 538L272 572" stroke="rgba(255,255,255,.35)" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="260" cy="532" rx="204" ry="27" fill="#E3C79A" />
      <ellipse cx="260" cy="528" rx="204" ry="26" fill={`url(#gold-${uid})`} />
      <ellipse cx="260" cy="524" rx="193" ry="21" fill="#FFF9F1" />
      <ellipse cx="260" cy="524" rx="193" ry="21" fill="none" stroke="rgba(255,255,255,.8)" strokeWidth="1.2" />

      {/* bottom tier */}
      <path d="M84 386V470A176 38 0 0 0 436 470V386Z" fill={`url(#pinkTier-${uid})`} />
      {/* soft pleats */}
      <g fill="none" strokeLinecap="round" opacity="0.5">
        <path d="M120 404C114 434 114 464 122 494" stroke="rgba(255,255,255,.28)" strokeWidth="5" />
        <path d="M168 420C164 446 164 470 170 498" stroke="rgba(255,255,255,.2)" strokeWidth="4" />
        <path d="M260 428V506" stroke="rgba(255,255,255,.24)" strokeWidth="5" />
        <path d="M352 420C356 446 356 470 350 498" stroke="rgba(255,255,255,.2)" strokeWidth="4" />
        <path d="M400 404C406 434 406 464 398 494" stroke="rgba(255,255,255,.28)" strokeWidth="5" />
        <path d="M206 432C204 456 204 478 208 502" stroke="rgba(205,140,160,.2)" strokeWidth="3" />
        <path d="M314 432C316 456 316 478 312 502" stroke="rgba(205,140,160,.2)" strokeWidth="3" />
      </g>
      <ellipse cx="260" cy="386" rx="176" ry="38" fill={`url(#pinkTop-${uid})`} />
      <ellipse cx="260" cy="386" rx="152" ry="30" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.2" />
      {/* piped pearls around the top rim */}
      {rimBeads.map((b, i) => (
        <circle key={`r${i}`} cx={b.x} cy={b.y} r="5.6" fill={`url(#pearl-${uid})`} />
      ))}
      {/* pearl border at the base */}
      {baseBeads.map((b, i) => (
        <circle key={`b${i}`} cx={b.x} cy={b.y + 1} r="9" fill={`url(#pearl-${uid})`} />
      ))}

      {/* gold leaf flecks */}
      <g fill="#E2C188" opacity="0.85">
        <path d="M112 448l4-7 1 8-3 3z" />
        <path d="M396 436l5-5-1 7 4 2-5 1z" />
        <path d="M236 486l6-4-2 7z" />
        <path d="M302 470l4-6 2 7-4 2z" />
      </g>

      {/* top tier */}
      <path d="M156 290V372A104 26 0 0 0 364 372V290Z" fill={`url(#creamTier-${uid})`} />
      <path d="M180 304C178 328 178 350 182 374" stroke="rgba(255,255,255,.5)" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M260 316V394" stroke="rgba(255,255,255,.45)" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M340 304C342 328 342 350 338 374" stroke="rgba(255,255,255,.5)" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="260" cy="290" rx="104" ry="26" fill={`url(#creamTop-${uid})`} />

      {/* soft piped cream drips */}
      {drips.map((d, i) => (
        <path
          key={`d${i}`}
          d={`M${d.x - 12} ${d.y - 1} C${d.x - 14} ${d.y + d.len * 0.55}, ${d.x - 10} ${d.y + d.len}, ${d.x} ${d.y + d.len} C${d.x + 10} ${d.y + d.len}, ${d.x + 14} ${d.y + d.len * 0.55}, ${d.x + 12} ${d.y - 1} C${d.x + 7} ${d.y - 5}, ${d.x - 7} ${d.y - 5}, ${d.x - 12} ${d.y - 1} Z`}
          fill={`url(#icing-${uid})`}
        />
      ))}
      {topBeads.map((b, i) => (
        <circle key={`t${i}`} cx={b.x} cy={b.y} r="6.2" fill={`url(#pearl-${uid})`} />
      ))}

      {/* candles (unlit bodies) */}
      {CANDLES.map((c) => (
        <g key={c.id}>
          <rect x={c.x - 5.5} y={c.topY} width="11" height={CANDLE_H} rx="5.5" fill={c.body} />
          <rect x={c.x - 5.5} y={c.topY} width="11" height={CANDLE_H} rx="5.5" fill={`url(#candleShade-${uid})`} />
          <rect x={c.x - 5.5} y={c.topY + 12} width="11" height="3" fill="#D9B77E" opacity="0.85" />
          <rect x={c.x - 5.5} y={c.topY + 62} width="11" height="2.4" fill="#D9B77E" opacity="0.6" />
          <ellipse cx={c.x} cy={c.topY + 2} rx="5.5" ry="2.4" fill="#FFFDF8" opacity="0.85" />
          <path d={`M${c.x} ${c.topY} v-6`} stroke="#5A3B45" strokeWidth="1.7" strokeLinecap="round" />
        </g>
      ))}

      {/* piped candle bases & little leaves */}
      {CANDLES.map((c) => (
        <g key={`base-${c.id}`}>
          <ellipse cx={c.x} cy={c.baseY + 2} rx="12" ry="5" fill="#F3D3DB" opacity="0.95" />
          <ellipse cx={c.x} cy={c.baseY + 1} rx="7.5" ry="3" fill="#FFF7EE" />
        </g>
      ))}
      <Leaf x={194} y={311} rot={-150} scale={0.42} fill="#9DB097" />
      <Leaf x={326} y={311} rot={-25} scale={0.42} fill="#9DB097" />
      <Leaf x={210} y={309} rot={-170} scale={0.3} fill="#B7C6B1" />

      {/* peonies nestled on top */}
      <Peony cx={174} cy={300} r={20} palette={PEONY_ROSE} rotate={12} />
      <Peony cx={348} cy={301} r={21} palette={PEONY_BLUSH} rotate={40} />
      <Peony cx={310} cy={308} r={13} palette={PEONY_DEEP} rotate={8} />
      <Peony cx={262} cy={311} r={12} palette={PEONY_CREAM} rotate={20} />

      {/* floral cluster on the bottom tier */}
      <Leaf x={112} y={448} rot={-160} scale={0.72} fill="#8FA389" />
      <Leaf x={148} y={466} rot={-30} scale={0.62} fill="#A8B9A4" />
      <Leaf x={118} y={470} rot={150} scale={0.58} fill="#9DB097" />
      <Peony cx={140} cy={452} r={26} palette={PEONY_ROSE} rotate={-10} />
      <Peony cx={170} cy={476} r={17} palette={PEONY_BLUSH} rotate={30} />
      <Leaf x={378} y={468} rot={-22} scale={0.66} fill="#8FA389" />
      <Leaf x={408} y={446} rot={-158} scale={0.6} fill="#A8B9A4" />
      <Peony cx={386} cy={458} r={22} palette={PEONY_DEEP} rotate={18} />
      <Peony cx={414} cy={478} r={12} palette={PEONY_CREAM} rotate={-8} />

      {/* gold sparkle accents */}
      <g fill="#F6E2B8" opacity="0.9">
        <path d="M236 446l2.4 5.4 5.6 2.2-5.6 2.2-2.4 5.4-2.4-5.4-5.6-2.2 5.6-2.2z" opacity="0.7" />
        <path d="M320 256l1.8 4 4.2 1.6-4.2 1.6-1.8 4-1.8-4-4.2-1.6 4.2-1.6z" opacity="0.8" />
        <circle cx="292" cy="242" r="2" />
        <circle cx="206" cy="236" r="1.8" />
        <circle cx="360" cy="252" r="1.6" />
      </g>
    </svg>
  )
}
