import { create } from 'zustand'
import type { Card, Position, Street } from '../types'

// ─── Open Table Mode state ────────────────────────────────────────────────────

export interface TablePlayer {
  position: Position
  stackBB: number
  holeCards: [Card, Card] | null
  isHero: boolean
  isFolded: boolean
  tendencyType: 'tight' | 'loose' | 'aggressive' | 'passive'
  betInCurrentRound: number
}

export interface StreetAction {
  position: Position
  action: 'fold' | 'check' | 'call' | 'raise' | 'bet'
  amountBB?: number
}

export interface HeroDecision {
  street: Street
  action: 'fold' | 'check' | 'call' | 'raise' | 'bet'
  amountBB?: number
  recommendedAction?: 'fold' | 'check' | 'call' | 'raise' | 'bet'
  recommendedAmountBB?: number
  outcome: 'correct' | 'acceptable' | 'wrong'
  explanation: string
  conceptTags: string[]
  showRangeChart: boolean  // true if position-related mistake
}

export interface TableState {
  // Hand in progress
  handId: string | null
  isHandActive: boolean
  phase: 'setup' | 'playing' | 'showdown' | 'breakdown'

  // Players
  players: TablePlayer[]
  heroPosition: Position | null

  // Board
  boardCards: Card[]
  currentStreet: Street
  potBB: number
  dealerPosition: Position | null

  // Action
  currentActionPosition: Position | null
  streetActions: Record<Street, StreetAction[]>
  heroDecisions: HeroDecision[]

  // Awaiting hero input
  awaitingHeroAction: boolean
  heroCallAmountBB: number
  heroMinRaiseBB: number

  // Showdown
  winnerId: Position | null

  // Actions
  startHand: (config: OpenTableConfig) => void
  submitHeroAction: (action: 'fold' | 'check' | 'call' | 'raise', amountBB?: number) => void
  nextHand: () => void
  resetTable: () => void
}

export interface OpenTableConfig {
  heroPosition?: Position
  stackDepth: 'short' | 'medium' | 'deep'
  forcePotType?: 'srp' | '3bet' | 'multiway'
}

const initialState = {
  handId: null,
  isHandActive: false,
  phase: 'setup' as const,
  players: [],
  heroPosition: null,
  boardCards: [],
  currentStreet: 'preflop' as Street,
  potBB: 0,
  dealerPosition: null,
  currentActionPosition: null,
  streetActions: {
    preflop: [],
    flop: [],
    turn: [],
    river: [],
  },
  heroDecisions: [],
  awaitingHeroAction: false,
  heroCallAmountBB: 0,
  heroMinRaiseBB: 0,
  winnerId: null,
}

export const useTableStore = create<TableState>()((set, _get) => ({
  ...initialState,

  startHand(_config) {
    // Full game engine implementation comes in Step 14
    // Placeholder to allow store to compile
    set({ isHandActive: true, phase: 'playing' })
  },

  submitHeroAction(_action, _amountBB) {
    // Implementation in Step 14
  },

  nextHand() {
    set({ ...initialState, phase: 'setup' })
  },

  resetTable() {
    set(initialState)
  },
}))
