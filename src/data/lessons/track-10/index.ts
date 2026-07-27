import type { Lesson } from '../../../types'
import { lessonTilt } from './tilt'
import { lessonBankrollManagement } from './bankroll-management'
import { lessonSessionPlanning } from './session-planning'
import { lessonVarianceResults } from './variance-results'

export const track10Lessons: Lesson[] = [
  lessonTilt,
  lessonBankrollManagement,
  lessonSessionPlanning,
  lessonVarianceResults,
]
