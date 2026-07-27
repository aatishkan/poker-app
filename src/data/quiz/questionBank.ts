// ─── Conceptual Quiz Question Bank ────────────────────────────────────────────
// These are knowledge-based questions, NOT situational drill questions.
// Good question: "What does a squeeze play mean?"
// Bad question: "UTG raises 2.5bb with AKo, what do you do?"
//
// Each question has exactly 5 options:
//   - 4 substantive answer choices (one correct, three plausible distractors)
//   - 1 "Not sure / I don't know" option as the last option

export interface QuizQuestion {
  id: string
  question: string
  options: { id: string; text: string }[]
  correctOptionId: string
  explanation: string
  lessonIds: string[]
  trackIds: string[]
  conceptTags: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  notes?: string
}

export const QUESTION_BANK: QuizQuestion[] = [

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 1 — FOUNDATIONS
  // ═══════════════════════════════════════════════════════════════════════════

  // ─── Hand Rankings ──────────────────────────────────────────────────────────

  {
    id: 'q-001',
    question: 'Which hand ranks higher in Texas Hold\'em?',
    options: [
      { id: 'a', text: 'A flush (five cards of the same suit)' },
      { id: 'b', text: 'A full house (three of a kind + a pair)' },
      { id: 'c', text: 'A straight (five consecutive cards)' },
      { id: 'd', text: 'Two pair' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A full house beats a flush. The ranking from highest to lowest among these hands is: full house > flush > straight > two pair. A full house contains three of a kind plus a pair, making it a harder combination to achieve than a flush.',
    lessonIds: ['lesson-01-01-hand-rankings'],
    trackIds: ['track-01'],
    conceptTags: ['hand-rankings'],
    difficulty: 'beginner',
  },

  {
    id: 'q-002',
    question: 'What is a "set" in poker terminology?',
    options: [
      { id: 'a', text: 'Three of a kind made with three cards on the board' },
      { id: 'b', text: 'Three of a kind made with a pocket pair matching one board card' },
      { id: 'c', text: 'Any three-card combination of the same rank' },
      { id: 'd', text: 'A pair in your hand combined with a pair on the board' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A "set" specifically means you hold a pocket pair and one card of that rank appears on the board, giving you three of a kind with two cards hidden in your hand. This is different from "trips" where you hold one card and two are on the board. Sets are more concealed and therefore more powerful.',
    lessonIds: ['lesson-01-01-hand-rankings'],
    trackIds: ['track-01'],
    conceptTags: ['hand-rankings'],
    difficulty: 'beginner',
  },

  {
    id: 'q-003',
    question: 'If two players both have a flush, how is the winner determined?',
    options: [
      { id: 'a', text: 'The player with the most cards of that suit wins' },
      { id: 'b', text: 'The player whose flush contains the highest card wins' },
      { id: 'c', text: 'The pot is always split between two flush hands' },
      { id: 'd', text: 'The player who was first to bet their flush wins' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'When two players have a flush, the player with the highest card in their flush wins. For example, an ace-high flush beats a king-high flush. If both players have the same top card, you compare the second card, then the third, and so on. In Texas Hold\'em, ties are possible if both players use identical cards from the board.',
    lessonIds: ['lesson-01-01-hand-rankings'],
    trackIds: ['track-01'],
    conceptTags: ['hand-rankings'],
    difficulty: 'beginner',
  },

  {
    id: 'q-004',
    question: 'What is a "nut" hand?',
    options: [
      { id: 'a', text: 'Any hand containing an ace' },
      { id: 'b', text: 'The highest possible hand given the board cards' },
      { id: 'c', text: 'A hand that is guaranteed to win the pot' },
      { id: 'd', text: 'A pair of aces in your hand' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      '"The nuts" or a "nut hand" is the best possible hand given the current board. For example, if the board is K♥-Q♥-J♥-2♣-5♦, the nut hand is A♥-T♥ (royal flush). The nut hand changes as community cards are revealed. Having the nuts means no hand can beat you on that exact board.',
    lessonIds: ['lesson-01-01-hand-rankings'],
    trackIds: ['track-01'],
    conceptTags: ['hand-rankings'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-005',
    question: 'In Texas Hold\'em, can a player use both, one, or neither of their hole cards?',
    options: [
      { id: 'a', text: 'They must use both hole cards' },
      { id: 'b', text: 'They must use exactly one hole card' },
      { id: 'c', text: 'They can use both, one, or neither of their hole cards' },
      { id: 'd', text: 'They can only use their hole cards if they pair the board' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'c',
    explanation:
      'In Texas Hold\'em, you make the best five-card hand using any combination of your two hole cards and the five community cards. You can use both hole cards, just one, or neither (playing the board). Playing the board means your five best cards are all five community cards.',
    lessonIds: ['lesson-01-01-hand-rankings'],
    trackIds: ['track-01'],
    conceptTags: ['hand-rankings'],
    difficulty: 'beginner',
  },

  // ─── Game Structure ─────────────────────────────────────────────────────────

  {
    id: 'q-006',
    question: 'What is the purpose of the blinds in Texas Hold\'em?',
    options: [
      { id: 'a', text: 'To punish players who play too slowly' },
      { id: 'b', text: 'To create initial action and ensure there is always money in the pot' },
      { id: 'c', text: 'To give the dealer an advantage' },
      { id: 'd', text: 'To limit how many players can enter each hand' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Blinds are mandatory bets posted by the two players to the left of the dealer button before cards are dealt. They ensure there is always money in the pot, creating a reason to play rather than wait for premium hands. Without blinds, players could fold indefinitely at no cost.',
    lessonIds: ['lesson-01-02-game-structure'],
    trackIds: ['track-01'],
    conceptTags: ['game-structure'],
    difficulty: 'beginner',
  },

  {
    id: 'q-007',
    question: 'In what order do players act on the flop, turn, and river?',
    options: [
      { id: 'a', text: 'Starting from the dealer button, moving clockwise' },
      { id: 'b', text: 'Starting from the small blind, moving clockwise' },
      { id: 'c', text: 'Starting from the player with the best hand' },
      { id: 'd', text: 'Same order as preflop: big blind acts first' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Postflop action always starts with the first active player to the left of the dealer button — which is typically the small blind if they haven\'t folded. Action then proceeds clockwise. This is different from preflop where the big blind acts last.',
    lessonIds: ['lesson-01-02-game-structure'],
    trackIds: ['track-01'],
    conceptTags: ['game-structure'],
    difficulty: 'beginner',
  },

  {
    id: 'q-008',
    question: 'What does "stack depth" in big blinds (bb) measure?',
    options: [
      { id: 'a', text: 'How many hands you can play before going broke at the minimum bet' },
      { id: 'b', text: 'How deep your chip stack is relative to the big blind size' },
      { id: 'c', text: 'The number of big blind hands you have won this session' },
      { id: 'd', text: 'The percentage of your stack you should risk each hand' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Stack depth measured in big blinds (bb) tells you how many big blinds your chip stack contains. For example, $100 in a $1/$2 game = 50bb. Stack depth profoundly affects strategy: deeper stacks (100bb+) allow more postflop play and implied odds, while shorter stacks (under 40bb) shift strategy toward preflop all-in decisions.',
    lessonIds: ['lesson-01-02-game-structure'],
    trackIds: ['track-01'],
    conceptTags: ['game-structure', 'effective-stack'],
    difficulty: 'beginner',
  },

  {
    id: 'q-009',
    question: 'What is the maximum number of betting rounds in a hand of Texas Hold\'em?',
    options: [
      { id: 'a', text: 'Three (flop, turn, river)' },
      { id: 'b', text: 'Five (preflop, flop, turn, river, showdown)' },
      { id: 'c', text: 'Four (preflop, flop, turn, river)' },
      { id: 'd', text: 'Two (before and after the flop)' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'c',
    explanation:
      'A full hand of Texas Hold\'em has four betting rounds: preflop (before community cards), flop (first three community cards), turn (fourth community card), and river (fifth community card). The showdown is not a betting round — it is the resolution after all betting is complete.',
    lessonIds: ['lesson-01-02-game-structure'],
    trackIds: ['track-01'],
    conceptTags: ['game-structure'],
    difficulty: 'beginner',
  },

  // ─── Basic Actions ──────────────────────────────────────────────────────────

  {
    id: 'q-010',
    question: 'What is the difference between a "call" and a "limp"?',
    options: [
      { id: 'a', text: 'A limp is larger than a call' },
      { id: 'b', text: 'A limp specifically means calling the big blind preflop without raising' },
      { id: 'c', text: 'A call happens postflop; a limp happens preflop' },
      { id: 'd', text: 'They are different terms for the same action' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      '"Limp" specifically refers to calling the big blind preflop as the first aggressive action. It means just matching the minimum bet without raising. A "call" is a more general term that applies postflop and also preflop when facing a raise. Limping is generally considered a weak preflop strategy in modern No Limit Hold\'em.',
    lessonIds: ['lesson-01-03-basic-actions'],
    trackIds: ['track-01'],
    conceptTags: ['basic-actions'],
    difficulty: 'beginner',
  },

  {
    id: 'q-011',
    question: 'What does it mean to "check-raise"?',
    options: [
      { id: 'a', text: 'Checking your hand before deciding whether to raise' },
      { id: 'b', text: 'Raising after your opponent raises' },
      { id: 'c', text: 'First checking when it is your turn, then raising after an opponent bets' },
      { id: 'd', text: 'A special rule where the big blind can raise after everyone calls' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'c',
    explanation:
      'A check-raise is a powerful two-step move: you first check when it is your turn to act, and then after an opponent bets, you raise instead of just calling. This traps opponents who bet into you, builds the pot with strong hands, and can be used as a bluff. It signals strength and often puts opponents in a difficult spot.',
    lessonIds: ['lesson-01-03-basic-actions'],
    trackIds: ['track-01'],
    conceptTags: ['basic-actions', 'check-raise'],
    difficulty: 'beginner',
  },

  {
    id: 'q-012',
    question: 'Why is a minimum raise generally considered a weak bet?',
    options: [
      { id: 'a', text: 'Because it costs too much money' },
      { id: 'b', text: 'Because it gives opponents excellent pot odds to call with speculative hands' },
      { id: 'c', text: 'Because it is against poker etiquette' },
      { id: 'd', text: 'Because you cannot re-raise after a minimum raise' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A minimum raise only doubles the current bet, giving all opponents excellent pot odds to call — typically 3:1 or better. This means hands with marginal equity become profitable calls against you. A properly sized raise (2.5–3x preflop, 50–75% pot postflop) denies opponents profitable calls with speculative hands.',
    lessonIds: ['lesson-01-03-basic-actions'],
    trackIds: ['track-01'],
    conceptTags: ['basic-actions', 'geometric-sizing'],
    difficulty: 'intermediate',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 2 — POSITION & RANGES
  // ═══════════════════════════════════════════════════════════════════════════

  // ─── Positions ──────────────────────────────────────────────────────────────

  {
    id: 'q-013',
    question: 'Which position acts LAST on the flop, turn, and river in Texas Hold\'em?',
    options: [
      { id: 'a', text: 'The small blind' },
      { id: 'b', text: 'The big blind' },
      { id: 'c', text: 'The dealer (button)' },
      { id: 'd', text: 'Under the Gun (UTG)' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'c',
    explanation:
      'The dealer button (BTN) acts last on every postflop street — the flop, turn, and river. This positional advantage is enormous: you see every other player\'s action before making your decision. The button is the most profitable seat at the table for this reason.',
    lessonIds: ['lesson-02-01-positions'],
    trackIds: ['track-02'],
    conceptTags: ['position'],
    difficulty: 'beginner',
  },

  {
    id: 'q-014',
    question: 'What does the abbreviation "UTG" stand for?',
    options: [
      { id: 'a', text: 'Under the Gun — the player who acts first preflop' },
      { id: 'b', text: 'Up To Go — the next player to deal the cards' },
      { id: 'c', text: 'Under the Guard — the player protected by the dealer button' },
      { id: 'd', text: 'Up The Game — a term for raising preflop' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'a',
    explanation:
      'UTG stands for "Under the Gun" and refers to the player immediately to the left of the big blind — the first player to act preflop. Being under the gun is the most disadvantageous position preflop because you must act before seeing what anyone else does.',
    lessonIds: ['lesson-02-01-positions'],
    trackIds: ['track-02'],
    conceptTags: ['position'],
    difficulty: 'beginner',
  },

  {
    id: 'q-015',
    question: 'In a 6-player game, what are the six positions in order from first to act preflop?',
    options: [
      { id: 'a', text: 'UTG, HJ, CO, BTN, SB, BB' },
      { id: 'b', text: 'BB, SB, BTN, CO, HJ, UTG' },
      { id: 'c', text: 'BTN, SB, BB, UTG, HJ, CO' },
      { id: 'd', text: 'SB, BB, UTG, HJ, CO, BTN' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'a',
    explanation:
      'In a 6-player game, preflop action goes: UTG (Under the Gun, first to act), HJ (Hijack), CO (Cutoff), BTN (Button), SB (Small Blind), BB (Big Blind, last to act preflop). Postflop, this reverses so BTN acts last.',
    lessonIds: ['lesson-02-01-positions'],
    trackIds: ['track-02'],
    conceptTags: ['position'],
    difficulty: 'beginner',
  },

  {
    id: 'q-016',
    question: 'Why is the big blind considered a "disadvantaged" position preflop?',
    options: [
      { id: 'a', text: 'Because BB is forced to post the largest mandatory bet' },
      { id: 'b', text: 'Because BB acts last preflop and cannot see what others do' },
      { id: 'c', text: 'Because BB must play every hand regardless of cards' },
      { id: 'd', text: 'Because BB has already invested a blind and must defend or lose it' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'a',
    explanation:
      'The big blind is the largest forced bet — typically double the small blind. This money is in the pot regardless of your hand quality. While BB gets better pot odds to call preflop due to their existing investment, they will be out of position against every other player postflop (except the small blind). The combination of being last preflop but first postflop, plus the forced investment, makes it a challenging position.',
    lessonIds: ['lesson-02-01-positions'],
    trackIds: ['track-02'],
    conceptTags: ['position', 'bb-defense'],
    difficulty: 'intermediate',
  },

  // ─── Position Advantage ─────────────────────────────────────────────────────

  {
    id: 'q-017',
    question: 'What does "playing in position" mean?',
    options: [
      { id: 'a', text: 'Playing when you have a strong starting hand' },
      { id: 'b', text: 'Acting after your opponent on each street' },
      { id: 'c', text: 'Being in the correct position to steal the blinds' },
      { id: 'd', text: 'Having the button for more than two hands in a row' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      '"In position" (IP) means you act AFTER your opponent on the flop, turn, and river. This is a major advantage: you see their action before making your decision, allowing you to value bet, bluff, or control the pot based on complete information. "Out of position" (OOP) is the opposite.',
    lessonIds: ['lesson-02-02-position-advantage'],
    trackIds: ['track-02'],
    conceptTags: ['position'],
    difficulty: 'beginner',
  },

  {
    id: 'q-018',
    question: 'What is "pot control" and when do you use it?',
    options: [
      { id: 'a', text: 'Using the pot limit instead of no limit betting rules' },
      { id: 'b', text: 'Keeping the pot small with medium-strength hands to avoid difficult decisions' },
      { id: 'c', text: 'Controlling how much other players can bet' },
      { id: 'd', text: 'Only betting when you have a pot-sized raise available' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Pot control means deliberately keeping the pot small when you have a medium-strength hand that does not want to play a large pot. For example, if you have one pair on a draw-heavy board, checking rather than betting keeps the pot manageable and reduces the risk of large bets on later streets when you may be unsure of your hand\'s value.',
    lessonIds: ['lesson-02-02-position-advantage'],
    trackIds: ['track-02'],
    conceptTags: ['position', 'hand-reading'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-019',
    question: 'What is a "steal" or "stealing the blinds" in poker?',
    options: [
      { id: 'a', text: 'Taking chips from another player\'s stack without their knowledge' },
      { id: 'b', text: 'Raising preflop from late position to win the blinds without a fight' },
      { id: 'c', text: 'Calling the big blind with the intention to bluff later' },
      { id: 'd', text: 'Bluffing on the river to win the pot' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A "steal" is a preflop raise from late position (CO, BTN, or SB) with the primary goal of winning the blinds uncontested. Since late position players act last preflop, they can apply pressure when earlier players have folded. Stealing is profitable even with weak hands because blinds fold often enough to make it a positive expectation play.',
    lessonIds: ['lesson-02-02-position-advantage'],
    trackIds: ['track-02'],
    conceptTags: ['position', 'opening-ranges'],
    difficulty: 'beginner',
  },

  // ─── Opening Ranges ─────────────────────────────────────────────────────────

  {
    id: 'q-020',
    question: 'Why does the button open with a wider range than UTG?',
    options: [
      { id: 'a', text: 'Because the button has already seen everyone else\'s cards' },
      { id: 'b', text: 'Because the button only faces two remaining players (the blinds) and has positional advantage postflop' },
      { id: 'c', text: 'Because the button is required by the rules to raise more often' },
      { id: 'd', text: 'Because the button has more chips on average than UTG' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'The BTN opens wide (~45–55% of hands) because they face only two opponents (the blinds) and will have postflop position over everyone. UTG must open much tighter (~15–20%) because five players can act behind them preflop, any of whom could have a premium hand. Fewer opponents + position = wider opening range.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02'],
    conceptTags: ['opening-ranges', 'position'],
    difficulty: 'beginner',
  },

  {
    id: 'q-021',
    question: 'What makes a hand a good "3-bet bluff" candidate?',
    options: [
      { id: 'a', text: 'Any hand that missed the flop' },
      { id: 'b', text: 'Hands with blockers to strong hands and some equity when called' },
      { id: 'c', text: 'The weakest hands in your range because you do not want to play them' },
      { id: 'd', text: 'Only suited connectors because they make straights and flushes' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'The best 3-bet bluff candidates have two qualities: (1) blockers to strong hands — for example, A5s blocks AA and AK, making it less likely your opponent holds the hands that would call a 3-bet, and (2) some equity when called — A5s makes flushes and pairs, so it\'s not a pure bluff even when called. Pure trash hands (72o) make poor 3-bet bluffs because they have no equity when called.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02'],
    conceptTags: ['3bet-bluff', 'opening-ranges'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-022',
    question: 'What is the difference between a suited hand and an offsuit hand, in terms of value?',
    options: [
      { id: 'a', text: 'Suited hands win automatically if three cards of that suit appear on the board' },
      { id: 'b', text: 'Suited hands have ~3–4% more equity than offsuit versions due to flush potential' },
      { id: 'c', text: 'There is no meaningful difference; suit does not matter in Texas Hold\'em' },
      { id: 'd', text: 'Suited hands are twice as valuable as their offsuit counterparts' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'The suit of your starting hand adds approximately 3–4% equity compared to the offsuit version of the same hand (e.g., AKs vs. AKo). This equity comes from flush and backdoor flush possibilities. While not enormous, that 3–4% edge compounded over many hands is significant — which is why suited hands open-raise from more positions than their offsuit counterparts.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02'],
    conceptTags: ['opening-ranges', 'equity'],
    difficulty: 'intermediate',
  },

  // ─── Big Blind Defense ──────────────────────────────────────────────────────

  {
    id: 'q-023',
    question: 'What are "pot odds"?',
    options: [
      { id: 'a', text: 'The odds that you will win the pot with your current hand' },
      { id: 'b', text: 'The ratio of the current pot size to the amount you must call' },
      { id: 'c', text: 'The total amount in the pot divided by the number of players' },
      { id: 'd', text: 'How often your hand will be ahead at showdown' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Pot odds are the ratio of the current pot size to the amount you need to call. For example, if the pot is 10bb and your opponent bets 5bb, you must call 5bb into a 15bb pot (10 + 5), giving you 3:1 pot odds. To call profitably, your hand must have at least 25% equity (1 in 4 chance of winning). Pot odds are the foundation of every call decision.',
    lessonIds: ['lesson-02-05-bb-defense'],
    trackIds: ['track-02'],
    conceptTags: ['pot-odds', 'bb-defense'],
    difficulty: 'beginner',
  },

  {
    id: 'q-024',
    question: 'Why does the big blind have better pot odds to call a raise than any other player?',
    options: [
      { id: 'a', text: 'Because the big blind is the strongest position' },
      { id: 'b', text: 'Because BB has already invested one big blind, so their call costs less relative to the pot' },
      { id: 'c', text: 'Because BB sees all other players\' actions before deciding' },
      { id: 'd', text: 'Because BB is required to call under the rules' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'The big blind has already posted one BB into the pot, effectively getting a "discount" on their call. If BTN raises to 2.5bb, BB only needs to call 1.5bb more (they already put in 1bb), getting odds of roughly 2.3:1. This is why BB can profitably defend a wider range than other positions — their existing blind investment improves their pot odds on every raise.',
    lessonIds: ['lesson-02-05-bb-defense'],
    trackIds: ['track-02'],
    conceptTags: ['pot-odds', 'bb-defense'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-025',
    question: 'What is the primary reason NOT to 3-bet every good hand from the BB?',
    options: [
      { id: 'a', text: 'BB is not allowed to 3-bet under the rules' },
      { id: 'b', text: 'Many hands play better with implied odds in a called pot rather than bloated 3-bet pot out of position' },
      { id: 'c', text: 'Opponents will always fold to BB 3-bets, making them unprofitable' },
      { id: 'd', text: 'You lose your blind investment if you 3-bet and fold' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'From the BB, you will always be out of position postflop (except vs. SB). Many hands — like suited connectors, small pairs, and speculative hands — earn most of their value through implied odds: hitting disguised strong hands and winning large pots. In a 3-bet pot, the stack-to-pot ratio shrinks, reducing implied odds. Additionally, 3-betting with every medium hand gives opponents easy fold decisions when you\'re out of position.',
    lessonIds: ['lesson-02-05-bb-defense'],
    trackIds: ['track-02'],
    conceptTags: ['bb-defense', 'spr', 'pot-odds'],
    difficulty: 'advanced',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 3 — BETTING & RANGES (Conceptual)
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-026',
    question: 'What is a "continuation bet" (c-bet)?',
    options: [
      { id: 'a', text: 'Betting on every street to continue building the pot' },
      { id: 'b', text: 'A bet made by the preflop aggressor on the flop, continuing their story of strength' },
      { id: 'c', text: 'Calling a bet to continue playing in the hand' },
      { id: 'd', text: 'A bet placed after someone else raises' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A continuation bet (c-bet) is a bet made on the flop by the player who raised preflop. The "continuation" refers to continuing the story of strength started by the preflop raise. C-bets are profitable because opponents miss the flop roughly 2/3 of the time, and the preflop raiser has represented a strong range. You do not need to have a strong hand to c-bet — the position and narrative do the work.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02', 'track-03'],
    conceptTags: ['cbet'],
    difficulty: 'beginner',
  },

  {
    id: 'q-027',
    question: 'What is a "dry board" and how does it affect c-betting?',
    options: [
      { id: 'a', text: 'A board with no face cards, making it dry to play on' },
      { id: 'b', text: 'A disconnected, uncoordinated board with few straight or flush draws available' },
      { id: 'c', text: 'A board that has been in play for many rounds without action' },
      { id: 'd', text: 'A board with no community cards dealt yet' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A dry board is one that is disconnected and uncoordinated — for example, A72 rainbow (no flush draws, no straight draws). On dry boards, the preflop raiser can c-bet small (~33% pot) across their entire range because opponents have few draws to continue with, and the raiser has range advantage with high cards. Dry boards favor the preflop aggressor.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02', 'track-03'],
    conceptTags: ['cbet', 'board-texture'],
    difficulty: 'beginner',
  },

  {
    id: 'q-028',
    question: 'What is "range advantage"?',
    options: [
      { id: 'a', text: 'Having more hands in your range than your opponent' },
      { id: 'b', text: 'Having a range of hands that interacts better with the board than your opponent\'s range' },
      { id: 'c', text: 'Being ahead of your opponent\'s specific hand' },
      { id: 'd', text: 'Knowing your opponent\'s exact hand range' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Range advantage means your overall distribution of hands performs better on a specific board than your opponent\'s distribution. For example, a BTN raiser has range advantage on an A-K-7 board because their wide preflop range contains more AX and KX hands than the BB defending range. Understanding range advantage tells you when to bet aggressively (you have it) vs. cautiously (your opponent has it).',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02', 'track-03'],
    conceptTags: ['range-advantage', 'range-thinking'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-029',
    question: 'What is a "semi-bluff"?',
    options: [
      { id: 'a', text: 'Bluffing with exactly half your usual bet size' },
      { id: 'b', text: 'A bluff with a hand that is currently losing but has outs to improve to the best hand' },
      { id: 'c', text: 'Bluffing on the river when you have missed all your draws' },
      { id: 'd', text: 'A bluff that only works half the time' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A semi-bluff is a bet or raise with a hand that is not currently the best hand but has significant equity to improve. Classic semi-bluffs include flush draws, straight draws, and combo draws (both flush and straight draw). Semi-bluffs are more powerful than pure bluffs because even if your opponent calls, you still have many outs to win the hand.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02', 'track-03'],
    conceptTags: ['semi-bluff', 'equity'],
    difficulty: 'beginner',
  },

  {
    id: 'q-030',
    question: 'What is MDF (Minimum Defense Frequency)?',
    options: [
      { id: 'a', text: 'The minimum number of hands you must play per session to be profitable' },
      { id: 'b', text: 'The minimum frequency you must defend (call or raise) against a bet to prevent your opponent from profiting with pure bluffs' },
      { id: 'c', text: 'How often you should raise rather than call against a bet' },
      { id: 'd', text: 'The minimum raise size that forces opponents to fold' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'MDF is the minimum frequency you must defend (call or raise) so that your opponent cannot profit by bluffing 100% of the time. The formula is: MDF = pot / (pot + bet). For example, vs. a 50% pot bet: MDF = pot / (pot + 0.5 pot) = 1 / 1.5 = 67%. If you fold more than 33% of the time, pure bluffs become profitable for your opponent. MDF sets a lower bound on how often you must continue.',
    lessonIds: ['lesson-02-05-bb-defense'],
    trackIds: ['track-02', 'track-03'],
    conceptTags: ['mdf', 'pot-odds'],
    difficulty: 'advanced',
  },

  {
    id: 'q-031',
    question: 'What is "equity" in poker?',
    options: [
      { id: 'a', text: 'The amount of money you have invested in the current pot' },
      { id: 'b', text: 'Your statistical share of the pot if the hand were played to showdown many times' },
      { id: 'c', text: 'The number of outs you have to improve your hand' },
      { id: 'd', text: 'How much the pot is worth after removing rake' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      '"Equity" is your statistical ownership of the pot based on your current hand\'s probability of winning at showdown. For example, if you have a flush draw on the flop with 9 outs, you have approximately 35% equity (9 outs × 4% per out). Equity determines whether calling a bet is profitable: if you have more equity than the pot odds require, you should call.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02', 'track-03'],
    conceptTags: ['equity', 'pot-odds'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-032',
    question: 'What is SPR (Stack-to-Pot Ratio)?',
    options: [
      { id: 'a', text: 'The ratio of the dealer button\'s stack to the pot size' },
      { id: 'b', text: 'The effective stack size divided by the current pot size — a guide for commitment decisions' },
      { id: 'c', text: 'How many times larger your stack is than your opponent\'s stack' },
      { id: 'd', text: 'The ratio of antes to blinds in tournament poker' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'SPR (Stack-to-Pot Ratio) = effective stack / pot size. It tells you how many "pot-sized bets" remain to be played. Low SPR (1–3): strong hands like top pair are commitment hands — you should be willing to go all-in. High SPR (8+): you need a stronger hand like two pair or better to commit all your chips. SPR determines how strong your hand needs to be to "play for stacks."',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02', 'track-03'],
    conceptTags: ['spr', 'effective-stack'],
    difficulty: 'intermediate',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 4 — PREFLOP ADVANCED
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-033',
    question: 'What is a "squeeze play"?',
    options: [
      { id: 'a', text: 'Making a very tight fold from a good position' },
      { id: 'b', text: 'A 3-bet made when there is a raiser and one or more callers behind the original raiser' },
      { id: 'c', text: 'Calling when squeezed between two aggressive players' },
      { id: 'd', text: 'A bluff made when the pot is very large' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A squeeze play is a 3-bet made when there is a raiser and one or more cold callers. The callers are "squeezed" between your raise and the original raiser — they must call a 3-bet with a cold call range, which is typically a weaker range than a re-raise. Squeezes generate significant fold equity because the callers usually have speculative hands (suited connectors, small pairs) that cannot call large 3-bets.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02', 'track-04'],
    conceptTags: ['squeeze', '3bet-value'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-034',
    question: 'What is a "cold call" preflop?',
    options: [
      { id: 'a', text: 'Calling a raise when you have not invested any chips in the pot yet' },
      { id: 'b', text: 'Calling a bet from out of position' },
      { id: 'c', text: 'Folding a strong hand to avoid a dangerous player' },
      { id: 'd', text: 'Calling the big blind as the first action (a limp)' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'a',
    explanation:
      'A cold call is calling a raise when you have not already invested money in the pot — meaning you are calling "cold" or fresh. This is different from the BB defending (they already have 1bb invested). Cold calling requires stronger hands than 3-betting in some spots, because you invest a significant amount without taking the initiative. Cold calling ranges are generally tighter than 3-bet or fold ranges.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02', 'track-04'],
    conceptTags: ['cold-call', 'facing-3bet'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-035',
    question: 'What is a "limp-reraise" and why is it used?',
    options: [
      { id: 'a', text: 'First limping, then folding if raised — a passive line to save chips' },
      { id: 'b', text: 'First limping (calling the BB), then raising after someone behind you raises' },
      { id: 'c', text: 'Raising after the previous hand was won by limping' },
      { id: 'd', text: 'A re-raise that is exactly twice the size of a previous limp' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A limp-reraise is when you first call the big blind (limp), then after someone behind you raises, you re-raise (3-bet). This creates a trap: the limper appeared weak, the raiser raises into what they think is a weak range, and then the limp-reraise reveals a monster. It is commonly used from the small blind with premium hands (AA, KK) to trap players who steal-raise.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02', 'track-04'],
    conceptTags: ['limp-reraise', '3bet-value'],
    difficulty: 'advanced',
  },

  {
    id: 'q-036',
    question: 'How does facing a 4-bet change your decision compared to facing a 3-bet?',
    options: [
      { id: 'a', text: 'You should always fold to a 4-bet since it always means aces' },
      { id: 'b', text: 'Your range narrows dramatically — you need stronger hands to continue, and folding medium hands like AQ or JJ becomes correct' },
      { id: 'c', text: 'A 4-bet has the same implications as a 3-bet but with a larger size' },
      { id: 'd', text: 'You should call more hands facing a 4-bet since pot odds improve' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A 4-bet represents an extremely strong range — typically QQ+/AK and the occasional polarized bluff with blockers. Facing a 4-bet, medium premium hands like AQ, AJs, JJ, or TT are often folds because their equity vs. the 4-betting range is insufficient given the bloated pot. You should continue with KK+, AK (and sometimes bluff-5-bet with suited blockers). The strength threshold to continue vs. a 4-bet is much higher than vs. a 3-bet.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-02', 'track-04'],
    conceptTags: ['4bet-5bet', 'facing-3bet'],
    difficulty: 'advanced',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 5 — POSTFLOP FUNDAMENTALS
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-037',
    question: 'What is a "wet board" and how does it change c-bet strategy?',
    options: [
      { id: 'a', text: 'A board with many high cards, making it easy to make pairs' },
      { id: 'b', text: 'A coordinated board with many possible straight draws, flush draws, or both' },
      { id: 'c', text: 'A board where the pot is very large relative to the stacks' },
      { id: 'd', text: 'A board that has already been bet on multiple times' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A wet board is one with lots of connected cards and flush possibilities — for example, 9♥-8♥-7♦ or J♦-T♦-6♠. On wet boards, opponents have many strong draws, so c-bet strategy changes: bet larger when you have value (charge draws more), or check more often with marginal hands (avoid getting check-raised by powerful semi-bluffs). Wet boards reduce the preflop raiser\'s range advantage.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-03', 'track-05'],
    conceptTags: ['board-texture', 'cbet'],
    difficulty: 'beginner',
  },

  {
    id: 'q-038',
    question: 'What does it mean to have "outs"?',
    options: [
      { id: 'a', text: 'Cards remaining in your hand that you can play' },
      { id: 'b', text: 'Cards remaining in the deck that would improve your hand to (likely) the best hand' },
      { id: 'c', text: 'Ways to escape a bad hand by folding or bluffing' },
      { id: 'd', text: 'The number of hands you have exited without profit' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      '"Outs" are the cards remaining in the deck that would improve your hand to the best hand (or likely best hand). For example, with a flush draw, you have 9 outs (13 cards of one suit minus 4 already seen). A quick approximation: multiply outs by 4 for two-street equity or by 2 for one-street equity. 9 outs × 4 ≈ 36% equity to make your flush by the river.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-03', 'track-05'],
    conceptTags: ['equity', 'semi-bluff'],
    difficulty: 'beginner',
  },

  {
    id: 'q-039',
    question: 'What is a "donk bet"?',
    options: [
      { id: 'a', text: 'A bet made by a weak or inexperienced player' },
      { id: 'b', text: 'A bet made out of position into the preflop aggressor without checking first' },
      { id: 'c', text: 'A very large overbet on the river' },
      { id: 'd', text: 'A bet made after slow-playing a monster hand' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A donk bet is a bet made by an out-of-position player into the preflop aggressor, without checking to give them the c-bet. It is called "donk" because it used to be considered a poor play (breaking the standard check-to-the-raiser convention). In modern poker, donk bets are used strategically — for example, betting into the flop with a strong hand that benefits from protection or to deny equity to draws.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-03', 'track-05'],
    conceptTags: ['donk-bet', 'board-texture'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-040',
    question: 'What is a "probe bet"?',
    options: [
      { id: 'a', text: 'A small exploratory bet to see how opponents react' },
      { id: 'b', text: 'A bet made out of position on the turn after the preflop aggressor checked back the flop' },
      { id: 'c', text: 'A bet made to determine the strength of a large raise' },
      { id: 'd', text: 'A bet placed before seeing all five community cards' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A probe bet is made out of position on the turn after the in-position player checked back the flop. When the preflop raiser checks back the flop, their range is capped — they would have bet with most strong hands. A probe bet exploits this capped range by representing a hand that improved on the turn. It is similar to a donk bet but specifically refers to the check-back trigger on the flop.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-03', 'track-05'],
    conceptTags: ['probe-bet', 'delayed-cbet'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-041',
    question: 'What is a "float"?',
    options: [
      { id: 'a', text: 'Calling a bet on the flop with a weak hand, intending to bluff on a later street' },
      { id: 'b', text: 'A slow-play technique where you check strong hands' },
      { id: 'c', text: 'Betting with nothing to see if opponents will fold' },
      { id: 'd', text: 'Calling with a drawing hand to see if you hit' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'a',
    explanation:
      'A float is calling a bet (usually on the flop) with a weak hand or draw, with the intention of bluffing on a later street when checked to. It is most effective in position because you see your opponent\'s weakness first. Floating works when: (1) you have position, (2) your opponent tends to give up on the turn when called, and (3) you have some equity to fall back on if called again.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-03', 'track-05'],
    conceptTags: ['float', 'position'],
    difficulty: 'intermediate',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 6 — BET SIZING
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-042',
    question: 'Why do good players use different bet sizes — not just always betting pot?',
    options: [
      { id: 'a', text: 'To confuse opponents and make the game more unpredictable' },
      { id: 'b', text: 'Different hands and board textures call for different amounts of value extraction and equity denial' },
      { id: 'c', text: 'Smaller bets are always better because they risk less money' },
      { id: 'd', text: 'The rules require you to vary your bet sizes' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Bet sizing is a strategic tool, not just a random choice. Small bets (~33%) work on dry boards where opponents have few draws and many hands will call once. Large bets (~75–100%) work on wet boards to charge draws or when you have a polarized range (very strong or bluffing). Pot-sized bets maximize fold equity and value with the nuts. One-size-fits-all is a leak that sharp players will exploit.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-04', 'track-06'],
    conceptTags: ['geometric-sizing', 'value-sizing'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-043',
    question: 'What is an "overbet" and when is it powerful?',
    options: [
      { id: 'a', text: 'Any bet over 50% of the pot' },
      { id: 'b', text: 'A bet larger than the pot, typically used to polarize your range with the nuts or as a bluff' },
      { id: 'c', text: 'A bet that exceeds your opponent\'s stack size' },
      { id: 'd', text: 'A bet made with an overcard to the board' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'An overbet is a bet larger than the current pot size (e.g., 120% or 150% pot). Overbets are powerful on the river with polarized ranges — either the nuts or air. When you overbet the nuts, opponents must pay a premium to call. When you overbet bluff with blockers, opponents need a very strong hand to call, and the large size puts maximum pressure. Overbets are less effective with medium-strength hands.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-04', 'track-06'],
    conceptTags: ['overbet', 'value-sizing'],
    difficulty: 'advanced',
  },

  {
    id: 'q-044',
    question: 'What is "geometric bet sizing" across multiple streets?',
    options: [
      { id: 'a', text: 'Using the same size on every street' },
      { id: 'b', text: 'Sizing bets so that a consistent fraction of the pot is wagered each street, enabling a clean all-in by the river' },
      { id: 'c', text: 'Increasing bet sizes proportionally as more players fold' },
      { id: 'd', text: 'Making bets that form a geometric shape on the chip table' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Geometric sizing means betting a consistent fraction each street so you can get all-in naturally by the river. For example, if pot = 10bb and stacks = 90bb (SPR 9), betting ~40% pot each street (4bb flop, 7.2bb turn, 13bb river) gets stacks in over three streets without awkward huge bets on the river. This is called "pot geometry" and ensures your bet sizing tells a coherent story.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-04', 'track-06'],
    conceptTags: ['geometric-sizing', 'pot-geometry'],
    difficulty: 'advanced',
  },

  {
    id: 'q-045',
    question: 'What is a "block bet" (or blocker bet)?',
    options: [
      { id: 'a', text: 'A bet designed to prevent an opponent from betting into you' },
      { id: 'b', text: 'A small bet made out of position to control pot size and prevent a large bet from the opponent' },
      { id: 'c', text: 'A bet that blocks a straight draw on the board' },
      { id: 'd', text: 'Going all-in to block your opponent from raising' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A block bet is a small bet made out of position, typically on the river, with a medium-strength hand. The goal is to set the price before your opponent can make a large bet. For example, if you check and they bet pot, you must call a large amount. By leading small (20–30% pot), you control the size of the pot, show some strength, and make it awkward for opponents to raise. Block bets are a pot-control tool for out-of-position players.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-04', 'track-06'],
    conceptTags: ['block-bet', 'value-sizing'],
    difficulty: 'intermediate',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 7 — MULTI-STREET PLAY
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-046',
    question: 'What is a "delayed c-bet"?',
    options: [
      { id: 'a', text: 'A c-bet made after thinking for a long time' },
      { id: 'b', text: 'Checking the flop as the preflop raiser, then betting the turn after opponent checks' },
      { id: 'c', text: 'A c-bet made on the river after checking flop and turn' },
      { id: 'd', text: 'Waiting until the next hand to make your continuation bet' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A delayed c-bet is when the preflop raiser checks the flop (typically because the board texture is bad for their range), then bets the turn when checked to. The check-back on the flop appears weak, which can set up a powerful turn bet when the opponent checks again. This is useful on boards where the opponent has range advantage on the flop (like 87-6 vs. UTG opener) but the turn is a blank.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-05', 'track-07'],
    conceptTags: ['delayed-cbet', 'position'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-047',
    question: 'When should you "give up" on a bluff?',
    options: [
      { id: 'a', text: 'Whenever an opponent calls your bet' },
      { id: 'b', text: 'When your fold equity is too low and you have little or no equity left in the hand' },
      { id: 'c', text: 'On the river, since bluffing is never profitable there' },
      { id: 'd', text: 'When you have been bluffing for more than two streets' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Give up a bluff when: (1) your opponent has shown enough strength to make fold equity low, and (2) you have little or no equity in the hand. If both conditions are true — they are unlikely to fold AND you can rarely win at showdown — continuing to bet is burning money. Good bluffs have either real fold equity or backup equity (outs). When both are gone, check or fold and move on.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-05', 'track-07'],
    conceptTags: ['give-up', 'barrel'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-048',
    question: 'What is "double-barreling" and why is it effective?',
    options: [
      { id: 'a', text: 'Betting with two hands simultaneously in tournament play' },
      { id: 'b', text: 'Betting the flop and again on the turn as a continuation of your aggressive story' },
      { id: 'c', text: 'Raising and then re-raising on the same street' },
      { id: 'd', text: 'Betting twice the pot size on the river' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Double-barreling is betting the flop and continuing with a bet on the turn. It is effective because: (1) most hands that call a flop c-bet are draws or mediocre made hands, (2) the turn adds a new card that can scare calling hands or improve your bluff (a "scare card"), (3) opponents must call two bets to reach the river — many will fold to the second bet rather than risk a third. Good barrel cards improve your range (aces, kings) or complete draws that weaken opponents\' calling range.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-05', 'track-07'],
    conceptTags: ['barrel', 'cbet'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-049',
    question: 'What makes a "good barrel card" on the turn?',
    options: [
      { id: 'a', text: 'Any card that pairs the board' },
      { id: 'b', text: 'A card that connects with your perceived range while threatening opponents\' calling hands' },
      { id: 'c', text: 'Any card that gives you a flush draw' },
      { id: 'd', text: 'The highest card that could have appeared' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A good barrel card is one that simultaneously (1) connects with your represented range (e.g., an ace connecting with UTG\'s tight range of AX hands) and (2) is bad for your opponent\'s calling range (they may have called the flop with a pair or draw that the turn made more uncertain). A J turn when you opened UTG and bet AKo on Q74 is a great barrel card — you can rep AJ and the J hurts QX hands\' confidence.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-05', 'track-07'],
    conceptTags: ['barrel', 'hand-reading'],
    difficulty: 'advanced',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 8 — HAND READING & EXPLOITATION
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-050',
    question: 'What is "range thinking" in poker?',
    options: [
      { id: 'a', text: 'Thinking about the full spectrum of hands an opponent could have, not just one specific hand' },
      { id: 'b', text: 'Calculating the exact probability of your hole cards winning' },
      { id: 'c', text: 'Deciding which hands are in your range to open preflop' },
      { id: 'd', text: 'Reading your opponent\'s body language to determine their hand' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'a',
    explanation:
      'Range thinking means putting your opponent on a RANGE of hands — all the combinations they could plausibly hold given their actions — rather than assuming they have one specific hand. For example, instead of "they have AK," you think "their range here is QQ+/AK, maybe JJ, and some suited bluffs." As action progresses, you narrow that range. This leads to better decisions than guessing at a single hand.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-06', 'track-08'],
    conceptTags: ['range-thinking', 'hand-reading'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-051',
    question: 'What is a "capped range"?',
    options: [
      { id: 'a', text: 'A range of hands limited to a certain number of combinations' },
      { id: 'b', text: 'A range that cannot contain very strong hands due to earlier passive actions' },
      { id: 'c', text: 'A maximum allowed bet size in a particular game format' },
      { id: 'd', text: 'A range where all hands have equal strength' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A capped range is one that cannot contain the strongest possible hands because of previous passive actions. For example, if you check the flop and check the turn in position as the preflop raiser, your range is "capped" — you would typically have bet with AA, sets, or two pair on those streets. Your range is therefore limited to marginal made hands, missed draws, and air. Opponents exploit capped ranges by betting aggressively.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-06', 'track-08'],
    conceptTags: ['range-thinking', 'hand-reading'],
    difficulty: 'advanced',
  },

  {
    id: 'q-052',
    question: 'What are the four primary player types in poker?',
    options: [
      { id: 'a', text: 'Beginner, intermediate, advanced, and professional' },
      { id: 'b', text: 'Tight-passive (nit), tight-aggressive (TAG), loose-aggressive (LAG), and loose-passive (fish/calling station)' },
      { id: 'c', text: 'Bluffer, value-bettor, set-miner, and LAG' },
      { id: 'd', text: 'Maniac, rock, shark, and fish' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'The four primary player types are defined by two axes: how many hands they play (tight vs. loose) and how aggressively they play them (passive vs. aggressive). Tight-aggressive (TAG) is the most common winning style. Loose-aggressive (LAG) can also be very profitable with skill. Tight-passive (nit) leaves value on the table. Loose-passive (calling station or fish) is the most common losing style.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-06', 'track-08'],
    conceptTags: ['player-types', 'exploitation'],
    difficulty: 'beginner',
  },

  {
    id: 'q-053',
    question: 'What is the key adjustment against a "calling station"?',
    options: [
      { id: 'a', text: 'Bluff them more because they never fold' },
      { id: 'b', text: 'Stop bluffing and bet larger for value with your strong hands' },
      { id: 'c', text: 'Play tighter preflop to avoid them' },
      { id: 'd', text: 'Always 3-bet their raises' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A calling station is a player who calls too much and rarely folds. Against them, bluffing is a losing play — they will call you down with any pair. The exploitation is simple: bet bigger for value with your strong hands, because they will call with worse. Value-bet thinner than usual (second pair, top pair weak kicker) and eliminate bluffs from your range entirely. They give you money when you have the best hand.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-06', 'track-08'],
    conceptTags: ['player-types', 'exploitation'],
    difficulty: 'intermediate',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 9 — TOURNAMENT & STACK DEPTH
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-054',
    question: 'What is "implied odds"?',
    options: [
      { id: 'a', text: 'How much money you are implied to win by the end of your career' },
      { id: 'b', text: 'The additional money you expect to win if you complete your drawing hand on future streets' },
      { id: 'c', text: 'The number of outs implied by your hand strength' },
      { id: 'd', text: 'The minimum pot odds needed to call any bet' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Implied odds are the additional chips you expect to win on future streets if you complete your drawing hand. For example, calling a flop bet with a flush draw might not be profitable based on pot odds alone, but if completing the flush means winning a large stack, the implied odds justify the call. Implied odds are largest when: your draw is disguised, your opponent has a strong hand, and the effective stacks are deep.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-07', 'track-09'],
    conceptTags: ['pot-odds', 'equity'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-055',
    question: 'What is "effective stack"?',
    options: [
      { id: 'a', text: 'Your stack after deducting chips already in the pot' },
      { id: 'b', text: 'The smaller of the two players\' stacks in a heads-up situation — the maximum either can win' },
      { id: 'c', text: 'The stack size of the most effective player at the table' },
      { id: 'd', text: 'How effectively you have used your stack this session' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Effective stack is the smaller of any two players\' stacks — because that is the maximum either player can win or lose in a hand between them. If you have 200bb and your opponent has 50bb, the effective stack is 50bb. Decisions like implied odds, set-mining, and stack-to-pot ratio all use effective stack, not your total chips.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-07', 'track-09'],
    conceptTags: ['effective-stack', 'spr'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-056',
    question: 'What is the "rule of 2 and 4" in poker?',
    options: [
      { id: 'a', text: 'Always raise 2x the blind preflop and 4x on later streets' },
      { id: 'b', text: 'A quick way to estimate your equity: multiply outs by 4 with two streets left, by 2 with one street left' },
      { id: 'c', text: 'A bankroll rule: keep 2 buy-ins for cash games and 4 for tournaments' },
      { id: 'd', text: 'The requirement to wait 2 orbits before joining a game and 4 before leaving' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'The rule of 2 and 4 is a quick equity approximation: multiply your number of outs by 4 when you have two streets remaining (flop), or by 2 when one street remains (turn). For example, 9 outs (flush draw) × 4 = ~36% to hit by the river, or × 2 = ~18% to hit on the turn only. This approximation is close enough for in-game decisions without a calculator.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-07', 'track-09'],
    conceptTags: ['equity', 'pot-odds'],
    difficulty: 'beginner',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 10 — MENTAL GAME & EV
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-057',
    question: 'What is "EV" (Expected Value) in poker?',
    options: [
      { id: 'a', text: 'How excited you feel about a hand before betting' },
      { id: 'b', text: 'The average outcome of a decision made many times — positive EV means profitable long-term' },
      { id: 'c', text: 'The exact amount you will win from a specific hand' },
      { id: 'd', text: 'The total value of your starting hand on a 1–10 scale' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Expected Value (EV) is the average profit or loss of a decision when made repeatedly. A +EV decision makes money over time; a -EV decision loses money over time. Individual results vary due to luck, but EV determines long-term profitability. Good poker is about making +EV decisions on every hand, even when individual results are bad. Example: calling a coin flip for $100 when you win $120 and lose $80 is +EV.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-08', 'track-10'],
    conceptTags: ['ev-thinking', 'equity'],
    difficulty: 'beginner',
  },

  {
    id: 'q-058',
    question: 'What is "tilt" and why is it dangerous?',
    options: [
      { id: 'a', text: 'The physical angle of your poker chips stack — it reveals your hand strength' },
      { id: 'b', text: 'An emotional state that causes you to make poor decisions, typically after losing' },
      { id: 'c', text: 'A strategy of playing aggressively after a big win' },
      { id: 'd', text: 'Leaning toward one style of play without adapting' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      '"Tilt" is an emotional state — usually triggered by a bad beat, cooler, or run of losses — where emotion overrides rational decision-making. Tilting players often play too many hands, call too much, and make large irrational bluffs to "get even." Tilt is dangerous because it compounds losses: the first loss triggers tilt, tilt causes more losses, more losses deepen the tilt. Recognizing tilt early and taking a break is crucial.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-08', 'track-10'],
    conceptTags: ['tilt', 'ev-thinking'],
    difficulty: 'beginner',
  },

  {
    id: 'q-059',
    question: 'What is the difference between making a "good decision" and getting a "good result"?',
    options: [
      { id: 'a', text: 'There is no difference — if you win, you made the right decision' },
      { id: 'b', text: 'A good decision is +EV based on available information; results are influenced by luck and can diverge from the best decision' },
      { id: 'c', text: 'Good decisions always lead to good results in the long run' },
      { id: 'd', text: 'Results matter more than decisions in the short run' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'In poker, good decisions and good results are separate things. A mathematically correct call (e.g., 70% to win) can still lose 30% of the time — that does not make the call wrong. Conversely, a terrible bluff can sometimes work by luck. The goal is to make +EV decisions consistently; results will follow over a large sample. Judging decisions by results is called "results-oriented thinking" and is a key mental leak.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-08', 'track-10'],
    conceptTags: ['ev-thinking', 'tilt'],
    difficulty: 'beginner',
  },

  {
    id: 'q-060',
    question: 'What is bankroll management and why does it matter?',
    options: [
      { id: 'a', text: 'How you organize your poker chip denominations during play' },
      { id: 'b', text: 'Playing stakes low enough relative to your total bankroll to survive bad variance without going broke' },
      { id: 'c', text: 'Keeping track of how much money you deposit and withdraw from poker sites' },
      { id: 'd', text: 'Setting a maximum bet size for each hand' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Bankroll management means playing at stakes where your bankroll can absorb the natural variance in poker. Even a winning player can lose 30+ buy-ins in a short stretch of bad variance. A common guideline is to have 20–30 buy-ins for your current stakes. This prevents going broke during downswings. Moving up in stakes without adequate bankroll is one of the most common ways good players go broke.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-08', 'track-10'],
    conceptTags: ['bankroll', 'ev-thinking'],
    difficulty: 'beginner',
  },

  {
    id: 'q-061',
    question: 'What does "GTO" stand for and what does it mean?',
    options: [
      { id: 'a', text: 'Greatest Tournament Odds — the best preflop odds available' },
      { id: 'b', text: 'Game Theory Optimal — a balanced strategy that cannot be exploited by any opponent' },
      { id: 'c', text: 'General Table Odds — the average win rate at a given table' },
      { id: 'd', text: 'Going To Omaha — switching from Hold\'em to Omaha strategy' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'GTO stands for Game Theory Optimal — a strategy that is mathematically unexploitable. A GTO player mixes actions (bet/check, bluff/value) at frequencies that make opponents indifferent to their decisions. While pure GTO is very complex to execute, understanding GTO concepts helps identify your own leaks and understand why certain plays work. Against weaker opponents, deviating from GTO to exploit their specific tendencies is often more profitable.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-08', 'track-10'],
    conceptTags: ['gto-vs-exploit', 'ev-thinking'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-062',
    question: 'What are "reverse implied odds" and what type of hands suffer most from them?',
    options: [
      { id: 'a', text: 'Implied odds that decrease as the pot gets larger' },
      { id: 'b', text: 'The risk of losing extra bets on future streets even after making your hand — dominated hands suffer most' },
      { id: 'c', text: 'Pot odds that become less favorable on later streets' },
      { id: 'd', text: 'Odds that are reversed because you are out of position' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Reverse implied odds are the risk that even if you make your hand, you will lose more money because you are dominated by a better hand. Dominated hands suffer most — for example, KJ when opponent has KQ on a K-high board. If you both pair the king, you lose extra bets on each street. Hands like K2s or A3o have significant reverse implied odds when you pair up, because your kicker is weak.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-07', 'track-09'],
    conceptTags: ['pot-odds', 'hand-reading'],
    difficulty: 'advanced',
  },

  {
    id: 'q-063',
    question: 'What is "VPIP" as a poker statistic?',
    options: [
      { id: 'a', text: 'Value Per Individual Play — how much money you win per hand' },
      { id: 'b', text: 'Voluntarily Put In Pot — the percentage of hands where you voluntarily invest money preflop (not counting blinds)' },
      { id: 'c', text: 'Very Profitable Investment Plays — your best poker moves' },
      { id: 'd', text: 'Volume of Players In Play — how many active players are at the table' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'VPIP (Voluntarily Put In Pot) is a key tracking statistic measuring how often a player invests money preflop excluding the mandatory blinds. It represents looseness or tightness of play. In 6-max games, a winning player typically has a VPIP of 22–30%. Higher VPIP (40%+) suggests too loose/passive play. Lower VPIP (12% or less) suggests being overly tight and missing opportunities.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-06', 'track-08'],
    conceptTags: ['player-types', 'opening-ranges'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-064',
    question: 'What is "PFR" and how does it relate to VPIP?',
    options: [
      { id: 'a', text: 'Post-Flop Raise — a raise made after the flop' },
      { id: 'b', text: 'PreFlop Raise — the percentage of hands you raise preflop; compared to VPIP, it shows how aggressively you play your hands' },
      { id: 'c', text: 'Pot-For-Raise — the amount required to make a pot-sized raise' },
      { id: 'd', text: 'Player Frequency Rating — a composite score of overall aggression' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'PFR (PreFlop Raise) measures the percentage of hands you raise preflop. When compared to VPIP, the gap between the two shows your calling frequency. A good 6-max player has VPIP around 22–28 and PFR around 18–22 — the small gap means they rarely limp or cold-call. A large VPIP/PFR gap (e.g., VPIP 40, PFR 10) indicates a passive, limping style that is typically a losing leak.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-06', 'track-08'],
    conceptTags: ['player-types', 'opening-ranges'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-065',
    question: 'What is a "cooler" in poker?',
    options: [
      { id: 'a', text: 'A hand where you were bluffed successfully' },
      { id: 'b', text: 'A situation where two players both have very strong hands and it is nearly unavoidable to lose all your chips' },
      { id: 'c', text: 'A cold opponent who does not react emotionally to bad beats' },
      { id: 'd', text: 'A hand played in a cool-headed, rational manner' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A cooler is a hand where both players have such strong hands that losing all your chips was nearly inevitable — not due to a mistake. The classic example is flopping a set over set (e.g., you have 99, opponent has JJ, board is J-9-2). Both players would "always" get all-in. Coolers are different from bad beats (where you are beaten by an underdog) and from mistakes (where a better decision existed). Coolers are just variance.',
    lessonIds: ['lesson-02-04-opening-ranges'],
    trackIds: ['track-08', 'track-10'],
    conceptTags: ['ev-thinking', 'tilt'],
    difficulty: 'beginner',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 3 — PREFLOP DYNAMICS (3-betting, 4-bet/5-bet, squeeze, cold call, limp-reraise)
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-066',
    question: 'Why do balanced 3-bet ranges include bluffs alongside value hands?',
    options: [
      { id: 'a', text: 'Bluffs increase the total number of combinations in your range, making it harder to read' },
      { id: 'b', text: 'If you only 3-bet with premium hands, opponents can fold every time you 3-bet and never pay you off, making your 3-bets unprofitable' },
      { id: 'c', text: 'Bluffs allow you to 3-bet more hands for free since opponents rarely 4-bet' },
      { id: 'd', text: 'Bluffs in your 3-bet range are required by game theory to have a Nash equilibrium' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A 3-bet range with only value hands is exploitable: opponents can simply fold every time you 3-bet, denying you action on your premium hands. By including bluffs, you force opponents to play back against you (call or 4-bet) even when they hold medium-strength hands. This means your value 3-bets get called more often, and your bluffs profit directly from fold equity. The ratio of value hands to bluffs should be calibrated to make opponents indifferent.',
    lessonIds: ['lesson-04-02-3bet-value-vs-bluff'],
    trackIds: ['track-03'],
    conceptTags: ['3bet-bluff', '3bet-value'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-067',
    question: 'What is a "polarized" 3-bet range?',
    options: [
      { id: 'a', text: 'A range containing only the very strongest hands, like AA and KK' },
      { id: 'b', text: 'A range composed of strong value hands plus bluff hands, deliberately skipping medium-strength hands' },
      { id: 'c', text: 'A range that includes every hand from the top down to medium strength, with nothing weak' },
      { id: 'd', text: 'A range used only from the button position' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A polarized 3-bet range contains the nuts (AA, KK, QQ, AK) plus selected bluff hands (like A5s, A4s, suited connectors), but deliberately omits hands like JJ, TT, AQo — the "medium-strength" hands. Those medium hands are better played as flat calls to keep the pot manageable and protect against 4-bets. The contrast is a "merged" range, which includes all strong hands linearly without gaps.',
    lessonIds: ['lesson-04-02-3bet-value-vs-bluff'],
    trackIds: ['track-03'],
    conceptTags: ['3bet-bluff', '3bet-value'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-068',
    question: 'Why are small pocket pairs (like 44, 55) generally poor 3-bet bluff candidates from out of position?',
    options: [
      { id: 'a', text: 'Small pairs are too strong to bluff with — you should just call with them' },
      { id: 'b', text: 'Small pairs have poor blocker value against the hands you want opponents to fold, and they play reasonably well as flat calls given their set-mining potential' },
      { id: 'c', text: 'Small pairs can never win a pot after 3-betting because they are too easy to read' },
      { id: 'd', text: 'Regulators prohibit raising with small pairs in certain positions' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Good 3-bet bluffs have blockers to strong continuing hands (like an ace blocking AA/AK) and/or have strong playability if called. Small pocket pairs like 44 do neither: they do not block the hands you need opponents to fold (AA, AK), and they play poorly in 3-bet pots out of position without hitting a set. Hands like A5s are superior 3-bet bluffs because the ace blocks the strongest parts of an opponent\'s value range.',
    lessonIds: ['lesson-04-02-3bet-value-vs-bluff'],
    trackIds: ['track-03'],
    conceptTags: ['3bet-bluff', 'range-thinking'],
    difficulty: 'advanced',
  },

  {
    id: 'q-069',
    question: 'What is a "cold call" preflop, and how does it differ from a big blind defense?',
    options: [
      { id: 'a', text: 'A cold call is folding a strong hand to avoid confrontation; a BB defense is calling when you should raise' },
      { id: 'b', text: 'A cold call is calling a raise without any prior chips invested in the pot; a BB defense involves calling a raise after already posting 1bb' },
      { id: 'c', text: 'Both terms describe the same action — calling a raise without re-raising' },
      { id: 'd', text: 'A cold call means calling two bets at once; a BB defense means calling one' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A cold call is when you call a raise having invested zero chips — you are calling "cold" into a pot you are not already committed to. The BB defending has a different situation: they already have 1bb invested, so they need less equity to justify calling. Cold callers must meet a higher bar because they start from behind; this is why cold-calling ranges are generally tighter than BB defense ranges for the same position.',
    lessonIds: ['lesson-04-04-cold-calling'],
    trackIds: ['track-03'],
    conceptTags: ['cold-call', 'facing-3bet'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-070',
    question: 'Why is cold-calling from the small blind especially risky compared to cold-calling from other positions?',
    options: [
      { id: 'a', text: 'The SB is closest to the dealer, so their range is assumed to be weaker' },
      { id: 'b', text: 'The big blind still acts behind you, and if they squeeze, you face a large 3-bet cold having only called once' },
      { id: 'c', text: 'Calling from the SB always costs an extra half-blind' },
      { id: 'd', text: 'The SB position gives no positional advantage postflop, making calling unprofitable' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'When the SB cold-calls a raise, the BB acts next and can squeeze — 3-betting a pot where the SB has shown weakness by not re-raising. The SB is now trapped between two players: the original raiser and the squeezer. This dramatically reduces the cold-caller\'s EV. For this reason, the SB should heavily prefer either 3-betting or folding, with cold-calling reserved for only the strongest non-3-bet hands.',
    lessonIds: ['lesson-04-04-cold-calling'],
    trackIds: ['track-03'],
    conceptTags: ['cold-call', 'squeeze'],
    difficulty: 'advanced',
  },

  {
    id: 'q-071',
    question: 'Why is A5s considered one of the best 3-bet bluffing hands?',
    options: [
      { id: 'a', text: 'A5s flops straights very often, making it easy to win at showdown' },
      { id: 'b', text: 'The ace blocks AA and AK in the opponent\'s value range, and the suited connector adds playability and equity if called' },
      { id: 'c', text: 'A5s is the weakest hand that can ever flop a flush, making it optimal to bluff' },
      { id: 'd', text: 'A5s has exactly 50% equity against any calling range, making it the mathematically neutral bluff' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A5s is an excellent 3-bet bluff for two compounding reasons. First, the ace is a strong blocker: holding an ace reduces the combinations of AA and AK in the opponent\'s range — the very hands most likely to 4-bet you. Second, if called, A5s has real playability: flush draws, wheel straight draws (A-2-3-4-5), and top-pair opportunities. This combination of blocker value plus in-case-called equity makes A5s a model 3-bet bluff.',
    lessonIds: ['lesson-04-02-3bet-value-vs-bluff'],
    trackIds: ['track-03'],
    conceptTags: ['3bet-bluff', 'range-thinking'],
    difficulty: 'advanced',
  },

  {
    id: 'q-072',
    question: 'Why is a squeeze play typically sized larger than a standard 3-bet?',
    options: [
      { id: 'a', text: 'The squeezer must compensate for being out of position with a larger bet' },
      { id: 'b', text: 'There is extra dead money from the callers, and you must charge all players enough to make continuing unprofitable with speculative hands' },
      { id: 'c', text: 'Larger sizes intimidate opponents into folding more' },
      { id: 'd', text: 'Standard 3-bet sizing rules do not apply in multiway pots' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A squeeze is larger than a normal 3-bet because of the dead money (the callers\' chips already in the pot) and because you need to price out multiple opponents simultaneously. The general formula is roughly 4× the original raise plus 1bb for each caller. The callers are in a particularly bad spot: their calling range is capped (they didn\'t 3-bet), yet they must cold-call a large 3-bet or fold and lose their investment.',
    lessonIds: ['lesson-04-06-squeeze-play'],
    trackIds: ['track-03'],
    conceptTags: ['squeeze', '3bet-value'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-073',
    question: 'What is a limp-reraise and what strategic purpose does it serve from the small blind?',
    options: [
      { id: 'a', text: 'Limping preflop and then folding to any raise — a way to save chips with weak hands' },
      { id: 'b', text: 'Calling the big blind (limping in), then re-raising after someone behind raises — used to disguise a premium hand and build a bigger pot' },
      { id: 'c', text: 'Re-raising after previously limping in a tournament for chip-gathering purposes' },
      { id: 'd', text: 'Calling the big blind and then leading out on the flop with a strong hand' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A limp-reraise is when you complete the small blind (limp), then re-raise after the BB or another player raises. The limp masks the strength of your hand — opponents expect a weak range from limpers and may raise liberally. When you snap re-raise, they are caught by surprise, often with bloated pot sizes and committed chips. It is most common with premium hands like AA or KK from the SB, though simply 3-betting directly is often simpler and equally effective.',
    lessonIds: ['lesson-04-07-limp-reraise'],
    trackIds: ['track-03'],
    conceptTags: ['limp-reraise', '3bet-value'],
    difficulty: 'intermediate',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 4 — CORE CONCEPTS (range thinking, equity realization, pot odds, SPR, MDF, bluff ratios)
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-074',
    question: 'What does "equity realization" mean?',
    options: [
      { id: 'a', text: 'Converting your theoretical equity into actual chip wins at showdown' },
      { id: 'b', text: 'The fraction of your theoretical equity you actually capture in real play, influenced by position, initiative, and hand texture' },
      { id: 'c', text: 'Checking your hand strength against equity calculators to confirm you played correctly' },
      { id: 'd', text: 'The act of counting your equity in the pot once a hand is over' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Equity realization is the fraction of your raw equity you actually capture. You might have 40% equity on a draw, but if you are out of position and face constant pressure, you may only realize 30% of that equity because you must fold some equity-holding hands. Conversely, in-position hands with initiative often realize more than their raw equity due to pot control, free cards, and bluffing opportunities. Equity realization is why position is so valuable.',
    lessonIds: ['lesson-03-03-equity-realization'],
    trackIds: ['track-04'],
    conceptTags: ['equity', 'range-thinking'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-075',
    question: 'Why do in-position players realize more of their equity than out-of-position players?',
    options: [
      { id: 'a', text: 'In-position players see their cards first, giving them more information' },
      { id: 'b', text: 'In-position players can check back streets to see free cards, control pot size, and avoid being check-raised — advantages unavailable out of position' },
      { id: 'c', text: 'In-position players always have stronger hands due to positional selection' },
      { id: 'd', text: 'The dealer button player is closer to the pot, making it physically easier to claim chips' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'In-position players act last on every street, giving them information and control. They can check back with weak draws to see a free card, control pot size with medium hands, and put maximum pressure when strong. Out-of-position players cannot "close" the action — they check, then face a bet they must react to without knowing what the IP player will do. This asymmetry means OOP players must fold more marginal situations, reducing their realized equity.',
    lessonIds: ['lesson-03-03-equity-realization'],
    trackIds: ['track-04'],
    conceptTags: ['equity', 'range-thinking'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-076',
    question: 'If the pot is 10bb and your opponent bets 5bb, what is the minimum equity you need to make calling profitable?',
    options: [
      { id: 'a', text: '25% — you need to win 1 in 4 times' },
      { id: 'b', text: '33% — you are calling 5bb to win 15bb total, so you need to win 5/15 of the time' },
      { id: 'c', text: '50% — you should only call if you have better than even odds' },
      { id: 'd', text: '40% — a common threshold for calling medium-sized bets' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Pot odds calculation: you call 5bb to win a pot that will be 15bb (10bb + 5bb bet + 5bb your call). Your required equity is your call divided by the total pot: 5 / 15 = 33.3%. If you win more than 1 in 3 times, calling is profitable. This is the fundamental pot odds formula: required equity = call amount / (pot after call). A 50% pot bet always requires 33% equity to call.',
    lessonIds: ['lesson-03-02-pot-odds-implied'],
    trackIds: ['track-04'],
    conceptTags: ['pot-odds', 'equity'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-077',
    question: 'What is SPR (Stack-to-Pot Ratio) and what does a low SPR indicate?',
    options: [
      { id: 'a', text: 'SPR is your stack size divided by the number of players; low SPR means fewer opponents' },
      { id: 'b', text: 'SPR is the remaining effective stack divided by the pot size; a low SPR (under 3–4) means both players are heavily committed and one pair is often strong enough to go all-in' },
      { id: 'c', text: 'SPR measures how often you win pots; low SPR means you win less often than average' },
      { id: 'd', text: 'SPR is the ratio of antes to blinds; lower SPR means more tournament pressure' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'SPR = effective stack / pot size at the start of a street. It tells you how many pot-sized bets remain. Low SPR (1–3) means the pot is large relative to remaining chips — both players are mathematically close to committed. In this situation, even one pair (top pair, good kicker) is often worth getting all-in with because the math does not require you to be a huge favorite to profit. High SPR demands stronger hands to commit.',
    lessonIds: ['lesson-03-05-spr'],
    trackIds: ['track-04'],
    conceptTags: ['spr', 'equity'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-078',
    question: 'At a very low SPR (under 3), how does the required hand strength to commit all chips change?',
    options: [
      { id: 'a', text: 'You need a stronger hand because the pot is bigger and more is at stake' },
      { id: 'b', text: 'You need less hand strength — one pair is often sufficient because the math favors committing even with moderate strength' },
      { id: 'c', text: 'Hand strength requirements stay the same regardless of SPR' },
      { id: 'd', text: 'You should never commit all chips at low SPR unless you have the nuts' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'At low SPR, the chips behind are small relative to what\'s already in the pot, so committing the rest is a relatively small additional investment compared to the total reward. For example, at SPR 1, going all-in means calling 1 pot-size bet to win 2 (already in pot + your call), which only requires 33% equity. Top pair with a decent kicker far exceeds this threshold. Low SPR flattens the hand-strength curve for commitment decisions.',
    lessonIds: ['lesson-03-05-spr'],
    trackIds: ['track-04'],
    conceptTags: ['spr', 'pot-odds'],
    difficulty: 'advanced',
  },

  {
    id: 'q-079',
    question: 'What does MDF (Minimum Defense Frequency) tell you, and what is its formula?',
    options: [
      { id: 'a', text: 'MDF tells you how often to bluff; formula: MDF = bluffs / (bluffs + value hands)' },
      { id: 'b', text: 'MDF tells you how often you must call or raise to prevent your opponent from profiting with pure bluffs; formula: MDF = pot / (pot + bet)' },
      { id: 'c', text: 'MDF tells you the minimum bet size needed to fold out draws; formula: MDF = outs / 46' },
      { id: 'd', text: 'MDF tells you how many hands you must play per session; formula: MDF = VPIP × total hands' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'MDF (Minimum Defense Frequency) is the minimum fraction of your range you must continue with (call or raise) so that your opponent cannot make an automatic profit by bluffing every hand. Formula: MDF = pot / (pot + bet). Against a half-pot bet: MDF = 1 / 1.5 = 67% — you must defend at least 67% of hands. If you fold more than 33%, the bettor profits from all bluffs. MDF sets a lower bound; folding too much is a leak.',
    lessonIds: ['lesson-03-07-mdf-alpha'],
    trackIds: ['track-04'],
    conceptTags: ['mdf', 'pot-odds'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-080',
    question: 'What is "alpha" in betting theory?',
    options: [
      { id: 'a', text: 'The premium paid to the house or rake in each hand' },
      { id: 'b', text: 'The fraction of the pot the bettor needs to win via fold for a bluff to break even; alpha = bet / (pot + bet)' },
      { id: 'c', text: 'The probability that your hand will improve by the river' },
      { id: 'd', text: 'The edge you have over opponents due to skill advantage' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Alpha is the fold frequency a bluff needs to show an immediate profit. Formula: alpha = bet / (pot + bet). A half-pot bet has alpha = 0.5 / 1.5 = 33%: your bluff only needs to work 33% of the time to be immediately profitable. A pot-sized bet has alpha = 50%. Alpha and MDF are complementary: alpha = 1 − MDF. Higher bet sizes have higher alpha, meaning bluffs need to succeed more often.',
    lessonIds: ['lesson-03-07-mdf-alpha'],
    trackIds: ['track-04'],
    conceptTags: ['mdf', 'bluff-ratio'],
    difficulty: 'advanced',
  },

  {
    id: 'q-081',
    question: 'Why should a bettor include more bluffs when making small bets compared to large bets?',
    options: [
      { id: 'a', text: 'Small bets are less risky, so you can afford to bluff more often without consequence' },
      { id: 'b', text: 'Small bets have low alpha — opponents fold less often — so the bettor needs more bluffs in the range to make each one profitable; large bets have high alpha and require fewer bluffs' },
      { id: 'c', text: 'Larger bets scare opponents into calling more, so fewer bluffs are needed to maintain balance' },
      { id: 'd', text: 'Bluff frequency is always equal to value frequency regardless of sizing' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Bet sizing determines how often opponents need to fold for bluffs to break even (alpha). Small bets have low alpha — you only need folds maybe 25% of the time. This means you can include many bluffs because each one only needs modest fold equity. Large bets have high alpha — opponents fold much less often to be unexploitable, so you need your betting range to contain more value to compensate. The bluff-to-value ratio scales inversely with bet size.',
    lessonIds: ['lesson-03-08-bluff-value-ratios'],
    trackIds: ['track-04'],
    conceptTags: ['bluff-ratio', 'mdf'],
    difficulty: 'advanced',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 5 — POSTFLOP FUNDAMENTALS (board texture, range/nut advantage, c-bet, check-raise, donk bet, multiway)
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-082',
    question: 'What makes a board "wet"?',
    options: [
      { id: 'a', text: 'A board with all high cards (A, K, Q, J, T) that connects strongly with raising ranges' },
      { id: 'b', text: 'A coordinated board with many possible straight draws, flush draws, or both — connected and/or suited cards' },
      { id: 'c', text: 'A board where the pot has been bet on every street multiple times' },
      { id: 'd', text: 'A board containing paired cards, indicating two-pair and full house combinations' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A wet board is one that is highly coordinated, with many possible draws available to both players. Classic examples: 9♥-8♥-7♦ (straight draws and flush draws), J♦-T♦-6♠ (straight draws and flush draw), or 6♠-5♠-4♦ (numerous straight combinations). On wet boards, bet sizing increases for value hands to charge draws, c-bet frequency often decreases with weak hands, and check-raising with strong draws becomes more powerful.',
    lessonIds: ['lesson-05-01-board-texture'],
    trackIds: ['track-05'],
    conceptTags: ['board-texture', 'cbet'],
    difficulty: 'beginner',
  },

  {
    id: 'q-083',
    question: 'What is the difference between "range advantage" and "nut advantage"?',
    options: [
      { id: 'a', text: 'Range advantage is for preflop play; nut advantage only applies postflop' },
      { id: 'b', text: 'Range advantage means your overall hand distribution is stronger on a board; nut advantage means you have more combinations of the very strongest possible hands' },
      { id: 'c', text: 'Range advantage and nut advantage are different names for the same concept' },
      { id: 'd', text: 'Range advantage applies to bluffs; nut advantage applies to value hands' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Range advantage means your overall range is stronger than your opponent\'s on a given board — your distribution of all possible hands has better equity. Nut advantage is narrower: it specifically means you have more "nut-level" combinations (the strongest possible hands). You can have one without the other. For example, a BTN vs BB single raised pot on A-A-2 rainbow: BTN has nut advantage (more AA combos and more AX) but the board is so dry that overall range advantage is modest.',
    lessonIds: ['lesson-05-02-range-nut-advantage'],
    trackIds: ['track-05'],
    conceptTags: ['range-advantage', 'range-thinking'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-084',
    question: 'On a K-7-2 rainbow board in a BTN vs. BB single raised pot, who typically has range advantage?',
    options: [
      { id: 'a', text: 'The BB, because they defended with more hands and connect with low cards like the 7 and 2' },
      { id: 'b', text: 'The BTN, because their preflop opening range includes all KX hands, AK, and high-card hands that connect with the K-7-2 board' },
      { id: 'c', text: 'Neither player — a K-7-2 board is neutral with equal range advantage' },
      { id: 'd', text: 'The player who bets first automatically claims range advantage' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'The BTN has clear range advantage on K-7-2 rainbow. The BTN\'s opening range contains many KX combinations (KQ, KJ, KT, K9s, etc.) and high-card hands that dominate this board. The BB defended with a wide, uncapped range including many hands like low suited connectors, low pairs, and medium connectors — most of which miss K-7-2 entirely. This range advantage is why BTN can c-bet at high frequency on dry, K-high boards.',
    lessonIds: ['lesson-05-02-range-nut-advantage'],
    trackIds: ['track-05'],
    conceptTags: ['range-advantage', 'cbet'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-085',
    question: 'Why does c-bet frequency generally decrease in multiway pots (3+ players)?',
    options: [
      { id: 'a', text: 'Multiway pots have larger stacks, making bluffing too expensive' },
      { id: 'b', text: 'In multiway pots, multiple opponents must all fold for a bluff to succeed — the combined calling frequency of 2+ opponents makes bluffing much less profitable' },
      { id: 'c', text: 'Multiway pots always have wet boards, making c-betting too dangerous' },
      { id: 'd', text: 'Betting into multiple players reveals weakness to the whole table' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'In heads-up pots, a bluff needs one player to fold. In a three-way pot, all two remaining opponents must fold for the bluff to work. If each opponent folds 55% of the time to a c-bet, the probability both fold is 0.55 × 0.55 = 30% — much lower than the 55% in heads-up. The combined defense of multiple opponents dramatically reduces fold equity, making pure bluffs losing plays in multiway spots.',
    lessonIds: ['lesson-05-09-multiway-pots'],
    trackIds: ['track-05'],
    conceptTags: ['multiway', 'cbet'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-086',
    question: 'What are the two main purposes of a check-raise?',
    options: [
      { id: 'a', text: 'To confuse opponents and to set up a larger river bet' },
      { id: 'b', text: 'Value (building a larger pot with a strong hand) and bluff/semi-bluff (denying equity and taking the pot from a weaker hand or draw)' },
      { id: 'c', text: 'To represent a strong hand and to punish players who bet too much' },
      { id: 'd', text: 'Exclusively for use with made hands only — bluff check-raises are never correct' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A check-raise serves two distinct purposes. For value: you check hoping opponent bets, then raise to build a bigger pot than a lead would create. For bluffs and semi-bluffs: you check-raise to take the pot immediately or to deny equity — a draw check-raising denies opponents easy free cards and wins the pot outright when they fold. A range with only value check-raises is exploitable, so bluffs are necessary to keep opponents guessing.',
    lessonIds: ['lesson-05-06-check-raising'],
    trackIds: ['track-05'],
    conceptTags: ['check-raise', 'bluff-ratio'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-087',
    question: 'What is a donk bet?',
    options: [
      { id: 'a', text: 'A large overbet made by a player who is losing — an emotional "tilt" bet' },
      { id: 'b', text: 'A bet made out of position by the non-aggressor (the caller) into the preflop aggressor before they have a chance to c-bet' },
      { id: 'c', text: 'A slow-play followed by a large turn bet to maximize value' },
      { id: 'd', text: 'A blocker bet made on the river with a marginal hand' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A donk bet is a lead bet by the out-of-position player (who called the preflop raise) into the preflop aggressor on the flop, turn, or river — before the aggressor can c-bet. The term originated as "donk" because it breaks the conventional check-to-the-raiser convention. In modern poker, donk bets are used strategically: to take initiative with strong hands that benefit from immediate action, to block opponent from making a larger bet, or to deny equity to draws.',
    lessonIds: ['lesson-05-08-donk-probe-betting'],
    trackIds: ['track-05'],
    conceptTags: ['donk-bet', 'board-texture'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-088',
    question: 'What is a "probe bet" and what triggers it?',
    options: [
      { id: 'a', text: 'Any bet made to test an opponent\'s reaction regardless of street' },
      { id: 'b', text: 'A bet made out of position on the turn or river after the in-position player checked back the previous street, exploiting their capped range' },
      { id: 'c', text: 'A small-sized bet used to gather information about an opponent\'s range' },
      { id: 'd', text: 'A bet made with a draw to probe for fold equity before committing' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A probe bet is specifically triggered by an in-position player checking back the flop. When the preflop raiser skips the c-bet, their range becomes capped — they would typically bet with strong made hands and most draws. Checking back signals weakness. The OOP player then "probes" the turn by betting, representing a hand that improved or taking advantage of the opponent\'s demonstrated weakness. This is more targeted than a donk bet, which does not require a prior check-back.',
    lessonIds: ['lesson-05-08-donk-probe-betting'],
    trackIds: ['track-05'],
    conceptTags: ['probe-bet', 'range-thinking'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-089',
    question: 'Why should you check-raise more frequently when you have nut advantage on a board?',
    options: [
      { id: 'a', text: 'Nut advantage means your opponents will always fold to check-raises' },
      { id: 'b', text: 'When your range contains many nut-level hands, your check-raise bluffs are credible because opponents cannot discount your strong hand holdings, making both your value and bluff check-raises more effective' },
      { id: 'c', text: 'Nut advantage allows you to bet larger, not more frequently' },
      { id: 'd', text: 'Check-raising frequency is unrelated to nut advantage' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Nut advantage makes check-raises more powerful for two reasons. First, your value check-raises are well-disguised — you can hold the nuts, so opponents cannot confidently continue against your raises. Second, your bluff check-raises are more credible, because your overall range does contain nutted hands on these boards. Without nut advantage, opponents can call down more comfortably knowing you cannot have the best hand frequently.',
    lessonIds: ['lesson-05-06-check-raising'],
    trackIds: ['track-05'],
    conceptTags: ['check-raise', 'range-advantage'],
    difficulty: 'advanced',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACK 6 — BET SIZING (what sizing accomplishes, pot geometry, geometric sizing, block betting, overbetting)
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-090',
    question: 'Beyond the number of chips, what does bet sizing communicate to opponents?',
    options: [
      { id: 'a', text: 'Bet sizing signals nothing about hand strength — only the action itself matters' },
      { id: 'b', text: 'Sizing communicates range composition: small bets suggest a wide, balanced range wanting cheap calls; large bets polarize your range toward very strong hands or bluffs' },
      { id: 'c', text: 'Larger bets always indicate stronger hands; smaller bets always indicate bluffs' },
      { id: 'd', text: 'Bet sizing primarily communicates your stack depth, not hand strength' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Bet sizing is a language that communicates range information. A small bet (25–33% pot) says "I want to bet with many hands — call with most of your range." It suggests a wide, merged range where you have both value hands and marginal bluffs. A large bet (75–130% pot) says "I have a strong hand or a big bluff — only continue with strong holdings." Good players use sizing deliberately to tell consistent stories and force opponents into difficult decisions.',
    lessonIds: ['lesson-06-01-what-sizing-accomplishes'],
    trackIds: ['track-06'],
    conceptTags: ['value-sizing', 'range-thinking'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-091',
    question: 'What is "pot geometry"?',
    options: [
      { id: 'a', text: 'Calculating the exact geometric shape of the pot relative to the remaining stack' },
      { id: 'b', text: 'Planning bet sizes across multiple streets so that all chips can naturally go in by a target street, with each bet being proportionally sized' },
      { id: 'c', text: 'The visual arrangement of chips in a pot to determine pot size' },
      { id: 'd', text: 'A formula for calculating optimal preflop raise sizes based on stack depth' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Pot geometry is the discipline of planning multi-street bet sizes to achieve a desired outcome — typically getting all chips in by the river. Given a starting pot and effective stacks, you calculate what fraction to bet each street so the pot grows proportionally and reaches all-in naturally. For example, three streets of ~55% pot bets will put in all the chips over three streets from a starting SPR of 9. Poor pot geometry leads to river awkwardness: either too much left for one pot-size bet, or having to overbet.',
    lessonIds: ['lesson-06-02-pot-and-geometric-sizing'],
    trackIds: ['track-06'],
    conceptTags: ['pot-geometry', 'geometric-sizing'],
    difficulty: 'advanced',
  },

  {
    id: 'q-092',
    question: 'If the pot is 10bb and effective stacks are 90bb (SPR = 9), what does pot geometry suggest for a three-street plan?',
    options: [
      { id: 'a', text: 'Bet pot-size on the flop only, then check down the turn and river' },
      { id: 'b', text: 'Bet approximately 50–60% pot each street: around 5–6bb flop, 15–17bb turn, and then all-in on the river' },
      { id: 'c', text: 'Bet 90bb immediately on the flop to maximize pressure' },
      { id: 'd', text: 'Bet small (15–20% pot) on each street to keep opponents in the hand' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'With SPR = 9, you need to invest 90bb into a 10bb pot over three streets. Using geometric sizing of ~50% pot each street: bet 5bb (pot becomes 20bb) → bet 10bb (pot becomes 40bb) → bet 40bb all-in (or close to it). This creates a natural, proportional build-up without awkward bet sizes. Betting too small early leaves a massive overbet required on the river; betting too large leaves tiny odd amounts behind.',
    lessonIds: ['lesson-06-02-pot-and-geometric-sizing'],
    trackIds: ['track-06'],
    conceptTags: ['geometric-sizing', 'pot-geometry'],
    difficulty: 'advanced',
  },

  {
    id: 'q-093',
    question: 'What is a block bet and what purpose does it serve?',
    options: [
      { id: 'a', text: 'A maximum-size bet intended to block opponents from re-raising' },
      { id: 'b', text: 'A small out-of-position bet (20–33% pot) with a medium-strength hand, made to set the price before facing a potentially larger bet from the in-position player' },
      { id: 'c', text: 'A bet that physically blocks the pot from growing larger than a certain size' },
      { id: 'd', text: 'Going all-in preemptively to prevent opponents from making a raise' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A block bet is a defensive out-of-position lead with a medium-strength hand. If you check, you face an unknown bet that could be large; by leading small, you control the price and show some strength. For example, checking the river with second pair risks facing a large bet that forces a difficult decision. A small block bet lets you reach showdown cheaply while also winning some pots when opponents fold or call without raising. It is a pot-control tool for OOP players.',
    lessonIds: ['lesson-06-03-block-betting'],
    trackIds: ['track-06'],
    conceptTags: ['block-bet', 'value-sizing'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-094',
    question: 'When are block bets most effective and when do they fail?',
    options: [
      { id: 'a', text: 'Most effective against tight players; they fail against players with many bluffs' },
      { id: 'b', text: 'Most effective against passive opponents who accept small bets without raising; they fail against aggressive opponents who raise regardless of your bet size' },
      { id: 'c', text: 'Most effective on wet boards with many draws; they fail on dry boards' },
      { id: 'd', text: 'Always effective because opponents can never exploit a small bet' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Block bets work well against passive, station-type opponents who call small bets with medium hands and rarely raise — you get to see a cheap showdown. Against aggressive opponents who will raise your block bet regardless of their holding, the block bet accomplishes nothing — you are put in the same difficult spot you tried to avoid. Against aggressive players, checking and calling a smaller range of bets may be preferable to leading small.',
    lessonIds: ['lesson-06-03-block-betting'],
    trackIds: ['track-06'],
    conceptTags: ['block-bet', 'range-thinking'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-095',
    question: 'What is an overbet?',
    options: [
      { id: 'a', text: 'Any bet that exceeds your opponent\'s stack size' },
      { id: 'b', text: 'A bet that is larger than the current pot size — typically used on the river with polarized ranges' },
      { id: 'c', text: 'A bet made after an opponent has already bet into you' },
      { id: 'd', text: 'Betting a large portion of your stack regardless of pot size' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'An overbet is any bet larger than the current pot size. For example, betting 120% or 200% pot. Overbets are most commonly deployed on the river with polarized ranges — you have the nuts or a bluff, nothing in between. When overbetting for value, you charge opponents maximum to call with strong hands. When overbetting as a bluff, you create maximum fold pressure. The large size forces opponents to decide with a strong hand or fold, making middle-strength hands difficult to continue with.',
    lessonIds: ['lesson-06-04-overbetting'],
    trackIds: ['track-06'],
    conceptTags: ['overbet', 'value-sizing'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-096',
    question: 'What is the key requirement for overbets to be profitable?',
    options: [
      { id: 'a', text: 'Deep stacks — overbets are only profitable when effective stacks exceed 100bb' },
      { id: 'b', text: 'Nut advantage — you need more combinations of the strongest possible hands than your opponent so that overbetting for value is credible and bluffs are balanced against it' },
      { id: 'c', text: 'Being in position — overbets from out of position are never profitable' },
      { id: 'd', text: 'Having a backdoor draw — overbets require equity for protection' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Overbets require nut advantage because the bet size implies the bettor has the best possible holdings. If your opponent knows you cannot have the nuts frequently — because the board runs out in a way that favors their range — they can call wide and punish your overbets. With nut advantage, you can credibly bet large for value, and your bluffs are balanced against those value hands. Without it, opponents can profitably call overbets with mediocre holdings.',
    lessonIds: ['lesson-06-04-overbetting'],
    trackIds: ['track-06'],
    conceptTags: ['overbet', 'range-advantage'],
    difficulty: 'advanced',
  },

  {
    id: 'q-097',
    question: 'What does "geometric sizing" mean in a multi-street betting context?',
    options: [
      { id: 'a', text: 'Using the same dollar amount on every street to keep the math simple' },
      { id: 'b', text: 'Betting a consistent fraction of the pot on each street so that commitment grows proportionally and stacking off by the river follows naturally' },
      { id: 'c', text: 'Increasing bet size by a fixed increment (e.g., +10bb) every street' },
      { id: 'd', text: 'Matching the exact pot size on every street to maximize information' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Geometric sizing means betting a consistent fraction of the pot on each street, which causes the pot to grow geometrically. For example, betting 50% pot on every street doubles the pot each time: 10bb → 15bb → 22.5bb → 33.75bb, with proportionally increasing bets. This approach ensures you can get all chips in over any target number of streets without awkward all-in sizing or tiny remnant bets. Geometric sizing tells a coherent story of escalating commitment.',
    lessonIds: ['lesson-06-02-pot-and-geometric-sizing'],
    trackIds: ['track-06'],
    conceptTags: ['geometric-sizing', 'pot-geometry'],
    difficulty: 'advanced',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRACKS 3–6 MIXED REVIEW
  // ═══════════════════════════════════════════════════════════════════════════

  {
    id: 'q-098',
    question: 'Which concept describes thinking about all the hands an opponent could have given their actions, rather than guessing a single specific hand?',
    options: [
      { id: 'a', text: 'Hand-reading — analyzing one specific hand' },
      { id: 'b', text: 'Range thinking — assigning and narrowing an opponent\'s full distribution of possible hands' },
      { id: 'c', text: 'Equity calculation — computing exact winning percentages' },
      { id: 'd', text: 'Pattern recognition — matching past opponent behavior to current actions' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Range thinking means you never assign an opponent exactly one hand. Instead, you build a distribution of all plausible hands given every action they\'ve taken — their position, preflop action, bet sizes, and timing. As each action provides new information, you update the range (remove hands that are inconsistent). This is the foundation of all advanced poker decision-making and is far more accurate than guessing "they have AK."',
    lessonIds: ['lesson-03-01-range-thinking'],
    trackIds: ['track-04'],
    conceptTags: ['range-thinking', 'hand-reading'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-099',
    question: 'A player checks the flop and then leads out (donk bets) the turn. What does this sequence typically indicate?',
    options: [
      { id: 'a', text: 'The player is always bluffing — checking the flop and then betting the turn signals weakness' },
      { id: 'b', text: 'The player likely has a medium-strength hand or a hand that improved on the turn — they checked to avoid a flop check-raise but now take control as the turn card connected with their range' },
      { id: 'c', text: 'The player has the nuts and is slow-playing to maximize value' },
      { id: 'd', text: 'The player is on tilt and betting without a plan' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Checking the flop and then donk-betting the turn is a classic sign of a hand that connected on the turn — two pair made on the turn, a set completed, or a draw that hit. It can also indicate a medium-strength hand (like second pair) that wants to take initiative before facing a bet. The flop check often comes from range-balancing or fear of a check-raise on a dangerous board; the turn donk signals renewed confidence, usually because the turn card helped.',
    lessonIds: ['lesson-05-08-donk-probe-betting'],
    trackIds: ['track-05'],
    conceptTags: ['donk-bet', 'range-thinking'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-100',
    question: 'How does SPR influence whether you should commit chips with a one-pair hand?',
    options: [
      { id: 'a', text: 'SPR has no effect — one pair is always strong enough to go all-in with' },
      { id: 'b', text: 'Low SPR (under 3–4): one pair is often strong enough to commit; high SPR (over 10): one pair may not justify full commitment because you need to account for your opponent\'s full range over multiple streets' },
      { id: 'c', text: 'High SPR always favors committing — more chips means more potential profit' },
      { id: 'd', text: 'One pair is never worth committing chips regardless of SPR' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'SPR is the primary determinant of whether one pair is a commitment hand. At low SPR (1–3), the remaining chips are small relative to the pot, and one pair has sufficient equity to call even a shove. At high SPR (8–12+), your opponent needs a believable multi-street story to commit that much relative to the pot, and they are more likely to have two pair or better. One pair faces reverse implied odds at high SPR — you can be dominated and pay off bets across multiple streets.',
    lessonIds: ['lesson-03-05-spr'],
    trackIds: ['track-04'],
    conceptTags: ['spr', 'equity'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-101',
    question: 'Why is it a strategic mistake to only check-raise with strong hands and never as a bluff?',
    options: [
      { id: 'a', text: 'Bluff check-raises are always required to balance value hands in every spot' },
      { id: 'b', text: 'If you never bluff check-raise, observant opponents will simply fold every time you check-raise, knowing you always have a strong hand — making your value check-raises unprofitable' },
      { id: 'c', text: 'Bluff check-raises make your check-raises more expensive overall' },
      { id: 'd', text: 'Check-raises should always be for value — bluff check-raises are a waste of chips' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'A value-only check-raise strategy is heavily exploitable: opponents who recognize the pattern will simply fold all non-premium hands, denying you action when you have the best hand. By including bluffs (typically with semi-bluffs that have equity), your check-raises become harder to play against. Opponents cannot comfortably fold because you might be bluffing, and they cannot comfortably call because you might have the nuts. This mixed strategy extracts maximum value from the strong hands.',
    lessonIds: ['lesson-05-06-check-raising'],
    trackIds: ['track-05'],
    conceptTags: ['check-raise', 'bluff-ratio'],
    difficulty: 'intermediate',
  },

  {
    id: 'q-102',
    question: 'What determines the correct frequency of river bluffs relative to value bets at a given bet size?',
    options: [
      { id: 'a', text: 'River bluff frequency is fixed at 33% regardless of bet size' },
      { id: 'b', text: 'Alpha and MDF — the ratio of bluffs to value hands should make the opponent indifferent to calling; larger bets require fewer bluffs (higher alpha), smaller bets require more bluffs (lower alpha)' },
      { id: 'c', text: 'River bluff frequency should match your overall bluff frequency from earlier streets' },
      { id: 'd', text: 'The number of bluffs is limited only by the hands available in your range that have no showdown value' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'The correct bluff-to-value ratio on the river is determined by your bet size and the alpha it creates. If you bet pot-size, alpha = 50% — your bluffs need to succeed 50% of the time to break even. At this size, roughly 1 bluff for every 2 value hands keeps opponents indifferent to calling. For a 50% pot bet, alpha ≈ 33%, so you can have more bluffs proportionally. The formula: bluffs / (bluffs + value) should equal 1 − alpha for a balanced strategy.',
    lessonIds: ['lesson-03-08-bluff-value-ratios'],
    trackIds: ['track-04'],
    conceptTags: ['bluff-ratio', 'mdf'],
    difficulty: 'advanced',
  },

  {
    id: 'q-103',
    question: 'Why is cold-calling — rather than 3-betting — sometimes the best play with JJ facing a CO open from the BTN?',
    options: [
      { id: 'a', text: 'JJ is too weak to 3-bet profitably against a CO open' },
      { id: 'b', text: 'JJ plays well in position with one opponent; 3-betting then facing a 4-bet forces you to fold or commit with a hand that is crushed by KK/AA; flat-calling keeps the pot manageable and preserves flexibility' },
      { id: 'c', text: 'You should always cold-call with JJ regardless of position — never 3-bet it' },
      { id: 'd', text: 'CO opens are always too strong for a 3-bet with JJ' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'JJ is a strong hand but not invulnerable. When you 3-bet JJ from BTN vs. CO, and CO 4-bets, you are in a painful spot: JJ has poor equity against a 4-bet range of KK+/AK, but calling a 4-bet is expensive and folding gives up a decent hand. By flat-calling, you play JJ in position in a single-raised pot where it performs excellently, avoid the 4-bet trap, and keep the SPR at a level where top pair / overpair hands can commit comfortably.',
    lessonIds: ['lesson-04-04-cold-calling'],
    trackIds: ['track-03'],
    conceptTags: ['cold-call', 'facing-3bet'],
    difficulty: 'advanced',
  },

  {
    id: 'q-104',
    question: 'What is the main strategic advantage of the squeeze play beyond simply building a larger pot?',
    options: [
      { id: 'a', text: 'The squeeze always guarantees winning the pot because opponents are too afraid to call' },
      { id: 'b', text: 'The cold callers are trapped with capped, non-premium ranges — they cannot 4-bet credibly — so the squeeze puts them in a uniquely difficult spot where calling a large 3-bet cold is very expensive' },
      { id: 'c', text: 'The squeeze play is useful primarily for gaining information about opponent strength' },
      { id: 'd', text: 'The squeeze only works with premium hands — its advantage is range strength, not position' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'The squeeze exploits a specific vulnerability: the cold callers. By merely calling the raise rather than re-raising, they have revealed a capped range — speculative hands like suited connectors, small pairs, and medium broadways that called to see a cheap flop. These hands cannot continue against a large 3-bet. The original raiser also faces pressure with the callers still behind them. The squeeze thus wins the dead money from the callers while also generating fold equity against the original opener.',
    lessonIds: ['lesson-04-06-squeeze-play'],
    trackIds: ['track-03'],
    conceptTags: ['squeeze', 'range-thinking'],
    difficulty: 'advanced',
  },

  {
    id: 'q-105',
    question: 'What does the concept of equity vs. equity realization teach us about calling from out of position?',
    options: [
      { id: 'a', text: 'Out-of-position players have higher theoretical equity because they act first and can fold before losing more chips' },
      { id: 'b', text: 'Even with theoretical equity (a percentage chance to win), being out of position reduces how much of that equity you actually capture, which is why OOP calling ranges must be tighter than equivalent in-position ranges' },
      { id: 'c', text: 'Equity realization is equal for all positions since poker is a symmetric game' },
      { id: 'd', text: 'OOP players should call more, not less, because they have fewer chips invested' },
      { id: 'e', text: 'Not sure / I don\'t know' },
    ],
    correctOptionId: 'b',
    explanation:
      'Theoretical equity (your raw probability of winning) does not translate perfectly into chips won. Out-of-position players realize less of their equity because they face constant pressure: they cannot control pot size, they must call bets without acting last, and draws are more expensive to chase with opponents behind. For example, a 40% equity hand OOP might only realize 32% in practice. This equity realization gap explains why position so dramatically affects the profitability of speculative hands.',
    lessonIds: ['lesson-03-03-equity-realization'],
    trackIds: ['track-04'],
    conceptTags: ['equity', 'range-thinking'],
    difficulty: 'intermediate',
  },

]

export const QUESTION_MAP: Record<string, QuizQuestion> = Object.fromEntries(
  QUESTION_BANK.map(q => [q.id, q])
)

export const getQuestionsByTrack = (trackId: string): QuizQuestion[] =>
  QUESTION_BANK.filter(q => q.trackIds.includes(trackId))

export const getQuestionsByDifficulty = (
  difficulty: QuizQuestion['difficulty']
): QuizQuestion[] =>
  QUESTION_BANK.filter(q => q.difficulty === difficulty)

export const getQuestionsByTag = (tag: string): QuizQuestion[] =>
  QUESTION_BANK.filter(q => q.conceptTags.includes(tag))
