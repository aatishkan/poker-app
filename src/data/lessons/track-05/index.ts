import type { Lesson } from '../../../types'
import { lessonBoardTexture } from './board-texture'
import { lessonRangeNutAdvantage } from './range-nut-advantage'
import { lessonPositionPostflop } from './position-postflop'
import { lessonShowdownValue } from './showdown-value'
import { lessonCBetStrategy } from './cbet-strategy'
import { lessonCheckRaising } from './check-raising'
import { lessonSemiBluffing } from './semi-bluffing'
import { lessonDonkProbeBetting } from './donk-probe-betting'
import { lessonMultiwayPots } from './multiway-pots'

export const track05Lessons: Lesson[] = [
  lessonBoardTexture,        // lesson-05-01-board-texture
  lessonRangeNutAdvantage,   // lesson-05-02-range-nut-advantage
  lessonPositionPostflop,    // lesson-05-03-position-postflop
  lessonShowdownValue,       // lesson-05-04-showdown-value
  lessonCBetStrategy,        // lesson-05-05-cbet-strategy
  lessonCheckRaising,        // lesson-05-06-check-raising
  lessonSemiBluffing,        // lesson-05-07-semi-bluffing
  lessonDonkProbeBetting,    // lesson-05-08-donk-probe-betting
  lessonMultiwayPots,        // lesson-05-09-multiway-pots
]
