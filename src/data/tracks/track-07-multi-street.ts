import type { Track } from '../../types'

export const track07: Track = {
  id: 'track-07',
  order: 7,
  title: 'Multi-Street Play',
  description: 'The float, delayed c-bets, double and triple barrels, when to give up, and c-betting out of position.',
  lessonIds: [
    'lesson-07-01-the-float',
    'lesson-07-02-delayed-cbet',
    'lesson-07-03-double-triple-barrel',
    'lesson-07-04-when-to-give-up',
    'lesson-07-05-cbet-oop',
  ],
  passThreshold: 3,
  placementQuiz: Array.from({ length: 5 }, (_, i) => ({
    id: `q07-stub-${i + 1}`,
    question: `[STUB] Multi-Street Play question ${i + 1}`,
    options: [
      { id: 'a', label: 'Option A' },
      { id: 'b', label: 'Option B' },
      { id: 'c', label: 'Option C' },
      { id: 'd', label: 'Option D' },
    ],
    correctOptionId: 'a',
    explanation: `[STUB] Explanation for Multi-Street Play question ${i + 1}`,
    isStub: true as const,
  })),
}
