import type { Lesson } from '../../../types'

export const lessonGameStructure: Lesson = {
  id: 'lesson-01-02-game-structure',
  trackId: 'track-01',
  title: 'Game Structure',
  estimatedMinutes: 8,
  conceptTags: ['game-structure'],
  prerequisiteLessonIds: ['lesson-01-01-hand-rankings'],
  content: {
    blocks: [
      {
        type: 'text',
        body: 'You sit down at the table. Chips get pushed to two players before anyone even sees a card. A disc moves around the table every hand. Cards fly out, then three cards land in the middle, then one, then another. Players bet, fold, call. Then it happens again. If you\'ve watched poker but never played, the ritual looks almost random. It isn\'t. Every single step follows an exact sequence that never changes, and once you understand why the sequence exists, the whole game starts to make sense.',
      },
      {
        type: 'callout',
        variant: 'rule',
        title: 'The blinds — why money goes in before cards are dealt',
        body: 'Two players post forced bets before every hand: the **Small Blind (SB)** posts half a big blind, and the **Big Blind (BB)** posts one big blind (the standard unit of currency in the game, abbreviated **BB** from here on). At a $1/$2 table, SB posts $1 and BB posts $2. These forced bets create a pot for every hand — without them, every player could simply wait for pocket Aces and fold everything else. The blinds make that strategy unprofitable and keep the game moving.',
      },
      {
        type: 'table-visual',
        config: {
          seats: [
            { position: 'BTN', label: 'BTN', stackBB: 100, isHero: false },
            { position: 'CO', label: 'CO', stackBB: 100, isHero: false },
            { position: 'HJ', label: 'HJ', stackBB: 100, isHero: false },
            { position: 'UTG', label: 'UTG', stackBB: 100, isHero: false },
            { position: 'SB', label: 'SB', stackBB: 99.5, isHero: false, highlight: true },
            { position: 'BB', label: 'BB', stackBB: 99, isHero: true, highlight: true },
          ],
          potBB: 1.5,
          dealerPosition: 'BTN',
          annotations: [
            { type: 'label', position: 'SB', text: 'Posts 0.5bb', color: '#f59e0b' },
            { type: 'label', position: 'BB', text: 'Posts 1bb', color: '#f59e0b' },
          ],
          caption: 'Before any cards are dealt, SB and BB post forced bets. The pot starts at 1.5bb.',
        },
      },
      {
        type: 'text',
        body: 'After the blinds post, the dealer gives every player two private **hole cards** face-down. Now the betting begins. This first stage — before any community cards appear — is called **preflop** (abbreviated as "PF"). Preflop action starts with the player to the left of the BB, a seat called **UTG (Under the Gun)** — named for the pressure of being first to act. Action moves clockwise through each player until it reaches the BB, who acts last preflop.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Why "Under the Gun" feels uncomfortable',
        body: 'UTG acts first preflop with zero information — they have no idea what five other players will do. That pressure is why it is called "Under the Gun," and it is why UTG must play a tight, conservative range. Every player acts after them, and any of those players could have a strong hand.',
      },
      {
        type: 'text',
        body: 'If no one raises preflop (everyone just calls the big blind), the BB has a special option: they can raise even though they already posted. This is called the **option**, and it exists because the BB was forced in — they deserve the chance to protect their investment. If someone raises preflop, the BB must call, re-raise (called a **3-bet**), or fold.',
      },
      {
        type: 'text',
        body: 'Once preflop betting concludes, the dealer places three cards face-up in the middle of the table. These shared cards are available to all players. This is **the flop**. A new round of betting begins — but notice something important: the action order changes. Preflop, the BB acts last. But on the flop (and every subsequent street), the SB acts first, followed by the BB, then UTG, all the way to the BTN (the dealer), who acts last. **The BTN acts last on every postflop street for the entire hand.** This is why the BTN seat is so powerful.',
      },
      {
        type: 'table-visual',
        config: {
          seats: [
            { position: 'BTN', label: 'BTN ⑥', stackBB: 97.5, isHero: true, highlight: true },
            { position: 'CO', label: 'CO ⑤', stackBB: 100, isHero: false },
            { position: 'HJ', label: 'HJ ④', stackBB: 100, isHero: false },
            { position: 'UTG', label: 'UTG ③', stackBB: 100, isHero: false },
            { position: 'SB', label: 'SB ①', stackBB: 99.5, isHero: false },
            { position: 'BB', label: 'BB ②', stackBB: 97, isHero: false },
          ],
          potBB: 6,
          dealerPosition: 'BTN',
          annotations: [
            { type: 'label', position: 'SB', text: 'Acts FIRST', color: '#ef4444' },
            { type: 'label', position: 'BTN', text: 'Acts LAST', color: '#22c55e' },
          ],
          caption: 'Postflop action order: SB → BB → UTG → HJ → CO → BTN. The BTN acts last every postflop street — all the way to the river.',
        },
      },
      {
        type: 'text',
        body: 'After the flop betting, a fourth community card is dealt face-up. This is **the turn**. Another round of betting, same order. Then a fifth and final community card — **the river**. One last betting round. If two or more players remain after the river betting ends, there is a **showdown**: players reveal their hole cards, and the best five-card hand wins the entire pot. The player who made the last aggressive action (bet or raise) typically shows first.',
      },
      {
        type: 'callout',
        variant: 'rule',
        title: 'The four streets in order',
        body: '**Preflop** — 2 hole cards dealt, betting starts at UTG, ends at BB. | **Flop** — 3 community cards dealt face-up, betting starts at SB (or first remaining player left of BTN). | **Turn** — 1 more community card, same betting order as flop. | **River** — 5th and final community card, same order. Last chance to bet before showdown.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'The order flip that surprises everyone',
        body: 'Most beginners assume that because the BB acts last preflop, they have an advantage. They don\'t — the BB acts last preflop because they\'re already invested, but they act first or second on every postflop street. The one seat that acts last every single street, preflop AND postflop, is the BTN. That positional consistency is why the BTN is the most profitable seat in poker.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'The **blinds** (SB = 0.5bb, BB = 1bb) are forced bets that create a pot every hand and prevent everyone from waiting for only premium hands.',
          'There are four betting rounds: **Preflop** (before any community cards), **Flop** (3 cards), **Turn** (4th card), **River** (5th card). Best five-card hand wins at showdown.',
          'Preflop action starts at **UTG** (left of BB) and ends at **BB**. Postflop action starts at **SB** (or first player left of BTN) and ends at **BTN**.',
          'The **BTN acts last on every postflop street** — this is why it is the most powerful seat in the game.',
          'If you make the last bet or raise, you show your hand first at showdown. Otherwise, you can **muck** (discard without showing) if you lose.',
        ],
      },
    ],
  },
  drills: [
    {
      id: 'drill-01-02-01',
      conceptTags: ['game-structure', 'basic-actions'],
      difficulty: 'beginner',
      street: 'preflop',
      potType: 'srp',
      heroPosition: 'UTG',
      heroHand: [
        { rank: 'A', suit: 'spades' },
        { rank: 'A', suit: 'hearts' },
      ],
      stackDepthBB: 100,
      potSizeBB: 1.5,
      boardCards: [],
      actionHistory: 'Action on UTG.',
      options: [
        { id: 'a', label: 'Limp (call the big blind for 1bb)' },
        { id: 'b', label: 'Raise to 2.5bb' },
        { id: 'c', label: 'Raise to 3bb' },
        { id: 'd', label: 'Fold' },
      ],
      correctOptionId: 'b',
      acceptableOptionIds: ['c'],
      explanation: 'Pocket Aces are the best starting hand in poker, and you always raise with them — never limp. Limping (just calling the big blind) lets everyone see a cheap flop against the best hand in the deck. A standard opening raise from UTG is 2.5–3bb. Raising builds the pot while your hand is strongest and gives you the initiative heading into the flop. Folding Aces is, of course, a catastrophic mistake.',
    },
    {
      id: 'drill-01-02-02',
      conceptTags: ['game-structure'],
      difficulty: 'beginner',
      street: 'flop',
      potType: 'srp',
      heroPosition: 'BB',
      heroHand: [
        { rank: 'K', suit: 'hearts' },
        { rank: 'Q', suit: 'spades' },
      ],
      stackDepthBB: 97.5,
      potSizeBB: 5,
      boardCards: [
        { rank: 'K', suit: 'spades' },
        { rank: '7', suit: 'diamonds' },
        { rank: '2', suit: 'clubs' },
      ],
      actionHistory: 'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: K♠ 7♦ 2♣. Action on BB (acts first postflop).',
      options: [
        { id: 'a', label: 'Bet 3bb into BTN' },
        { id: 'b', label: 'Check (let BTN act first)' },
        { id: 'c', label: 'Fold' },
      ],
      correctOptionId: 'b',
      acceptableOptionIds: ['a'],
      explanation: 'You flopped top pair top kicker (KQ on K-7-2 — the best possible kicker alongside the top board card). This is a strong hand, but as the BB you act first on every postflop street. Checking is often best: it lets you see what BTN does before committing more chips. If BTN bets, you can call or raise. If BTN checks, you can lead the turn. Folding top pair on a dry board is a mistake. Betting (called a "donk bet" when made out of position by the caller) is acceptable but less common at this stage.',
    },
  ],
}
