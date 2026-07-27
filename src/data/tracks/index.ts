import { track01 } from './track-01-foundations'
import { track02 } from './track-02-6max-essentials'
import { track03 } from './track-03-preflop-dynamics'
import { track04 } from './track-04-core-concepts'
import { track05 } from './track-05-postflop-fundamentals'
import { track06 } from './track-06-bet-sizing'
import { track07 } from './track-07-multi-street'
import { track08 } from './track-08-stack-depth'
import { track09 } from './track-09-exploitative'
import { track10 } from './track-10-mental-game'
import type { Track } from '../../types'

export const ALL_TRACKS: Track[] = [
  track01,
  track02,
  track03,
  track04,
  track05,
  track06,
  track07,
  track08,
  track09,
  track10,
]

export const TRACK_MAP: Record<string, Track> = Object.fromEntries(
  ALL_TRACKS.map(t => [t.id, t])
)

export {
  track01, track02, track03, track04, track05,
  track06, track07, track08, track09, track10,
}
