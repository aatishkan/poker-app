import { useState } from 'react'
import type { Track, QuizQuestion } from '../../types'
import { cn } from '../common/cn'

interface Props {
  track: Track
  onComplete: (passed: boolean) => void
  onExit: () => void
}

export default function PlacementQuiz({ track, onComplete, onExit }: Props) {
  const questions = track.placementQuiz.filter(q => !q.isStub)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [showResult, setShowResult] = useState(false)

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950 p-6 flex items-center justify-center">
        <div className="max-w-md text-center">
          <div className="text-4xl mb-4">🚧</div>
          <h2 className="text-white text-xl font-bold mb-2">Quiz coming soon</h2>
          <p className="text-gray-400 mb-6">
            Placement quiz questions for "{track.title}" are being written.
          </p>
          <button
            onClick={onExit}
            className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-xl transition-colors"
          >
            Go back
          </button>
        </div>
      </div>
    )
  }

  const current: QuizQuestion = questions[currentIdx]
  const selectedAnswer = answers[current.id]
  const isCorrect = selectedAnswer === current.correctOptionId
  const progress = ((currentIdx + 1) / questions.length) * 100

  function handleSelect(optionId: string) {
    if (submitted) return
    setAnswers(prev => ({ ...prev, [current.id]: optionId }))
    setSubmitted(true)
  }

  function handleNext() {
    setSubmitted(false)
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(i => i + 1)
    } else {
      setShowResult(true)
    }
  }

  if (showResult) {
    const correct = questions.filter(q => answers[q.id] === q.correctOptionId).length
    const passed = correct >= track.passThreshold

    return (
      <div className="min-h-screen bg-gray-950 p-6 flex items-center justify-center">
        <div className="max-w-md w-full text-center">
          <div className="text-5xl mb-4">{passed ? '🎉' : '📚'}</div>
          <h2 className="text-white text-2xl font-bold mb-2">
            {passed ? 'Track unlocked!' : 'Keep learning'}
          </h2>
          <p className="text-gray-400 mb-2">
            You got <span className="text-white font-bold">{correct}/{questions.length}</span> correct.
          </p>
          <p className="text-gray-400 mb-6">
            {passed
              ? `You passed! All lessons in "${track.title}" have been marked complete.`
              : `You need ${track.passThreshold} correct to test out of "${track.title}". Work through the lessons to build your foundation.`}
          </p>
          <button
            onClick={() => onComplete(passed)}
            className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-xl transition-colors"
          >
            {passed ? 'Continue to Learn' : 'Start from the beginning'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 p-6">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onExit}
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            ← Exit quiz
          </button>
          <span className="text-gray-400 text-sm">
            {currentIdx + 1} / {questions.length}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-800 rounded-full h-1.5 mb-6">
          <div
            className="bg-yellow-400 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Track label */}
        <div className="text-yellow-400 text-xs font-semibold uppercase tracking-wider mb-2">
          {track.title} · Placement Quiz
        </div>

        {/* Question */}
        <h2 className="text-white text-xl font-semibold mb-6 leading-snug">
          {current.question}
        </h2>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {current.options.map(option => {
            const isSelected = selectedAnswer === option.id
            const isCorrectOption = option.id === current.correctOptionId
            const showFeedback = submitted

            return (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                disabled={submitted}
                className={cn(
                  'w-full text-left px-4 py-3 rounded-xl border transition-all font-medium',
                  !showFeedback && 'border-gray-700 bg-gray-900 hover:border-yellow-500 hover:bg-gray-800 text-white',
                  showFeedback && isSelected && isCorrectOption && 'border-green-500 bg-green-500/10 text-green-400',
                  showFeedback && isSelected && !isCorrectOption && 'border-red-500 bg-red-500/10 text-red-400',
                  showFeedback && !isSelected && isCorrectOption && 'border-green-500/50 bg-green-500/5 text-green-400/70',
                  showFeedback && !isSelected && !isCorrectOption && 'border-gray-800 bg-gray-900 text-gray-500',
                )}
              >
                {option.label}
              </button>
            )
          })}
        </div>

        {/* Explanation */}
        {submitted && (
          <div className={cn(
            'rounded-xl p-4 mb-6 border text-sm leading-relaxed',
            isCorrect
              ? 'bg-green-500/10 border-green-500/30 text-green-300'
              : 'bg-red-500/10 border-red-500/30 text-red-300'
          )}>
            <span className="font-bold">{isCorrect ? '✅ Correct! ' : '❌ Not quite. '}</span>
            {current.explanation}
          </div>
        )}

        {/* Next button */}
        {submitted && (
          <button
            onClick={handleNext}
            className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-xl transition-colors"
          >
            {currentIdx < questions.length - 1 ? 'Next question →' : 'See results'}
          </button>
        )}
      </div>
    </div>
  )
}
