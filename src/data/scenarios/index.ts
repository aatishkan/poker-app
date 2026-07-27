import { SEED_SCENARIOS } from './seed'
import type { ScenarioCard } from '../../types'

// Merge lesson drills into the global scenario registry
import { ALL_LESSONS } from '../lessons'

const lessonDrills: ScenarioCard[] = ALL_LESSONS.flatMap(l => l.drills)

// Deduplicate (lesson drills might overlap with seed scenarios)
const allIds = new Set<string>()
const ALL_SCENARIOS: ScenarioCard[] = []

for (const s of [...SEED_SCENARIOS, ...lessonDrills]) {
  if (!allIds.has(s.id)) {
    allIds.add(s.id)
    ALL_SCENARIOS.push(s)
  }
}

export { ALL_SCENARIOS, SEED_SCENARIOS }

export const SCENARIO_MAP: Record<string, ScenarioCard> = Object.fromEntries(
  ALL_SCENARIOS.map(s => [s.id, s])
)
