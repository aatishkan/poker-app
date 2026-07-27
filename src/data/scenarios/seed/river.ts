import type { ScenarioCard } from '../../../types'

export const riverScenarios: ScenarioCard[] = [
  // ─── Scenario 1: BTN thin river value bet ────────────────────────────────────
  {
    id: 'scenario-river-001',
    conceptTags: ['value-bet', 'value-sizing'],
    difficulty: 'beginner',
    street: 'river',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'spades' }, { rank: 'J', suit: 'spades' }],
    stackDepthBB: 90,
    potSizeBB: 19,
    boardCards: [
      { rank: 'A', suit: 'hearts' },
      { rank: 'J', suit: 'clubs' },
      { rank: '4', suit: 'diamonds' },
      { rank: '7', suit: 'spades' },
      { rank: '2', suit: 'hearts' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♥ J♣ 4♦. BB checks, BTN bets 3bb, BB calls. Turn: 7♠. BB checks, BTN bets 4bb, BB calls. River: 2♥. BB checks.',
    options: [
      { id: 'a', label: 'Check back — protect my pot' },
      { id: 'b', label: 'Bet 5bb (33%)' },
      { id: 'c', label: 'Bet 14bb (75%)' },
      { id: 'd', label: 'Bet all-in (90bb)' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: ['d'],
    explanation:
      'Two pair (aces and jacks) on a runout of A-J-4-7-2 — all bricks. BB has called flop and turn, showing genuine strength. A 75% bet on the river is optimal — you beat every hand BB could reasonably have called twice with, and they will call with one pair (AX, Jx) often enough to make a big bet profitable. Checking is a significant mistake that throws away EV. All-in is reasonable given your hand\'s strength.',
    equityInfo: 'AJ two pair has ~91% equity vs. a range that calls flop and turn on AJ4-7-2.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 2: BB bluff-catch with second pair vs river bet ────────────────
  {
    id: 'scenario-river-002',
    conceptTags: ['bluff-catch', 'mdf'],
    difficulty: 'intermediate',
    street: 'river',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: 'A', suit: 'clubs' }, { rank: '4', suit: 'clubs' }],
    stackDepthBB: 88,
    potSizeBB: 14,
    boardCards: [
      { rank: 'K', suit: 'hearts' },
      { rank: '4', suit: 'spades' },
      { rank: '2', suit: 'diamonds' },
      { rank: '9', suit: 'clubs' },
      { rank: '5', suit: 'hearts' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: K♥ 4♠ 2♦. BB checks, BTN bets 3.5bb, BB calls. Turn: 9♣. BB checks, BTN checks back. River: 5♥. BB checks, BTN bets 11bb.',
    options: [
      { id: 'a', label: 'Fold — you only have second pair' },
      { id: 'b', label: 'Call 11bb' },
      { id: 'c', label: 'Raise all-in' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'A4 with second pair on K-4-2-9-5. BTN checked back the turn, capping their range — they don\'t have a monster. Now they bet river with a range that includes many bluffs. MDF (minimum defense frequency) says you need to call roughly 45% of the time vs. a 79% pot bet. A4 is a bluff catcher that beats BTN\'s bluffs (missed draws, floats) and only loses to KX. Given BTN\'s turn check, this is a profitable call.',
    equityInfo: 'You need ~44% of BTN\'s river range to be bluffs to break even on the call.',
    linkedLessonId: 'lesson-02-04-bb-defense',
  },

  // ─── Scenario 3: BTN overbet bluff on rivered flush blocker ──────────────────
  {
    id: 'scenario-river-003',
    conceptTags: ['overbet', 'bluff-ratio'],
    difficulty: 'advanced',
    street: 'river',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'hearts' }, { rank: '2', suit: 'hearts' }],
    stackDepthBB: 85,
    potSizeBB: 20,
    boardCards: [
      { rank: 'K', suit: 'hearts' },
      { rank: '9', suit: 'hearts' },
      { rank: '4', suit: 'spades' },
      { rank: '7', suit: 'diamonds' },
      { rank: '8', suit: 'hearts' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: K♥ 9♥ 4♠. BB checks, BTN bets 3.5bb, BB calls. Turn: 7♦. BB checks, BTN bets 8bb, BB calls. River: 8♥. BB checks.',
    options: [
      { id: 'a', label: 'Check back (missed flush draw)' },
      { id: 'b', label: 'Bet 10bb (50%)' },
      { id: 'c', label: 'Bet 25bb (125% overbet)' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: [],
    explanation:
      'A2♥ missed the flush (you needed two more hearts but you only have one — the A of hearts) — actually you hold the ace of hearts with K♥-9♥-8♥ on board: three of a kind in hearts, you have the ace blocker, and there are three hearts on board, meaning anyone with two hearts has a flush. You hold the ace of hearts, blocking the nut flush. Overbet bluff here: most of BB\'s range consists of medium made hands (pair, two pair) that cannot call a large bet. The ace blocker makes their nut flush impossible. Overbet bluffs work best with blockers to the strongest hands.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 4: CO raise all-in with a set on river ─────────────────────────
  {
    id: 'scenario-river-004',
    conceptTags: ['value-bet', 'overbet'],
    difficulty: 'advanced',
    street: 'river',
    potType: '3bet',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'clubs' }, { rank: 'A', suit: 'diamonds' }],
    stackDepthBB: 80,
    potSizeBB: 22,
    boardCards: [
      { rank: 'A', suit: 'spades' },
      { rank: '5', suit: 'clubs' },
      { rank: '3', suit: 'hearts' },
      { rank: '8', suit: 'diamonds' },
      { rank: '2', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB 3-bets to 9bb, BTN calls. Flop: A♠ 5♣ 3♥. BB checks, BTN bets 7bb, BB calls. Turn: 8♦. BB checks, BTN checks back. River: 2♠. BB bets 11bb.',
    options: [
      { id: 'a', label: 'Call 11bb' },
      { id: 'b', label: 'Raise to 30bb' },
      { id: 'c', label: 'Raise all-in (~80bb effective)' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: ['b'],
    explanation:
      'Top set of aces (trip aces) on A-5-3-8-2. BB leads river with a medium bet — they likely have a strong made hand like a set of fives, a straight (A-2-3-4-5 wheel if they have 4), or two pair. But you have the best possible trips. Raise all-in: you beat everything except 44 (wheel straight A2345). With the nuts-near-nuts, extract every chip. The board may look scary for straights, but you hold an ace which is part of any A-high straight.',
    equityInfo: 'Trip aces has ~97% equity vs. any realistic BB river-leading range.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 5: HJ facing river check-raise with top pair ───────────────────
  {
    id: 'scenario-river-005',
    conceptTags: ['hand-reading', 'bluff-catch'],
    difficulty: 'advanced',
    street: 'river',
    potType: 'srp',
    heroPosition: 'HJ',
    heroHand: [{ rank: 'Q', suit: 'spades' }, { rank: 'J', suit: 'diamonds' }],
    stackDepthBB: 88,
    potSizeBB: 24,
    boardCards: [
      { rank: 'Q', suit: 'diamonds' },
      { rank: '8', suit: 'clubs' },
      { rank: '3', suit: 'hearts' },
      { rank: '2', suit: 'spades' },
      { rank: '7', suit: 'hearts' },
    ],
    actionHistory:
      'UTG folds, HJ raises 2.5bb, CO folds, BTN folds, SB folds, BB calls. Flop: Q♦ 8♣ 3♥. BB checks, HJ bets 3bb, BB calls. Turn: 2♠. BB checks, HJ bets 6bb, BB calls. River: 7♥. HJ bets 8bb, BB check-raises to 22bb.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 14bb more' },
      { id: 'c', label: 'Shove all-in' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: [],
    explanation:
      'QJ with top pair on Q-8-3-2-7 facing a river check-raise after calling three streets. This is a fold. BB called flop, turn, AND the first river bet, then check-raised. On a relatively dry board, this river check-raise represents an extremely strong range — sets (33, 88, QQ), two pair that improved (Q2, Q7, Q3, 87, 73, 72), or a slowplayed monster. QJ only beats bluffs, but the frequency of bluffs in a check-raise after calling three streets is very low.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 6: SB river block-bet to control pot ───────────────────────────
  {
    id: 'scenario-river-006',
    conceptTags: ['block-bet', 'value-sizing'],
    difficulty: 'intermediate',
    street: 'river',
    potType: 'srp',
    heroPosition: 'SB',
    heroHand: [{ rank: 'K', suit: 'hearts' }, { rank: 'J', suit: 'spades' }],
    stackDepthBB: 90,
    potSizeBB: 16,
    boardCards: [
      { rank: 'K', suit: 'clubs' },
      { rank: '9', suit: 'diamonds' },
      { rank: '4', suit: 'hearts' },
      { rank: '2', suit: 'spades' },
      { rank: 'T', suit: 'clubs' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB calls, BB folds. Flop: K♣ 9♦ 4♥. SB checks, BTN bets 3bb, SB calls. Turn: 2♠. SB checks, BTN checks back. River: T♣. SB acts.',
    options: [
      { id: 'a', label: 'Check (give BTN a chance to bluff)' },
      { id: 'b', label: 'Bet small (4bb, 25%)' },
      { id: 'c', label: 'Bet big (12bb, 75%)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['a'],
    explanation:
      'KJ with top pair, jack kicker, out of position against BTN who checked back the turn. BTN\'s range is capped — no strong made hands would check back the turn after betting the flop. A small block-bet (also called a lead) of 25% extracts thin value from BTN\'s pairs, prevents BTN from checking back and seeing a free showdown, and controls the pot. Large bets out of position risk getting raised by a hand that beats you (AK, two pair).',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 7: CO river fold to all-in with second-best flush ──────────────
  {
    id: 'scenario-river-007',
    conceptTags: ['hand-reading', 'pot-odds'],
    difficulty: 'advanced',
    street: 'river',
    potType: '3bet',
    heroPosition: 'CO',
    heroHand: [{ rank: 'K', suit: 'spades' }, { rank: 'J', suit: 'spades' }],
    stackDepthBB: 75,
    potSizeBB: 30,
    boardCards: [
      { rank: 'A', suit: 'spades' },
      { rank: '9', suit: 'spades' },
      { rank: '4', suit: 'clubs' },
      { rank: '6', suit: 'spades' },
      { rank: '2', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO raises 2.5bb, BTN folds, SB 3-bets to 9bb, BB folds, CO calls. Flop: A♠ 9♠ 4♣. SB bets 7bb, CO calls. Turn: 6♠. SB checks, CO checks. River: 2♠. SB bets 30bb.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 30bb' },
      { id: 'c', label: 'Raise all-in' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: [],
    explanation:
      'KJ spades (second-nut flush) on A-9-4-6-2 all spades. Four spades on board plus the ace — anyone with the ace of spades has the nut flush. SB led a pot-sized bet on the river. In a 3-bet pot, SB 3-bet preflop and continued betting. SB\'s range is very heavily weighted toward the ace of spades (which they held back) or a full house. A king-high flush is the second nut flush but gets crushed by AX spades. Fold in this spot.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 8: BB facing river bet with nut-flush draw missed ───────────────
  {
    id: 'scenario-river-008',
    conceptTags: ['bluff-catch', 'mdf', 'pot-odds'],
    difficulty: 'intermediate',
    street: 'river',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: '7', suit: 'hearts' }, { rank: '6', suit: 'hearts' }],
    stackDepthBB: 85,
    potSizeBB: 18,
    boardCards: [
      { rank: 'A', suit: 'diamonds' },
      { rank: 'J', suit: 'hearts' },
      { rank: '8', suit: 'clubs' },
      { rank: '9', suit: 'hearts' },
      { rank: '3', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♦ J♥ 8♣. BB checks, BTN bets 3bb, BB calls. Turn: 9♥. BB checks, BTN bets 6bb, BB calls. River: 3♠. BB checks, BTN bets 14bb.',
    options: [
      { id: 'a', label: 'Fold — missed my draw' },
      { id: 'b', label: 'Call 14bb' },
      { id: 'c', label: 'Check-raise all-in' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: [],
    explanation:
      '76♥ on A-J-8-9-3 — you had an open-ended straight draw (5 or T) and a backdoor flush draw, but the river 3 missed everything. You have 7-high with no pair. BTN bet flop, turn, AND river. This is not a bluff-catch situation — BTN\'s triple barrel range on a relatively dry board is heavily weighted toward value hands (AX, JX, two pair, sets). Fold and preserve your stack. Without any pair or draw that improved, calling off chips here is losing money.',
    linkedLessonId: 'lesson-02-04-bb-defense',
  },

  // ─── Scenario 9: BTN overbets nut full house on the river ────────────────────
  {
    id: 'scenario-river-009',
    conceptTags: ['overbet', 'value-bet'],
    difficulty: 'advanced',
    street: 'river',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'diamonds' }, { rank: 'A', suit: 'clubs' }],
    stackDepthBB: 60,
    potSizeBB: 25,
    boardCards: [
      { rank: 'A', suit: 'spades' },
      { rank: 'K', suit: 'diamonds' },
      { rank: '7', suit: 'clubs' },
      { rank: '3', suit: 'spades' },
      { rank: '2', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♠ K♦ 7♣. BB checks, BTN bets 4bb, BB calls. Turn: 3♠. BB checks, BTN bets 8bb, BB calls. River: 2♦. BB checks.',
    options: [
      { id: 'a', label: 'Bet 8bb (33%)' },
      { id: 'b', label: 'Bet 16bb (65%)' },
      { id: 'c', label: 'Bet 35bb (overbet, ~140%)' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: ['b'],
    explanation:
      'Trip aces on A-K-7-3-2 — you have the nuts (top set with the board bricking out). BB called flop and turn, showing genuine strength — they likely have AK (two pair), KK (set), or a strong king. Against this range, you should overbet the river. BB\'s strong hands will call large bets, and an overbet extracts far more value than a standard sizing. Your hand is the best possible hand on this board; get maximum value from hands that cannot fold.',
    equityInfo: 'Trip aces on this board has ~99% equity vs. BB\'s calling range.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 10: Hero checks back missed straight after turn check ───────────
  {
    id: 'scenario-river-010',
    conceptTags: ['bluff-ratio', 'value-bet'],
    difficulty: 'advanced',
    street: 'river',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'clubs' }, { rank: 'T', suit: 'clubs' }],
    stackDepthBB: 68,
    potSizeBB: 18,
    boardCards: [
      { rank: 'K', suit: 'hearts' },
      { rank: 'Q', suit: 'diamonds' },
      { rank: 'J', suit: 'clubs' },
      { rank: '2', suit: 'spades' },
      { rank: '5', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: K♥ Q♦ J♣. BB checks, BTN bets 4bb, BB calls. Turn: 2♠. BB checks, BTN checks. River: 5♦. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 6bb (33%)' },
      { id: 'c', label: 'Bet 14bb (75%)' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: ['b'],
    explanation:
      'AT clubs with a missed straight (you needed any J on flop to have AKQJT, but you had the draw and it missed on turn and river). You bet the flop but checked back the turn — this caps your range significantly. A river bluff after checking the turn is a common leak: BB knows your range is weak when you checked back, so they will look you up more often. AT also has some showdown value vs. pure air. Check back and take the free showdown.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 11: CO river value bet with top set on connected board ──────────
  {
    id: 'scenario-river-011',
    conceptTags: ['value-bet', 'pot-geometry'],
    difficulty: 'intermediate',
    street: 'river',
    potType: 'srp',
    heroPosition: 'CO',
    heroHand: [{ rank: 'J', suit: 'clubs' }, { rank: 'J', suit: 'hearts' }],
    stackDepthBB: 45,
    potSizeBB: 20,
    boardCards: [
      { rank: 'J', suit: 'spades' },
      { rank: 'T', suit: 'diamonds' },
      { rank: '6', suit: 'clubs' },
      { rank: '9', suit: 'spades' },
      { rank: '3', suit: 'hearts' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO raises 2.5bb, BTN calls, SB folds, BB folds. Flop: J♠ T♦ 6♣. CO bets 4bb, BTN calls. Turn: 9♠. CO bets 8bb, BTN calls. River: 3♥. BTN checks.',
    options: [
      { id: 'a', label: 'Check back (board is scary)' },
      { id: 'b', label: 'Bet 10bb (50%)' },
      { id: 'c', label: 'Bet 20bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'Top set of jacks on J-T-6-9-3. The board is connected (straight draws were live), but the 3 river is a safe card. BTN called flop and turn — their range includes pairs, two pair, and possibly a straight (Q8, 87, K9, 78). You have top set, which beats all two-pair combinations and most of BTN\'s range. Bet 50% for value: if BTN has a straight, they will raise, and you can reassess. Many of BTN\'s hands (TX, pair+draw) will call a medium bet.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 12: BB folds second pair facing a triple barrel ─────────────────
  {
    id: 'scenario-river-012',
    conceptTags: ['mdf', 'bluff-catch'],
    difficulty: 'advanced',
    street: 'river',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: '8', suit: 'diamonds' }, { rank: '7', suit: 'diamonds' }],
    stackDepthBB: 68,
    potSizeBB: 30,
    boardCards: [
      { rank: '8', suit: 'clubs' },
      { rank: '6', suit: 'diamonds' },
      { rank: '4', suit: 'spades' },
      { rank: 'Q', suit: 'hearts' },
      { rank: 'J', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: 8♣ 6♦ 4♠. BB checks, BTN bets 3bb, BB calls. Turn: Q♥. BB checks, BTN bets 7bb, BB calls. River: J♠. BB checks, BTN bets 15bb.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 15bb' },
      { id: 'c', label: 'Check-raise all-in' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: [],
    explanation:
      '87 (second pair) facing a three-barrel on 8-6-4-Q-J. BTN bet three streets with sizing that escalated each time. Second pair with a missed straight draw is a difficult spot: the Q and J are both overcards that improve BTN\'s value range (QJ, QQ, JJ, KT for the straight). While you need to defend some hands vs. triple barrels (MDF), 87 second pair is below the threshold here — too many of BTN\'s barrels are value. Fold and save your stack.',
    linkedLessonId: 'lesson-02-04-bb-defense',
  },

  // ─── Scenario 13: BB block-bets second pair on river after BTN checks turn ────
  {
    id: 'scenario-river-013',
    conceptTags: ['block-bet', 'value-bet'],
    difficulty: 'intermediate',
    street: 'river',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: 'J', suit: 'clubs' }, { rank: 'T', suit: 'spades' }],
    stackDepthBB: 75,
    potSizeBB: 12,
    boardCards: [
      { rank: 'A', suit: 'clubs' },
      { rank: 'J', suit: 'diamonds' },
      { rank: '5', suit: 'spades' },
      { rank: '9', suit: 'hearts' },
      { rank: '3', suit: 'clubs' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♣ J♦ 5♠. BB checks, BTN bets 3bb, BB calls. Turn: 9♥. BB checks, BTN checks. River: 3♣. Action on BB.',
    options: [
      { id: 'a', label: 'Check' },
      { id: 'b', label: 'Bet 3bb (25%) block bet' },
      { id: 'c', label: 'Bet 9bb (75%)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['a'],
    explanation:
      'JT with second pair (jacks) OOP. BTN bet the flop but checked back the turn — their range is capped. On the river, a small block-bet extracts thin value from BTN\'s weaker hands (medium pairs, gutshots that gave up) while controlling the pot. If you check, BTN might bet big with their stronger range, forcing you into a difficult decision. A small lead of 25% pot polarizes less and generates calls from worse pairs. Checking is also fine — this is a marginal spot with a capped villain.',
    linkedLessonId: 'lesson-02-04-bb-defense',
  },

  // ─── Scenario 14: BTN folds TPTK facing an OOP overbet on river ──────────────
  {
    id: 'scenario-river-014',
    conceptTags: ['overbet', 'mdf', 'bluff-catch'],
    difficulty: 'advanced',
    street: 'river',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'K', suit: 'clubs' }, { rank: 'Q', suit: 'diamonds' }],
    stackDepthBB: 52,
    potSizeBB: 22,
    boardCards: [
      { rank: 'K', suit: 'spades' },
      { rank: '7', suit: 'diamonds' },
      { rank: '2', suit: 'clubs' },
      { rank: '9', suit: 'spades' },
      { rank: '4', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: K♠ 7♦ 2♣. BB checks, BTN bets 3bb, BB calls. Turn: 9♠. BB checks, BTN bets 7bb, BB calls. River: 4♦. BB bets 35bb.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 35bb' },
      { id: 'c', label: 'Raise all-in' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: ['b'],
    explanation:
      'KQ (TPTK) facing a large overbet from BB out of position on the river. BB called two streets and now leads for 35bb into a 22bb pot (~160%). OOP overbets are a polarized play: BB\'s range here is sets (KK, 77, 22), two-pair (K9, K7, K2, 97, 92, 72), or pure bluffs. KQ beats only bluffs. While you can find a call if BB bluffs enough, most players undershoot their bluff frequency in this spot. Folding is the higher-EV default vs. an unknown opponent overbetting three streets in.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 15: CO bets thin river value with top pair weak kicker ──────────
  {
    id: 'scenario-river-015',
    conceptTags: ['value-bet', 'bluff-ratio'],
    difficulty: 'intermediate',
    street: 'river',
    potType: 'srp',
    heroPosition: 'CO',
    heroHand: [{ rank: 'Q', suit: 'clubs' }, { rank: 'J', suit: 'diamonds' }],
    stackDepthBB: 65,
    potSizeBB: 18,
    boardCards: [
      { rank: 'Q', suit: 'spades' },
      { rank: '8', suit: 'diamonds' },
      { rank: '3', suit: 'clubs' },
      { rank: 'K', suit: 'hearts' },
      { rank: '7', suit: 'diamonds' }],
    actionHistory:
      'UTG folds, HJ folds, CO raises 2.5bb, BTN folds, SB folds, BB calls. Flop: Q♠ 8♦ 3♣. BB checks, CO bets 4bb, BB calls. Turn: K♥. BB checks, CO checks. River: 7♦. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 9bb (50%)' },
      { id: 'c', label: 'Bet 18bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['a'],
    explanation:
      'QJ (top pair, jack kicker) on Q-8-3-K-7. You bet flop and checked back the turn — this caps your range somewhat, but you still have a decent hand. BB checked the river after checking the turn, suggesting weakness. A 50% bet extracts value from BB\'s 8x, 3x, weaker queens, and missed draws. Checking is fine if you\'re cautious, but top pair on a dry board against a range that checked multiple streets is a thin but profitable river bet. Pot-sizing is too large given your hand strength.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 16: BB raises for value with the wheel on the river ─────────────
  {
    id: 'scenario-river-016',
    conceptTags: ['value-bet', 'check-raise'],
    difficulty: 'intermediate',
    street: 'river',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: '5', suit: 'diamonds' }, { rank: '4', suit: 'diamonds' }],
    stackDepthBB: 70,
    potSizeBB: 32,
    boardCards: [
      { rank: 'A', suit: 'spades' },
      { rank: '7', suit: 'diamonds' },
      { rank: '3', suit: 'clubs' },
      { rank: '2', suit: 'diamonds' },
      { rank: '6', suit: 'hearts' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♠ 7♦ 3♣. BB checks, BTN bets 3bb, BB calls. Turn: 2♦. BB checks, BTN bets 7bb, BB calls. River: 6♥. BB checks, BTN bets 18bb.',
    options: [
      { id: 'a', label: 'Call 18bb' },
      { id: 'b', label: 'Raise to 45bb' },
      { id: 'c', label: 'Raise all-in' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      '54 on A-7-3-2-6: you have a straight — 2-3-4-5-6, a six-high straight. BTN fired three streets and now you check-raise for value. Your check-calling twice (flop and turn with a pair+draw or strong draw) now reveals a completed straight on the river. Raising to 45bb is the best play: it extracts maximum value from BTN\'s strong hands (two pair, sets) that have committed chips and will not believe you have a straight. Going all-in is also acceptable given your hand strength.',
    equityInfo: 'A 6-high straight has ~95%+ equity vs. BTN\'s three-barrel value range.',
    linkedLessonId: 'lesson-02-04-bb-defense',
  },
]
