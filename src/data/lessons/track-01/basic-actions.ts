import type { Lesson } from '../../../types'

export const lessonBasicActions: Lesson = {
  id: 'lesson-01-03-basic-actions',
  trackId: 'track-01',
  title: 'Basic Actions',
  estimatedMinutes: 6,
  conceptTags: ['basic-actions'],
  prerequisiteLessonIds: ['lesson-01-02-game-structure'],
  content: {
    blocks: [
      {
        type: 'text',
        body: 'When it is your turn to act, you have exactly five options. That is it. Every complex, agonizing decision you will ever face at a poker table — every bluff, every hero call, every laydown — reduces to choosing one of these five things. Most beginners know what the options are. The ones who win money understand when and why to choose each one.',
      },
      {
        type: 'callout',
        variant: 'rule',
        title: 'The five actions',
        body: '**Fold** — give up your hand, exit the pot, lose any chips already invested. | **Check** — pass without betting (only when no one has bet yet on this street). | **Call** — match the current bet to remain in the hand. | **Raise** — increase the bet, forcing others to call more or fold. | **All-in** — put all remaining chips into the pot.',
      },
      {
        type: 'text',
        body: '**Folding** is the most underappreciated skill in poker. Good players fold far more hands than they play — especially before the flop when they are out of position with weak cards. When you fold, you lose the chips already in the pot, but you cannot lose another chip from your stack. There is no shame in folding. In fact, the ability to fold a decent hand when the situation turns against you is one of the clearest markers of a developing player.',
      },
      {
        type: 'text',
        body: '**Checking** is the "wait and see" option. You pass without betting, the action moves to the next player, and you see what happens. You can only check when no one has bet yet on the current street. Once someone bets, your options narrow to call, raise, or fold — you cannot check when facing a bet. Many beginners equate checking with weakness, but that is wrong. Checking can disguise a strong hand, give you free information, or set up a trap.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'The check-raise — checking is not always passive',
        body: 'A **check-raise** is one of the most powerful moves in poker: you check, let your opponent bet, then raise over their bet after they take the bait. You look weak by checking, then announce serious strength with your raise. Opponents often cannot fold after committing chips to a bet. Check-raising extracts more value from strong hands and puts enormous pressure on bluffs. Keep it in your toolkit.',
      },
      {
        type: 'text',
        body: '**Calling** keeps you in the hand for the minimum commitment. It is the right choice when your hand is too good to fold but you do not want to build a bigger pot — maybe you are drawing, or the board is dangerous, or you want more information before committing heavily. The trap is calling too often with mediocre hands just to "see what happens." That habit is one of the most expensive leaks in poker.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'The calling station trap — why passive play loses money',
        body: 'When you only call, the only way you win is to have the best hand at showdown. When you raise, you get two paths to winning: the best hand at showdown, or making everyone else fold. That second path — winning without the best hand — is enormously valuable. It is why aggressive players outperform passive ones over the long run. The habit of calling just to see cards costs money every session.',
      },
      {
        type: 'text',
        body: '**Raising** is the most powerful action in the game. If you are the first to put in real money (beyond the blinds), you are "opening the pot." If someone has already bet and you put in more, you are "raising." Raising accomplishes two things simultaneously: it builds the pot when you have a strong hand, and it applies pressure that can force opponents to fold when you are bluffing. When you raise over someone who has already raised, that third bet is called a **3-bet** (blind post = bet 1, open raise = bet 2, re-raise = bet 3).',
      },
      {
        type: 'callout',
        variant: 'rule',
        title: 'Standard sizing — what to bet',
        body: 'Preflop, a standard opening raise is **2–3 big blinds (bb)**. Most players use 2.5bb as their default. Postflop, a standard bet is between **one-third and three-quarters of the pot size**. You will study bet sizing in depth later — for now, 2.5bb preflop and half the pot postflop are solid defaults that will not get you into trouble.',
      },
      {
        type: 'text',
        body: '**Going all-in** means betting every chip you have left. It is often just a large raise or call. One important rule: if you go all-in for less than the current bet — say you have 8bb left and face a 12bb raise — you can call for 8bb, but you are only eligible to win the portion of the pot that matches your contribution. The excess forms a **side pot** that you cannot win. Side pots add complexity, but you will not encounter them often in standard play.',
      },
      {
        type: 'text',
        body: 'The practical lesson from all five actions comes down to this: most beginners call too often with mediocre hands. A cleaner approach is to ask yourself, "Is this hand strong enough to raise?" If yes, raise. If not, consider whether folding is better than calling. This "raise or fold" mindset does not apply to every situation, but developing it as a default habit will improve your game faster than almost anything else in this lesson.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          '**Raising** gives you two ways to win: best hand at showdown, or everyone folds. **Calling** gives you only one way: best hand at showdown. This is why aggression outperforms passivity.',
          '**Checking** is not weakness — it is information gathering. A check-raise is one of the strongest plays in poker.',
          'Most losing players call too often with mediocre hands. Develop the habit of "is this raise-worthy? If not, is folding better than calling?"',
          '**Folding is free** — you cannot lose more chips on a hand once you fold. Protecting your stack by folding bad spots is a skill, not a failure.',
          'Standard preflop raise: **2–3bb**. Standard postflop bet: **one-third to three-quarters of the pot**. Memorize these defaults before worrying about advanced sizing.',
        ],
      },
    ],
  },
  drills: [
    {
      id: 'drill-01-03-01',
      conceptTags: ['basic-actions', 'preflop-fundamentals'],
      difficulty: 'beginner',
      street: 'preflop',
      potType: 'srp',
      heroPosition: 'BTN',
      heroHand: [
        { rank: 'A', suit: 'hearts' },
        { rank: 'K', suit: 'diamonds' },
      ],
      stackDepthBB: 100,
      potSizeBB: 1.5,
      boardCards: [],
      actionHistory: 'UTG folds, HJ folds, CO folds. Action on BTN.',
      options: [
        { id: 'a', label: 'Raise to 2.5bb' },
        { id: 'b', label: 'Limp (call 1bb)' },
        { id: 'c', label: 'Fold' },
      ],
      correctOptionId: 'a',
      acceptableOptionIds: [],
      explanation: 'Ace-King offsuit (AKo) is one of the five best starting hands in poker. You always raise — never limp. Raising builds the pot with a strong hand, forces the blinds to make a decision under pressure, and gives you the initiative heading into the flop. Limping lets SB and BB see a cheap flop against your premium hand. Folding AKo from the BTN would be a catastrophic waste of one of your best holdings.',
    },
    {
      id: 'drill-01-03-02',
      conceptTags: ['basic-actions'],
      difficulty: 'beginner',
      street: 'flop',
      potType: 'srp',
      heroPosition: 'BTN',
      heroHand: [
        { rank: 'K', suit: 'spades' },
        { rank: 'Q', suit: 'hearts' },
      ],
      stackDepthBB: 97.5,
      potSizeBB: 5,
      boardCards: [
        { rank: 'K', suit: 'hearts' },
        { rank: '8', suit: 'diamonds' },
        { rank: '3', suit: 'clubs' },
      ],
      actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: K♥ 8♦ 3♣. BB checks. Action on BTN.',
      options: [
        { id: 'a', label: 'Bet 3bb' },
        { id: 'b', label: 'Check behind' },
        { id: 'c', label: 'Fold' },
      ],
      correctOptionId: 'a',
      acceptableOptionIds: ['b'],
      explanation: 'You flopped top pair top kicker (KQ on K-8-3). BB checked, which typically signals weakness. Betting here does two things: it builds the pot with your strong hand, and it charges BB if they have a draw or weaker pair. Checking behind is not terrible — you keep the pot manageable — but betting for value is the more aggressive and more profitable line on this dry board. Folding top pair would be a major mistake.',
    },
    {
      id: 'drill-01-03-03',
      conceptTags: ['basic-actions'],
      difficulty: 'beginner',
      street: 'flop',
      potType: 'srp',
      heroPosition: 'BB',
      heroHand: [
        { rank: '7', suit: 'diamonds' },
        { rank: '2', suit: 'clubs' },
      ],
      stackDepthBB: 97.5,
      potSizeBB: 5,
      boardCards: [
        { rank: 'A', suit: 'spades' },
        { rank: 'K', suit: 'hearts' },
        { rank: 'J', suit: 'diamonds' },
      ],
      actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♠ K♥ J♦. Action on BB.',
      options: [
        { id: 'a', label: 'Bet — take control before BTN bets' },
        { id: 'b', label: 'Check' },
        { id: 'c', label: 'Fold immediately' },
      ],
      correctOptionId: 'b',
      acceptableOptionIds: [],
      explanation: 'You have 7-2 offsuit — the worst starting hand in poker — on an A-K-J board that hits BTN\'s range hard. The correct action is to check. Never fold before your opponent bets; checking costs nothing and keeps your options open. If BTN checks back, wonderful — you got a free turn. If BTN bets (likely), then fold. Betting out as a bluff here is poor: on a board this connected to BTN\'s preflop raising range, they will frequently call or raise, and you have zero equity to fall back on.',
    },
  ],
}
