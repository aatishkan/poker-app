import type { Track } from '../../types'

const STUB_QUESTIONS = (trackTitle: string) => Array.from({ length: 5 }, (_, i) => ({
  id: `q03-stub-${i + 1}`,
  question: `[STUB] ${trackTitle} question ${i + 1}`,
  options: [
    { id: 'a', label: 'Option A' },
    { id: 'b', label: 'Option B' },
    { id: 'c', label: 'Option C' },
    { id: 'd', label: 'Option D' },
  ],
  correctOptionId: 'a',
  explanation: `[STUB] Explanation for ${trackTitle} question ${i + 1}`,
  isStub: true as const,
}))

export const track03: Track = {
  id: 'track-03',
  order: 3,
  title: 'Core Concepts',
  description: 'Range thinking, equity, pot odds, EV, SPR, MDF — the analytical framework that underpins all good poker decisions.',
  lessonIds: [
    'lesson-03-01-range-thinking',
    'lesson-03-02-pot-odds-implied',
    'lesson-03-03-equity-realization',
    'lesson-03-04-ev-thinking',
    'lesson-03-05-spr',
    'lesson-03-06-hand-reading',
    'lesson-03-07-mdf-alpha',
    'lesson-03-08-bluff-value-ratios',
  ],
  passThreshold: 4,
  placementQuiz: STUB_QUESTIONS('Core Concepts'),
}
