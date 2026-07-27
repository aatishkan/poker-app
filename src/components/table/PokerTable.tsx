/**
 * PokerTable — SVG oval felt table with 6 seated positions.
 *
 * Layout (viewed bird's-eye, clockwise from BTN):
 *   BTN (bottom-right) → CO (right) → HJ (top-right) →
 *   UTG (top-left) → SB (bottom-left) → BB (bottom-center)
 *
 * Usage contexts:
 *   1. Lesson table-visual blocks  — pass config, all static
 *   2. Drill animation (DrillAnimator) — pass config + activePosition + foldedPositions + betsPerSeat
 *   3. Open Table (Step 14) — will extend with interactive props
 *
 * The SVG renders the oval, rail, and decorative ring.
 * Seat pods, cards, bets, and pot are HTML elements positioned as
 * percentage coordinates on top of the SVG — this gives clean Framer
 * Motion integration and avoids foreignObject complexity.
 */

import { motion, AnimatePresence } from 'framer-motion'
import type { TableVisualConfig, TableSeatConfig, Position } from '../../types'
import PlayingCard from '../cards/PlayingCard'
import { cn } from '../common/cn'
import { formatBB } from '../../utils/format'
import { POSITION_FULL_NAMES } from '../../utils/parseActionHistory'

// ─── Prop types ───────────────────────────────────────────────────────────────

export interface PokerTableProps {
  config: TableVisualConfig
  // Animation / game-state overlays (all optional — omit for static lesson use)
  activePosition?:       string | null
  foldedPositions?:      string[]
  betsPerSeat?:          Partial<Record<string, number>>  // BB amounts
  /** Override config.potBB for live display */
  livePotBB?:            number
  /** How many community cards to reveal (0-5). If omitted, shows all in config */
  revealedBoardCount?:   number
  /** Temporary per-seat action labels (fade in/out black pills) */
  actionLabels?:         Partial<Record<string, { text: string; labelKey: number }>>
}

// ─── Seat coordinate map (% of container: [left, top]) ────────────────────────
// Clockwise from BTN: BTN (bottom-right) → CO (right) → HJ (top-right)
//   → UTG (top-left) → BB (left) → SB (bottom-left)
// Seats sit just outside the oval rail. Oval: cx=50% cy=48.9%, rx≈33.3%, ry≈32.6%

const SEAT_POS: Record<string, [number, number]> = {
  BTN: [72, 87],  // bottom-right (hero/dealer) — symmetric with SB; ellipse: 1.800 ✅
  CO:  [89, 47],  // right — symmetric with BB; ellipse: 1.372 ✅
  HJ:  [68,  8],  // top-right — symmetric with UTG; ellipse: 1.866 ✅
  UTG: [32,  8],  // top-left — symmetric with HJ; ellipse: 1.866 ✅
  BB:  [11, 47],  // left — symmetric with CO; ellipse: 1.372 ✅
  SB:  [28, 87],  // bottom-left — symmetric with BTN; ellipse: 1.800 ✅
}

// Bet text positions — ~50% of the way from seat toward oval centre [50%, 49%]
const BET_POS: Record<string, [number, number]> = {
  BTN: [61, 68],
  CO:  [70, 48],
  HJ:  [59, 28],
  UTG: [41, 28],
  BB:  [30, 48],
  SB:  [39, 68],
}

// Dealer button D-chip — inside the felt near BTN seat.
// [68, 65] → SVG (489.6, 299); Δx=129.6, Δy=74
// centerTest = (129.6/220)²+(74/134)² = 0.652 ✅   edgeTest (chip r=11) = 0.752 ✅
// Positioned ABOVE BET_POS.BTN [61,68] (3% higher) so D chip and BTN bet label never overlap.
const DEALER_POS: Record<string, [number, number]> = {
  BTN: [68, 65],
}

const ALL_POSITIONS: Position[] = ['BTN', 'CO', 'HJ', 'UTG', 'SB', 'BB']

// ─── Component ────────────────────────────────────────────────────────────────

