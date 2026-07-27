import { preflopScenarios } from './preflop'
import { flopScenarios } from './flop'
import { turnScenarios } from './turn'
import { riverScenarios } from './river'

export const SEED_SCENARIOS = [
  ...preflopScenarios,
  ...flopScenarios,
  ...turnScenarios,
  ...riverScenarios,
]

export { preflopScenarios, flopScenarios, turnScenarios, riverScenarios }
