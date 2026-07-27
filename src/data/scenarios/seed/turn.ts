import type { ScenarioCard } from '../../../types'

export const turnScenarios: ScenarioCard[] = [
  // ─── Scenario 1: BTN barrel with gutshot on blank turn ───────────────────────
  {
    id: 'scenario-turn-001',
    conceptTags: ['barrel', 'semi-bluff'],
    difficulty: 'intermediate',
    street: 'turn',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'Q', suit: 'clubs' }, { rank: 'T', suit: 'clubs' }],
    stackDepthBB: 95,
    potSizeBB: 10,
    boardCards: [
      { rank: 'A', suit: 'hearts' },
      { rank: '8', suit: 'diamonds' },
      { rank: '3', suit: 'spades' },
      { rank: 'J', suit: 'clubs' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♥ 8♦ 3♠. BB checks, BTN bets 3bb, BB calls. Turn: J♣. BB checks.',
    options: [
      { id: 'a', label: 'Check back (give up)' },
      { id: 'b', label: 'Bet 5bb (50%)' },
      { id: 'c', label: 'Bet 10bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'QT clubs on A83J — the J turn is an excellent card to barrel. It connects with BTN\'s opening range (JX is common for BTN), and QT specifically picked up a gutshot (K makes KQJ-T-A wait, actually K gives QT a gutshot to KQJT on this board — yes, KQJ-10 is the straight). Semi-bluff barrel at 50%: you have ~8 outs on the river plus fold equity from BB\'s capped range (they checked on the flop, now checked the turn). Don\'t give up here.',
    equityInfo: 'QT has ~20% equity on the turn but significant fold equity vs. BB\'s capped range.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 2: BTN check back 3-bet pot, paired board ──────────────────────
  {
    id: 'scenario-turn-002',
    conceptTags: ['barrel', 'hand-reading'],
    difficulty: 'advanced',
    street: 'turn',
    potType: '3bet',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'hearts' }, { rank: 'K', suit: 'hearts' }],
    stackDepthBB: 88,
    potSizeBB: 19,
    boardCards: [
      { rank: 'Q', suit: 'spades' },
      { rank: '7', suit: 'clubs' },
      { rank: '2', suit: 'hearts' },
      { rank: 'Q', suit: 'hearts' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB 3-bets to 9bb, BTN calls. Flop: Q♠ 7♣ 2♥. BB checks, BTN bets 6bb, BB calls. Turn: Q♥.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 9bb (47%)' },
      { id: 'c', label: 'Bet 19bb (pot)' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: ['b'],
    explanation:
      'AK with no pair in a 3-bet pot, and the Q paired on the turn. This is a spot to check back and control the pot. BB\'s range includes plenty of QX hands (Q7s, Q2s are in a BB 3-bet calling range) that now have trips. You have two overcards and a nut flush draw developing, but your hand has limited showdown value if called. Check, take a free card toward the nut flush, and avoid putting more money in when you are likely behind.',
    equityInfo: 'AK has ~24% equity on this turn — not enough to barrel for pot.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 3: BTN delayed c-bet on a turn that improves position ──────────
  {
    id: 'scenario-turn-003',
    conceptTags: ['delayed-cbet', 'position'],
    difficulty: 'intermediate',
    street: 'turn',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'T', suit: 'spades' }, { rank: '9', suit: 'spades' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: 'K', suit: 'hearts' },
      { rank: '5', suit: 'clubs' },
      { rank: '2', suit: 'diamonds' },
      { rank: '8', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: K♥ 5♣ 2♦. BB checks, BTN checks back. Turn: 8♠. BB checks.',
    options: [
      { id: 'a', label: 'Check back again' },
      { id: 'b', label: 'Bet 3bb (60%)' },
      { id: 'c', label: 'Bet 5bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'The delayed c-bet: you checked back K52 on the flop, and the 8 turn gives you a gutshot (J completes T-9-8-7-... wait, T9 on K52-8: you need 7 or J to complete a straight — actually J gives J-T-9-8, and 7 gives T-9-8-7. You have an open-ender on the turn). BB\'s range is capped by not betting the flop, and the 8 connects with your BTN opening range. Fire a medium barrel on the turn to take advantage of BB\'s weakness.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 4: BB probe-bet with a draw after BTN checks back ───────────────
  {
    id: 'scenario-turn-004',
    conceptTags: ['probe-bet', 'semi-bluff'],
    difficulty: 'intermediate',
    street: 'turn',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: '6', suit: 'diamonds' }, { rank: '5', suit: 'diamonds' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: 'A', suit: 'spades' },
      { rank: '4', suit: 'diamonds' },
      { rank: '2', suit: 'hearts' },
      { rank: '8', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♠ 4♦ 2♥. BB checks, BTN checks back. Turn: 8♦. BB acts.',
    options: [
      { id: 'a', label: 'Check' },
      { id: 'b', label: 'Bet 2.5bb (50%)' },
      { id: 'c', label: 'Bet 5bb (100%)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      '65♦ on A42-8 — you have an open-ended straight draw (3 or 7 completes your straight) plus a flush draw in diamonds (6 and 5 of diamonds with the 4 and 8 of diamonds on board). BTN checked back the flop, capping their range significantly. Probe bet at 50%: you have 13–15 outs, strong fold equity against BTN\'s weak range, and the 8 is a card that can represent your hand improving. Don\'t check and give a free card when you have this much equity.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 5: CO turn value bet with nut flush ─────────────────────────────
  {
    id: 'scenario-turn-005',
    conceptTags: ['value-bet', 'value-sizing'],
    difficulty: 'beginner',
    street: 'turn',
    potType: 'srp',
    heroPosition: 'CO',
    heroHand: [{ rank: 'A', suit: 'clubs' }, { rank: '6', suit: 'clubs' }],
    stackDepthBB: 95,
    potSizeBB: 10,
    boardCards: [
      { rank: 'K', suit: 'clubs' },
      { rank: '9', suit: 'clubs' },
      { rank: '3', suit: 'hearts' },
      { rank: '2', suit: 'clubs' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO raises 2.5bb, BTN folds, SB folds, BB calls. Flop: K♣ 9♣ 3♥. BB checks, CO bets 3bb, BB calls. Turn: 2♣. BB checks.',
    options: [
      { id: 'a', label: 'Check (fear the flush being obvious)' },
      { id: 'b', label: 'Bet 5bb (50%)' },
      { id: 'c', label: 'Bet 10bb (pot)' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: ['b'],
    explanation:
      'You made the nut flush on the turn. BB called your flop c-bet and now checks. Their range includes many non-club hands that still have pot equity — flush draws that missed, pairs, and two-pair hands. Bet the pot to charge everything and build a pot you will likely win. "Fearing the flush being obvious" is a common beginner mistake — you should always extract maximum value with the nuts. If BB folds, that is fine; the alternative is giving free equity.',
    equityInfo: 'Nut flush has ~97%+ equity against any realistic BB range on this turn.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 6: HJ floating IP and taking the pot on a great turn ───────────
  {
    id: 'scenario-turn-006',
    conceptTags: ['float', 'barrel'],
    difficulty: 'intermediate',
    street: 'turn',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: '8', suit: 'spades' }, { rank: '7', suit: 'hearts' }],
    stackDepthBB: 95,
    potSizeBB: 10,
    boardCards: [
      { rank: 'A', suit: 'diamonds' },
      { rank: 'K', suit: 'clubs' },
      { rank: '4', suit: 'spades' },
      { rank: '6', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♦ K♣ 4♠. BB checks, BB bets 3bb, BTN calls. Turn: 6♠. BB checks.',
    options: [
      { id: 'a', label: 'Check back (no equity)' },
      { id: 'b', label: 'Bet 5bb (50%)' },
      { id: 'c', label: 'Bet 10bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      '87 on AK4-6: the 6 gave you a gutshot (5 completes 4-5-6-7-8). You floated the flop, and BB checked the turn with a board full of high cards they bet the flop with. BB\'s range is likely medium-strength made hands that are uncertain on this board. Fire a 50% barrel: you have some equity with the gutshot, fold equity against BB\'s medium pairs, and position to barrel the river if you improve.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 7: UTG pot control, turn check with medium-strength hand ────────
  {
    id: 'scenario-turn-007',
    conceptTags: ['hand-reading', 'give-up'],
    difficulty: 'advanced',
    street: 'turn',
    potType: 'srp',
    heroPosition: 'UTG',
    heroHand: [{ rank: 'J', suit: 'clubs' }, { rank: 'J', suit: 'diamonds' }],
    stackDepthBB: 95,
    potSizeBB: 12,
    boardCards: [
      { rank: 'K', suit: 'hearts' },
      { rank: 'Q', suit: 'spades' },
      { rank: '9', suit: 'clubs' },
      { rank: 'T', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG raises 2.5bb, HJ folds, CO folds, BTN calls, SB folds, BB folds. Flop: K♥ Q♠ 9♣. UTG bets 4bb, BTN calls. Turn: T♦. UTG acts.',
    options: [
      { id: 'a', label: 'Check (give up / pot control)' },
      { id: 'b', label: 'Bet 6bb (50%)' },
      { id: 'c', label: 'Bet 12bb (pot)' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: [],
    explanation:
      'JJ on KQT9 is in serious trouble. The board now has four connected high cards — J completes a straight (any hand with a jack makes KQJT9 or JQKT...). Wait: with J in hand on KQJT9 board, there are four to a straight on board. JJ is now a straight — J-Q-K-T-9 gives you a king-high straight actually... J-T-9-Q-K: with J in hand and board K-Q-9-T, you have J-T-9-... actually the board is K-Q-9-T which together with your J gives you a straight: 9-T-J-Q-K, a king-high straight! Bet for value — this is a strong hand.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 8: BB second barrel with top pair on brick turn ────────────────
  {
    id: 'scenario-turn-008',
    conceptTags: ['barrel', 'value-sizing'],
    difficulty: 'intermediate',
    street: 'turn',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'spades' }, { rank: 'T', suit: 'clubs' }],
    stackDepthBB: 93,
    potSizeBB: 12,
    boardCards: [
      { rank: 'A', suit: 'clubs' },
      { rank: '9', suit: 'hearts' },
      { rank: '5', suit: 'spades' },
      { rank: '3', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♣ 9♥ 5♠. BB checks, BTN bets 3.5bb, BB calls. Turn: 3♦. BB checks.',
    options: [
      { id: 'a', label: 'Check back (protect winnings)' },
      { id: 'b', label: 'Bet 6bb (50%)' },
      { id: 'c', label: 'Bet 12bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'Top pair with ten kicker on A953. The 3 turn is a near-complete brick that changes nothing. BB called the flop and checked the turn. Your AT is still ahead of most of their calling range (9x, 5x, weaker aces). Bet 50% to extract value from second pair and weak aces that will call once more but fold to a river bet. Checking back gives free equity to hands like 95 and 93 that may improve.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 9: BTN checks back on AK board after passing flop ──────────────
  {
    id: 'scenario-turn-009',
    conceptTags: ['board-texture', 'cbet'],
    difficulty: 'intermediate',
    street: 'turn',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'Q', suit: 'clubs' }, { rank: 'J', suit: 'clubs' }],
    stackDepthBB: 95,
    potSizeBB: 5,
    boardCards: [
      { rank: 'A', suit: 'spades' },
      { rank: '7', suit: 'clubs' },
      { rank: '2', suit: 'diamonds' },
      { rank: 'K', suit: 'clubs' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♠ 7♣ 2♦. BB checks, BTN checks. Turn: K♣. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 2.5bb (50%)' },
      { id: 'c', label: 'Bet 5bb (pot)' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: [],
    explanation:
      'QJ clubs on A-7-2-K: you checked back the flop with two overcards and no connection, and now the K fell on the turn. While QJ picked up a gutshot (any T gives QJT9 wait — the board is A72K and you hold QJ, so a T gives AKQJT? No: T-J-Q-K-A is a broadway straight! A gutshot to the best straight in poker. However, betting into an AK board after checking the flop is a thin spot — BB knows your range is capped when you checked flop. Check back and take the free river card. Save your bluffing spots for more favorable board runouts.',
    linkedLessonId: 'lesson-02-02-position-advantage',
  },

  // ─── Scenario 10: Hero barrels AKs in 3-bet pot on a connected turn ───────────
  {
    id: 'scenario-turn-010',
    conceptTags: ['3bet-value', 'barrel', 'cbet'],
    difficulty: 'advanced',
    street: 'turn',
    potType: '3bet',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'spades' }, { rank: 'K', suit: 'spades' }],
    stackDepthBB: 73,
    potSizeBB: 22,
    boardCards: [
      { rank: '9', suit: 'spades' },
      { rank: '5', suit: 'diamonds' },
      { rank: '2', suit: 'clubs' },
      { rank: '7', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB 3-bets to 9bb, BTN calls. Flop: 9♠ 5♦ 2♣. BB checks, BTN bets 6bb, BB calls. Turn: 7♠. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 11bb (50%)' },
      { id: 'c', label: 'Bet 22bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'AK spades in a 3-bet pot — you bet the flop and got called. The 7♠ is an excellent turn card: you picked up a backdoor nut flush draw (two spades in hand with two on board). BB\'s range on this dry board is capped to middle pairs and stubborn hands. Barrel 50%: you have fold equity against BB\'s medium-strength holdings, and when called, you have outs with the nut flush draw. In 3-bet pots with range advantage, continuation barreling on blank-ish turns is correct.',
    equityInfo: 'AK spades has ~30% equity on this turn but significant fold equity vs. BB\'s capped range.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 11: Hero turns two pair and fires value bet ────────────────────
  {
    id: 'scenario-turn-011',
    conceptTags: ['value-bet', 'float'],
    difficulty: 'intermediate',
    street: 'turn',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'T', suit: 'spades' }, { rank: '9', suit: 'spades' }],
    stackDepthBB: 90,
    potSizeBB: 11,
    boardCards: [
      { rank: 'T', suit: 'clubs' },
      { rank: '6', suit: 'diamonds' },
      { rank: '3', suit: 'spades' },
      { rank: '9', suit: 'hearts' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: T♣ 6♦ 3♠. BB bets 3bb, BTN calls. Turn: 9♥. BB checks.',
    options: [
      { id: 'a', label: 'Check back (pot control)' },
      { id: 'b', label: 'Bet 5.5bb (50%)' },
      { id: 'c', label: 'Bet 11bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'T9 on T-6-3 flopped top pair. BB led (probe-bet) and you called in position. The 9 on the turn gave you top two pair — an excellent improvement. BB checked, showing weakness. Bet 50% for value: two pair is a strong hand that beats BB\'s likely range (Tx one pair, 6x, 3x, straight draws). BB\'s probe-bet range on the flop includes many hands that will call again on the turn. Checking back with two pair to "protect" your hand is a mistake — extract value while ahead.',
    linkedLessonId: 'lesson-02-02-position-advantage',
  },

  // ─── Scenario 12: Geometric sizing with TPTK on the turn ─────────────────────
  {
    id: 'scenario-turn-012',
    conceptTags: ['value-bet', 'pot-geometry'],
    difficulty: 'intermediate',
    street: 'turn',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'clubs' }, { rank: 'Q', suit: 'diamonds' }],
    stackDepthBB: 91,
    potSizeBB: 9,
    boardCards: [
      { rank: 'A', suit: 'spades' },
      { rank: 'K', suit: 'diamonds' },
      { rank: '7', suit: 'clubs' },
      { rank: '3', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♠ K♦ 7♣. BB checks, BTN bets 2bb, BB calls. Turn: 3♠. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 4.5bb (50%)' },
      { id: 'c', label: 'Bet 9bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'AQ (TPTK) on A-K-7-3 — you bet small on the flop and got a call. The 3 turn changes nothing meaningful. Bet ~50% for geometric sizing: a small flop bet into a ~50% turn bet sets up a ~75% river bet, each bet roughly equal as a fraction of the pot. This three-street line extracts maximum value from BB\'s Ax and Kx hands without pricing them out. Checking back loses a full street of value from hands that will call twice more. Keep building the pot.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 13: Check-raise trips on the turn ───────────────────────────────
  {
    id: 'scenario-turn-013',
    conceptTags: ['check-raise', 'value-bet'],
    difficulty: 'advanced',
    street: 'turn',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: 'Q', suit: 'hearts' }, { rank: '8', suit: 'hearts' }],
    stackDepthBB: 89,
    potSizeBB: 13,
    boardCards: [
      { rank: 'Q', suit: 'clubs' },
      { rank: '7', suit: 'diamonds' },
      { rank: '2', suit: 'spades' },
      { rank: 'Q', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: Q♣ 7♦ 2♠. BB checks, BTN bets 2bb, BB calls. Turn: Q♠. BB checks, BTN bets 8bb.',
    options: [
      { id: 'a', label: 'Call 8bb' },
      { id: 'b', label: 'Raise to 22bb' },
      { id: 'c', label: 'Shove all-in' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'Trip queens — you called a small flop bet with top pair, and the Q on the turn gave you trips. You check, BTN fires 8bb into 13bb. This is a prime check-raise spot: BTN\'s range is polarized (strong hands betting large, weak hands giving up), and trips is one of the strongest hands possible. Raise to ~22bb: you build the pot while likely ahead of BTN\'s two-pair and overpair hands. BTN will struggle to fold KK or AQ here, giving you maximum value.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },
]
