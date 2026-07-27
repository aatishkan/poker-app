import type { Card, Position, Street, PotType } from './poker'

// ─── Drill scenario ───────────────────────────────────────────────────────────

export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export interface ChoiceOption {
  id: string
  label: string               // e.g. "Fold", "Call", "Raise to 3bb"
  sizingBB?: number           // Numeric size if this option is a bet/raise
}

export interface ScenarioCard {
  id: string
  conceptTags: string[]
  difficulty: Difficulty
  street: Street
  potType: PotType
  heroPosition: Position
  heroHand: [Card, Card]
  stackDepthBB: number
  potSizeBB: number
  boardCards: Card[]          // empty array if preflop
  actionHistory: string       // "UTG opens 2.5bb, CO calls"
  options: ChoiceOption[]
  correctOptionId: string
  acceptableOptionIds: string[]
  explanation: string
  equityInfo?: string
  linkedLessonId?: string
}

// ─── Drill result (stored in PlayerProgress) ─────────────────────────────────

export type DrillOutcome = 'correct' | 'acceptable' | 'wrong'

export interface DrillResult {
  scenarioId: string
  outcome: DrillOutcome
  selectedOptionId: string
  attemptedAt: string         // ISO timestamp
}
