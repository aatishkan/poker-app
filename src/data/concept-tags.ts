// ─── Concept tag registry ─────────────────────────────────────────────────────
// id → { displayName, description }

export interface ConceptTagMeta {
  displayName: string
  description: string
}

export const CONCEPT_TAGS: Record<string, ConceptTagMeta> = {
  // Preflop
  'hand-rankings':    { displayName: 'Hand Rankings',     description: 'Understanding poker hand strength hierarchy' },
  'game-structure':   { displayName: 'Game Structure',    description: 'Blinds, antes, betting rounds' },
  'basic-actions':    { displayName: 'Basic Actions',     description: 'Fold, check, call, raise fundamentals' },
  'position':         { displayName: 'Position',          description: 'Using seat position to your advantage' },
  'opening-ranges':   { displayName: 'Opening Ranges',    description: 'Which hands to open from each position' },
  'bb-defense':       { displayName: 'BB Defense',        description: 'Big blind defense strategy' },
  '3bet-value':       { displayName: '3-Bet for Value',   description: 'Three-betting with premium hands' },
  '3bet-bluff':       { displayName: '3-Bet Bluff',       description: 'Three-betting as a bluff' },
  'facing-3bet':      { displayName: 'Facing a 3-Bet',    description: 'Call, 4-bet, or fold framework' },
  '4bet-5bet':        { displayName: '4-Bet / 5-Bet',     description: 'Four and five-bet dynamics' },
  'cold-call':        { displayName: 'Cold Calling',      description: 'Cold calling vs. three-betting' },
  'limp-reraise':     { displayName: 'Limp-Reraise',      description: 'Limp-reraising from the small blind' },
  'squeeze':          { displayName: 'Squeeze Play',      description: 'Squeezing over a raiser and callers' },

  // Core concepts
  'range-thinking':   { displayName: 'Range Thinking',   description: 'Thinking in opponent hand ranges, not specific hands' },
  'equity':           { displayName: 'Equity',           description: 'Pot equity and equity realization' },
  'pot-odds':         { displayName: 'Pot Odds',         description: 'Pot odds, implied odds, reverse implied odds' },
  'spr':              { displayName: 'SPR',              description: 'Stack-to-pot ratio and its implications' },
  'mdf':              { displayName: 'MDF / Alpha',      description: 'Minimum defense frequency and bluff break-even %' },
  'bluff-ratio':      { displayName: 'Bluff Ratio',      description: 'Bluff-to-value ratios by street' },

  // Postflop
  'board-texture':    { displayName: 'Board Texture',    description: 'Dry, wet, paired, monotone boards' },
  'range-advantage':  { displayName: 'Range Advantage',  description: 'Range advantage vs. nut advantage' },
  'cbet':             { displayName: 'C-Bet',            description: 'Continuation betting strategy' },
  'check-raise':      { displayName: 'Check-Raise',      description: 'Check-raising for value and as a bluff' },
  'donk-bet':         { displayName: 'Donk Bet',         description: 'Donk betting and probe betting' },
  'probe-bet':        { displayName: 'Probe Bet',        description: 'Probing on the turn after a check-back' },
  'multiway':         { displayName: 'Multiway',         description: 'Strategy adjustments in multiway pots' },

  // Bet sizing
  'value-sizing':     { displayName: 'Value Sizing',     description: 'Sizing bets for value extraction' },
  'pot-geometry':     { displayName: 'Pot Geometry',     description: 'Planning bet sizes across streets' },
  'geometric-sizing': { displayName: 'Geometric Sizing', description: '33%, 50%, 75%, 100%, 150%+ sizing' },
  'block-bet':        { displayName: 'Block Bet',        description: 'Small blocking bets' },
  'overbet':          { displayName: 'Overbet',          description: 'Betting more than the pot' },

  // Multi-street
  'float':            { displayName: 'The Float',        description: 'Calling flop to take away the pot on turn' },
  'delayed-cbet':     { displayName: 'Delayed C-Bet',    description: 'Check back flop, bet turn' },
  'barrel':           { displayName: 'Barreling',        description: 'Double and triple barrel bluffing' },
  'give-up':          { displayName: 'Give Up',          description: 'When to abandon a bluff' },
  'hand-reading':     { displayName: 'Hand Reading',     description: 'Narrowing villain range street by street' },

  // Stack depth
  'short-stack':      { displayName: 'Short Stack',      description: 'Under 40bb play: push/fold, shove ranges' },
  'deep-stack':       { displayName: 'Deep Stack',       description: 'Deep stack adjustments' },
  'effective-stack':  { displayName: 'Effective Stack',  description: 'Effective stack concept' },

  // Exploitative
  'player-types':     { displayName: 'Player Types',     description: 'Nit, TAG, LAG, fish, calling station' },
  'exploitation':     { displayName: 'Exploitation',     description: 'Adjusting strategy to exploit tendencies' },
  'gto-vs-exploit':   { displayName: 'GTO vs Exploit',   description: 'When to deviate from GTO' },
  'sizing-tells':     { displayName: 'Sizing Tells',     description: 'Bet sizing as a tell' },

  // Mental game
  'ev-thinking':      { displayName: 'EV Thinking',      description: 'Decisions vs. results' },
  'bankroll':         { displayName: 'Bankroll Mgmt',    description: 'Bankroll management fundamentals' },
  'tilt':             { displayName: 'Tilt',             description: 'Tilt recognition and management' },
  'session-planning': { displayName: 'Session Planning', description: 'Stop-loss rules and session structure' },

  // Misc
  'bluff-catch':      { displayName: 'Bluff Catch',      description: 'Calling with bluff-catching hands' },
  'value-bet':        { displayName: 'Value Bet',        description: 'Betting for value with strong hands' },
  'semi-bluff':       { displayName: 'Semi-Bluff',       description: 'Bluffing with drawing hands' },
}

export const getTagDisplayName = (tagId: string): string =>
  CONCEPT_TAGS[tagId]?.displayName ?? tagId
