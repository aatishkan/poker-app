import type { Lesson } from '../../../types'
// Core Concepts lessons (formerly Track 4 content + new additions)
import { lessonRangeThinking } from '../track-04/range-thinking'
import { lessonPotOddsImplied } from '../track-04/pot-odds-implied'
import { lessonEquityRealization } from '../track-04/equity-realization'
import { lessonEVThinking } from './ev-thinking'
import { lessonSPR } from '../track-04/spr'
import { lessonHandReading } from './hand-reading'
import { lessonMDFAlpha } from '../track-04/mdf-alpha'
import { lessonBluffValueRatios } from '../track-04/bluff-value-ratios'

export const track03Lessons: Lesson[] = [
  lessonRangeThinking,        // lesson-03-01-range-thinking
  lessonPotOddsImplied,       // lesson-03-02-pot-odds-implied
  lessonEquityRealization,    // lesson-03-03-equity-realization
  lessonEVThinking,           // lesson-03-04-ev-thinking
  lessonSPR,                  // lesson-03-05-spr
  lessonHandReading,          // lesson-03-06-hand-reading
  lessonMDFAlpha,             // lesson-03-07-mdf-alpha
  lessonBluffValueRatios,     // lesson-03-08-bluff-value-ratios
]
