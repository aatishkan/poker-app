import { lessonHandRankings } from './track-01/hand-rankings'
import { lessonGameStructure } from './track-01/game-structure'
import { lessonBasicActions } from './track-01/basic-actions'
import { lessonPositions } from './track-02/positions'
import { lessonPositionAdvantage } from './track-02/position-advantage'
import { lessonPreflopHandCategories } from './track-02/preflop-hand-categories'
import { lessonOpeningRanges } from './track-02/opening-ranges'
import { lessonBBDefense } from './track-02/bb-defense'
import { track03Lessons } from './track-03'
import { track04Lessons } from './track-04'
import { track05Lessons } from './track-05'
import { track06Lessons } from './track-06'
import { track07Lessons } from './track-07'
import { track08Lessons } from './track-08'
import { track09Lessons } from './track-09'
import { track10Lessons } from './track-10'
import type { Lesson } from '../../types'

export const ALL_LESSONS: Lesson[] = [
  lessonHandRankings,
  lessonGameStructure,
  lessonBasicActions,
  lessonPositions,
  lessonPositionAdvantage,
  lessonPreflopHandCategories,
  lessonOpeningRanges,
  lessonBBDefense,
  ...track03Lessons,
  ...track04Lessons,
  ...track05Lessons,
  ...track06Lessons,
  ...track07Lessons,
  ...track08Lessons,
  ...track09Lessons,
  ...track10Lessons,
]

export const LESSON_MAP: Record<string, Lesson> = Object.fromEntries(
  ALL_LESSONS.map(l => [l.id, l])
)

export {
  lessonHandRankings,
  lessonGameStructure,
  lessonBasicActions,
  lessonPositions,
  lessonPositionAdvantage,
  lessonPreflopHandCategories,
  lessonOpeningRanges,
  lessonBBDefense,
}
