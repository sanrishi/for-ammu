import { useId } from 'react'
import { Heart, Sprig, WaxSeal } from './Icons.jsx'
import { asset } from '../lib/asset.js'

/**
 * Reusable illustrated envelope.
 *  - closed: cream flap with a wax seal
 *  - open  : flap lifts (3D) and the letter peeks out
 * `children` are rendered on top (used by the intro to add its sparkle burst).
 */
export default function Envelope({
  open = false,
  sealLetter = 'A',
  to = 'For Ammu',
  note = 'a little surprise, sealed with love',
  className = '',
  children,
}) {
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '')

  return (
    <div className={`envelope ${open ? 'is-open' : ''} ${className}`.trim()}>
      {/* back panel */}
      <div className="envelope__back" aria-hidden="true" />

      {/* the letter inside */}
      <div className="envelope__letter" aria-hidden="true">
        <div className="envelope__letter-head">
          <span>{to}</span>
          <Heart size={12} />
        </div>
        <div className="envelope__letter-lines">
          <i />
          <i />
          <i />
          <i className="is-short" />
        </div>
        <p className="envelope__letter-note">{note}</p>
        <Sprig className="envelope__letter-sprig" size={46} />
      </div>

      {/* front pocket */}
      <div className="envelope__pocket" aria-hidden="true">
        <svg viewBox="0 0 600 400" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id={`pocket-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDF7EE" />
              <stop offset="55%" stopColor="#F8EBDF" />
              <stop offset="100%" stopColor="#EEDBCC" />
            </linearGradient>
            <linearGradient id={`pocketShade-${uid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(99,61,85,.14)" />
              <stop offset="18%" stopColor="rgba(99,61,85,0)" />
              <stop offset="82%" stopColor="rgba(99,61,85,0)" />
              <stop offset="100%" stopColor="rgba(99,61,85,.14)" />
            </linearGradient>
            <linearGradient id={`pocketLight-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,.55)" />
              <stop offset="30%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>
          <path
            d="M0 14Q0 0 14 0L300 197L586 0Q600 0 600 14L600 386Q600 400 586 400L14 400Q0 400 0 386Z"
            fill={`url(#pocket-${uid})`}
          />
          <path
            d="M0 14Q0 0 14 0L300 197L586 0Q600 0 600 14L600 386Q600 400 586 400L14 400Q0 400 0 386Z"
            fill={`url(#pocketShade-${uid})`}
          />
          <path
            d="M0 14Q0 0 14 0L300 197L586 0Q600 0 600 14L600 386Q600 400 586 400L14 400Q0 400 0 386Z"
            fill={`url(#pocketLight-${uid})`}
          />
          <path
            d="M0 14Q0 0 14 0L300 197L586 0Q600 0 600 14L600 386Q600 400 586 400L14 400Q0 400 0 386Z"
            fill="none"
            stroke="rgba(99,61,85,.14)"
            strokeWidth="1.4"
          />
          <path d="M300 197L0 400M300 197L600 400" stroke="rgba(99,61,85,.07)" strokeWidth="1.2" fill="none" />
          <path d="M0 400L300 197L600 400" stroke="rgba(255,255,255,.35)" strokeWidth="1" fill="none" />
        </svg>
      </div>

      {/* flap with wax seal */}
      <div className="envelope__flap" aria-hidden="true">
        <div className="envelope__flap-front">
          <svg viewBox="0 0 600 400" preserveAspectRatio="none" focusable="false">
            <defs>
              <linearGradient id={`flap-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF8F0" />
                <stop offset="100%" stopColor="#F0DCCD" />
              </linearGradient>
            </defs>
            <path
              d="M0 14Q0 0 14 0L586 0Q600 0 600 14L318 199Q300 214 282 199Z"
              fill={`url(#flap-${uid})`}
            />
            <path
              d="M0 14Q0 0 14 0L586 0Q600 0 600 14L318 199Q300 214 282 199Z"
              fill="none"
              stroke="rgba(99,61,85,.15)"
              strokeWidth="1.4"
            />
            <path
              d="M22 13L300 193L578 13"
              fill="none"
              stroke="rgba(255,255,255,.7)"
              strokeWidth="1.3"
              strokeDasharray="0.1 6.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="envelope__seal">
            <WaxSeal letter={sealLetter} size={92} />
          </span>
        </div>

        {/* inside lining (visible once the flap is open) */}
        <div className="envelope__flap-back">
          <svg viewBox="0 0 600 214" preserveAspectRatio="none" focusable="false">
            <defs>
              <pattern id={`lining-${uid}`} patternUnits="userSpaceOnUse" width="230" height="356" patternTransform="scale(0.62)">
                <image
                  href={asset('/assets/textures/floral-pattern.jpg')}
                  width="230"
                  height="356"
                  preserveAspectRatio="xMidYMid slice"
                />
              </pattern>
              <linearGradient id={`liningShade-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F2CBD6" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#E3B3C1" stopOpacity="0.35" />
              </linearGradient>
            </defs>
            <path d="M4 214L281 15Q300 1 319 15L596 214Z" fill="#F3D5DD" />
            <path d="M4 214L281 15Q300 1 319 15L596 214Z" fill={`url(#lining-${uid})`} opacity="0.85" />
            <path d="M4 214L281 15Q300 1 319 15L596 214Z" fill={`url(#liningShade-${uid})`} />
            <path
              d="M4 214L281 15Q300 1 319 15L596 214"
              fill="none"
              stroke="rgba(99,61,85,.18)"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>

      {children}
    </div>
  )
}
