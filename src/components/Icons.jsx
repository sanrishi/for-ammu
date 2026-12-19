import { useId } from 'react'

/* Small hand-drawn style SVG ornaments used across the site. */

export function Sparkle({ size = 18, className = '', ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path d="M12 0c.64 6.53 4.83 10.72 12 12-7.17 1.28-11.36 5.47-12 12-.64-6.53-4.83-10.72-12-12C7.17 10.72 11.36 6.53 12 0Z" />
    </svg>
  )
}

export function Heart({ size = 18, filled = true, className = '', ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M12 20.6S3.6 15.4 3.6 9.5A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.4 3.2c0 5.9-8.4 11.1-8.4 11.1Z" />
    </svg>
  )
}

export function ArrowRight({ size = 18, className = '', ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
    </svg>
  )
}

export function ArrowDown({ size = 18, className = '', ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M12 4v15M6.5 13.5 12 19l5.5-5.5" />
    </svg>
  )
}

export function ChevronLeft({ size = 20, className = '', ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="m14.5 5-7 7 7 7" />
    </svg>
  )
}

export function ChevronRight({ size = 20, className = '', ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="m9.5 5 7 7-7 7" />
    </svg>
  )
}

export function CloseIcon({ size = 20, className = '', ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function ReplayIcon({ size = 16, className = '', ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4v4.2h4.2" />
    </svg>
  )
}

export function EnvelopeMini({ size = 18, className = '', ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <rect x="3" y="5.5" width="18" height="13" rx="2.2" />
      <path d="m4 7.5 8 5.7 8-5.7" />
    </svg>
  )
}

/* ── Wax seal ─────────────────────────────────────────────── */
export function WaxSeal({ letter = 'A', size = 92, className = '' }) {
  const rawId = useId()
  const id = rawId.replace(/[^a-zA-Z0-9]/g, '')
  return (
    <svg
      className={`wax-seal ${className}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`wax-${id}`} cx="36%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#A36C88" />
          <stop offset="42%" stopColor="#7A4A65" />
          <stop offset="100%" stopColor="#472A3D" />
        </radialGradient>
        <radialGradient id={`waxIn-${id}`} cx="42%" cy="34%" r="72%">
          <stop offset="0%" stopColor="#7E4F6A" />
          <stop offset="100%" stopColor="#553349" />
        </radialGradient>
      </defs>
      <path
        d="M60 5c11-1 19 6 28 9 10 3 19 11 19 22 1 10 8 17 5 28-3 11-10 17-14 27-4 10-15 18-26 18-11 3-19 7-29 2-10-4-19-8-25-17-6-9-14-16-13-27-1-11 2-19 4-29 2-11 10-19 20-24 9-5 19-8 31-9Z"
        fill={`url(#wax-${id})`}
      />
      <path
        d="M60 5c11-1 19 6 28 9 10 3 19 11 19 22 1 10 8 17 5 28-3 11-10 17-14 27-4 10-15 18-26 18-11 3-19 7-29 2-10-4-19-8-25-17-6-9-14-16-13-27-1-11 2-19 4-29 2-11 10-19 20-24 9-5 19-8 31-9Z"
        fill="none"
        stroke="rgba(255,226,232,.28)"
        strokeWidth="1.4"
      />
      <circle cx="60" cy="61" r="39" fill={`url(#waxIn-${id})`} stroke="rgba(255,224,231,.35)" strokeWidth="1.3" />
      <circle cx="60" cy="61" r="34.5" fill="none" stroke="rgba(255,224,231,.22)" strokeWidth="1" strokeDasharray="1.5 3.2" />
      <text
        x="60"
        y="77"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, 'Times New Roman', serif"
        fontStyle="italic"
        fontWeight="500"
        fontSize="44"
        fill="#FBE7EC"
      >
        {letter}
      </text>
    </svg>
  )
}

/* ── Little botanical sprig ───────────────────────────────── */
export function Sprig({ size = 120, className = '', ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 1.5}
      viewBox="0 0 120 180"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M62 178C58 140 66 104 60 70c-4-24-10-42-22-60" />
      <path d="M59 140c-18-4-30-17-34-34 18 3 30 16 34 34ZM63 122c17-6 27-19 29-36-17 5-27 18-29 36ZM60 96C45 91 35 80 32 64c15 4 25 15 28 32ZM61 80c14-6 22-17 24-32-14 5-22 16-24 32ZM57 54C45 50 37 41 34 28c13 4 20 12 23 26ZM55 38c10-4 16-11 18-23-10 3-16 11-18 23Z" />
      <circle cx="38" cy="8" r="6.5" />
      <path d="M38 14.5v6M33 6l-5-3M43 6l5-3M35 11l-5 2M41 11l5 2" />
    </svg>
  )
}

/* ── Delicate butterfly ───────────────────────────────────── */
export function Butterfly({ size = 46, className = '', ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M32 22v24" />
      <path d="M32 23C27 13 14 8 8 14c-5 6 1 17 11 19 5 1 10-1 13-5" />
      <path d="M32 23c5-10 18-15 24-9 5 6-1 17-11 19-5 1-10-1-13-5" />
      <path d="M32 34c-4 2-11 6-11 13 0 5 4 7 7 4 3-3 4-11 4-17Z" />
      <path d="M32 34c4 2 11 6 11 13 0 5-4 7-7 4-3-3-4-11-4-17Z" />
      <path d="M30 21c-2-4-5-6-8-7M34 21c2-4 5-6 8-7" />
      <circle cx="19" cy="22" r="1" fill="currentColor" />
      <circle cx="45" cy="22" r="1" fill="currentColor" />
    </svg>
  )
}

/* ── Petal used by the floating petals layer ──────────────── */
export function PetalShape({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <radialGradient id="petalGrad" cx="30%" cy="25%" r="85%">
          <stop offset="0%" stopColor="#FFF6F2" />
          <stop offset="45%" stopColor="#F6CDD6" />
          <stop offset="100%" stopColor="#DE9FAE" />
        </radialGradient>
      </defs>
      <path
        d="M20 3c9 4 16 12 15 22-1 8-8 12-15 9-8 3-15-2-15-10C4 14 11 7 20 3Z"
        fill="url(#petalGrad)"
      />
      <path d="M20 8c-1 9-3 17-7 23" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}

/* ── Icons for the appreciation cards ─────────────────────── */
const cardIconPaths = {
  smile: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.3 14.1c.9 1.4 2.1 2.1 3.7 2.1s2.8-.7 3.7-2.1" />
      <circle cx="9" cy="9.8" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="9.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  sparkle: (
    <>
      <path d="M11 3c.45 4.6 3 7.15 7.6 7.6-4.6.45-7.15 3-7.6 7.6-.45-4.6-3-7.15-7.6-7.6C8 10.15 10.55 7.6 11 3Z" />
      <path d="M18.2 14.6c.22 2.1 1.35 3.23 3.4 3.45-2.05.22-3.18 1.35-3.4 3.45-.22-2.1-1.35-3.23-3.4-3.45 2.05-.22 3.18-1.35 3.4-3.45Z" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c-.4-8.2 4.6-13.6 14-14.5.9 9.2-4.3 14.6-12.6 14.5" />
      <path d="M5 19c3-4.2 6.2-6.9 10.4-9" />
    </>
  ),
  heart: (
    <path d="M12 20.2S4 15.2 4 9.6A4.5 4.5 0 0 1 12 6.5a4.5 4.5 0 0 1 8 3.1c0 5.6-8 10.6-8 10.6Z" />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" />
    </>
  ),
  star: (
    <path d="m12 3.2 2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7L12 3.2Z" />
  ),
  cup: (
    <>
      <path d="M5 10h11v4.6a4.4 4.4 0 0 1-4.4 4.4H9.4A4.4 4.4 0 0 1 5 14.6V10Z" />
      <path d="M16 11.2h1.6a2.6 2.6 0 0 1 0 5.2H16M7.5 20.5h7" />
      <path d="M8.6 6.8c-.7-1 .7-1.6 0-2.8M12 6.8c-.7-1 .7-1.6 0-2.8" />
    </>
  ),
  flower: (
    <>
      <circle cx="12" cy="12" r="2.4" />
      <path d="M12 9.6c-2.4-1-2.8-4.6 0-6.2 2.8 1.6 2.4 5.2 0 6.2ZM14.3 12c1-2.4 4.6-2.8 6.2 0-1.6 2.8-5.2 2.4-6.2 0ZM12 14.4c2.4 1 2.8 4.6 0 6.2-2.8-1.6-2.4-5.2 0-6.2ZM9.7 12c-1 2.4-4.6 2.8-6.2 0 1.6-2.8 5.2-2.4 6.2 0Z" />
      <path d="M14.8 9.2c1.9-1 4.4.5 4.4 2.8M9.2 14.8c-1 1.9.5 4.4 2.8 4.4M9.2 9.2c-1.9-1-4.4.5-4.4 2.8M14.8 14.8c1.9 1 4.4-.5 4.4-2.8" />
    </>
  ),
}

export function CardIcon({ name, size = 28, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {cardIconPaths[name] || cardIconPaths.heart}
    </svg>
  )
}
