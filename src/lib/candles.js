/**
 * Candle geometry for the illustrated cake in CakeSvg.jsx.
 * Kept in its own module so the flame buttons in WishScene can be placed
 * exactly over the SVG candle wicks (in % of the 520 × 600 viewBox).
 */

export const VIEW_W = 520
export const VIEW_H = 600
export const CANDLE_H = 78
const TIER_TOP = { cx: 260, cy: 290, rx: 104, ry: 26 }
const CANDLE_XS = [186, 223, 260, 297, 334]
const CANDLE_STYLES = [
  { body: '#F4D6DD', shade: '#E3B5C2' },
  { body: '#FFF6E9', shade: '#EBD8C5' },
  { body: '#E9B6C4', shade: '#D495A8' },
  { body: '#FFF6E9', shade: '#EBD8C5' },
  { body: '#F4D6DD', shade: '#E3B5C2' },
]

export const CANDLES = CANDLE_XS.map((x, i) => {
  const dx = (x - TIER_TOP.cx) / TIER_TOP.rx
  const baseY = TIER_TOP.cy + TIER_TOP.ry * Math.sqrt(Math.max(0, 1 - dx * dx)) + 5
  const topY = baseY - CANDLE_H
  return {
    id: i,
    x,
    baseY,
    topY,
    body: CANDLE_STYLES[i].body,
    shade: CANDLE_STYLES[i].shade,
    flameLeft: (x / VIEW_W) * 100,
    flameTop: ((topY - 32) / VIEW_H) * 100,
  }
})
