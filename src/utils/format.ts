import type { Card, Suit } from '../types'

// ─── BB display ───────────────────────────────────────────────────────────────
export function formatBB(bb: number): string {
  if (bb === Math.floor(bb)) return `${bb}bb`
  return `${bb.toFixed(1)}bb`
}

// ─── Card display ─────────────────────────────────────────────────────────────
export const SUIT_SYMBOLS: Record<Suit, string> = {
  spades: '♠',
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
}

export const SUIT_COLORS: Record<Suit, string> = {
  spades: '#1a1a2e',
  hearts: '#dc2626',
  diamonds: '#dc2626',
  clubs: '#1a1a2e',
}

export function cardToString(card: Card): string {
  return `${card.rank}${SUIT_SYMBOLS[card.suit]}`
}

export function handToString(hand: [Card, Card]): string {
  return `${cardToString(hand[0])}${cardToString(hand[1])}`
}

// ─── Hand notation (for range grids) ─────────────────────────────────────────
export function getHandNotation(rank1: string, rank2: string): string {
  if (rank1 === rank2) return `${rank1}${rank2}` // pair: AA, KK
  return `${rank1}${rank2}s` // suited (grid shows suited above diagonal)
}

// ─── Time estimate ────────────────────────────────────────────────────────────
export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}

// ─── Percentage ───────────────────────────────────────────────────────────────
export function formatPct(n: number, decimals = 0): string {
  return `${(n * 100).toFixed(decimals)}%`
}
