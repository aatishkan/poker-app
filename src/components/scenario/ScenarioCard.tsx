import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ScenarioCard as ScenarioCardType, DrillOutcome } from '../../types'
import { useProgressStore } from '../../store/progressStore'
import { cn } from '../common/cn'
import { cardToString, SUIT_COLORS, formatBB } from '../../utils/format'
import DrillAnimator from './DrillAnimator'

interface Props {
  scenario: ScenarioCardType
  onAnswer: (outcome: DrillOutcome) => void
  /** Skip the animation step and go straight to the decision. Default false. */
  skipAnimation?: boolean
}

type Phase = 'animating' | 'deciding' | 'answered'

export default function ScenarioCard({ scenario, onAnswer, skipAnimation = false }: Props) {
  const { recordDrillResult } = useProgressStore()

  const [phase, setPhase] = useState<Phase>(skipAnimation ? 'deciding' : 'animating')
  const [selected, setSelected] = useState<string | null>(null)
  const [outcome, setOutcome] = useState<DrillOutcome | null>(null)

  const isAnswered = phase === 'answered'

  function handleAnimationDone() {
    setPhase('deciding')
  }

  function handleSelect(optionId: string) {
    if (isAnswered) return

    let result: DrillOutcome
    if (optionId === scenario.correctOptionId) {
      result = 'correct'
    } else if (scenario.acceptableOptionIds.includes(optionId)) {
      result = 'acceptable'
    } else {
      result = 'wrong'
    }

    setSelected(optionId)
    setOutcome(result)
    setPhase('answered')

    recordDrillResult({
      scenarioId: scenario.id,
      outcome: result,
      selectedOptionId: optionId,
      attemptedAt: new Date().toISOString(),
    })

    onAnswer(result)
  }

  const OUTCOME_ICONS: Record<DrillOutcome, string> = {
    correct:    '✅',
    acceptable: '⚠️',
    wrong:      '❌',
  }

  const OUTCOME_LABELS: Record<DrillOutcome, string> = {
    correct:    'Correct',
    acceptable: 'Acceptable, but not optimal',
    wrong:      'Incorrect',
  }

  // ── Phase: animating ────────────────────────────────────────────────────────
  if (phase === 'animating') {
    return (
      <div className="space-y-3">
        {/* Scenario context (always visible) */}
        <ScenarioHeader scenario={scenario} />

        {/* Animation table */}
        <DrillAnimator
          actionHistory={scenario.actionHistory}
          heroPosition={scenario.heroPosition}
          heroHand={scenario.heroHand}
          boardCards={scenario.boardCards}
          initialPotBB={1.5}
          onContinue={handleAnimationDone}
        />
      </div>
    )
  }

  // ── Phase: deciding or answered ─────────────────────────────────────────────
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
      {/* Scenario header */}
      <ScenarioHeader scenario={scenario} embedded />

      {/* Action history text summary */}
      <div className="px-4 py-3 bg-gray-800/50 border-b border-gray-700">
        <p className="text-gray-400 text-sm">{scenario.actionHistory}</p>
        <p className="text-yellow-400 text-sm font-semibold mt-1">What should Hero do?</p>
      </div>

      {/* Options */}
      <div className="p-4 space-y-2">
        {scenario.options.map(option => {
          const isSelected = selected === option.id
          const isCorrect = option.id === scenario.correctOptionId
          const isAcceptable = scenario.acceptableOptionIds.includes(option.id)

          return (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={isAnswered}
              className={cn(
                'w-full text-left px-4 py-3 rounded-xl border transition-all text-sm font-medium',
                !isAnswered && 'border-gray-600 bg-gray-800 hover:border-yellow-400/60 hover:bg-gray-700 text-white',
                isAnswered && isSelected && isCorrect && 'border-green-500 bg-green-500/10 text-green-300',
                isAnswered && isSelected && isAcceptable && !isCorrect && 'border-yellow-500 bg-yellow-500/10 text-yellow-300',
                isAnswered && isSelected && !isCorrect && !isAcceptable && 'border-red-500 bg-red-500/10 text-red-300',
                isAnswered && !isSelected && isCorrect && 'border-green-500/40 bg-green-500/5 text-green-400/60',
                isAnswered && !isSelected && isAcceptable && !isCorrect && 'border-yellow-500/30 bg-yellow-500/5 text-yellow-400/50',
                isAnswered && !isSelected && !isCorrect && !isAcceptable && 'border-gray-800 bg-gray-900 text-gray-600',
              )}
            >
              {option.label}
            </button>
          )
        })}
      </div>

      {/* Feedback */}
      {isAnswered && outcome && (
        <div className={cn(
          'mx-4 mb-4 rounded-xl p-4 border',
          outcome === 'correct'    ? 'bg-green-500/10 border-green-500/30' :
          outcome === 'acceptable' ? 'bg-yellow-500/10 border-yellow-500/30' :
                                     'bg-red-500/10 border-red-500/30'
        )}>
          <div className={cn(
            'font-bold mb-1 text-sm',
            outcome === 'correct'    ? 'text-green-400' :
            outcome === 'acceptable' ? 'text-yellow-400' :
                                       'text-red-400'
          )}>
            {OUTCOME_ICONS[outcome]} {OUTCOME_LABELS[outcome]}
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">{scenario.explanation}</p>
          {scenario.equityInfo && (
            <p className="text-gray-400 text-xs mt-2 italic">{scenario.equityInfo}</p>
          )}

          {/* Link to related lesson */}
          {scenario.linkedLessonId && outcome === 'wrong' && (
            <Link
              to={`/learn/${scenario.linkedLessonId.split('-').slice(0, 3).join('-')}/${scenario.linkedLessonId}`}
              className="mt-3 flex items-center gap-1 text-yellow-400 hover:text-yellow-300 text-xs font-semibold transition-colors"
            >
              📚 Review the relevant lesson →
            </Link>
          )}

          {/* See similar spots */}
          {scenario.conceptTags[0] && (
            <Link
              to={`/drills?tag=${scenario.conceptTags[0]}`}
              className="mt-2 flex items-center gap-1 text-blue-400 hover:text-blue-300 text-xs transition-colors"
            >
              🔍 See similar spots →
            </Link>
          )}
        </div>
      )}
    </div>
  )
}

