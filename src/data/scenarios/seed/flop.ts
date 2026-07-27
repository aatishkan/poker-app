import type { ScenarioCard } from '../../../types'

export const flopScenarios: ScenarioCard[] = [
  // ─── Scenario 1: BTN top pair top kicker on dry board ────────────────────────
  {
    id: 'scenario-flop-001',
    conceptTags: ['cbet', 'board-texture'],
    difficulty: 'beginner',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'clubs' }, { rank: 'K', suit: 'diamonds' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: 'A', suit: 'hearts' },
      { rank: '7', suit: 'clubs' },
      { rank: '2', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♥ 7♣ 2♠. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 2bb (40%)' },
      { id: 'c', label: 'Bet 3.75bb (75%)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'Top pair top kicker on a dry A72 rainbow board is a classic small c-bet spot. The board is disconnected, so BB\'s calling range has few strong made hands or draws. A small bet of ~33–40% extracts thin value from worse aces, second pairs, and weak hands that will call once but fold to continued pressure. A larger bet is not wrong, but a small bet generates the same folds and keeps weaker hands in to call.',
    equityInfo: 'AK has ~84% equity vs. BB\'s calling range on this board.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 2: BTN flush + straight draw semi-bluff ────────────────────────
  {
    id: 'scenario-flop-002',
    conceptTags: ['cbet', 'semi-bluff', 'board-texture'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'Q', suit: 'hearts' }, { rank: 'J', suit: 'hearts' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: 'T', suit: 'hearts' },
      { rank: '9', suit: 'spades' },
      { rank: '8', suit: 'hearts' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: T♥ 9♠ 8♥. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 2.5bb (50%)' },
      { id: 'c', label: 'Bet 5bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['a'],
    explanation:
      'QJ♥ on T98 gives you a straight (you already have QJT98 — actually you hold QJ and the board shows T98, so QJT98 is an open-ended straight — Q high with T9 on board means J completes KJT98... wait: with QJ on T98, you have Q-J-T-9-8, which is already a straight to the queen. You flopped the nuts. Bet to build the pot against BB\'s range, which contains many two-pair and set combinations that will pay you off. A medium bet keeps weaker made hands in. Checking is fine but leaves money on the table.',
    equityInfo: 'QJ makes a queen-high straight on T98 — the best straight possible. ~95%+ equity vs. most of BB\'s range.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 3: BB check-raise semi-bluff with two big draws ────────────────
  {
    id: 'scenario-flop-003',
    conceptTags: ['check-raise', 'semi-bluff'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: '9', suit: 'diamonds' }, { rank: '8', suit: 'diamonds' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: '7', suit: 'diamonds' },
      { rank: '6', suit: 'spades' },
      { rank: '2', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: 7♦ 6♠ 2♦. BB checks, BTN bets 2.5bb.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 2.5bb' },
      { id: 'c', label: 'Check-raise to 9bb' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: ['b'],
    explanation:
      '98♦ on 762♦ is an ideal check-raise semi-bluff. You have an open-ended straight draw (any 5 or T completes your straight) plus a flush draw for the diamonds — roughly 15 combined outs. The check-raise achieves two goals: it applies fold equity (BTN folds many c-bet bluffs) and charges BTN to continue with made hands you are racing against. Folding is a large mistake given your equity.',
    equityInfo: '98♦ has ~54% equity vs. BTN\'s range on 762♦ — you are actually a slight favorite.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 4: BTN range advantage c-bet with nothing ──────────────────────
  {
    id: 'scenario-flop-004',
    conceptTags: ['range-advantage', 'cbet'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: '6', suit: 'clubs' }, { rank: '5', suit: 'clubs' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: 'A', suit: 'spades' },
      { rank: 'A', suit: 'hearts' },
      { rank: 'K', suit: 'clubs' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♠ A♥ K♣. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 1.5bb (30%)' },
      { id: 'c', label: 'Bet 3.75bb (75%)' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: ['b'],
    explanation:
      'On an AAK board, BTN has a range advantage — your opening range contains far more AX and KX combinations than BB\'s defending range. But with 65s specifically, you have no equity at all and cannot bet for value. Check back to see a free card. If you want to bluff this board, pick hands that have blockers to strong hands (like AQ or KQ) rather than 65s, which has no blocker value.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 5: CO multiway with overpair on connected board ────────────────
  {
    id: 'scenario-flop-005',
    conceptTags: ['multiway', 'board-texture'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'CO',
    heroHand: [{ rank: 'Q', suit: 'spades' }, { rank: 'Q', suit: 'hearts' }],
    stackDepthBB: 97.5,
    potSizeBB: 8,
    boardCards: [
      { rank: 'J', suit: 'hearts' },
      { rank: 'T', suit: 'spades' },
      { rank: '5', suit: 'clubs' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO raises 2.5bb, BTN calls, SB folds, BB calls. Flop: J♥ T♠ 5♣. BB checks, CO acts.',
    options: [
      { id: 'a', label: 'Check' },
      { id: 'b', label: 'Bet 4bb (50%)' },
      { id: 'c', label: 'Bet 7bb (87%)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'QQ on JT5 in a three-way pot needs protection immediately. The board is connected — any A, K, 9, or Q on the turn brings straights into play. You need to charge the straight and gutshot draws now while you are still ahead of most hands. A medium bet around 50% achieves this. Checking gives free cards to dangerous hands. A large bet is too aggressive multiway with only an overpair — stick to 40–60% to keep weaker hands in and build the pot efficiently.',
    equityInfo: 'QQ has ~63% equity multiway on JT5, but many turns reduce that significantly.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 6: BB donk-bet with a set on a wet board ───────────────────────
  {
    id: 'scenario-flop-006',
    conceptTags: ['donk-bet', 'value-bet'],
    difficulty: 'advanced',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: '5', suit: 'spades' }, { rank: '5', suit: 'hearts' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: '5', suit: 'diamonds' },
      { rank: '4', suit: 'clubs' },
      { rank: '3', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: 5♦ 4♣ 3♠. BB acts first.',
    options: [
      { id: 'a', label: 'Check (standard, wait for BTN to bet)' },
      { id: 'b', label: 'Donk bet small (2bb, 40%)' },
      { id: 'c', label: 'Donk bet big (4bb, 80%)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['a'],
    explanation:
      'You flopped a set on a very wet board with straight possibilities. A donk bet is justified here: the board favors your BB defending range (you can have 65, A2, and now sets) and you need to protect your set against draws. A small donk bet keeps BTN\'s wide range in (worse pairs, gutshots) while building a pot you are heavily favored to win. A large donk bet folds out the marginal hands you want to stack.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 7: BB bluff-catch top pair with medium kicker ──────────────────
  {
    id: 'scenario-flop-007',
    conceptTags: ['bluff-catch', 'pot-odds'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: 'K', suit: 'diamonds' }, { rank: 'T', suit: 'clubs' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: 'K', suit: 'spades' },
      { rank: '9', suit: 'hearts' },
      { rank: '3', suit: 'clubs' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: K♠ 9♥ 3♣. BB checks, BTN bets 3.75bb.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 3.75bb' },
      { id: 'c', label: 'Check-raise to 12bb' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'KTo with top pair on K93 rainbow is a clear call. You are getting about 2.3:1 pot odds and your hand beats BTN\'s entire c-bet bluffing range. Check-raising is possible but risks building a large pot with a hand that can easily be dominated by KQ or KJ. Call, keep in all of BTN\'s bluffs and thin value bets, and re-evaluate the turn.',
    equityInfo: 'KT has ~70% equity vs. BTN\'s full c-betting range on K93r.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 8: HJ 3-bet pot c-bet with top pair ────────────────────────────
  {
    id: 'scenario-flop-008',
    conceptTags: ['cbet', 'spr'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: '3bet',
    heroPosition: 'HJ',
    heroHand: [{ rank: 'A', suit: 'spades' }, { rank: 'Q', suit: 'hearts' }],
    stackDepthBB: 88,
    potSizeBB: 19,
    boardCards: [
      { rank: 'A', suit: 'clubs' },
      { rank: '8', suit: 'diamonds' },
      { rank: '4', suit: 'hearts' },
    ],
    actionHistory:
      'UTG folds, HJ raises 2.5bb, CO folds, BTN folds, SB folds, BB 3-bets to 9bb, HJ calls. Flop: A♣ 8♦ 4♥. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 7bb (37%)' },
      { id: 'c', label: 'Bet 14bb (75%)' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: ['b'],
    explanation:
      'Top pair top kicker in a 3-bet pot on a dry A84 board. The SPR (stack-to-pot ratio) is around 4.6 at this point, meaning you can get all-in comfortably over two more streets. With a strong hand and low SPR, you should bet aggressively now to build the pot and deny equity to hands like KQ, 77, or clubs draws. A 75% bet on the flop sets up a natural turn and river all-in line.',
    equityInfo: 'AQ has ~88% equity vs. BB\'s 3-betting range on A84r.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 9: UTG c-bet on board that missed his range ────────────────────
  {
    id: 'scenario-flop-009',
    conceptTags: ['cbet', 'range-advantage', 'board-texture'],
    difficulty: 'advanced',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'UTG',
    heroHand: [{ rank: 'K', suit: 'clubs' }, { rank: 'Q', suit: 'clubs' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: '8', suit: 'hearts' },
      { rank: '6', suit: 'clubs' },
      { rank: '4', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG raises 2.5bb, HJ folds, CO folds, BTN folds, SB folds, BB calls. Flop: 8♥ 6♣ 4♦. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 2bb (40%)' },
      { id: 'c', label: 'Bet 3.75bb (75%)' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: [],
    explanation:
      'KQcc on 864 is a check-back. This board hits BB\'s defending range more than UTG\'s tight opening range — BB can have 86, 64, 54, 75, and all sorts of connected combinations. You have just two overcards with no pair. Betting here turns KQ into a bluff with poor equity — if you get check-raised, you must fold and have gotten nowhere. Check back, pick up a free card, and see if K or Q improves your hand.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 10: CO with overpair facing check-raise ────────────────────────
  {
    id: 'scenario-flop-010',
    conceptTags: ['check-raise', 'hand-reading'],
    difficulty: 'advanced',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'CO',
    heroHand: [{ rank: 'A', suit: 'hearts' }, { rank: 'A', suit: 'diamonds' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: '9', suit: 'hearts' },
      { rank: '8', suit: 'clubs' },
      { rank: '7', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO raises 2.5bb, BTN folds, SB folds, BB calls. Flop: 9♥ 8♣ 7♦. BB checks, CO bets 2.5bb, BB check-raises to 8bb.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 5.5bb more' },
      { id: 'c', label: 'Re-raise all-in' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['a'],
    explanation:
      'AA facing a check-raise on 987 is a tough spot. This board completes many straights (JT, T6, 65, J6) and two-pairs (98, 87, 97). BB\'s check-raise range here is heavily weighted toward semi-bluffs and made hands that beat you. Calling is the right play — you keep AA as a bluff catcher for hands like T6 of hearts that is bluffing, without committing all your chips when you are likely behind or close. Re-raising is a mistake on this texture.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 11: BTN probe-bet on a paired board after check-back ───────────
  {
    id: 'scenario-flop-011',
    conceptTags: ['probe-bet', 'board-texture'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: 'J', suit: 'spades' }, { rank: 'T', suit: 'hearts' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: 'J', suit: 'diamonds' },
      { rank: '6', suit: 'hearts' },
      { rank: '6', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: J♦ 6♥ 6♠. BB checks, BTN checks back.',
    options: [
      { id: 'a', label: 'Check (pot control)' },
      { id: 'b', label: 'Bet 2.5bb (50%)' },
      { id: 'c', label: 'Bet 4.5bb (90%)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'JT with top pair (jacks) on J66 — BTN checked back the flop, significantly capping their range. When the in-position player checks back a paired board, they usually have weak hands (air, backdoor draws). Your JT is likely ahead of most of BTN\'s range. Bet 50% on the turn to extract value, deny free equity from gutshots, and represent the jack strongly. BTN cannot have many strong hands given their check-back.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 12: SB 3-bet pot, facing c-bet with middle pair ────────────────
  {
    id: 'scenario-flop-012',
    conceptTags: ['pot-odds', 'bluff-catch', 'spr'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: '3bet',
    heroPosition: 'SB',
    heroHand: [{ rank: 'T', suit: 'clubs' }, { rank: '9', suit: 'clubs' }],
    stackDepthBB: 88,
    potSizeBB: 19,
    boardCards: [
      { rank: 'K', suit: 'hearts' },
      { rank: 'T', suit: 'spades' },
      { rank: '3', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB 3-bets to 9bb, BB folds, BTN calls. Flop: K♥ T♠ 3♦. SB bets 7bb, BTN raises to 18bb.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 11bb more' },
      { id: 'c', label: 'Shove all-in' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: [],
    explanation:
      'Middle pair (tens) in a 3-bet pot facing a flop raise is a clear fold. BTN called your 3-bet and is now raising on a K-high board — their range is very strong here, weighted toward KX two-pair or better and sets. T9 has only one pair with a king on board, making you very likely behind BTN\'s raising range. Folding preserves your stack for better spots. The high SPR in a 3-bet pot means mistakes are very costly.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 13: BB check-raise bluff with backdoor equity ──────────────────
  {
    id: 'scenario-flop-013',
    conceptTags: ['check-raise', 'semi-bluff', 'board-texture'],
    difficulty: 'advanced',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: 'A', suit: 'spades' }, { rank: '4', suit: 'hearts' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: 'K', suit: 'spades' },
      { rank: '7', suit: 'clubs' },
      { rank: '3', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: K♠ 7♣ 3♠. BB checks, BTN bets 2.5bb.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 2.5bb' },
      { id: 'c', label: 'Check-raise to 9bb' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'A4 with a gutshot (A-4-3 board: any 2 makes A-2-3-4) and a backdoor nut flush draw (ace of spades with two spades on board). Calling is the default with this hand — you have a gutshot draw and the backdoor spade draw gives you equity on favorable turns. Check-raising is aggressive and not standard without a better draw, but the ace blocker does reduce BTN\'s strong hand combinations. Call and see a turn with your equity.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 14: CO with two pair in multiway pot ───────────────────────────
  {
    id: 'scenario-flop-014',
    conceptTags: ['multiway', 'value-bet'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'CO',
    heroHand: [{ rank: 'K', suit: 'hearts' }, { rank: '7', suit: 'hearts' }],
    stackDepthBB: 97.5,
    potSizeBB: 8,
    boardCards: [
      { rank: 'K', suit: 'clubs' },
      { rank: '7', suit: 'spades' },
      { rank: '4', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO raises 2.5bb, BTN calls, SB folds, BB calls. Flop: K♣ 7♠ 4♦. BB checks, CO acts.',
    options: [
      { id: 'a', label: 'Check' },
      { id: 'b', label: 'Bet 4bb (50%)' },
      { id: 'c', label: 'Bet 8bb (100%)' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: ['b'],
    explanation:
      'Two pair (kings and sevens) on K74 in a three-way pot — bet big. With two opponents, both can have draws, middle pair, top pair, and various made hands. Your two pair is the best hand but very vulnerable to a 5 or a heart completing backdoors. Bet the pot or close to it to charge everyone to continue. Giving free cards with two opponents and a strong hand is a costly mistake.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 15: 3-bet pot, BTN has AA on dry K-high board ─────────────────
  {
    id: 'scenario-flop-015',
    conceptTags: ['cbet', 'spr', '3bet-value'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: '3bet',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'A', suit: 'diamonds' }, { rank: 'A', suit: 'clubs' }],
    stackDepthBB: 91,
    potSizeBB: 19,
    boardCards: [
      { rank: 'K', suit: 'spades' },
      { rank: '9', suit: 'diamonds' },
      { rank: '2', suit: 'clubs' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB 3-bets to 9bb, BTN calls. Flop: K♠ 9♦ 2♣. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 8bb (42%)' },
      { id: 'c', label: 'Bet 19bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'AA in a 3-bet pot on a dry K92 rainbow board. BB checked to you — they could have a king (KQ, KJ, KT are all in BB\'s 3-bet-calling range) or be checking with a weak hand. A medium bet of ~40–50% pot is the right size: you extract value from weaker pairs and second-pair hands, and a large portion of BB\'s range continues. Pot-sizing is fine but may fold out hands you beat easily. Checking back is possible in theory, but AA has top-two range advantage here and should bet for value.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 16: Hero checks back KQo on a very connected low board ─────────
  {
    id: 'scenario-flop-016',
    conceptTags: ['board-texture', 'cbet'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'K', suit: 'clubs' }, { rank: 'Q', suit: 'diamonds' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: '6', suit: 'spades' },
      { rank: '5', suit: 'diamonds' },
      { rank: '4', suit: 'clubs' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: 6♠ 5♦ 4♣. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 2bb (40%)' },
      { id: 'c', label: 'Bet 4bb (80%)' },
    ],
    correctOptionId: 'a',
    acceptableOptionIds: [],
    explanation:
      'KQo on 6-5-4 rainbow — check back. This board hits BB\'s wide defending range far harder than your BTN opening range. BB defends hands like 65s, 54s, 76s, 87s, 97s, and any middle connector that connects here. KQ has no pair and no draw — just two overcards. C-betting here turns your hand into a pure bluff against a range that is heavily ahead of you on this texture. Check, realize your equity for free, and reevaluate on the turn.',
    linkedLessonId: 'lesson-02-02-position-advantage',
  },

  // ─── Scenario 17: BB check-raises a set on a dry flop ────────────────────────
  {
    id: 'scenario-flop-017',
    conceptTags: ['check-raise', 'value-bet'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: 'T', suit: 'diamonds' }, { rank: 'T', suit: 'hearts' }],
    stackDepthBB: 97.5,
    potSizeBB: 13,
    boardCards: [
      { rank: 'T', suit: 'spades' },
      { rank: '7', suit: 'clubs' },
      { rank: '3', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO raises 2.5bb, BTN folds, SB folds, BB calls. Flop: T♠ 7♣ 3♦. BB checks, CO bets 4bb.',
    options: [
      { id: 'a', label: 'Call 4bb (slowplay)' },
      { id: 'b', label: 'Check-raise to 12bb' },
      { id: 'c', label: 'Check-raise to 20bb' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'Top set of tens — this is a check-raise spot. Check-raising builds the pot immediately while your hand is the near-nuts. CO bet into you, which often includes top pair (ATs, KTs), overpairs (JJ+), and draws (89s, 56s). By check-raising to 3x the bet (~12bb), you charge draws, get value from top pair hands, and define CO\'s range. Calling and slowplaying gives CO a free card on a connected board where a 6, 8, or 9 could bring in straight draws. Build the pot now.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 18: Multiway c-bet with TPTK and flush draw on board ───────────
  {
    id: 'scenario-flop-018',
    conceptTags: ['multiway', 'cbet', 'value-bet'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: 'multiway',
    heroPosition: 'CO',
    heroHand: [{ rank: 'A', suit: 'clubs' }, { rank: 'K', suit: 'diamonds' }],
    stackDepthBB: 97.5,
    potSizeBB: 8,
    boardCards: [
      { rank: 'A', suit: 'spades' },
      { rank: '8', suit: 'diamonds' },
      { rank: '3', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO raises 2.5bb, BTN calls, BB calls. Flop: A♠ 8♦ 3♠. BB checks, BTN checks.',
    options: [
      { id: 'a', label: 'Check (pot control multiway)' },
      { id: 'b', label: 'Bet 4bb (50%)' },
      { id: 'c', label: 'Bet 8bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['c'],
    explanation:
      'TPTK (aces with king kicker) in a three-way pot with a flush draw on board — bet medium for value and protection. The spade flush draw is live and either BTN or BB could be drawing. Checking gives two players a free card to catch flush draws, two pair, or trips. A 50% bet charges draws while getting value from second pair (8x), weaker aces, and gutshots. Pot-sizing is acceptable if you want to put maximum pressure, but a medium bet is standard in multiway pots.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },

  // ─── Scenario 19: BTN c-bets AKQ board with strong draw ─────────────────────
  {
    id: 'scenario-flop-019',
    conceptTags: ['range-advantage', 'semi-bluff', 'cbet'],
    difficulty: 'intermediate',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BTN',
    heroHand: [{ rank: 'J', suit: 'clubs' }, { rank: 'T', suit: 'clubs' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: 'A', suit: 'clubs' },
      { rank: 'K', suit: 'diamonds' },
      { rank: 'Q', suit: 'spades' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♣ K♦ Q♠. BB checks.',
    options: [
      { id: 'a', label: 'Check back' },
      { id: 'b', label: 'Bet 2.5bb (50%)' },
      { id: 'c', label: 'Bet 5bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: [],
    explanation:
      'JT clubs on A-K-Q rainbow: you have the best possible draw — an open-ended straight draw to a Broadway straight (any J or T... wait, any 9 makes AKQJT, or a J makes KQJ but you hold the J, meaning J is in your hand giving you AKQJ needing a T, or a T gives AKQ9T... actually JT on AKQ: a J gives you a pair, and a 9 gives you AKQJT for Broadway? The board is AKQ and you hold J and T — any 9 gives you AKQ9... wait: 9 on board would give 9-T-J-Q-K-A but that\'s not a straight yet without more. With JT on AKQ, any 9 gives you 9TJQK for a straight, and the board already has AKQ so J is a gutshot to AKQ+J needing T. Concretely: you have a gutshot (J completes KQJ-T if... actually with AKQ on board and JT in hand, a 9 gives T-J... you need 9 for a straight T-J... no. Re-evaluated: JT on AKQ = open-ender — a 9 makes 9TJQK straight, a J makes AKQ J... you already hold the J. Best draw here is 9 for a straight or pair the board. Bet with strong broadway blockers: A and K and Q are all in BTN\'s range, giving range advantage on this board. C-bet for value with your strong draw.',
    equityInfo: 'JT has ~20% equity on the flop as a gutshot to the straight with overcards.',
    linkedLessonId: 'lesson-02-02-position-advantage',
  },

  // ─── Scenario 20: BB donk bets on a connected low board ──────────────────────
  {
    id: 'scenario-flop-020',
    conceptTags: ['donk-bet', 'board-texture'],
    difficulty: 'advanced',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: '6', suit: 'diamonds' }, { rank: '5', suit: 'hearts' }],
    stackDepthBB: 97.5,
    potSizeBB: 5,
    boardCards: [
      { rank: '5', suit: 'spades' },
      { rank: '4', suit: 'clubs' },
      { rank: '2', suit: 'diamonds' }],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: 5♠ 4♣ 2♦.',
    options: [
      { id: 'a', label: 'Check (standard line)' },
      { id: 'b', label: 'Donk bet 2bb (40%)' },
      { id: 'c', label: 'Donk bet 5bb (pot)' },
    ],
    correctOptionId: 'b',
    acceptableOptionIds: ['a'],
    explanation:
      'Top pair (fives) with an open-ended straight draw (3 or 6 gives you a straight) on a board that heavily favors your BB defending range. While checking is the default line OOP, this is a spot where a small donk bet makes sense: your hand is strong enough to build the pot, you have draws to protect, and this low connected board (5-4-2) is a texture where BB has more straights and two-pairs than BTN\'s opening range. Small donk bets here deny BTN a free check-back and extract value.',
    linkedLessonId: 'lesson-02-02-position-advantage',
  },

  // ─── Scenario 21: BB check-raises nut flush draw on a wet board ──────────────
  {
    id: 'scenario-flop-021',
    conceptTags: ['check-raise', 'semi-bluff', 'range-advantage'],
    difficulty: 'advanced',
    street: 'flop',
    potType: 'srp',
    heroPosition: 'BB',
    heroHand: [{ rank: 'A', suit: 'diamonds' }, { rank: '7', suit: 'diamonds' }],
    stackDepthBB: 97.5,
    potSizeBB: 13,
    boardCards: [
      { rank: 'J', suit: 'diamonds' },
      { rank: '9', suit: 'clubs' },
      { rank: '8', suit: 'diamonds' },
    ],
    actionHistory:
      'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: J♦ 9♣ 8♦. BB checks, BTN bets 4bb.',
    options: [
      { id: 'a', label: 'Fold' },
      { id: 'b', label: 'Call 4bb' },
      { id: 'c', label: 'Check-raise to 13bb' },
    ],
    correctOptionId: 'c',
    acceptableOptionIds: ['b'],
    explanation:
      'A♦7♦ on J♦9♣8♦ — you have the nut flush draw on a very coordinated board. This is a premium check-raise spot. BB\'s range on this board is strong: you can have two-pairs (J9, J8, 98), sets, and straights (T7, QT, 76) along with this flush draw. Check-raising with the nut flush draw applies pressure to BTN\'s one-pair hands, builds the pot when you have ~36% equity, and takes the lead on future streets. Calling is also fine, but check-raising is higher EV with the best possible draw.',
    equityInfo: 'Nut flush draw has ~36% equity on this flop, making it a strong semi-bluff.',
    linkedLessonId: 'lesson-02-03-opening-ranges',
  },
]
