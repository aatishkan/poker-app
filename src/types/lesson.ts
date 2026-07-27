import type { Card, Position, RangeGrid } from './poker'

// ─── Content block union ─────────────────────────────────────────────────────

export interface TextBlock {
  type: 'text'
  body: string
}

export interface ListBlock {
  type: 'list'
  ordered?: boolean
  items: string[]
}

export interface CalloutBlock {
  type: 'callout'
  variant: 'tip' | 'rule' | 'warning' | 'example'
  title?: string
  body: string
}

// Config for the PokerTable component when embedded in a lesson
export interface TableSeatConfig {
  position: Position
  label?: string          // Override display label
  stackBB?: number
  holeCards?: [Card, Card]
  isHero?: boolean
  highlight?: boolean     // Glow/ring highlight for this seat
  dimmed?: boolean        // Visually de-emphasize this seat
}

export interface TableAnnotation {
  type: 'arrow' | 'label'
  from?: Position         // For arrows: source seat
  to?: Position           // For arrows: destination seat
  position?: Position     // For labels: which seat to label
  text: string
  color?: string
}

export interface TableVisualConfig {
  seats: TableSeatConfig[]
  boardCards?: [Card?, Card?, Card?, Card?, Card?]
  potBB?: number
  dealerPosition?: Position
  annotations?: TableAnnotation[]
  caption?: string
}

export interface TableVisualBlock {
  type: 'table-visual'
  config: TableVisualConfig
}

// 13×13 preflop range grid block
export interface RangeGridConfig {
  grid: RangeGrid
  title?: string
  legend?: { color: string; label: string }[]
}

export interface RangeGridBlock {
  type: 'range-grid'
  config: RangeGridConfig
}

// Inline hand example with card visuals — for hand-rankings lesson and similar
export interface HandExampleBlock {
  type: 'hand-example'
  handName: string          // e.g. "Royal Flush"
  rank?: number             // 1 = best, 10 = worst (for display ordering)
  cards: Card[]             // The example cards (typically 5)
  description: string       // Plain-English explanation
  frequency: string         // e.g. "Roughly 1 in 72,000 hands" or "Very common"
  isCommon?: boolean        // True = green frequency badge; false/undefined = gray
}

export type ContentBlock =
  | TextBlock
  | ListBlock
  | CalloutBlock
  | TableVisualBlock
  | RangeGridBlock
  | HandExampleBlock

export interface LessonContent {
  blocks: ContentBlock[]
}

// ─── Lesson quiz ─────────────────────────────────────────────────────────────
// End-of-lesson quiz question. Same shape as track placement quiz questions
// so they can share the same UI. Real questions are optional — lessons without
// a quiz field use placeholder content automatically.

export interface LessonQuizOption {
  id: string
  label: string
}

export interface LessonQuizQuestion {
  id: string
  question: string
  options: LessonQuizOption[]
  correctOptionId: string
  explanation: string
}

// ─── Lesson ──────────────────────────────────────────────────────────────────

import type { ScenarioCard } from './scenario'

export interface Lesson {
  id: string
  trackId: string
  title: string
  estimatedMinutes: number
  conceptTags: string[]
  prerequisiteLessonIds: string[]
  content: LessonContent
  drills: ScenarioCard[]
  /** Optional end-of-lesson quiz questions. If absent, placeholder questions shown. */
  quiz?: LessonQuizQuestion[]
}
