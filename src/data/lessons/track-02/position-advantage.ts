import type { Lesson } from '../../../types'

export const lessonPositionAdvantage: Lesson = {
  id: 'lesson-02-02-position-advantage',
  trackId: 'track-02',
  title: 'Why Position Changes Everything',
  estimatedMinutes: 10,
  conceptTags: ['position'],
  prerequisiteLessonIds: ['lesson-02-01-positions'],
  content: {
    blocks: [
      {
        type: 'text',
        body: 'Here is a thought experiment. You are playing against a friend and you want to see their cards before deciding whether to bet. That would be cheating, obviously. But in poker, one player essentially gets to do exactly that — every single hand. The player who acts last sees what the player who acts first does before committing chips. That is not cheating. It is just position. And it is worth more than any starting hand advantage.',
      },
      {
        type: 'text',
        body: 'Every bet, check, or raise tells a story. When you act before your opponent, you must write your story first — and your opponent gets to respond with full information about what you said. When you act after your opponent, you see their story before you say anything. Over a full hand — flop, turn, river, three streets of decisions — the player acting last makes three decisions with more information. The player acting first makes three decisions in the dark. This difference compounds.',
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Same hand, two completely different problems',
        body: 'You hold Q♥J♥ on a flop of K♠9♦3♣. No pair, a gutshot draw, nothing special yet. **In position (BTN):** your opponent checks. Now you choose: check behind for a free turn card, or bet to steal the pot. Both options are available. You have information. **Out of position (BB):** you must act first. Bet and opponent might raise, making you play a big pot with a draw and no made hand. Check and opponent bets — now you must call or fold without getting the free card. Same hand. Completely different decision tree. Position made all the difference.',
      },
      {
        type: 'text',
        body: 'The in-position player also controls something called **pot size**. When you act last on a street, you decide whether the pot stays small or gets big. You can bet your draws and value hands, knowing you will respond to raises with full information. You can check back hands that are strong but vulnerable, keeping the pot manageable. Out of position, pot control is much harder — you check not knowing if your opponent will bet, and you bet not knowing if your opponent will raise.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Position makes bluffs work better',
        body: 'A bluff succeeds when your opponent folds. In position, if your opponent checks the turn showing weakness, you bet and pick up the pot. Out of position, you must bet first — your opponent sees your bet and decides whether to call or raise with full knowledge that you acted without seeing their intention. Every bluff from out of position is harder to execute and easier to defend against than the same bluff from in position.',
      },
      {
        type: 'text',
        body: 'Position also determines how wide you can open preflop. UTG acts first with five players behind, and anyone who calls will have position on UTG postflop. To compensate, UTG opens roughly 15% of hands — only the strongest cards. The BTN faces only SB and BB behind it, acts last postflop the entire hand, and can profitably open around 45–50% of hands. The same 7♠5♠ that is a standard BTN open becomes a losing play from UTG because the hand will be played three streets out of position against players who likely hold better cards.',
      },
      {
        type: 'callout',
        variant: 'rule',
        title: 'Stealing the blinds — position lets you win pots you do not deserve',
        body: 'When it folds to the BTN with only SB and BB left, raising with almost any reasonable hand is profitable. Both players are in the blinds — they posted forced money with random cards and will be out of position postflop. This is called a **steal attempt**: applying positional pressure to take down the blinds before the flop. SB and BB must defend correctly or give up chips every orbit. This is why the BTN generates profit even with mediocre cards.',
      },
      {
        type: 'text',
        body: 'The Small Blind is the clearest example of structural disadvantage. SB acts second-to-last preflop but first on every postflop street — against everyone. SB pays a forced bet, cannot control whether the hand becomes heads-up or multiway, and then must lead the action on every street against players who have positional advantage. Studies of hand histories at every stake confirm the same result: the SB loses money on average. Not because players play it badly, but because the structure makes it nearly impossible to profit.',
      },
      {
        type: 'text',
        body: 'The concrete rule is simple: **play more hands from late position and fewer from early position.** From BTN and CO, even speculative holdings like small pairs and suited connectors become profitable — you will act last, extract maximum value when you hit, and bluff efficiently when you miss. From UTG and HJ, those same speculative hands become losing plays because they need position to realize their equity. Position is not decoration. It is the game.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Acting last means seeing your opponent\'s action before committing chips. Over three streets, this information advantage compounds into a massive edge.',
          'Position controls pot size: in position you decide whether pots stay small or grow large. Out of position you are reacting to someone else\'s decisions.',
          'The same hand has very different expected value in different seats. A speculative hand (suited connectors, small pair) that profits from BTN can lose money from UTG.',
          '**The BTN steals the blinds profitably** with a very wide range because both remaining opponents are in the worst positional seats and act first on every postflop street.',
          'The SB loses money in the long run for structural reasons — not bad play. First to act OOP on every postflop street against everyone at the table is an unwinnable positional deficit.',
        ],
      },
    ],
  },
  drills: [
    {
      id: 'drill-02-02-01',
      conceptTags: ['position'],
      difficulty: 'beginner',
      street: 'flop',
      potType: 'srp',
      heroPosition: 'BTN',
      heroHand: [
        { rank: 'A', suit: 'diamonds' },
        { rank: '9', suit: 'diamonds' },
      ],
      stackDepthBB: 97.5,
      potSizeBB: 5,
      boardCards: [
        { rank: 'A', suit: 'hearts' },
        { rank: '6', suit: 'clubs' },
        { rank: '2', suit: 'spades' },
      ],
      actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♥ 6♣ 2♠. BB checks. Action on BTN.',
      options: [
        { id: 'a', label: 'Bet 3bb — build the pot with top pair in position' },
        { id: 'b', label: 'Check behind — slow-play and keep the pot small' },
        { id: 'c', label: 'Bet pot-size — no draws, get maximum value now' },
      ],
      correctOptionId: 'a',
      acceptableOptionIds: ['b'],
      explanation: 'Top pair (A9 on A-6-2) in position is a standard bet. BB checked, signaling weakness. A small bet (about 50-60% of pot) builds value while keeping BB\'s weaker aces and pairs in the hand. The key positional benefit: you saw BB\'s check before deciding. If you were out of position, you would have to bet or check without that information. In position, every decision comes with more context.',
    },
    {
      id: 'drill-02-02-02',
      conceptTags: ['position'],
      difficulty: 'beginner',
      street: 'preflop',
      potType: 'srp',
      heroPosition: 'BTN',
      heroHand: [
        { rank: '9', suit: 'clubs' },
        { rank: '8', suit: 'clubs' },
      ],
      stackDepthBB: 100,
      potSizeBB: 1.5,
      boardCards: [],
      actionHistory: 'UTG folds, HJ folds, CO folds. Action on BTN.',
      options: [
        { id: 'a', label: 'Raise to 2.5bb — BTN can open wide' },
        { id: 'b', label: 'Limp (call 1bb)' },
        { id: 'c', label: 'Fold — suited connectors need a better spot' },
      ],
      correctOptionId: 'a',
      acceptableOptionIds: [],
      explanation: '9-8 suited (98s) is a standard BTN open. You are in the best seat with only SB and BB remaining. Suited connectors thrive in position — they hit disguised straights and flushes that get paid off, and in position you can control the pot when you miss. Folding 98s from BTN is too tight. Limping gives up initiative and invites multiway pots where suited connectors lose value.',
    },
    {
      id: 'drill-02-02-03',
      conceptTags: ['position'],
      difficulty: 'intermediate',
      street: 'flop',
      potType: '3bet',
      heroPosition: 'SB',
      heroHand: [
        { rank: 'Q', suit: 'hearts' },
        { rank: 'J', suit: 'hearts' },
      ],
      stackDepthBB: 96,
      potSizeBB: 8,
      boardCards: [
        { rank: 'Q', suit: 'spades' },
        { rank: '7', suit: 'clubs' },
        { rank: '3', suit: 'diamonds' },
      ],
      actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB 3-bets to 9bb, BB folds, BTN calls. Flop: Q♠ 7♣ 3♦. Action on SB.',
      options: [
        { id: 'a', label: 'Bet 5bb — you have top pair, bet for value' },
        { id: 'b', label: 'Check — let BTN bet into you, then respond' },
        { id: 'c', label: 'Bet pot-size — protect against draws' },
      ],
      correctOptionId: 'b',
      acceptableOptionIds: ['a'],
      explanation: 'You have top pair in a 3-bet pot, but you are out of position the entire hand — BTN acts after you on every street. Checking gives BTN the chance to c-bet (they will do so frequently as the caller), at which point you can raise or call with full information. If you bet and BTN raises, you face a difficult decision. Checking keeps the pot under control and forces BTN to put chips in first. This is the essence of out-of-position play: extract value without building a pot you cannot fully control.',
    },
  ],
}
