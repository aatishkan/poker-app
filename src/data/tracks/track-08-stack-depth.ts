import type { Track } from '../../types'

export const track08: Track = {
  id: 'track-08',
  order: 8,
  title: 'Stack Depth',
  description: 'Playing short stacks under 40bb, adjusting for deep stacks, and understanding effective stack calculations.',
  lessonIds: [
    'lesson-08-01-effective-stack',
    'lesson-08-02-short-stack-play',
    'lesson-08-03-deep-stack-adjustments',
  ],
  passThreshold: 2,
  placementQuiz: Array.from({ length: 5 }, (_, i) => ({
    id: `q08-stub-${i + 1}`,
    question: `[STUB] Stack Depth question ${i + 1}`,
    options: [
      { id: 'a', label: 'Option A' },
      { id: 'b', label: 'Option B' },
      { id: 'c', label: 'Option C' },
      { id: 'd', label: 'Option D' },
    ],
    correctOptionId: 'a',
    explanation: `[STUB] Explanation for Stack Depth question ${i + 1}`,
    isStub: true as const,
  })),
}