export default function PokerTable({
  config,
  activePosition      = null,
  foldedPositions     = [],
  betsPerSeat         = {},
  livePotBB,
  revealedBoardCount,
  actionLabels        = {},
}: PokerTableProps) {
  const {
    seats,
    boardCards,
    potBB,
    dealerPosition,
    annotations,
    caption,
  } = config

  // Build seat lookup
  const seatMap: Record<string, TableSeatConfig> = {}
  for (const s of seats) seatMap[s.position] = s

  // Board cards to reveal
  const boardToShow = boardCards ?? []
  const showCount   = revealedBoardCount ?? boardToShow.filter(Boolean).length

  // Pot to display
  const displayPot  = livePotBB ?? potBB

  // Annotation lookup by position
  const annoByPos: Record<string, string[]> = {}
  for (const ann of annotations ?? []) {
    if (ann.type === 'label' && ann.position) {
      if (!annoByPos[ann.position]) annoByPos[ann.position] = []
      annoByPos[ann.position].push(ann.text)
    }
  }

  return (
    <div>
    <div className="relative w-full" style={{ paddingBottom: '63.9%', overflow: 'visible' }}>

      {/* ── SVG: oval table ─────────────────────────────────────────────── */}
      <svg
        viewBox="0 0 720 460"
        className="absolute inset-0 w-full h-full"
        style={{ overflow: 'visible' }}
        aria-hidden
      >
        <defs>
          <radialGradient id="pt-felt" cx="50%" cy="48%" r="55%">
            <stop offset="0%"   stopColor="#337a50" />
            <stop offset="60%"  stopColor="#22593a" />
            <stop offset="100%" stopColor="#183d28" />
          </radialGradient>
          <filter id="pt-shadow" x="-8%" y="-8%" width="116%" height="116%">
            <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000000" floodOpacity="0.55" />
          </filter>
          <filter id="pt-inner" x="-4%" y="-4%" width="108%" height="108%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="blur" />
            <feOffset dx="0" dy="-3" result="offsetBlur" />
            <feComposite in="SourceGraphic" in2="offsetBlur" operator="over" />
          </filter>
        </defs>

        {/* Wood rail (outer border) — thinner: 8-unit gap to felt vs. 20 before */}
        <ellipse cx="360" cy="225" rx="228" ry="142" fill="#6b3e1a" filter="url(#pt-shadow)" />
        {/* Rail inner bevel */}
        <ellipse cx="360" cy="225" rx="222" ry="136" fill="#3d2108" />
        {/* Rail highlight strip */}
        <ellipse cx="360" cy="225" rx="224" ry="138" fill="none" stroke="#8b5a2b" strokeWidth="3" />

        {/* Felt — unchanged */}
        <ellipse cx="360" cy="225" rx="220" ry="134" fill="url(#pt-felt)" />

        {/* Subtle inner oval decorative ring */}
        <ellipse cx="360" cy="225" rx="170" ry="100" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

        {/* Center logo / watermark */}
        <text x="360" y="232" textAnchor="middle" fill="rgba(255,255,255,0.05)" fontSize="28" fontWeight="bold" fontFamily="serif">
          PokerIQ
        </text>

        {/* Dealer button chip — BTN seat only */}
        {dealerPosition && DEALER_POS[dealerPosition] && (() => {
          const [lp, tp] = DEALER_POS[dealerPosition]
          const svgX = (lp / 100) * 720
          const svgY = (tp / 100) * 460
          return (
            <g>
              <circle cx={svgX} cy={svgY} r="11" fill="#f5f5f5" stroke="#999" strokeWidth="1.5" />
              <text x={svgX} y={svgY + 4} textAnchor="middle" fill="#1a1a1a" fontSize="10" fontWeight="bold" fontFamily="monospace">D</text>
            </g>
          )
        })()}
      </svg>

      {/* ── Community cards (centered in felt) ──────────────────────────── */}
      <div
        className="absolute flex items-center gap-1"
        style={{ left: '50%', top: '57%', transform: 'translate(-50%, -50%)' }}
      >
        {[0, 1, 2, 3, 4].map(i => {
          const card = boardToShow[i]
          const revealed = i < showCount && card != null
          return (
            // Fixed-size container so layout never shifts
            <div key={i} className="relative" style={{ width: 32, height: 44 }}>
              {/* Placeholder always present as base layer — never unmounts */}
              <div style={{ opacity: 0.18 }}>
                <PlayingCard faceDown size="sm" />
              </div>
              {/* Face-up card flips in on top — starts edge-on (invisible), rotates to flat */}
              {revealed && (
                <motion.div
                  className="absolute inset-0"
                  initial={{ rotateY: 90 }}
                  animate={{ rotateY: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24, delay: i * 0.07 }}
                  style={{ perspective: 500 }}
                >
                  <PlayingCard card={card} size="sm" />
                </motion.div>
              )}
            </div>
          )
        })}
      </div>

      {/* ── Pot display ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {displayPot != null && displayPot > 0 && (
          <motion.div
            className="absolute"
            style={{ left: '50%', top: '43%', x: '-50%', y: '-50%' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-black/70 rounded-full px-3 py-0.5 text-yellow-400 text-[10px] font-bold whitespace-nowrap">
              Pot: {formatBB(displayPot)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Bet chips per seat ───────────────────────────────────────────── */}
      {ALL_POSITIONS.map(pos => {
        const amount = betsPerSeat[pos]
        if (!amount || amount <= 0) return null
        const coords = BET_POS[pos]
        if (!coords) return null
        const [lp, tp] = coords
        return (
          <AnimatePresence key={`bet-${pos}`}>
            <motion.div
              className="absolute"
              style={{ left: `${lp}%`, top: `${tp}%`, x: '-50%', y: '-50%' }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <div className="bg-black/60 border border-gray-500/30 rounded px-1.5 py-0.5 text-white/70 text-[9px] font-medium whitespace-nowrap">
                {formatBB(amount)}
              </div>
            </motion.div>
          </AnimatePresence>
        )
      })}

      {/* ── Action label pills (fade in/out black pills per seat) ───────── */}
      {ALL_POSITIONS.map(pos => {
        const label = actionLabels[pos]
        if (!label) return null
        const coords = BET_POS[pos]
        if (!coords) return null
        const [lp, tp] = coords
        return (
          <motion.div
            key={`${pos}-action-${label.labelKey}`}
            className="absolute pointer-events-none"
            style={{ left: `${lp}%`, top: `${tp - 5}%`, x: '-50%', y: '-50%' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.4, times: [0, 0.08, 0.7, 1], ease: 'easeInOut' }}
          >
            {(() => {
              const spaceIdx = label.text.indexOf(' ')
              const verb   = spaceIdx >= 0 ? label.text.slice(0, spaceIdx) : label.text
              const amount = spaceIdx >= 0 ? label.text.slice(spaceIdx + 1) : null
              return (
                <div className="bg-black/85 rounded-full px-2 py-0.5 text-[9px] font-semibold whitespace-nowrap">
                  <span className="text-white">{verb}</span>
                  {amount && <span className="text-yellow-400"> {amount}</span>}
                </div>
              )
            })()}
          </motion.div>
        )
      })}

      {/* ── Seat pods ────────────────────────────────────────────────────── */}
      {ALL_POSITIONS.map(pos => {
        const cfg     = seatMap[pos]
        const coords  = SEAT_POS[pos]
        if (!coords) return null

        const isHero   = cfg?.isHero ?? false
        const isActive = activePosition === pos || (activePosition === 'Hero' && isHero)
        const isFolded = foldedPositions.includes(pos)
        const holes    = cfg?.holeCards
        const stack    = cfg?.stackBB
        const annos    = annoByPos[pos] ?? []

        return (
          <SeatPod
            key={pos}
            position={pos}
            coords={coords}
            isHero={isHero}
            isActive={isActive}
            isFolded={isFolded}
            holeCards={holes}
            stack={stack}
            annotations={annos}
            cardsBelow={pos === 'UTG' || pos === 'HJ'}
          />
        )
      })}

    </div>
    {/* ── Caption — in normal flow below the aspect-ratio container ─────── */}
    {/* Rendered outside the paddingBottom box so it never overlaps seat pods */}
    {caption && (
      <p className="mt-8 text-center text-gray-500 text-xs italic">
        {caption}
      </p>
    )}
    </div>
  )
}

// ─── SeatPod ──────────────────────────────────────────────────────────────────

interface SeatPodProps {
  position:    string
  coords:      [number, number]
  isHero:      boolean
  isActive:    boolean
  isFolded:    boolean
  holeCards?:  [import('../../types').Card, import('../../types').Card]
  stack?:      number
  annotations: string[]
  /** When true, hole cards render below the badge (used for top seats UTG/HJ) */
  cardsBelow?: boolean
}

function SeatPod({ position, coords, isHero, isActive, isFolded, holeCards, stack, annotations, cardsBelow = false }: SeatPodProps) {
  const [lp, tp] = coords
  const fullName = POSITION_FULL_NAMES[position] ?? position
  const shortLabel = isHero ? 'You' : position

  const holeCardEl = (
    <div className={cn('flex gap-0.5', cardsBelow ? 'mt-1' : 'mb-1')} style={{ height: 30 }}>
      {!isFolded && (holeCards ? (
        <>
          <PlayingCard card={holeCards[0]} size="xs" faceDown={!isHero} />
          <PlayingCard card={holeCards[1]} size="xs" faceDown={!isHero} />
        </>
      ) : (
        <>
          <PlayingCard faceDown size="xs" />
          <PlayingCard faceDown size="xs" />
        </>
      ))}
    </div>
  )

  return (
    <motion.div
      className="absolute flex flex-col items-center"
      style={{
        left:      `${lp}%`,
        top:       `${tp}%`,
        transform: 'translate(-50%, -50%)',
        zIndex:    10,
      }}
      animate={{
        opacity: isFolded ? 0.18 : 1,
        filter:  isFolded ? 'grayscale(100%)' : 'grayscale(0%)',
      }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
    >
      {/* Stack size — always visible; inherits fold opacity from parent motion.div */}
      {stack != null && (
        <div className={cn(
          'text-[8px] font-semibold mb-0.5 leading-none',
          isHero ? 'text-yellow-400' : 'text-gray-400',
        )}>
          {formatBB(stack)}
        </div>
      )}

      {/* Cards above badge (default — all seats except UTG/HJ) */}
      {!cardsBelow && holeCardEl}

      {/* Position badge circle */}
      <div className={cn(
        'w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold',
        'transition-colors duration-200',
        isActive
          ? 'bg-yellow-400 text-gray-900 ring-2 ring-yellow-200/60 shadow-lg shadow-yellow-400/30'
          : isHero
          ? 'bg-gray-500 text-white ring-2 ring-yellow-400/40'
          : 'bg-gray-700 text-gray-300',
      )}>
        {shortLabel}
      </div>

      {/* Full position name */}
      <div className={cn(
        'text-[8px] font-medium text-center leading-tight mt-0.5',
        'max-w-[68px] whitespace-nowrap overflow-hidden text-ellipsis',
        isActive ? 'text-yellow-400' : isHero ? 'text-yellow-300/70' : 'text-gray-500',
      )}>
        {fullName}
        {isHero && ' (You)'}
      </div>

      {/* Cards below badge (UTG and HJ only — top seats where cards would overlap rail) */}
      {cardsBelow && holeCardEl}

      {/* Annotation labels (from lesson config) */}
      {annotations.map((text, i) => (
        <div key={i} className="text-[8px] text-yellow-400/80 font-medium mt-0.5 text-center leading-tight max-w-[72px]">
          {text}
        </div>
      ))}
    </motion.div>
  )
}
