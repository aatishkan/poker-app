import type { Track } from '../../types'

export const track05: Track = {
  id: 'track-05',
  order: 5,
  title: 'Postflop Fundamentals',
  description: 'Board texture, range advantage, position, c-betting, check-raising, semi-bluffing, and navigating multiway pots.',
  lessonIds: [
    'lesson-05-01-board-texture',
    'lesson-05-02-range-nut-advantage',
    'lesson-05-03-position-postflop',
    'lesson-05-04-showdown-value',
    'lesson-05-05-cbet-strategy',
    'lesson-05-06-check-raising',
    'lesson-05-07-semi-bluffing',
    'lesson-05-08-donk-probe-betting',
    'lesson-05-09-multiway-pots',
  ],
  passThreshold: 4,
  placementQuiz: Array.from({ length: 5 }, (_, i) => ({
    id: `q05-stub-${i + 1}`,
    question: `[STUB] Postflop Fundamentals question ${i + 1}`,
    options: [
      { id: 'a', label: 'Option A' },
      { id: 'b', label: 'Option B' },
      { id: 'c', label: 'Option C' },
      { id: 'd', label: 'Option D' },
    ],
    correctOptionId: 'a',
    explanation: `[STUB] Explanation for Postflop Fundamentals question ${i + 1}`,
    isStub: true as const,
  })),
}
