import type { ScenarioCard } from '../../../types'

export const preflopScenarios: ScenarioCard[] = [
  // ─── Scenario 1: BTN open — medium ace ───────────────────────────────────────
  {
    id: 'scenario-pre-001',
    conceptTags: ['opening-ranges', 'position'],
    difficulty: 'beginner',
    street: 'preflop',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'diamonds' }, { rank: '7', suit: 'clubs' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO folds. Action on BTN.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Raise to 2.5bb' },
      { id: 'c', label: 'Limp (call 1bb)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'A7o is a clear BTN open. With only the blinds left to act and positional advantage postflop, the BTN should raise roughly 45–55% of hands. A7o is comfortably in that range — it has an ace blocker, decent equity when called, and position to navigate postflop. Limping surrenders the initiative and lets the blinds see a cheap flop against you.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 2: UTG trash hand ──────────────────────────────────────────────
  {
    id: 'scenario-pre-002',
    conceptTags: ['opening-ranges', 'position'],
    difficulty: 'beginner',
    street: 'preflop',
    potType: 'srp',
    heroPosition: 'UTG',
    heroHand: [{ rank: '7', suit: 'spades' }, { rank: '2', suit: 'hearts' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'Action on UTG.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Raise to 2.5bb' },
      { id: 'c', label: 'Limp (call 1bb)' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: [],
    explanation:
      '72o is the worst starting hand in poker and a clear fold from any position. From UTG, five players still act behind you, so your opening range should be only the top ~15–20% of hands. 72o is nowhere near that threshold — it has no straight potential, no flush potential, and rarely makes anything worth committing chips to.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 3: CO squeeze with suited ace ───────────────────────────────────
  {
    id: 'scenario-pre-003',
    conceptTags: ['squeeze', 'position'],
    difficulty: 'intermediate',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'CO',
    heroHand: [{ rank: 'A', suit: 'clubs' }, { rank: '5', suit: 'clubs' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG raises 2.5bb, HJ calls 2.5bb. Action on CO.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 2.5bb' },
      { id: 'c', label: 'Squeeze to 11bb' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: ['a'],
    explanation:
      'A5s is a premium squeeze candidate here. The ace is a blocker to AA and AK, reducing the chances UTG opened with those hands. Squeezing forces HJ — the cold caller — to either call a raise out of position or fold a hand they\'ve already invested in. Cold calling from CO is weak: you end up in a multiway pot facing two opponents, out of position relative to your investment.',
    equityInfo: 'A5s has ~35% raw equity vs. a tight UTG range, but fold equity from the squeeze makes this clearly profitable.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 4: BB 3-bet KK ─────────────────────────────────────────────────
  {
    id: 'scenario-pre-004',
    conceptTags: ['3bet-value', 'position'],
    difficulty: 'beginner',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'BB',
    heroHand: [{ rank: 'K', suit: 'spades' }, { rank: 'K', suit: 'hearts' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises to 2.5bb, SB folds. Action on BB.',
    options: [
      { id: 'a', label: 'Call 2.5bb (flat)' },
      { id: 'b', label: '3-bet to 9bb' },
      { id: 'c', label: 'Fold' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'KK is the second-best starting hand and a mandatory 3-bet for value. You want to build the pot before the flop and isolate the BTN raiser. While you will be out of position postflop, the strength of KK more than compensates. Flatting sacrifices significant value — BTN can check back many flops and realize their equity cheaply. Build the pot now with a premium hand.',
    equityInfo: 'KK has ~69% equity vs. a BTN opening range and ~82% vs. hands that call a 3-bet.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 5: BB defense 86s ──────────────────────────────────────────────
  {
    id: 'scenario-pre-005',
    conceptTags: ['bb-defense', 'pot-odds'],
    difficulty: 'beginner',
    street: 'preflop',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: '8', suit: 'hearts' }, { rank: '6', suit: 'hearts' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises to 2.5bb, SB folds. Action on BB.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 1.5bb more' },
      { id: 'c', label: '3-bet to 10bb' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      '86s is a profitable BB defense against a BTN open. You are getting roughly 2.3:1 pot odds and only need about 30% equity, which 86s easily clears given its straight and flush potential. 3-betting is too aggressive with this hand — it performs much better in a heads-up pot where it can hit disguised straights and flushes than in a 3-bet pot where you must play a bloated pot out of position.',
    equityInfo: '86s has ~39% equity vs. a BTN opening range — comfortably above the calling threshold.',
    linkedLessonId: 'lesson-02-04-bb-defense',
  },

  // ─── Scenario 6: BTN facing BB 3-bet with AQo ────────────────────────────────
  {
    id: 'scenario-pre-006',
    conceptTags: ['facing-3bet', 'position'],
    difficulty: 'intermediate',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'hearts' }, { rank: 'Q', suit: 'diamonds' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB 3-bets to 9bb. Action on BTN.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 6.5bb more' },
      { id: 'c', label: '4-bet to 22bb' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'AQo facing a BB 3-bet is a classic mixed spot. Folding is too tight — AQo has about 47% equity vs. the BB\'s 3-betting range. Calling in position is the default: you keep the pot manageable and use your positional advantage postflop to navigate well. 4-betting is also reasonable since AQo has good blockers, but you need to be ready to fold to a 5-bet from BB\'s value hands.',
    equityInfo: 'AQo has ~47% equity vs. a balanced BB 3-bet range.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 7: SB AA vs BTN open ───────────────────────────────────────────
  {
    id: 'scenario-pre-007',
    conceptTags: ['3bet-value', 'limp-reraise'],
    difficulty: 'advanced',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'SB',
    heroHand: [{ rank: 'A', suit: 'spades' }, { rank: 'A', suit: 'clubs' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises to 2.5bb. Action on SB.',
    options: [
      { id: 'a', label: 'Call 2.5bb' },
      { id: 'b', label: '3-bet to 9bb' },
      { id: 'c', label: 'Limp-reraise: call 2.5bb, planning to reraise if BB raises' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'Direct 3-betting AA from the SB vs. a BTN open is the standard and correct line. You build the pot immediately against a wide opening range and don\'t risk BB collapsing to flat and killing the action. The limp-reraise is a clever alternative trap, but it only works if BB decides to squeeze — you cannot count on that. With the best hand in poker, build value directly.',
    equityInfo: 'AA has ~82% equity vs. a BTN calling range vs. a 3-bet.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 8: UTG open with JJ ────────────────────────────────────────────
  {
    id: 'scenario-pre-008',
    conceptTags: ['opening-ranges', 'position'],
    difficulty: 'beginner',
    street: 'preflop',
    potType: 'srp',
    heroPosition: 'UTG',
    heroHand: [{ rank: 'J', suit: 'clubs' }, { rank: 'J', suit: 'hearts' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'Action on UTG.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Raise to 2.5bb' },
      { id: 'c', label: 'Limp (call 1bb)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'JJ is a premium hand and a standard open-raise from any position. Even from UTG — the tightest position — JJ is comfortably in your opening range. The hand is strong enough to raise for value, build a pot, and play profitably even if called. Limping is incorrect; it weakens your range and gives everyone behind you a cheap look. Raise confidently.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 9: HJ open with KQs ────────────────────────────────────────────
  {
    id: 'scenario-pre-009',
    conceptTags: ['opening-ranges', 'position'],
    difficulty: 'beginner',
    street: 'preflop',
    potType: 'srp',
    heroPosition: 'HJ',
    heroHand: [{ rank: 'K', suit: 'diamonds' }, { rank: 'Q', suit: 'diamonds' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds. Action on HJ.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Raise to 2.5bb' },
      { id: 'c', label: 'Limp (call 1bb)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'KQs is a premium hand from the HJ — it belongs in every opening range at every position. The suited component improves straight and flush making potential, and the high-card strength gives you top-pair value on many boards. Raise to 2.5bb as the first person in. Limping is never correct with a hand this strong.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 10: CO open with 76s ───────────────────────────────────────────
  {
    id: 'scenario-pre-010',
    conceptTags: ['opening-ranges', 'position'],
    difficulty: 'beginner',
    street: 'preflop',
    potType: 'srp',
    heroPosition: 'CO',
    heroHand: [{ rank: '7', suit: 'hearts' }, { rank: '6', suit: 'hearts' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds. Action on CO.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Raise to 2.5bb' },
      { id: 'c', label: 'Limp (call 1bb)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      '76s from the CO is a standard open. With only two players behind (BTN and the blinds), you can profitably raise suited connectors because they have excellent playability — they make straights, flushes, and disguised two-pair combinations. The CO is a position where your range widens substantially from UTG\'s tight 15–20% to roughly 25–30%. 76s fits comfortably in that expanded range.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 11: BB facing BTN open with T2o ─────────────────────────────────
  {
    id: 'scenario-pre-011',
    conceptTags: ['bb-defense', 'pot-odds'],
    difficulty: 'beginner',
    street: 'preflop',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: 'T', suit: 'spades' }, { rank: '2', suit: 'clubs' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises to 2.5bb, SB folds. Action on BB.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 1.5bb more' },
      { id: 'c', label: '3-bet to 10bb' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: [],
    explanation:
      'T2o is too weak to defend from the BB against a BTN open, even with good pot odds. The problem is not just the equity — T2o makes few strong hands and is easily dominated. When you flop a ten, you often have a weak kicker. When you flop a 2, you have second pair. The hand has poor playability. Fold and wait for a better spot.',
    linkedLessonId: 'lesson-02-04-bb-defense',
  },

  // ─── Scenario 12: SB cold call or 3-bet with QJs ─────────────────────────────
  {
    id: 'scenario-pre-012',
    conceptTags: ['3bet-bluff', 'position'],
    difficulty: 'intermediate',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'SB',
    heroHand: [{ rank: 'Q', suit: 'spades' }, { rank: 'J', suit: 'spades' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises to 2.5bb. Action on SB.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 2.5bb' },
      { id: 'c', label: '3-bet to 9bb' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: [],
    explanation:
      'QJs from the SB facing a BTN open should 3-bet rather than call. Calling puts you in a heads-up pot out of position against the BTN for the entire postflop, which is a difficult spot to profit. 3-betting serves two purposes: it can win the pot preflop via fold equity, and when called, you have a hand with real equity that can make strong hands. Flatting from the SB is generally avoided in modern poker.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 13: BB vs CO open with A3s ─────────────────────────────────────
  {
    id: 'scenario-pre-013',
    conceptTags: ['bb-defense', '3bet-bluff'],
    difficulty: 'intermediate',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'BB',
    heroHand: [{ rank: 'A', suit: 'hearts' }, { rank: '3', suit: 'hearts' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO raises to 2.5bb, BTN folds, SB folds. Action on BB.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 1.5bb more' },
      { id: 'c', label: '3-bet to 9bb' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: ['b'],
    explanation:
      'A3s is a strong 3-bet bluff from the BB vs. a CO open. It has the ace blocker to reduce CO\'s premium hand combinations, making your 3-bet bluff more effective. As a suited ace, it also has good equity when called — you can flop flushes, nut-flush draws, and pairs with a decent kicker. Calling is also reasonable, but 3-betting has more EV due to fold equity from CO\'s wide opening range.',
    linkedLessonId: 'lesson-02-04-bb-defense',
  },

  // ─── Scenario 14: BTN 4-bet vs BB 3-bet with AKs ─────────────────────────────
  {
    id: 'scenario-pre-014',
    conceptTags: ['4bet-5bet', '3bet-value'],
    difficulty: 'advanced',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'clubs' }, { rank: 'K', suit: 'clubs' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB 3-bets to 9bb. Action on BTN.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 6.5bb more' },
      { id: 'c', label: '4-bet to 22bb' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: ['b'],
    explanation:
      'AKs is a 4-bet value hand against a BB 3-bet. With two blockers to AA and KK, you significantly reduce the combinations of hands that dominate you. AKs has about 47% equity vs. AA and 50%+ vs. QQ/JJ, meaning it is not crushed even if BB 5-bet shoves. Call is also valid if you prefer playing postflop in position, but 4-betting allows you to win the pot before the flop and polarize your range correctly.',
    equityInfo: 'AKs has ~47% vs. AA and ~56% vs. a calling range of QQ+/AK.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 15: CO cold call vs UTG open with TT ───────────────────────────
  {
    id: 'scenario-pre-015',
    conceptTags: ['cold-call', 'facing-3bet'],
    difficulty: 'intermediate',
    street: 'preflop',
    potType: 'srp',
    heroPosition: 'CO',
    heroHand: [{ rank: 'T', suit: 'diamonds' }, { rank: 'T', suit: 'clubs' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG raises 2.5bb, HJ folds. Action on CO.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 2.5bb' },
      { id: 'c', label: '3-bet to 9bb' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'TT is a cold call from the CO against a UTG open. Folding is clearly wrong. 3-betting is possible but TT is not a dominant hand against UTG\'s tight opening range (which contains QQ+, AK heavily), meaning you can get into a tough spot if UTG 4-bets. Calling keeps the pot manageable and lets you set-mine — if a ten flops, you can win a huge pot. Call and play a well-priced set-mining hand.',
    equityInfo: 'TT has ~52% equity vs. UTG\'s opening range but only ~20% vs. a UTG 4-bet range.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 16: BTN open with 32s ──────────────────────────────────────────
  {
    id: 'scenario-pre-016',
    conceptTags: ['opening-ranges', 'position'],
    difficulty: 'intermediate',
    street: 'preflop',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: '3', suit: 'clubs' }, { rank: '2', suit: 'clubs' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO folds. Action on BTN.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Raise to 2.5bb' },
      { id: 'c', label: 'Limp (call 1bb)' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: [],
    explanation:
      '32s is the bottom of suited connectors and a fold even from the BTN. While the BTN opens wide (~45–55%), 32s is below the threshold. It has very limited straight potential (only A2345) and when it flops a flush or straight, it is often the low end. The hand does not make enough money when it connects to justify the preflop investment. Fold and open something with better playability.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 17: CO faces BTN 3-bet with AQo ────────────────────────────────
  {
    id: 'scenario-pre-017',
    conceptTags: ['facing-3bet', 'position'],
    difficulty: 'intermediate',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'CO',
    heroHand: [{ rank: 'A', suit: 'hearts' }, { rank: 'Q', suit: 'clubs' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO raises 2.5bb, BTN 3-bets to 8bb, SB folds, BB folds. Action on CO.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 5.5bb more' },
      { id: 'c', label: '4-bet to 22bb' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'AQo is at the borderline of a 4-bet range against a BTN 3-bet. Folding is too tight — AQo has significant equity against BTN\'s 3-bet range. Calling is the best play: you are going out of position, but AQo has strong high-card value and can make top pair with a strong kicker frequently. 4-betting is thin because BTN\'s 3-bet range contains AK and AA/KK/QQ that dominate you; calling and playing a manageable pot is the higher-EV line.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 18: BTN faces BB squeeze with JJ ───────────────────────────────
  {
    id: 'scenario-pre-018',
    conceptTags: ['squeeze', 'facing-3bet'],
    difficulty: 'intermediate',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'J', suit: 'hearts' }, { rank: 'J', suit: 'diamonds' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB calls, BB 3-bets to 11bb. Action on BTN.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 8.5bb more' },
      { id: 'c', label: '4-bet to 28bb' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'JJ facing a BB squeeze (after SB cold-called) is a call. Folding is way too tight — JJ is a strong hand. The squeeze range from BB is polarized: it includes big pairs (AA, KK, QQ), AK, and some bluffs, but JJ has ~48% equity even against QQ and crushes the bluff portion of BB\'s range. 4-betting is thin since BB\'s 4-bet-calling range (AA, KK, maybe QQ) has JJ dominated. Calling puts you in position vs. both players — excellent for JJ.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 19: SB open with A8s ───────────────────────────────────────────
  {
    id: 'scenario-pre-019',
    conceptTags: ['opening-ranges', 'position'],
    difficulty: 'beginner',
    street: 'preflop',
    potType: 'srp',
    heroPosition: 'SB',
    heroHand: [{ rank: 'A', suit: 'clubs' }, { rank: '8', suit: 'clubs' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO folds, BTN folds. Action on SB.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Limp (call 0.5bb more)' },
      { id: 'c', label: 'Raise to 3bb' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: [],
    explanation:
      'A8s in the SB with everyone folded is a clear raise. Limping is a common mistake here — it invites BB to check behind and see a free flop, giving up all your fold equity. With A8 suited, you have a strong hand that makes nut flushes, top pair with decent kicker, and strong broadway draws. Raise to 3bb (slightly larger than BTN sizing because you will be out of position postflop). Playing A8s out of position requires initiative — take it.',
    linkedLessonId: 'lesson-02-01-positions',
  },

  // ─── Scenario 20: BB defends KQs in multiway pot ─────────────────────────────
  {
    id: 'scenario-pre-020',
    conceptTags: ['bb-defense', 'multiway'],
    difficulty: 'beginner',
    street: 'preflop',
    potType: 'multiway',
    heroPosition: 'BB',
    heroHand: [{ rank: 'K', suit: 'spades' }, { rank: 'Q', suit: 'spades' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO raises 2.5bb, BTN calls. Action on BB.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 1.5bb more' },
      { id: 'c', label: '3-bet to 12bb' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'KQs in the BB facing a CO open and BTN cold call is a comfortable call. You are getting excellent pot odds in the BB — you only need to call 1.5bb into a pot of 6bb, closing the action. KQs plays well multiway: it makes flushes, straights, and top pair with a strong kicker frequently. 3-betting is possible but puts a large amount in out of position vs. two players. Call and play a well-priced multiway pot with a strong suited broadway hand.',
    linkedLessonId: 'lesson-02-04-bb-defense',
  },

  // ─── Scenario 21: CO cold 3-bets KK vs UTG open ──────────────────────────────
  {
    id: 'scenario-pre-021',
    conceptTags: ['3bet-value', 'position'],
    difficulty: 'beginner',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'CO',
    heroHand: [{ rank: 'K', suit: 'hearts' }, { rank: 'K', suit: 'diamonds' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG raises 2.5bb, HJ folds. Action on CO.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 2.5bb' },
      { id: 'c', label: '3-bet to 9bb' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: [],
    explanation:
      'KK is a mandatory 3-bet from CO vs. a UTG open. Calling is a significant mistake — it invites the BTN and blinds to overcall cheap, building a multiway pot with a hand that plays best heads-up. 3-betting isolates UTG and builds the pot in a spot where you have the best hand the vast majority of the time. KK only loses preflop to AA, and even then, you should 3-bet and get it in. Never slowplay KK or AA preflop.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 22: BTN cold calls 87s vs CO open ──────────────────────────────
  {
    id: 'scenario-pre-022',
    conceptTags: ['cold-call', 'position'],
    difficulty: 'intermediate',
    street: 'preflop',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: '8', suit: 'clubs' }, { rank: '7', suit: 'clubs' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO raises 2.5bb. Action on BTN.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 2.5bb' },
      { id: 'c', label: '3-bet to 9bb' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      '87s is a cold call from the BTN vs. a CO open. Folding is too tight — suited connectors play extremely well in position with implied odds. 3-betting is too aggressive: 87s is not strong enough to 3-bet for value and is too good to 3-bet as a bluff (you give up too much equity when you get called and face a 4-bet). The BTN cold call is ideal: you have position for the rest of the hand, implied odds when you flop a draw or two-pair, and the hand plays well multiway if the blinds come in.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 23: BB 3-bet bluffs A2s vs BTN open ────────────────────────────
  {
    id: 'scenario-pre-023',
    conceptTags: ['3bet-bluff', 'bb-defense'],
    difficulty: 'advanced',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'BB',
    heroHand: [{ rank: 'A', suit: 'diamonds' }, { rank: '2', suit: 'diamonds' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds. Action on BB.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 1.5bb more' },
      { id: 'c', label: '3-bet to 9bb' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: ['b'],
    explanation:
      'A2s is a classic 3-bet bluff from the BB versus a BTN open. The ace is a blocker — it reduces the combinations of AA and AK in BTN\'s range, making your 3-bet more effective. As a suited ace, A2s also has real playability when called: it can flop nut-flush draws, pair the ace, and occasionally make straights. Against BTN\'s wide opening range (~45%), you have enough fold equity to make a 3-bet profitable. Calling is also fine if you prefer playing in position-neutral spots.',
    linkedLessonId: 'lesson-02-04-bb-defense',
  },

  // ─── Scenario 24: HJ calls 3-bet with TT ─────────────────────────────────────
  {
    id: 'scenario-pre-024',
    conceptTags: ['facing-3bet', 'cold-call'],
    difficulty: 'intermediate',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'HJ',
    heroHand: [{ rank: 'T', suit: 'hearts' }, { rank: 'T', suit: 'spades' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ raises 2.5bb, CO 3-bets to 8bb, BTN folds, SB folds, BB folds. Action on HJ.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 5.5bb more' },
      { id: 'c', label: '4-bet to 22bb' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'TT facing a CO 3-bet after opening from HJ is a call. Folding is too tight — TT has ~55% equity vs. CO\'s 3-bet range. 4-betting is thin from out of position: CO\'s 4-bet-calling range (JJ+, AK) has TT in a difficult spot, and you lose position in the hand. Calling is best: you set-mine with great implied odds, play a heads-up pot in position, and keep the pot manageable. If an overcard flops, you can evaluate without being committed.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 25: UTG opens AA — sizing decision ─────────────────────────────
  {
    id: 'scenario-pre-025',
    conceptTags: ['opening-ranges'],
    difficulty: 'beginner',
    street: 'preflop',
    potType: 'srp',
    heroPosition: 'UTG',
    heroHand: [{ rank: 'A', suit: 'spades' }, { rank: 'A', suit: 'hearts' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'Action on UTG.',
    options: [
      { id: 'a', label: 'Raise to 2bb' },
      { id: 'b', label: 'Raise to 2.5bb' },
      { id: 'c', label: 'Raise to 3.5bb' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['a'],
    explanation:
      'AA from UTG — raise to 2.5bb, your standard open size. Using a larger size like 3.5bb is a common beginner mistake that telegraphs a strong hand: observant opponents will notice you only raise big with premiums. Consistent sizing (2–2.5bb from any position with any hand) makes you unexploitable. The 2bb min-raise is also acceptable and used in some modern strategies, but 2.5bb is the most standard. Never limp aces from any position.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 26: BB squeezes QQ vs CO open and BTN call ─────────────────────
  {
    id: 'scenario-pre-026',
    conceptTags: ['squeeze', '3bet-value'],
    difficulty: 'intermediate',
    street: 'preflop',
    potType: '3bet',
    heroPosition: 'BB',
    heroHand: [{ rank: 'Q', suit: 'hearts' }, { rank: 'Q', suit: 'clubs' }],
    stackDepthBB: 100,
    potSizeBB: 1.5,
    boardCards: [],
    actionHistory: 'UTG folds, HJ folds, CO raises 2.5bb, BTN calls, SB folds. Action on BB.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 1.5bb more' },
      { id: 'c', label: '3-bet (squeeze) to 13bb' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: [],
    explanation:
      'QQ is a mandatory squeeze from the BB when CO opens and BTN cold calls. Calling is a big mistake — you would play QQ out of position in a multiway pot, exactly where overpairs struggle most. The squeeze serves two functions: it isolates (or wins the pot outright), and it builds a large pot when you are a significant equity favorite against both players\' ranges. Size to ~13bb: large enough to deny the BTN\'s implied odds and force tough decisions on CO.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },
]
