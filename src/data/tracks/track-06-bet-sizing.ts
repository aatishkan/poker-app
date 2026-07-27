import type { Track } from '../../types'

export const track06: Track = {
  id: 'track-06',
  order: 6,
  title: 'Bet Sizing',
  description: 'What your sizing communicates, pot geometry and geometric sizing, block bets, and the power of the overbet.',
  lessonIds: [
    'lesson-06-01-what-sizing-accomplishes',
    'lesson-06-02-pot-and-geometric-sizing',
    'lesson-06-03-block-betting',
    'lesson-06-04-overbetting',
  ],
  passThreshold: 3,
  placementQuiz: Array.from({ length: 5 }, (_, i) => ({
    id: `q06-stub-${i + 1}`,
    question: `[STUB] Bet Sizing question ${i + 1}`,
    options: [
      { id: 'a', label: 'Option A' },
      { id: 'b', label: 'Option B' },
      { id: 'c', label: 'Option C' },
      { id: 'd', label: 'Option D' },
    ],
    correctOptionId: 'a',
    explanation: `[STUB] Explanation for Bet Sizing question ${i + 1}`,
    isStub: true as const,
  })),
}
