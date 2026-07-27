/**
 * DrillAnimator — plays back the action history of a drill scenario
 * using the real SVG PokerTable component.
 *
 * Animation pipeline per step (~1100 ms between steps):
 *   • fold  → seat fades + cards retract
 *   • bet   → chips appear in front of seat
 *   • street change → bets collect into pot, board cards reveal
 *   • done  → "Continue to decision →" prompt appears
 *
 * Props change from the CSS placeholder version:
 *   + heroHand    [Card, Card]  — shown face-up on hero seat
 *   + boardCards  Card[]        — revealed at flop/turn/river
 *   + initialPotBB number       — pot value at animation start
 *   − speed controls removed entirely
 */

import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { parseActionHistory } from '../../utils/parseActionHistory'
import type { Card, Position, TableSeatConfig, TableVisualConfig } from '../../types'
import PokerTable from '../table/PokerTable'
import { formatBB } from '../../utils/format'

// ─── Constants ────────────────────────────────────────────────────────────────

/** Milliseconds between animation steps — deliberate pace, no speed control */
const STEP_MS = 1600

const ALL_POSITIONS: Position[] = ['BTN', 'CO', 'HJ', 'UTG', 'SB', 'BB']

// ─── Props ────────────────────────────────────────────────────────────────────

interface Props {
  actionHistory: string
  heroPosition:  string
  heroHand:      [Card, Card]
  boardCards:    Card[]
  initialPotBB?: number
  onContinue:    () => void
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function DrillAnimator({
  actionHistory,
  heroPosition,
  heroHand,
  boardCards,
  initialPotBB = 1.5,
  onContinue,
}: Props) {

  const allSteps = useMemo(() => parseActionHistory(actionHistory), [actionHistory])

  const [stepIdx,      setStepIdx]      = useState(0)
  const [started,      setStarted]      = useState(false)
  const [playing,      setPlaying]      = useState(false)
  const [paused,       setPaused]       = useState(false)
  const [done,         setDone]         = useState(allSteps.length === 0)
  const [currentStreet, setCurrentStreet] = useState('Preflop')

  // ── Animation state ────────────────────────────────────────────────────────
  const [foldedPositions,  setFoldedPositions]  = useState<string[]>([])
  const [betsPerSeat,      setBetsPerSeat]       = useState<Partial<Record<string, number>>>({})
  const [potBB,            setPotBB]             = useState(initialPotBB)
  const [revealedBoard,    setRevealedBoard]      = useState(0)
  // Live stack tracking — decrease as each bet/raise/call is committed
  const [stacksPerSeat,    setStacksPerSeat]     = useState<Record<string, number>>(
    () => Object.fromEntries(ALL_POSITIONS.map(p => [p, 100]))
  )
  // Per-seat temporary action labels (black pills) — cleared on street change and replay
  const [actionLabels, setActionLabels] = useState<Partial<Record<string, { text: string; labelKey: number }>>>({})
  // Last explicit bet/raise amount so implicit "calls" can deduct the right amount
  const facingBetRef = useRef(0)
  // Timeout handle for the 500ms delay between Start click and first animation step
  const startDelayRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Synchronous mirror of betsPerSeat — used to calculate pot totals outside
  // React functional updaters to prevent StrictMode double-invocation of setPotBB.
  const betsRef = useRef<Partial<Record<string, number>>>({})

  // ── Process a single step ─────────────────────────────────────────────────
  const applyStep = useCallback((idx: number) => {
    const step = allSteps[idx]
    if (!step) return

    if (step.isStreetChange && step.street) {
      setCurrentStreet(step.street)
      facingBetRef.current = 0

      // Collect all current bets into pot on street change.
      // Read from betsRef (synchronous) to avoid StrictMode double-invoking setPotBB
      // if we called it inside a setBetsPerSeat functional updater.
      const streetTotal = Object.values(betsRef.current).reduce<number>((sum, v) => sum + (v ?? 0), 0)
      if (streetTotal > 0) setPotBB(p => p + streetTotal)
      betsRef.current = {}
      setBetsPerSeat({})
      setActionLabels({})

      // Reveal community cards at each street
      if (/flop/i.test(step.street))  setRevealedBoard(Math.min(3, boardCards.length))
      if (/turn/i.test(step.street))  setRevealedBoard(Math.min(4, boardCards.length))
      if (/river/i.test(step.street)) setRevealedBoard(Math.min(5, boardCards.length))
      return
    }

    const pos = step.actor
    if (!pos) return

    if (step.action === 'folds') {
      const tablePos = pos === 'Hero' ? heroPosition : (pos as string)
      setFoldedPositions(prev => [...prev, tablePos])
      delete betsRef.current[tablePos]
      setBetsPerSeat(prev => {
        const next = { ...prev }
        delete next[tablePos]
        return next
      })
      return
    }

    const tablePos = pos === 'Hero' ? heroPosition : (pos as string)
    const actionLower = step.action.toLowerCase()

    // ── Check ─────────────────────────────────────────────────────────────────
    if (actionLower.startsWith('check')) {
      setActionLabels(prev => ({ ...prev, [tablePos]: { text: 'Check', labelKey: Date.now() } }))
      return
    }

    // ── Call (explicit or implicit amount) ────────────────────────────────────
    if (actionLower.startsWith('call')) {
      const callAmt = step.betAmountBB ?? facingBetRef.current
      if (callAmt > 0) {
        betsRef.current[tablePos] = callAmt
        setBetsPerSeat(prev => ({ ...prev, [tablePos]: callAmt }))
        setStacksPerSeat(prev => ({
          ...prev,
          [tablePos]: Math.max(0, (prev[tablePos] ?? 100) - callAmt),
        }))
      }
      setActionLabels(prev => ({
        ...prev,
        [tablePos]: { text: callAmt > 0 ? `Call ${formatBB(callAmt)}` : 'Call', labelKey: Date.now() },
      }))
      return
    }

    // ── Bet / raise / re-raise (has explicit amount) ───────────────────────────
    if (step.betAmountBB != null) {
      facingBetRef.current = step.betAmountBB
      betsRef.current[tablePos] = step.betAmountBB
      setBetsPerSeat(prev => ({ ...prev, [tablePos]: step.betAmountBB }))
      setStacksPerSeat(prev => ({
        ...prev,
        [tablePos]: Math.max(0, (prev[tablePos] ?? 100) - (step.betAmountBB ?? 0)),
      }))
      const verb = actionLower.includes('raise') || actionLower.includes('reraise') ? 'Raise' : 'Bet'
      setActionLabels(prev => ({
        ...prev,
        [tablePos]: { text: `${verb} ${formatBB(step.betAmountBB!)}`, labelKey: Date.now() },
      }))
      return
    }
  }, [allSteps, boardCards.length, heroPosition])

  // ── Advance to next step ───────────────────────────────────────────────────
  const advance = useCallback(() => {
    if (stepIdx >= allSteps.length - 1) {
      // Do NOT collect bets — chips stay visible in front of each seat at the decision point
      // so the player can see what's committed this street (cleared only on street change or Replay)
      setPlaying(false)
      setDone(true)
      return
    }
    const nextIdx = stepIdx + 1
    setStepIdx(nextIdx)
    applyStep(nextIdx)
  }, [stepIdx, allSteps.length, applyStep])

  useEffect(() => {
    if (!started || !playing || done || paused) return
    // Apply the initial step (idx 0) when animation first starts
    if (stepIdx === 0) applyStep(0)
    const timer = setTimeout(advance, STEP_MS)
    return () => clearTimeout(timer)
  }, [started, playing, done, paused, stepIdx, advance, applyStep])

  function handleStart() {
    setStarted(true)  // button disappears immediately
    if (startDelayRef.current) clearTimeout(startDelayRef.current)
    startDelayRef.current = setTimeout(() => setPlaying(true), 750)
  }

  function handleReplay() {
    if (startDelayRef.current) clearTimeout(startDelayRef.current)
    setStepIdx(0)
    setStarted(false)
    setDone(false)
    setPlaying(false)
    setPaused(false)
    setCurrentStreet('Preflop')
    setFoldedPositions([])
    betsRef.current = {}
    setBetsPerSeat({})
    setActionLabels({})
    setPotBB(initialPotBB)
    setRevealedBoard(0)
    setStacksPerSeat(Object.fromEntries(ALL_POSITIONS.map(p => [p, 100])))
    facingBetRef.current = 0
  }

  // ── Build PokerTable config ────────────────────────────────────────────────
  const currentStep  = allSteps[stepIdx]
  const activePos    = currentStep?.isStreetChange ? null : (currentStep?.actor ?? null)
  // No active highlight or narration before Start is clicked or during the 500ms pre-animation pause
  const activeForTable = (!started || !playing) ? null : (
    activePos === 'Hero' ? heroPosition : (activePos as string | null)
  )

  const seats: TableSeatConfig[] = ALL_POSITIONS.map(pos => ({
    position: pos,
    stackBB:  stacksPerSeat[pos] ?? 100,
    isHero:   pos === heroPosition,
    holeCards: pos === heroPosition ? heroHand : undefined,
  }))

  const tableConfig: TableVisualConfig = {
    seats,
    boardCards:     boardCards.slice(0, 5) as TableVisualConfig['boardCards'],
    potBB,
    dealerPosition: 'BTN',
  }

  // Completed steps for the action log — empty until animation has started and playing
  const completedActions = (!started || !playing) ? [] : allSteps
    .slice(0, stepIdx + 1)
    .filter(s => !s.isStreetChange && s.actor)

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl">

      {/* Street label + status indicator */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-700 bg-gray-800/60">
        <div className="flex items-center gap-2">
          <span className="text-gray-300 text-xs font-semibold uppercase tracking-wide">
            {currentStreet}
          </span>
          {!done && started && playing && (
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          )}
          {!done && (!started || !playing) && (
            <span className="w-1.5 h-1.5 rounded-full bg-gray-600" />
          )}
          {done && (
            <span className="text-[10px] text-gray-500 font-medium">Ready</span>
          )}
        </div>
        {/* Street change label — shown briefly when street transitions */}
        <AnimatePresence mode="wait">
          {started && currentStep?.isStreetChange && (
            <motion.div
              key={`street-${stepIdx}`}
              className="text-gray-400 text-[11px] font-semibold uppercase tracking-wider"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              — {currentStep.street} —
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Table — pt-8 gives HJ/UTG seats at y=8% clearance from the header */}
      <div className="px-3 pt-8 pb-3">
        <PokerTable
          config={tableConfig}
          activePosition={activeForTable}
          foldedPositions={foldedPositions}
          betsPerSeat={betsPerSeat}
          livePotBB={potBB}
          revealedBoardCount={revealedBoard}
          actionLabels={actionLabels}
        />
      </div>

      {/* Action log */}
      {completedActions.length > 0 && (
        <div className="px-4 pb-2 pt-0">
          <div className="flex flex-col gap-0.5 max-h-16 overflow-y-auto">
            {completedActions.map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-xs"
                style={{ opacity: i === completedActions.length - 1 ? 1 : 0.35 }}
              >
                <span className="text-gray-600">·</span>
                <span className="text-gray-400 font-medium">{s.actorLabel}</span>
                <span className="text-gray-300">{s.action}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="px-4 pb-4 pt-2 flex gap-2">
        {done ? (
          <>
            <button
              onClick={handleReplay}
              className="flex-none bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm font-medium px-3 py-2 rounded-lg transition-colors"
            >
              ↺ Replay
            </button>
            <button
              onClick={onContinue}
              className="flex-1 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Continue to decision →
            </button>
          </>
        ) : !started ? (
          <button
            onClick={handleStart}
            className="flex-1 bg-black hover:bg-gray-700 text-white font-bold py-2.5 px-4 rounded-lg transition-colors text-sm"
          >
            ▶ Start
          </button>
        ) : (
          <>
            <button
              onClick={handleReplay}
              className="flex-none bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm font-medium px-3 py-2 rounded-lg transition-colors"
            >
              ↺ Restart
            </button>
            <button
              onClick={() => setPaused(p => !p)}
              className="flex-none bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm font-medium px-3 py-2 rounded-lg transition-colors"
            >
              {paused ? '▶ Resume' : '⏸ Pause'}
            </button>
            <button
              onClick={onContinue}
              className="flex-1 text-gray-500 hover:text-gray-300 text-sm py-2 rounded-lg transition-colors border border-gray-700 hover:border-gray-500"
            >
              Skip →
            </button>
          </>
        )}
      </div>
    </div>
  )
}
