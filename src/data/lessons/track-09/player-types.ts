import type { Lesson } from '../../../types'

export const lessonPlayerTypes: Lesson = {
  id: 'lesson-09-02-player-types',
  trackId: 'track-09',
  title: 'Player Types and Their Tendencies',
  estimatedMinutes: 10,
  conceptTags: ['player-types'],
  prerequisiteLessonIds: ['lesson-09-01-gto-vs-exploitative'],
  content: {
    blocks: [
      {
        type: 'text',
        body: 'The most profitable decision you make in a poker session is not which hand to play or which bet to make. It is identifying which player at the table is making the most systematic mistakes — and getting into pots with them. Before you can exploit anyone, you need to classify them. Every player fits a profile, and every profile has a corresponding strategy that turns their specific mistake into your profit.',
      },
      {
        type: 'text',
        body: 'The stats that define these axes come from tracking software used in online poker: **VPIP** (voluntarily put money in pot) measures how often a player plays a hand preflop — tight players have low VPIP (under 20%), loose players have high VPIP (30%+). **PFR** (preflop raise percentage) measures how often they raise preflop — aggressive players have PFR close to their VPIP, passive players have PFR far below it. **AF** (aggression factor) captures postflop tendencies. In live poker without software, you observe these patterns directly over the course of the session.',
      },
      {
        type: 'callout',
        variant: 'rule',
        title: 'The four player type quadrants',
        body: '**Tight-Passive (Nit):** Few hands, rarely bets/raises. Only puts in chips with very strong holdings.\n**Tight-Aggressive (TAG):** Few hands, bets and raises frequently. The most common skilled player profile.\n**Loose-Passive (Calling Station):** Many hands, rarely raises, loves to call. The most profitable opponent type.\n**Loose-Aggressive (LAG/Maniac):** Many hands, bets and raises constantly. Creates large pots and big swings.',
      },
      {
        type: 'text',
        body: 'The **Tight-Passive player (Nit)** is risk-averse to a fault. They fold too many hands, and when they do play, they check and call rather than bet and raise. When a Nit does bet or raise, their range is extremely narrow — they nearly always have a strong hand. The exploits: steal their blinds liberally (they fold too often preflop); fold to their bets and raises unless you have a premium hand; do not try to bluff them off top pair because they are unlikely to bluff back. Their passive tendencies make them unprofitable to bluff but easy to run over.',
      },
      {
        type: 'text',
        body: 'The **Tight-Aggressive player (TAG)** is the baseline skilled player. They play a relatively tight range of hands and bet/raise aggressively with them. TAGs exercise fold equity, 3-bet strong hands in position, continuation bet frequently, and put pressure on opponents. The exploits are subtler: respect their 3-bets (they are usually strong); do not try to float their c-bets without decent equity; however, their tight ranges mean they fold many hands — you can occasionally 3-bet them as a bluff from position, float them on wet boards where you have credible draws, and attack their checks (they check-fold medium holdings more than loose players).',
      },
      {
        type: 'text',
        body: 'The **Loose-Passive player (Calling Station)** is the most profitable opponent in poker. They call too much preflop and postflop, almost never raise, and stay in pots with weak holdings. The exploitation strategy is stark: **never bluff them**. Every bluff is -EV because they will call with bottom pair, a gutshot, or any face card. Instead, **value bet relentlessly** — even thin value bets with second pair or top pair mediocre kicker show profit because they call with hands that beat only a bluff. The golden rule: if your hand beats their calling range, bet it.',
      },
      {
        type: 'text',
        body: 'The **Loose-Aggressive player (LAG or Maniac)** is the most volatile. They play many hands and create large pots by betting and raising with wide ranges. A true maniac raises preflop frequently, fires multiple barrels with semi-bluffs and air, and puts you to difficult decisions constantly. The counter-strategy: **trap them**. Call in position with strong hands and let them barrel into you. Widen your calling range to defend against their bluffs. Avoid bluffing them — they call too frequently. Your profit comes from their tendency to over-bluff, so you extract it by calling and letting them build the pot.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Profit at low stakes comes from recreational players, not from outplaying regulars',
        body: 'Most of the EV in a typical low-stakes game comes from the specific leaks of recreational players — primarily calling stations and loose-passive players who call too much. Spending energy trying to bluff, outmaneuver, or out-think skilled regulars (TAGs) is lower EV. Identify the recreational player at the table, get involved in pots with them, and apply the correct exploit for their type.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Player types shift and evolve during a session',
        body: 'Players are not static. A TAG who has been stacking off may loosen up in frustration. A Nit who just doubled up may become emboldened. A Calling Station who got bluffed twice may start over-folding. Update your read as the session progresses. The player type framework is a starting point, not a permanent label.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          '**Four player types** on two axes: tight vs. loose (VPIP), passive vs. aggressive (PFR/AF). Classify quickly — within 15-20 hands you should have a working read on anyone at the table.',
          '**Calling station (Loose-Passive)** is the most profitable opponent in poker. Never bluff them. Value-bet relentlessly with any hand that beats their wide calling range — second pair, top pair weak kicker, all of it.',
          '**Nit (Tight-Passive)**: steal their blinds liberally preflop; give their bets extreme respect postflop. When a Nit raises, assume a monster until proven otherwise.',
          '**TAG (Tight-Aggressive)**: the default skilled player profile. Respect their 3-bets, attack their checks, float wet boards with equity. Your edge against TAGs is smallest — focus energy on the other types.',
          '**LAG/Maniac (Loose-Aggressive)**: trap with strong hands, widen your calling range, let them build pots. Your profit comes from calling their over-bluffs, not from bluffing or fighting back.',
        ],
      },
    ],
  },
  drills: [
    {
      id: 'drill-09-02-01',
      conceptTags: ['player-types'],
      difficulty: 'beginner',
      street: 'river',
      potType: 'srp',
      heroPosition: 'BTN',
      heroHand: [
        { rank: 'Q', suit: 'hearts' },
        { rank: 'T', suit: 'clubs' },
      ],
      stackDepthBB: 70,
      potSizeBB: 20,
      boardCards: [
        { rank: 'Q', suit: 'spades' },
        { rank: '6', suit: 'diamonds' },
        { rank: '2', suit: 'hearts' },
        { rank: '8', suit: 'clubs' },
        { rank: '3', suit: 'spades' },
      ],
      actionHistory:
        'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: Q♠ 6♦ 2♥. BB checks, BTN bets 6bb, BB calls. Turn: 8♣. BB checks, BTN bets 8bb, BB calls. River: 3♠. BB checks. Action on BTN.',
      options: [
        { id: 'a', label: 'Check back — villain called twice; they might have two pair or better' },
        { id: 'b', label: 'Bet 12bb — thin value against a confirmed calling station' },
        { id: 'c', label: 'Overbet 30bb — maximize value on the river' },
      ],
      correctOptionId: 'b',
      acceptableOptionIds: ['c'],
      explanation:
        'Villain is a confirmed loose-passive calling station — they have called two streets with hands that could be anything from a pair to a draw that missed. QT on Q-6-2-8-3 (no flush possible) is top pair decent kicker. On a dry board with no draws completing, villain\'s calling range includes many second-best hands: Q9, Q7, 88, 66, 22, and even hands like A8 or K8 that called speculatively. A calling station calls river bets with all of these. Value bet 12bb (60% pot) and expect to be called by a wide range. Checking gives up real EV. Overbetting is plausible but riskier — 60-75% pot is the sweet spot for extracting calls from the wide range.',
    },
    {
      id: 'drill-09-02-02',
      conceptTags: ['player-types'],
      difficulty: 'intermediate',
      street: 'preflop',
      potType: 'srp',
      heroPosition: 'BTN',
      heroHand: [
        { rank: 'A', suit: 'spades' },
        { rank: 'K', suit: 'diamonds' },
      ],
      stackDepthBB: 100,
      potSizeBB: 3.5,
      boardCards: [],
      actionHistory:
        'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB 3-bets 9bb. Action on BTN.',
      options: [
        { id: 'a', label: 'Fold — even AK can be dominated against a 3-bet' },
        { id: 'b', label: 'Call — play a 3-bet pot in position with AK' },
        { id: 'c', label: '4-bet to 22bb — AK is too strong to just call; villain is a nit who only 3-bets AA/KK/AK' },
      ],
      correctOptionId: 'c',
      acceptableOptionIds: ['b'],
      explanation:
        'Villain is a confirmed tight-passive Nit whose 3-bet range from the BB is extremely narrow — essentially AA, KK, QQ, maybe JJ and AK. AK is a monster hand that 4-bets for value even against a tight range. Against AA or KK, AK has roughly 30% equity. Against QQ or JJ, AK has roughly 45-50% equity. Against AK, it is a flip at worst. With the added fold equity (nits will sometimes fold QQ and JJ to a 4-bet), 4-betting AK is superior to calling. Calling and seeing a flop gives villain their optimal scenario (set-mining situations with AA/KK, seeing a flop in position without revealing hand strength). The 4-bet forces the decision immediately.',
    },
    {
      id: 'drill-09-02-03',
      conceptTags: ['player-types'],
      difficulty: 'intermediate',
      street: 'flop',
      potType: 'srp',
      heroPosition: 'BB',
      heroHand: [
        { rank: 'J', suit: 'hearts' },
        { rank: '9', suit: 'clubs' },
      ],
      stackDepthBB: 90,
      potSizeBB: 11,
      boardCards: [
        { rank: 'J', suit: 'spades' },
        { rank: '7', suit: 'hearts' },
        { rank: '4', suit: 'diamonds' },
      ],
      actionHistory:
        'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: J♠ 7♥ 4♦. BB checks, BTN bets 7bb. Action on BB.',
      options: [
        { id: 'a', label: 'Fold — top pair weak kicker is vulnerable; BTN bets strongly' },
        { id: 'b', label: 'Call — top pair, control the pot out of position' },
        { id: 'c', label: 'Check-raise to 22bb — villain is a known LAG who fires c-bets at 75%+ frequency' },
      ],
      correctOptionId: 'c',
      acceptableOptionIds: ['b'],
      explanation:
        'Villain is a confirmed LAG who c-bets at extremely high frequency — they fire regardless of whether they have a piece of the board. J9 on J-7-4 rainbow is top pair, which is strong on a dry board. The check-raise exploits the LAG\'s wide c-betting range: they fire many hands (AQ, AK, pocket fours through nines that missed, and all their bluffs) that must fold to a check-raise. Your top pair has very good equity when called. Against a TAG, calling and letting them barrel would be reasonable. Against a high-frequency c-bettor, check-raising immediately extracts maximum fold equity from their wide range and builds the pot when called.',
    },
    {
      id: 'drill-09-02-04',
      conceptTags: ['player-types'],
      difficulty: 'advanced',
      street: 'river',
      potType: 'srp',
      heroPosition: 'BB',
      heroHand: [
        { rank: 'A', suit: 'diamonds' },
        { rank: '8', suit: 'hearts' },
      ],
      stackDepthBB: 40,
      potSizeBB: 24,
      boardCards: [
        { rank: 'K', suit: 'spades' },
        { rank: '8', suit: 'clubs' },
        { rank: '5', suit: 'diamonds' },
        { rank: '3', suit: 'hearts' },
        { rank: '2', suit: 'spades' },
      ],
      actionHistory:
        'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: K♠ 8♣ 5♦. BB checks, BTN bets 7bb, BB calls. Turn: 3♥. BB checks, BTN bets 9bb, BB calls. River: 2♠. BB checks, BTN bets 18bb. Action on BB.',
      options: [
        { id: 'a', label: 'Fold — villain has barreled three streets on a K-high board; likely has a king' },
        {
          id: 'b',
          label: 'Call — villain is a confirmed LAG/maniac who fires three streets at high frequency',
        },
        { id: 'c', label: 'Raise — villain is bluffing; turn it into a check-raise' },
      ],
      correctOptionId: 'b',
      acceptableOptionIds: [],
      explanation:
        'Villain is a confirmed loose-aggressive player (maniac) who fires three barrels at very high frequency with bluffs, semi-bluffs, and thin value hands. A8 on K-8-5-3-2 (no flush) is middle pair, which is normally a fold against a standard three-street barrel. But against a maniac who fires this line with any king, backdoor equity, air, and thin value, your middle pair can be ahead of a significant portion of their range. The pot is 24bb, villain bets 18bb — you are calling 18 into a total pot of 42bb, requiring 43% equity to break even. Against a high-frequency bluffer, A8 comfortably clears that threshold. Raising is too risky — it folds out the bluffs you want to call off while committing more against their value.',
    },
  ],
  quiz: [
    {
      id: 'quiz-09-02-01',
      question: 'What is the single most important adjustment to make against a loose-passive calling station?',
      options: [
        { id: 'a', label: 'Bluff more frequently — they play too many hands and will eventually fold' },
        {
          id: 'b',
          label: 'Never bluff; bet thin value with any hand that beats their calling range',
        },
        { id: 'c', label: 'Raise preflop more often to isolate them heads-up' },
      ],
      correctOptionId: 'b',
      explanation:
        'A calling station calls too often — that is their defining leak. Bluffing them is -EV because they will call with bottom pair, a weak draw, or any pair no matter how small. The exploit is to remove bluffs entirely and add thin value bets: second pair, top pair weak kicker, and similar hands that beat their wide calling range. Their inability to fold means your marginal value hands print money.',
    },
    {
      id: 'quiz-09-02-02',
      question: 'How should you adjust your strategy against a confirmed tight-passive Nit who bets the river?',
      options: [
        {
          id: 'a',
          label: 'Call with any top pair or better — they are probably bluffing since they play so few hands',
        },
        {
          id: 'b',
          label: 'Give their bets extreme respect — Nits bet the river only with very strong hands; fold everything but the near-nuts',
        },
        { id: 'c', label: 'Raise to find out if they are strong or bluffing' },
      ],
      correctOptionId: 'b',
      explanation:
        'Tight-passive players have extremely narrow betting ranges. When a Nit fires a bet or raise — especially on the river — their range is weighted very heavily toward premium hands. They do not bluff frequently, and they do not thin-value bet. A river bet from a Nit is a red flag: unless you have a very strong hand yourself, folding is usually correct. Raising to find out is expensive; you will be called or re-raised only by hands that beat you.',
    },
    {
      id: 'quiz-09-02-03',
      question: 'What is the best general strategy against a loose-aggressive maniac who fires three barrels at very high frequency?',
      options: [
        { id: 'a', label: 'Bluff them back — fight fire with fire to put them on the defensive' },
        {
          id: 'b',
          label: 'Widen your calling range and let them build pots for you; trap with strong hands',
        },
        { id: 'c', label: 'Tighten up preflop so you only enter pots when you have a premium hand' },
      ],
      correctOptionId: 'b',
      explanation:
        'Against a maniac who bluffs and fires too often, the adjustment is to call more, not bluff more. Their over-aggression means their range is full of bluffs and thin value bets — you extract EV by calling with a wider range of made hands. Trapping with strong hands (slow-playing to let them build the pot) is especially profitable. Bluffing them back is low-EV because they call too often. Tightening up preflop costs you opportunities to get stacks in against a player who is effectively giving you money.',
    },
  ],
}
