import { useState } from 'react'
import type { ScenarioCard as ScenarioCardType } from '../../types'
import ScenarioCard from '../scenario/ScenarioCard'

interface Props {
  drills: ScenarioCardType[]
  onComplete: () => void
  onSkip: () => void
  isDone: boolean
}

export default function DrillSection({ drills, onComplete, onSkip, isDone }: Props) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answeredIds, setAnsweredIds] = useState<Set<string>>(new Set())
  const [finished, setFinished] = useState(false)

  const current = drills[currentIdx]

  function handleAnswer(_outcome: string) {
    setAnsweredIds(prev => new Set([...prev, current.id]))
  }

  function handleNext() {
    if (currentIdx < drills.length - 1) {
      setCurrentIdx(i => i + 1)
    } else {
      setFinished(true)
      onComplete()
    }
  }

  if (finished || isDone) {
    return (
      <div className="border-t border-gray-800 pt-8 mt-8">
        <div className="text-center">
          <div className="text-3xl mb-2">✅</div>
          <h3 className="text-white font-semibold mb-1">Lesson complete!</h3>
          <p className="text-gray-400 text-sm">All drills done.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="border-t border-gray-800 pt-8 mt-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-white font-semibold">Lesson Drills</h3>
          <p className="text-gray-500 text-sm">
            {currentIdx + 1} of {drills.length}
            <span className="ml-2 text-gray-600 italic">(optional)</span>
          </p>
        </div>
        <button
          onClick={onSkip}
          className="text-gray-500 hover:text-gray-300 text-sm transition-colors border border-gray-700 hover:border-gray-500 px-3 py-1.5 rounded-lg"
        >
          ⏭ Skip drills and continue
        </button>
      </div>

      {/* Current drill — key forces remount on each new question so state resets */}
      {current && (
        <div>
          <ScenarioCard
            key={current.id}
            scenario={current}
            onAnswer={handleAnswer}
          />

          {/* Next drill button (only shown after answering) */}
          {answeredIds.has(current.id) && (
            <button
              onClick={handleNext}
              className="w-full mt-4 bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-xl transition-colors"
            >
              {currentIdx < drills.length - 1 ? 'Next drill →' : 'Finish drills ✓'}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
