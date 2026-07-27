import type { Lesson } from '../../../types'

export const lessonTableSelection: Lesson = {
  id: 'lesson-09-05-table-selection',
  trackId: 'track-09',
  title: 'Table Selection and Game Selection',
  estimatedMinutes: 8,
  conceptTags: ['table-selection'],
  prerequisiteLessonIds: ['lesson-09-02-player-types'],
  content: {
    blocks: [
      {
        type: 'text',
        body: 'You have been grinding for two hours. You are up a decent amount. Then you notice: the two players who kept calling three streets with middle pair have both cashed out. The remaining five seats are occupied by players who track every action, size precisely, and fold correctly. The session that was comfortable and profitable has become a grind against the rake. The question is not whether you are good enough to beat these players. The question is whether you should be at this table at all.',
      },
      {
        type: 'text',
        body: 'The core principle is straightforward: most of the money you win at poker comes from players who are making significant strategic mistakes — primarily loose-passive calling stations and recreational players who play too many hands and fold too rarely. If a table has no such players, your edge shrinks dramatically. If a table has one or two clear recreational players, the entire table becomes profitable regardless of the skill level of the other regulars.',
      },
      {
        type: 'callout',
        variant: 'rule',
        title: 'The "one fish" rule',
        body: 'One significant recreational player at a table can make the game profitable for multiple skilled players simultaneously. The recreational player\'s chips gradually redistribute to the players who best exploit their tendencies. You do not need to be the only skilled player in the game to profit — you need to be better than the worst player, and ideally positioned to get into pots with them.',
      },
      {
        type: 'text',
        body: '**Seat selection** within a table matters too. If you identify a loose-aggressive player who creates large pots and fires frequently, you want to sit **to their left** — you will have position on them in most pots, seeing their action before you must decide. If there is a loose-passive calling station in the game, sitting to their **right** is optimal — you act before them, giving you the opportunity to raise and isolate them heads-up without interference from players acting after you.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'How to read a live table for recreational players',
        body: 'Indicators of recreational players at a live table:\n• Players who limp frequently (calling preflop without raising)\n• Players who are not paying attention to the action (phone, talking)\n• Players who react emotionally to bad beats or big wins\n• Players who splash their chips, bet carelessly, or do not know the rules well\n• Players with a small or disorganized chip stack\n• Players wearing sports jerseys at a casino (light joke, but often true)\n\nIndicators of strong regulars: clean chip stacks, tracking the action carefully, consistent, measured bet sizes, no emotional reactions.',
      },
      {
        type: 'text',
        body: '**When to leave a table.** If all the recreational players have left, the game has become a table of regulars grinding against each other with minimal edges. The rake becomes the main cost, and the expected win rate drops sharply. The disciplined move is to cash out and either find a better table or leave the casino. Many players stay at tough tables out of ego — "I can beat these guys" — even when the math says otherwise.',
      },
      {
        type: 'text',
        body: '**Online table selection** follows the same principles but with tools. In online poker, HUD (Heads Up Display) software shows VPIP and other stats for every player. Tables with high average VPIP (more players voluntarily entering pots) are softer than tables with low average VPIP. Waiting lists for games with known recreational players, avoiding tables populated entirely by database-tracked regulars, and seeking tables with statistically loose players are all standard practices in online games.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Ego is the enemy of table selection',
        body: 'Many developing players feel that choosing easier games is "cheating" or intellectually unsatisfying — they want to prove they can beat the hardest games. This mindset costs real money. Professional poker is not about proving something against the best competition; it is about maximizing profit. The best poker players in the world are not the ones who beat the hardest games — they are the ones who find and exploit every edge available, including the table they sit at.',
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'The 30% rule',
        body: 'A useful self-check at any table: "Can I identify at least one player here who is clearly making worse decisions than I am?" If the honest answer is no — if everyone at the table appears competent and disciplined — you might be the weakest player at the table, or the game is simply not profitable enough to justify the rake. Finding an easier game is not admitting defeat; it is making the correct strategic decision.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          '**Table selection**: choosing the game where your edge is greatest. At low-to-mid stakes, most EV comes from recreational players\' systematic mistakes — not from outplaying skilled regulars. The game you choose matters more than most strategic refinements.',
          '**Seat selection within a table**: sit to the LEFT of a loose-aggressive player (position on them in most pots). Sit to the RIGHT of a loose-passive calling station (isolate them before others can interfere).',
          'The **"one fish" rule**: one significant recreational player makes the entire table profitable for multiple skilled players. Their chips redistribute to whoever best exploits their tendencies — you do not need to be the only skilled player.',
          '**When to leave**: when all recreational players have left and the remaining table is skilled regulars. Ego ("I can beat these guys") keeps players too long in bad games. Discipline moves them to better ones.',
          'Online table selection: seek tables with high average VPIP (more voluntary play per flop = softer game). Avoid tables of database-tracked regulars. Waiting lists for games with known recreational players are standard practice.',
        ],
      },
    ],
  },
  drills: [
    {
      id: 'drill-09-05-01',
      conceptTags: ['table-selection'],
      difficulty: 'beginner',
      street: 'flop',
      potType: 'srp',
      heroPosition: 'BTN',
      heroHand: [
        { rank: 'A', suit: 'hearts' },
        { rank: 'K', suit: 'clubs' },
      ],
      stackDepthBB: 100,
      potSizeBB: 8,
      boardCards: [
        { rank: 'A', suit: 'spades' },
        { rank: '6', suit: 'diamonds' },
        { rank: '2', suit: 'clubs' },
      ],
      actionHistory:
        'UTG folds, HJ folds, CO folds, BTN raises 2.5bb, SB folds, BB calls. Flop: A♠ 6♦ 2♣. BB checks. Action on BTN.',
      options: [
        {
          id: 'a',
          label: 'Check — pot control; villain is a strong TAG regular',
        },
        {
          id: 'b',
          label: 'Bet 5bb — villain is a confirmed recreational player (limps 60%, rarely 3-bets); bet for thin value on the dry board',
        },
        {
          id: 'c',
          label: 'Bet 8bb — pot-sized bet to get stacks in quickly',
        },
      ],
      correctOptionId: 'b',
      acceptableOptionIds: ['a'],
      explanation:
        'Against a confirmed recreational player with loose-passive tendencies (high limp %, rarely 3-bets), AK on A-6-2 rainbow is top pair top kicker — a strong hand you should extract value from. A medium c-bet (60-65% pot) is optimal: the recreational player will call with any ace, any six, any two, or any pair they brought preflop. They do not fold easily. A pot-sized bet is too large and narrows the hands that call. A check concedes value against a player type who will call almost anything. The table-selection implication: being at this table with a loose-passive player in the BB is valuable — execute the value-bet exploit correctly.',
    },
    {
      id: 'drill-09-05-02',
      conceptTags: ['table-selection'],
      difficulty: 'intermediate',
      street: 'preflop',
      potType: 'srp',
      heroPosition: 'BTN',
      heroHand: [
        { rank: 'J', suit: 'diamonds' },
        { rank: 'T', suit: 'spades' },
      ],
      stackDepthBB: 100,
      potSizeBB: 2,
      boardCards: [],
      actionHistory: 'UTG folds, HJ folds, CO folds. Action on BTN.',
      options: [
        {
          id: 'a',
          label: 'Fold — JTs is borderline from BTN at a tough table of regulars',
        },
        {
          id: 'b',
          label: 'Raise to 2.5bb — JTs is a standard BTN open regardless of table composition',
        },
        {
          id: 'c',
          label: 'Raise to 3bb — the SB and BB are known recreational players; increase your open size slightly to build a larger pot for value',
        },
      ],
      correctOptionId: 'c',
      acceptableOptionIds: ['b'],
      explanation:
        'JTs is a clear BTN open regardless of table composition — it has strong playability, position, and positive EV. The table-selection insight here is the **sizing adjustment**: when recreational players are in the SB and BB, slightly larger opens (3-3.5bb) are profitable. Recreational players call too frequently and do not adjust to sizing changes. Building a slightly larger pot when you have position and a strong hand against wide-range callers is a small but meaningful edge. Standard 2.5bb is fine. Folding JTs from BTN is too tight.',
    },
    {
      id: 'drill-09-05-03',
      conceptTags: ['table-selection'],
      difficulty: 'advanced',
      street: 'river',
      potType: 'srp',
      heroPosition: 'CO',
      heroHand: [
        { rank: '8', suit: 'clubs' },
        { rank: '7', suit: 'diamonds' },
      ],
      stackDepthBB: 55,
      potSizeBB: 20,
      boardCards: [
        { rank: 'Q', suit: 'hearts' },
        { rank: '9', suit: 'spades' },
        { rank: '5', suit: 'clubs' },
        { rank: '4', suit: 'diamonds' },
        { rank: 'T', suit: 'spades' },
      ],
      actionHistory:
        'UTG folds, HJ folds, CO raises 2.5bb, BTN folds, SB folds, BB calls. Flop: Q♥ 9♠ 5♣. BB checks, CO bets 6bb, BB calls. Turn: 4♦. BB checks, CO bets 8bb, BB calls. River: T♠. BB checks. Action on CO.',
      options: [
        {
          id: 'a',
          label: 'Bet 15bb — bluff with the missed straight draw; villain might fold',
        },
        {
          id: 'b',
          label: 'Check — villain is one of four known strong regulars at the table; marginal bluffs vs. regulars are lower EV',
        },
        {
          id: 'c',
          label: 'Bet small 6bb — a small bet might fold out any medium holdings',
        },
      ],
      correctOptionId: 'b',
      acceptableOptionIds: [],
      explanation:
        'The table-selection concept applies here at the decision level: villain is a strong regular at a tough table. 87 missed completely on Q-9-5-4-T (no pair, no draw completed). Against a recreational player who calls too often, this river bluff is borderline at best. Against a skilled regular who pays attention and calls correctly, it is a clear -EV bluff. Marginal bluff spots against regulars should generally be passed up — the EV is close to zero or negative, and the correct play is to check behind and accept the small loss. The broader lesson: in a tough game, save your bluffs for cleaner spots or for when you are at a softer table where bluffs have more fold equity.',
    },
  ],
  quiz: [
    {
      id: 'quiz-09-05-01',
      question: 'Why is table selection considered one of the most important poker skills at lower stakes?',
      options: [
        {
          id: 'a',
          label: 'Because the rake is lower at certain tables than others',
        },
        {
          id: 'b',
          label:
            'Because most of your EV at low stakes comes from exploiting recreational players, not from outplaying skilled regulars — being in the right game matters more than minor strategic edges',
        },
        { id: 'c', label: 'Because the best players avoid certain tables, making those tables easier to beat' },
      ],
      correctOptionId: 'b',
      explanation:
        'At low-to-mid stakes, the vast majority of your expected profit comes from the recurring mistakes of recreational players. These players call too much, bluff too little in the right spots, and make consistent errors that you can systematically exploit. A table with no recreational players eliminates this primary profit source and reduces the game to skilled players grinding thin edges against the rake. Choosing games with recreational players is more valuable than any individual in-game strategy improvement.',
    },
    {
      id: 'quiz-09-05-02',
      question: 'Where should you ideally sit relative to a loose-aggressive (LAG) player at the table?',
      options: [
        { id: 'a', label: 'To their right — so you act before them and can raise to isolate' },
        {
          id: 'b',
          label: 'To their left — so you have position on them in most pots and see their action before deciding',
        },
        { id: 'c', label: 'Seat position relative to a LAG player does not matter' },
      ],
      correctOptionId: 'b',
      explanation:
        'Against a loose-aggressive player who creates large pots and fires frequently, position is critical. Sitting to their left means you act after them in most postflop situations — you can call their raises with strong hands, check-raise them, or fold the marginal spots based on their action. If you sit to their right, they have position on you and their aggression becomes harder to navigate. The best seat for exploiting any aggressive player is directly to their left.',
    },
    {
      id: 'quiz-09-05-03',
      question: 'When should you consider leaving a table?',
      options: [
        { id: 'a', label: 'Only when you are losing significantly — never leave a winning session early' },
        {
          id: 'b',
          label:
            'When all the recreational players have left and the remaining table is populated by strong regulars — your edge has disappeared',
        },
        { id: 'c', label: 'After two hours regardless of table composition — session length should be fixed' },
      ],
      correctOptionId: 'b',
      explanation:
        'The decision to leave a table should be based on the quality of the game, not how much you are currently winning or losing. If the recreational players who made the game profitable have left, the table has become much tougher. Continuing to play against a table of skilled regulars after the fish have gone is a common mistake driven by ego ("I was winning so I should stay") or sunk cost thinking. The disciplined move is to leave, find a better game, or stop for the session.',
    },
  ],
}
