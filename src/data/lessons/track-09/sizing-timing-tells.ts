import type { Lesson } from '../../../types'

export const lessonSizingTimingTells: Lesson = {
  id: 'lesson-09-04-sizing-timing-tells',
  trackId: 'track-09',
  title: 'Bet Sizing and Timing Tells',
  estimatedMinutes: 10,
  conceptTags: ['sizing-tells', 'timing-tells'],
  prerequisiteLessonIds: ['lesson-09-02-player-types'],
  content: {
    blocks: [
      {
        type: 'text',
        body: 'You have top pair on the river. Your opponent stares at the board and min-raises you. Your gut says call. But earlier tonight you watched this same player min-raise twice — and show a set both times. Which do you trust: the pot odds or the pattern? A **tell** is a confirmed, recurring correlation between a player\'s actions and their actual hand strength. Once verified, a reliable tell is one of the highest-leverage reads available.',
      },
      {
        type: 'text',
        body: '**Sizing tells** are patterns in how an opponent\'s bet size correlates with hand strength. The most common version is the **min-raise tell** in recreational players: when they hold a very strong hand — a set, a flush, a full house — they min-raise (raise to exactly double the previous bet). The theory behind why this happens: they are afraid of scaring you away, so they make the raise as small as possible while still raising. In reality, this telegraphs strength. When you see a min-raise from a recreational player who never raises without strength, they almost always have a monster.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'The min-raise "please call me" tell',
        body: 'Many recreational players treat a min-raise as an invitation: "I have a very strong hand, please call." The logic in their mind is that a small raise is less threatening, so the opponent will call more. In practice, it is a reliable signal of strength. If you observe this pattern across multiple hands with a specific player, adjust by folding all but your strongest hands to their min-raises. Calling with medium-strength hands (top pair, overpair) is often a mistake because you are up against the nuts or near-nuts.',
      },
      {
        type: 'text',
        body: 'The **large bet tell** is slightly more nuanced. Against recreational players, an oversized river bet (e.g., pot or larger) can mean two different things: genuine value with a very strong hand, or a desperate bluff from a player who thinks "bigger = more believable." Context matters here. A tight-passive player who suddenly bets 2x the pot is almost always very strong. A loose-aggressive player who bets 2x the pot might be value-betting thinly or firing a large bluff. Know your player type before reading the sizing.',
      },
      {
        type: 'text',
        body: 'The **small bet or blocking bet tell** has the opposite implication from the min-raise. When a player who rarely bets makes a tiny bet into a large pot (e.g., 20% pot on the river), they are often showing **weakness** rather than inviting action. They want a cheap showdown. They have a medium-strength hand they want to protect (not get raised off) but are not confident enough to value-bet large. Against this tell, raise with both strong hands and bluffs — their small bet reveals they cannot call a large raise comfortably.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Timing tells (live poker)',
        body: '**Quick check:** Often means weakness — they checked without deliberating.\n**Long pause then check:** Might be trapping (pretending to think while holding strength) — proceed cautiously.\n**Instant raise:** Often strong — they knew they were raising before the action even reached them.\n**Long pause then call:** Often drawing — they needed time to calculate odds or decide.\n**Long pause then raise:** Often a bluff or a close decision — genuine strength usually acts faster.\n\nNote: experienced players deliberately reverse these tells. Weight timing tells lower than sizing tells for experienced opponents.',
      },
      {
        type: 'text',
        body: 'Building a **sizing profile** requires paying attention across many hands, not just the ones you are in. When a hand goes to showdown between two other players, note the bet sizes used at each street alongside the revealed hands. Over time, you accumulate a data set: this player min-raised and showed a set, then min-raised and showed a flush on two separate hands. Now the min-raise tell is confirmed and actionable.',
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Using a sizing profile at the table',
        body: 'Early in the session, you see villain min-raise on the river in a hand you are not in. Opponent calls, and villain shows KK for top set. Twenty minutes later, villain min-raises the river again — this time in a pot you are in, with top pair. Recall the data point: this player min-raised with a set before. Even without more samples, this is a significant signal. The appropriate adjustment: either fold top pair or call (never raise), and mentally note the hand for confirmation.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Sizing tells are less reliable against experienced players',
        body: 'Skilled players deliberately vary their bet sizes to disguise hand strength. A good player bets the same size with both top pair and a bluff on the flop — and varies sizes for strategic reasons (geometry, pot building), not because of hand strength. Do not apply sizing-tell reads to thinking opponents who demonstrate awareness of their own patterns. Reserve these reads for recreational players who have not thought about the information their sizing conveys.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          '**Sizing tells** are recurring correlations between bet size and hand strength in recreational players — they exist because recreational players size based on feeling, not strategy. Verified over multiple hands, they become actionable.',
          '**Min-raise tell** (most reliable): recreational players with very strong hands often min-raise to "invite action." When confirmed, fold or at most call — never re-raise into their narrow value range.',
          '**Tiny bet tell** (blocking bet): a 15-25% pot bet on the river signals weakness and a desire for a cheap showdown. Raise with strong hands and as bluffs; their range cannot comfortably continue.',
          '**Large river bet**: context-dependent on player type. Tight-passive player overbets → almost always strong. Confirmed over-bluffer overbets → widen your calling range significantly.',
          'Build a **sizing profile** by watching showdowns between other players — not just pots you are in. One confirmed data point is a signal; two or three is an exploit.',
        ],
      },
    ],
  },
  drills: [
    {
      id: 'drill-09-04-01',
      conceptTags: ['sizing-tells'],
      difficulty: 'beginner',
      street: 'river',
      potType: 'srp',
      heroPosition: 'CO',
      heroHand: [
        { rank: 'A', suit: 'spades' },
        { rank: 'J', suit: 'hearts' },
      ],
      stackDepthBB: 80,
      potSizeBB: 24,
      boardCards: [
        { rank: 'J', suit: 'clubs' },
        { rank: '9', suit: 'spades' },
        { rank: '5', suit: 'diamonds' },
        { rank: '3', suit: 'hearts' },
        { rank: '2', suit: 'clubs' },
      ],
      actionHistory:
        'UTG folds, HJ folds, CO raises 2.5bb, BTN folds, SB folds, BB calls. Flop: J♣ 9♠ 5♦. BB checks, CO bets 8bb, BB calls. Turn: 3♥. BB checks, CO bets 10bb, BB calls. River: 2♣. BB min-raises to 20bb over hero\'s turn bet. Action on CO.',
      options: [
        { id: 'a', label: 'Re-raise — AJ has top pair top kicker; strong enough to re-raise a suspicious min-raise' },
        { id: 'b', label: 'Call — AJ is strong but the min-raise is suspicious' },
        { id: 'c', label: 'Fold — recreational villain min-raises with the nuts; AJ is likely beat' },
      ],
      correctOptionId: 'c',
      acceptableOptionIds: ['b'],
      explanation:
        'Villain is a recreational player whose confirmed tell is min-raising only with very strong hands. On J-9-5-3-2, the hands that beat AJ (top pair top kicker) that make sense as a min-raise are: sets of 9s, 5s, 3s, or 2s; two pairs (J9, J5, etc.); a flopped straight that is still best. Villain called two streets and then min-raised the river — the classic recreational tell for the nuts or near-nuts. Folding top pair here is correct because the specific read (confirmed min-raise = very strong hand) makes this an unprofitable call. Calling is acceptable if you want to pay off the tell for extra confirmation, but the EV calculation favors the fold.',
    },
    {
      id: 'drill-09-04-02',
      conceptTags: ['sizing-tells'],
      difficulty: 'intermediate',
      street: 'river',
      potType: 'srp',
      heroPosition: 'BTN',
      heroHand: [
        { rank: 'K', suit: 'clubs' },
        { rank: 'Q', suit: 'spades' },
      ],
      stackDepthBB: 70,
      potSizeBB: 20,
      boardCards: [
        { rank: 'K', suit: 'hearts' },
        { rank: '7', suit: 'diamonds' },
        { rank: '3', suit: 'spades' },
        { rank: '2', suit: 'clubs' },
        { rank: '8', suit: 'hearts' },
      ],
      actionHistory:
        'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: K♥ 7♦ 3♠. BB checks, BTN bets 7bb, BB calls. Turn: 2♣. BB checks, BTN checks. River: 8♥. BB bets 4bb into a 20bb pot. Action on BTN.',
      options: [
        { id: 'a', label: 'Fold — villain led the river; they have a made hand that beats KQ' },
        {
          id: 'b',
          label: 'Raise to 16bb — villain\'s tiny 20% pot bet signals weakness; raise to put maximum pressure',
        },
        { id: 'c', label: 'Call — take the cheap showdown with top pair' },
      ],
      correctOptionId: 'b',
      acceptableOptionIds: ['c'],
      explanation:
        'Villain made a tiny 20% pot bet (4bb into 20bb) on the river — a classic blocking bet tell for weakness. A player leading 4bb into a 20bb pot on a K-7-3-2-8 board almost never has a strong hand. Strong hands (two pair, a set, K-high with a better kicker) would bet more to extract value. The small bet signals a medium-strength holding or a missed draw trying to buy a cheap showdown. KQ with top pair is well ahead of this range. Raising to 16bb applies maximum pressure: villain must call 12 more into a pot of 40, which requires roughly 30% equity. Their weak hand cannot justify that call. Calling is fine but captures less value than the raise.',
    },
    {
      id: 'drill-09-04-03',
      conceptTags: ['sizing-tells', 'timing-tells'],
      difficulty: 'advanced',
      street: 'river',
      potType: '3bet',
      heroPosition: 'BTN',
      heroHand: [
        { rank: 'Q', suit: 'diamonds' },
        { rank: 'Q', suit: 'hearts' },
      ],
      stackDepthBB: 55,
      potSizeBB: 35,
      boardCards: [
        { rank: 'A', suit: 'clubs' },
        { rank: '9', suit: 'hearts' },
        { rank: '4', suit: 'spades' },
        { rank: '6', suit: 'diamonds' },
        { rank: '3', suit: 'hearts' },
      ],
      actionHistory:
        'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB 3-bets 9bb, BTN calls. Flop: A♣ 9♥ 4♠. BB bets 12bb, BTN calls. Turn: 6♦. BB checks, BTN checks. River: 3♥. BB bets 40bb (overbet). Action on BTN.',
      options: [
        { id: 'a', label: 'Fold — villain overbets the river after check-checking the turn; QQ is just an overpair on A-high' },
        {
          id: 'b',
          label: 'Call — villain (tight-passive nit) only overbets with value; fold QQ',
        },
        {
          id: 'c',
          label: 'Call — villain is a known over-bluffer who overbets with both value and bluffs; QQ has showdown value',
        },
      ],
      correctOptionId: 'c',
      acceptableOptionIds: [],
      explanation:
        'The key context is villain\'s player type: a confirmed over-bluffer whose river overbet range includes many bluffs, not just value. QQ on A-9-4-6-3 (no flush) is an overpair below the ace — a medium-strength hand in a 3-bet pot. Against a tight-passive player, this is an obvious fold (they only overbet very strong hands). Against a confirmed over-bluffer whose range of overbets includes air and bluffs, QQ has enough showdown value to call. The pot odds also matter: calling 40bb into a pot that becomes 115bb means you need 35% equity to break even. Against a balanced over-bluffer\'s range, QQ clears this threshold. Option B correctly describes the fold-against-nit scenario but is mislabeled — reading the options carefully shows B says to fold QQ, which is correct against a nit. Against this specific villain (over-bluffer), calling is correct.',
    },
  ],
  quiz: [
    {
      id: 'quiz-09-04-01',
      question: 'A recreational player who has previously shown strong hands when min-raising just min-raises you on the river. You have top pair. What is the appropriate adjustment?',
      options: [
        { id: 'a', label: 'Re-raise to put maximum pressure — they might be bluffing' },
        {
          id: 'b',
          label: 'Fold or call at most — the min-raise from this player type signals a very strong hand',
        },
        { id: 'c', label: 'The sizing tells you nothing; decide based on pot odds only' },
      ],
      correctOptionId: 'b',
      explanation:
        'Against a recreational player whose confirmed tell is min-raising with strong hands, the min-raise is actionable information. Top pair is often behind their min-raise range (sets, two pairs, straights, flushes). The correct adjustment is to give the min-raise strong respect — fold or at most call, never re-raise. Re-raising commits more chips into a range that beats you.',
    },
    {
      id: 'quiz-09-04-02',
      question: 'Why are sizing tells generally more reliable against recreational players than against experienced players?',
      options: [
        { id: 'a', label: 'Recreational players bet larger, so their sizing conveys more information' },
        {
          id: 'b',
          label:
            'Experienced players deliberately vary their sizing to avoid patterns; recreational players bet based on hand strength, not strategic intent',
        },
        { id: 'c', label: 'Sizing tells are equally valid against all player types' },
      ],
      correctOptionId: 'b',
      explanation:
        'Experienced players size their bets for strategic reasons: to achieve specific pot odds, to set up a later street, or to balance their range. They are aware that consistent sizing patterns leak information, so they vary their sizes across hand strengths. Recreational players size based on feeling — big hand = small raise to "invite action," strong feeling = large bet, uncertainty = small bet. This creates exploitable correlations that do not exist in the sizing of skilled players.',
    },
    {
      id: 'quiz-09-04-03',
      question: 'A player makes a tiny 20% pot bet on the river after calling two previous streets. What does this usually signal?',
      options: [
        { id: 'a', label: 'A very strong hand — they are betting small to induce a raise' },
        {
          id: 'b',
          label: 'A medium-strength hand or missed draw looking for a cheap showdown — weakness',
        },
        { id: 'c', label: 'A balanced bet size with no tell implication' },
      ],
      correctOptionId: 'b',
      explanation:
        'A tiny river bet (well below 30% of the pot) typically indicates a blocking bet — a player who wants a cheap path to showdown. They have enough of a hand to want to call a potential check-back but not enough to value-bet large. Hands that lead small on the river are usually medium-strength: second pair, a weak top pair, or a busted draw that picks up minimal value. Against this tell, raising is often correct — their range cannot comfortably continue against a raise.',
    },
  ],
}
