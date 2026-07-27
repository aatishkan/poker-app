// ─── Core poker primitives ────────────────────────────────────────────────────

export type Suit = 'spades' | 'hearts' | 'diamonds' | 'clubs'
export type Rank =
  | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'T' | 'J' | 'Q' | 'K' | 'A'

export interface Card {
  rank: Rank
  suit: Suit
}

export type Position = 'BTN' | 'CO' | 'HJ' | 'UTG' | 'SB' | 'BB'

export const POSITIONS: Position[] = ['UTG', 'HJ', 'CO', 'BTN', 'SB', 'BB']

export const POSITION_LABELS: Record<Position, string> = {
  BTN: 'Button',
  CO: 'Cutoff',
  HJ: 'Hijack',
  UTG: 'Under the Gun',
  SB: 'Small Blind',
  BB: 'Big Blind',
}

export type Street = 'preflop' | 'flop' | 'turn' | 'river'

export type PotType = 'srp' | '3bet' | 'multiway'

export const POT_TYPE_LABELS: Record<PotType, string> = {
  srp: 'Single-Raised Pot',
  '3bet': '3-Bet Pot',
  multiway: 'Multiway',
}

// ─── Player tendencies (used in Open Table opponent AI) ───────────────────────

export type TendencyType = 'tight' | 'loose' | 'aggressive' | 'passive'

export interface PlayerTendency {
  vpip: number        // % of hands played voluntarily (0–1)
  pfr: number         // % of hands raised preflop (0–1)
  af: number          // Aggression factor postflop (0–4+)
  cbet: number        // C-bet frequency (0–1)
  foldToCbet: number  // Fold to c-bet frequency (0–1)
}

export const TENDENCIES: Record<TendencyType, PlayerTendency> = {
  tight:      { vpip: 0.16, pfr: 0.13, af: 2.0, cbet: 0.65, foldToCbet: 0.55 },
  loose:      { vpip: 0.35, pfr: 0.20, af: 1.8, cbet: 0.60, foldToCbet: 0.40 },
  aggressive: { vpip: 0.28, pfr: 0.24, af: 3.5, cbet: 0.80, foldToCbet: 0.45 },
  passive:    { vpip: 0.30, pfr: 0.08, af: 0.8, cbet: 0.40, foldToCbet: 0.60 },
}

// ─── Opening range — simplified preflop range for advisor display ─────────────

// A 13x13 grid cell value: 'raise' | 'call' | 'fold' | undefined
export type RangeCellValue = 'raise' | 'call' | 'fold'

export type RangeGrid = Partial<Record<string, RangeCellValue>>
// Key format: "AKs", "AKo", "AA", etc. — standard hand notation

export const RANKS_ORDER: Rank[] = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2']
