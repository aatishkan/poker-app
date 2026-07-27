/**
 * PlayingCard — renders a single playing card.
 *
 * face-up: white card with rank + suit symbol in suit colour
 * face-down / no card: dark blue card back
 *
 * Sizes:
 *   xs — 22 × 30 px  (seat-pocket cards in PokerTable)
 *   sm — 32 × 44 px  (community cards in PokerTable)
 *   md — 44 × 60 px  (standalone large display)
 */

import type { Card } from '../../types'
import { SUIT_SYMBOLS, SUIT_COLORS } from '../../utils/format'

export interface PlayingCardProps {
  card?: Card | null
  faceDown?: boolean
  size?: 'xs' | 'sm' | 'md'
  className?: string
}

const SIZE: Record<string, { w: number; h: number; rank: number; suit: number }> = {
  xs: { w: 22, h: 30,  rank: 8,  suit: 8  },
  sm: { w: 32, h: 44,  rank: 11, suit: 11 },
  md: { w: 44, h: 60,  rank: 15, suit: 13 },
}

export default function PlayingCard({ card, faceDown = false, size = 'sm', className = '' }: PlayingCardProps) {
  const { w, h, rank: rankSize, suit: suitSize } = SIZE[size]

  const base: React.CSSProperties = {
    width:         w,
    height:        h,
    borderRadius:  3,
    flexShrink:    0,
    display:       'flex',
    flexDirection: 'column',
    alignItems:    'center',
    justifyContent:'center',
    userSelect:    'none',
    lineHeight:    1.05,
  }

  if (faceDown || !card) {
    return (
      <div
        className={className}
        style={{
          ...base,
          background: 'linear-gradient(145deg, #1e3a8a 0%, #0f1f4a 100%)',
          border:     '1px solid rgba(255,255,255,0.12)',
        }}
      />
    )
  }

  const color  = SUIT_COLORS[card.suit]
  const symbol = SUIT_SYMBOLS[card.suit]

  return (
    <div
      className={className}
      style={{
        ...base,
        background: '#ffffff',
        border:     '1px solid #d1d5db',
        color,
        fontWeight: 700,
        fontFamily: 'ui-monospace, monospace',
      }}
    >
      <span style={{ fontSize: rankSize }}>{card.rank}</span>
      <span style={{ fontSize: suitSize }}>{symbol}</span>
    </div>
  )
}