// ─── ScenarioHeader ───────────────────────────────────────────────────────────

function ScenarioHeader({ scenario, embedded = false }: { scenario: ScenarioCardType; embedded?: boolean }) {
  const difficultyStyle =
    scenario.difficulty === 'beginner'     ? 'bg-green-900/50 text-green-400' :
    scenario.difficulty === 'intermediate' ? 'bg-yellow-900/50 text-yellow-400' :
                                             'bg-red-900/50 text-red-400'

  const body = (
    <>
      {/* Tags row — with Beta badge on the right */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex flex-wrap gap-1.5">
          <span className="bg-gray-700 text-gray-400 px-2 py-0.5 rounded-full text-xs capitalize">
            {scenario.street}
          </span>
          <span className="bg-gray-700 text-gray-400 px-2 py-0.5 rounded-full text-xs">
            {scenario.heroPosition}
          </span>
          <span className="bg-gray-700 text-gray-400 px-2 py-0.5 rounded-full text-xs capitalize">
            {scenario.potType === 'srp' ? 'SRP' : scenario.potType === '3bet' ? '3-Bet Pot' : 'Multiway'}
          </span>
          <span className={cn('px-2 py-0.5 rounded-full text-xs', difficultyStyle)}>
            {scenario.difficulty}
          </span>
        </div>
        {/* Beta badge */}
        <span
          className="flex-none border border-amber-600/40 text-amber-500/70 bg-amber-500/5 px-1.5 py-0.5 rounded text-[9px] font-medium tracking-wide whitespace-nowrap"
          title="This drill is auto-generated and pending expert review"
        >
          Beta
        </span>
      </div>

      {/* Hero hand */}
      <div className="flex items-center gap-3 mb-3">
        <span className="text-gray-500 text-sm">Hero hand:</span>
        <div className="flex gap-2">
          {scenario.heroHand.map((card, i) => (
            <span
              key={i}
              className="bg-white text-sm font-bold px-2 py-1 rounded font-mono"
              style={{ color: SUIT_COLORS[card.suit] }}
            >
              {cardToString(card)}
            </span>
          ))}
        </div>
        <span className="text-gray-500 text-sm ml-1">({scenario.heroPosition})</span>
      </div>

      {/* Board */}
      {scenario.boardCards.length > 0 && (
        <div className="flex items-center gap-3 mb-3">
          <span className="text-gray-500 text-sm">Board:</span>
          <div className="flex gap-1.5">
            {scenario.boardCards.map((card, i) => (
              <span
                key={i}
                className="bg-white text-sm font-bold px-1.5 py-1 rounded font-mono"
                style={{ color: SUIT_COLORS[card.suit] }}
              >
                {cardToString(card)}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Stack / pot */}
      <div className="flex gap-4 text-sm text-gray-500">
        <span>Stack: <span className="text-gray-300">{formatBB(scenario.stackDepthBB)}</span></span>
        <span>Pot: <span className="text-gray-300">{formatBB(scenario.potSizeBB)}</span></span>
      </div>
      {/* Beta note */}
      <p className="text-[9px] text-gray-600 mt-2 italic">
        Auto-generated · pending expert review
      </p>
    </>
  )

  if (embedded) {
    return <div className="p-4 border-b border-gray-700">{body}</div>
  }

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
      {body}
    </div>
  )
}
