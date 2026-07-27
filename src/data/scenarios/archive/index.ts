// ─── ARCHIVED SEED SCENARIOS ─────────────────────────────────────────────────
// These are the original seed scenarios from sessions 1-10.
// Preserved here for reference ONLY — NOT imported anywhere in the active app.
// Do not import from this directory in production code.

import { preflopScenarios } from './preflop'
import { flopScenarios } from './flop'
import { turnRiverScenarios } from './turn-river'

export const ARCHIVED_SEED_SCENARIOS = [
  ...preflopScenarios,
  ...flopScenarios,
  ...turnRiverScenarios,
]

export { preflopScenarios, flopScenarios, turnRiverScenarios }
