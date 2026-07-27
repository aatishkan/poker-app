/**
 * LessonQuizSection — end-of-lesson quiz
 *
 * Uses real `lesson.quiz` questions when present; otherwise shows 3 placeholder
 * questions so the UI structure is always visible and real questions can be
 * dropped in with zero structural changes.
 *
 * Flow:
 *   1. Player sees questions one at a time (or all at once — currently all-at-once).
 *   2. Each question: select an option → see correct/wrong feedback + explanation.
 *   3. After all answered (or at any time via "Skip quiz"): score summary + finish.
 *   4. Finishing calls onComplete(); skipping calls onSkip().
 */

import { useState } from 'react'
import type { LessonQuizQuestion } from '../../types/lesson'
import { cn } from '../common/cn'

// ─── Placeholder questions ────────────────────────────────────────────────────

const PLACEHOLDER_QUESTIONS: LessonQuizQuestion[] = [
  {
    id: 'placeholder-1',
    question: 'Which position has the biggest positional advantage postflop?',
    options: [
      { id: 'a', label: 'Big Blind' },
      { id: 'b', label: 'Under the Gun' },
      { id: 'c', label: 'Button' },
      { id: 'd', label: 'Small Blind' },
    ],
    correctOptionId: 'c',
    explanation:
      'The Button acts last on every postflop street, giving it the maximum informational advantage. You see what all other players do before making your decision.',
  },
  {
    id: 'placeholder-2',
    question: 'What does "playing in position" mean?',
    options: [
      { id: 'a', label: 'Acting before your opponent on every street' },
      { id: 'b', label: 'Acting after your opponent on every street' },
      { id: 'c', label: 'Being in the small blind' },
      { id: 'd', label: 'Having the dealer button' },
    ],
    correctOptionId: 'b',
    explanation:
      'Playing "in position" means you act after your opponent on every betting round. This lets you see their action first, giving you more information when making your decision.',
  },
  {
    id: 'placeholder-3',
    question: 'Why should you generally play fewer hands from early position?',
    options: [
      { id: 'a', label: 'The blinds cost more from early position' },
      { id: 'b', label: 'Early position players are more likely to be out of position postflop' },
      { id: 'c', label: 'The rules require it' },
      { id: 'd', label: 'Early position has worse starting hand frequencies' },
    ],
    correctOptionId: 'b',
    explanation:
      'From early position (UTG, HJ), there are many players still to act behind you, and you will usually be out of position postflop against the callers. Tighter ranges offset this positional disadvantage.',
  },
]

// ─── Per-question state ───────────────────────────────────────────────────────

interface QuestionState {
  selectedOptionId: string | null
  answered: boolean
}

// ─── Props ────────────────────────────────────────────────────────────────────

