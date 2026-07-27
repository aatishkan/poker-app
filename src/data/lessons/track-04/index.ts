import type { Lesson } from '../../../types'
// Preflop Dynamics lessons (formerly Track 3 content + new additions)
import { lessonRespondingToRaise } from './responding-to-raise'
import { lesson3BetValueVsBluff } from '../track-03/3bet-value-vs-bluff'
import { lessonFacing3Bet } from '../track-03/facing-3bet'
import { lessonColdCalling } from '../track-03/cold-calling'
import { lesson4bet5betDynamics } from '../track-03/4bet-5bet-dynamics'
import { lessonSqueezePlay } from '../track-03/squeeze-play'
import { lessonLimpReraise } from '../track-03/limp-reraise'

export const track04Lessons: Lesson[] = [
  lessonRespondingToRaise,    // lesson-04-01-responding-to-raise
  lesson3BetValueVsBluff,     // lesson-04-02-3bet-value-vs-bluff
  lessonFacing3Bet,           // lesson-04-03-facing-3bet
  lessonColdCalling,          // lesson-04-04-cold-calling
  lesson4bet5betDynamics,     // lesson-04-05-4bet-5bet-dynamics
  lessonSqueezePlay,          // lesson-04-06-squeeze-play
  lessonLimpReraise,          // lesson-04-07-limp-reraise
]
