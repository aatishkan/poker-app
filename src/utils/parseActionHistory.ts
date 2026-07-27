/**
 * Parses the human-readable actionHistory string on a ScenarioCard
 * into discrete animation steps for DrillAnimator.
 *
 * Input examples:
 *   "BTN opens 2.5bb, BB calls. Flop: BB checks, BTN bets."
 *   "Action folds to Hero in UTG."
 *   "CO raises 2.5bb, BTN calls, BB folds. Flop: Q♥ 7♠ 3♦. Hero is first to act."
 *
 * Each step represents one player doing one action at the table.
 */

export type Position = 'BTN' | 'CO' | 'HJ' | 'UTG' | 'SB' | 'BB'

export interface ActionStep {
  /** Which seat is acting (null for street-change steps) */
  actor: Position | 'Hero' | null
  /** Display label — full name for beginners */
  actorLabel: string
  /** What they did: "raises 2.5bb", "folds", "checks", etc. */
  action: string
  /** Bet/call/raise amount in BB (undefined if no chips committed) */
  betAmountBB?: number
  /** If this step begins a new street, set this */
  street?: string
  /** True when this is purely a street transition (no actor action) */
  isStreetChange?: boolean
}

// ─── Position display name map ────────────────────────────────────────────────

export const POSITION_FULL_NAMES: Record<string, string> = {
  BTN:  'Button',
  CO:   'Cutoff',
  HJ:   'Hijack',
  UTG:  'Under the Gun',
  SB:   'Small Blind',
  BB:   'Big Blind',
  Hero: 'Hero',
}

const POSITION_PATTERNS = ['BTN', 'CO', 'HJ', 'UTG', 'SB', 'BB', 'Hero']

// ─── Parser ───────────────────────────────────────────────────────────────────

export function parseActionHistory(history: string): ActionStep[] {
  const steps: ActionStep[] = []

  // Tokenise: split on '. ' or ', ' while preserving card symbols
  // First extract explicit street headers like "Flop:", "Turn:", "River:"
  const withStreetMarkers = history.replace(
    /\b(Preflop|Flop|Turn|River)\s*:/gi,
    '||STREET:$1||'
  )

  // Split on commas, or on periods that are followed by whitespace/end-of-string.
  // This preserves decimal amounts like "2.5bb" and "3.75bb" intact.
  const tokens = withStreetMarkers.split(/,|\.(?=\s|$)/).map(t => t.trim()).filter(Boolean)

  for (const token of tokens) {
    // ── Street change marker ─────────────────────────────────────────────────
    const streetMarker = token.match(/\|\|STREET:(\w+)\|\|(.*)/)
    if (streetMarker) {
      const streetName = capitalize(streetMarker[1])
      steps.push({ actor: null, actorLabel: '', action: '', street: streetName, isStreetChange: true })
      // If there's remaining text after the marker on the same token, process it
      const remainder = streetMarker[2].trim()
      if (remainder) {
        const sub = extractStep(remainder)
        if (sub) steps.push(sub)
      }
      continue
    }

    const step = extractStep(token)
    if (step) steps.push(step)
  }

  return steps
}

function extractStep(token: string): ActionStep | null {
  // Skip informational phrases that aren't actions
  if (/hero is first to act/i.test(token)) return null
  if (/action on hero/i.test(token)) return null
  if (/action folds to/i.test(token)) return null   // e.g. "Action folds to Hero in UTG"
  if (/\bboard\b/i.test(token) && !positionIn(token)) return null

  // Detect actor
  let actor: ActionStep['actor'] = null
  let actorLabel = ''
  let remainder = token

  for (const pos of POSITION_PATTERNS) {
    const regex = new RegExp(`\\b${pos}\\b`, 'i')
    if (regex.test(token)) {
      actor = pos as ActionStep['actor']
      actorLabel = POSITION_FULL_NAMES[pos] ?? pos
      remainder = token.replace(regex, '').trim()
      break
    }
  }

  if (!actor) return null

  // Detect action
  let action = 'acts'

  if (/\b(all[- ]in|shoves?|jams?)\b/i.test(remainder)) {
    action = 'goes all-in'
  } else if (/\b(re-?raises?|3-?bets?|4-?bets?)\b/i.test(remainder)) {
    const amt = extractAmount(remainder)
    action = amt ? `re-raises ${amt}` : 're-raises'
  } else if (/\b(raises?|opens?)\b/i.test(remainder)) {
    const amt = extractAmount(remainder)
    action = amt ? `raises ${amt}` : 'raises'
  } else if (/\bfolds?\b/i.test(remainder)) {
    action = 'folds'
  } else if (/\bcalls?\b/i.test(remainder)) {
    const amt = extractAmount(remainder)
    action = amt ? `calls ${amt}` : 'calls'
  } else if (/\bchecks?\b/i.test(remainder)) {
    action = 'checks'
  } else if (/\bbets?\b/i.test(remainder)) {
    const amt = extractAmount(remainder)
    action = amt ? `bets ${amt}` : 'bets'
  } else if (/\bposts?\b/i.test(remainder)) {
    const amt = extractAmount(remainder)
    action = amt ? `posts ${amt}` : 'posts blind'
  } else if (/\b(limps?|completes?)\b/i.test(remainder)) {
    action = 'limps'
  }

  // Numeric bet amount for chip display
  let betAmountBB: number | undefined
  const actionLower = action
  if (
    actionLower.includes('raises') ||
    actionLower.includes('re-raises') ||
    actionLower.includes('calls') ||
    actionLower.includes('bets') ||
    actionLower.includes('posts')
  ) {
    const m = action.match(/(\d+(?:\.\d+)?)bb/)
    if (m) betAmountBB = parseFloat(m[1])
  }

  return { actor, actorLabel, action, betAmountBB }
}

function extractAmount(text: string): string | null {
  const match = text.match(/(\d+(?:\.\d+)?)\s*bb/i)
  return match ? `${match[1]}bb` : null
}

function positionIn(text: string): boolean {
  return POSITION_PATTERNS.some(p => new RegExp(`\\b${p}\\b`, 'i').test(text))
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()
}
