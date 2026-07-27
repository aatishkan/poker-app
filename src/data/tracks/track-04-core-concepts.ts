import type { Track } from '../../types'

const STUB_QUESTIONS = (trackTitle: string) => Array.from({ length: 5 }, (_, i) => ({
  id: `q04-stub-${i + 1}`,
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

export const track04: Track = {
  id: 'track-04',
  order: 4,
  title: 'Preflop Dynamics',
  description: '3-betting, 4-betting, squeezing, and the nuanced preflop decisions that define modern play.',
  lessonIds: [
    'lesson-04-01-responding-to-raise',
    'lesson-04-02-3bet-value-vs-bluff',
    'lesson-04-03-facing-3bet',
    'lesson-04-04-cold-calling',
    'lesson-04-05-4bet-5bet-dynamics',
    'lesson-04-06-squeeze-play',
    'lesson-04-07-limp-reraise',
  ],
  passThreshold: 4,
  placementQuiz: STUB_QUESTIONS('Preflop Dynamics'),
}