interface Props {
  /** Real questions from lesson data. If absent, placeholders are used. */
  questions?: LessonQuizQuestion[]
  /** Called when the player finishes (submits score). Also completes the lesson. */
  onComplete: (score: number, total: number) => void
  /** Called when the player skips the quiz. Also skips the lesson. */
  onSkip: () => void
  /** Whether the lesson is already done (completed or skipped). */
  isDone: boolean
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function LessonQuizSection({ questions, onComplete, onSkip, isDone }: Props) {
  const activeQuestions = questions && questions.length > 0 ? questions : PLACEHOLDER_QUESTIONS
  const isPlaceholder = !questions || questions.length === 0

  const [states, setStates] = useState<QuestionState[]>(
    activeQuestions.map(() => ({ selectedOptionId: null, answered: false }))
  )
  const [submitted, setSubmitted] = useState(false)

  const allAnswered = states.every(s => s.answered)
  const score = states.reduce((sum, s, i) => {
    return sum + (s.selectedOptionId === activeQuestions[i].correctOptionId ? 1 : 0)
  }, 0)

  function handleSelect(qIdx: number, optionId: string) {
    if (states[qIdx].answered) return
    setStates(prev =>
      prev.map((s, i) =>
        i === qIdx ? { selectedOptionId: optionId, answered: true } : s
      )
    )
  }

  function handleFinish() {
    setSubmitted(true)
    onComplete(score, activeQuestions.length)
  }

  // ── Submitted / score view ─────────────────────────────────────────────────
  if (submitted) {
    const pct = Math.round((score / activeQuestions.length) * 100)
    const passed = pct >= 67
    return (
      <div className="mt-10">
        <SectionHeader />
        <div className={cn(
          'rounded-xl p-6 text-center border',
          passed
            ? 'bg-green-500/10 border-green-500/30'
            : 'bg-yellow-500/10 border-yellow-500/30'
        )}>
          <div className="text-4xl font-bold mb-1" style={{ color: passed ? '#4ade80' : '#c9a84c' }}>
            {score}/{activeQuestions.length}
          </div>
          <div className={cn('text-sm font-semibold mb-3', passed ? 'text-green-400' : 'text-yellow-400')}>
            {passed ? '✅ Great work!' : '⚠️ Review the concepts above and try again'}
          </div>
          <p className="text-gray-400 text-sm">
            {passed
              ? 'You\'ve demonstrated solid understanding of this material.'
              : `You got ${score} out of ${activeQuestions.length} correct. Re-reading the lesson may help.`}
          </p>
        </div>
      </div>
    )
  }

  // ── Quiz questions ─────────────────────────────────────────────────────────
  return (
    <div className="mt-10">
      <SectionHeader />

      {isPlaceholder && (
        <div className="mb-5 px-4 py-3 bg-gray-800/60 border border-gray-700 rounded-xl">
          <p className="text-gray-400 text-sm">
            <span className="text-yellow-400 font-semibold">Coming soon:</span>{' '}
            Real quiz questions for this lesson are being written. These placeholders show the quiz format.
          </p>
        </div>
      )}

      <div className="space-y-6">
        {activeQuestions.map((q, qIdx) => {
          const state = states[qIdx]
          const isAnswered = state.answered
          const selectedId = state.selectedOptionId
          const isCorrect = selectedId === q.correctOptionId

          return (
            <div
              key={q.id}
              className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden"
            >
              {/* Question */}
              <div className="px-5 py-4 border-b border-gray-700">
                <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide mr-2">
                  Q{qIdx + 1}
                </span>
                <span className="text-white text-sm font-medium">{q.question}</span>
              </div>

              {/* Options */}
              <div className="p-4 space-y-2">
                {q.options.map(opt => {
                  const isSelected = selectedId === opt.id
                  const isOptCorrect = opt.id === q.correctOptionId

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect(qIdx, opt.id)}
                      disabled={isAnswered}
                      className={cn(
                        'w-full text-left px-4 py-3 rounded-xl border transition-all text-sm font-medium',
                        !isAnswered && 'border-gray-600 bg-gray-800 hover:border-yellow-400/60 hover:bg-gray-700 text-white',
                        isAnswered && isSelected && isOptCorrect  && 'border-green-500 bg-green-500/10 text-green-300',
                        isAnswered && isSelected && !isOptCorrect && 'border-red-500 bg-red-500/10 text-red-300',
                        isAnswered && !isSelected && isOptCorrect && 'border-green-500/40 bg-green-500/5 text-green-400/60',
                        isAnswered && !isSelected && !isOptCorrect && 'border-gray-800 bg-gray-900 text-gray-600',
                      )}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>

              {/* Feedback */}
              {isAnswered && (
                <div className={cn(
                  'mx-4 mb-4 rounded-xl p-4 border',
                  isCorrect ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'
                )}>
                  <div className={cn(
                    'font-bold mb-1 text-sm',
                    isCorrect ? 'text-green-400' : 'text-red-400'
                  )}>
                    {isCorrect ? '✅ Correct' : '❌ Incorrect'}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{q.explanation}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Action bar */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={onSkip}
          className="flex-none text-gray-500 hover:text-gray-300 text-sm py-3 px-4 rounded-xl transition-colors border border-gray-700 hover:border-gray-500"
        >
          Skip quiz
        </button>
        <button
          onClick={handleFinish}
          disabled={!allAnswered && !isDone}
          className={cn(
            'flex-1 font-bold py-3 px-6 rounded-xl transition-colors text-sm',
            allAnswered
              ? 'bg-black hover:bg-gray-900 text-white'
              : 'bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed'
          )}
        >
          {allAnswered ? `Submit quiz (${score}/${activeQuestions.length} correct)` : 'Answer all questions to submit'}
        </button>
      </div>
    </div>
  )
}

// ─── Section header ───────────────────────────────────────────────────────────

function SectionHeader() {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-3 mb-1.5">
        <div className="flex-1 h-px bg-gray-700" />
        <div className="flex items-center gap-2">
          <span className="text-lg">🎯</span>
          <span className="text-white font-bold text-base">Lesson Quiz</span>
        </div>
        <div className="flex-1 h-px bg-gray-700" />
      </div>
      {/* Beta notice */}
      <p
        className="text-center text-[10px] text-amber-500/60 tracking-wide"
        title="These questions are auto-generated and pending expert review"
      >
        Beta — questions pending expert review
      </p>
    </div>
  )
}
