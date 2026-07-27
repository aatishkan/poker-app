import type { Track } from '../../types'

export const track10: Track = {
  id: 'track-10',
  order: 10,
  title: 'Mental Game',
  description: 'Tilt recognition, bankroll management, session discipline, and understanding variance — the mental game of a winning player.',
  lessonIds: [
    'lesson-10-01-tilt',
    'lesson-10-02-bankroll-management',
    'lesson-10-03-session-planning',
    'lesson-10-04-variance-results',
  ],
  passThreshold: 3,
  placementQuiz: Array.from({ length: 5 }, (_, i) => ({
    id: `q10-stub-${i + 1}`,
    question: `[STUB] Mental Game question ${i + 1}`,
    options: [
      { id: 'a', label: 'Option A' },
      { id: 'b', label: 'Option B' },
      { id: 'c', label: 'Option C' },
      { id: 'd', label: 'Option D' },
    ],
    correctOptionId: 'a',
    explanation: `[STUB] Explanation for Mental Game question ${i + 1}`,
    isStub: true as const,
  })),
}
