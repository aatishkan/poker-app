import type { Track } from '../../types'

export const track02: Track = {
  id: 'track-02',
  order: 2,
  title: 'Position & Ranges',
  description: 'The six seats, why your position at the table changes everything, and the opening ranges that form the foundation of winning play.',
  lessonIds: [
    'lesson-02-01-positions',
    'lesson-02-02-position-advantage',
    'lesson-02-03-preflop-hand-categories',
    'lesson-02-04-opening-ranges',
    'lesson-02-05-bb-defense',
  ],
  passThreshold: 4,
  placementQuiz: [
    {
      id: 'q02-01',
      question: 'In a 6-max game, which position acts last preflop?',
      options: [
        { id: 'a', label: 'Big Blind (BB)' },
        { id: 'b', label: 'Small Blind (SB)' },
        { id: 'c', label: 'Button (BTN)' },
        { id: 'd', label: 'Cutoff (CO)' },
      ],
      correctOptionId: 'a',
      explanation: 'Preflop, the big blind acts last because they already have money in the pot and get to "close the action." Postflop, however, the SB and BB are in early position and must act first — position flips.',
    },
    {
      id: 'q02-02',
      question: 'Why is the Button (BTN) considered the best position in poker?',
      options: [
        { id: 'a', label: 'The Button gets to see all community cards first' },
        { id: 'b', label: 'The Button acts last on every postflop street, gaining maximum information' },
        { id: 'c', label: 'The Button never has to post a blind' },
        { id: 'd', label: 'The Button gets to muck hands without showing them' },
      ],
      correctOptionId: 'b',
      explanation: 'The BTN acts last on the flop, turn, and river — this is the most powerful positional advantage in poker. Acting last means you see all opponent actions before deciding, giving you maximum information at every decision point.',
    },
    {
      id: 'q02-03',
      question: 'What is the correct order of 6-max positions from earliest to latest to act preflop?',
      options: [
        { id: 'a', label: 'UTG → HJ → CO → BTN → SB → BB' },
        { id: 'b', label: 'BB → SB → BTN → CO → HJ → UTG' },
        { id: 'c', label: 'SB → BB → UTG → HJ → CO → BTN' },
        { id: 'd', label: 'BTN → CO → HJ → UTG → SB → BB' },
      ],
      correctOptionId: 'a',
      explanation: 'Preflop action starts with UTG (Under the Gun, directly left of BB), then HJ (Hijack), CO (Cutoff), BTN (Button), SB (Small Blind), and finally BB (Big Blind), who acts last preflop.',
    },
    {
      id: 'q02-04',
      question: 'You\'re in the Cutoff (CO) and it folds to you. What does "opening range" refer to?',
      options: [
        { id: 'a', label: 'The range of hands you would call with if someone raises' },
        { id: 'b', label: 'The range of hands you would raise with as the first player to enter the pot' },
        { id: 'c', label: 'The range of hands you check behind with on the flop' },
        { id: 'd', label: 'The range of hands you show at showdown' },
      ],
      correctOptionId: 'b',
      explanation: 'An "opening range" is the set of hands you raise with when first entering the pot (no previous caller or raiser). Each position has a different opening range — wider in late position (BTN, CO) and tighter in early position (UTG).',
    },
    {
      id: 'q02-05',
      question: 'Which position should generally have the WIDEST opening range?',
      options: [
        { id: 'a', label: 'UTG (Under the Gun)' },
        { id: 'b', label: 'SB (Small Blind)' },
        { id: 'c', label: 'BTN (Button)' },
        { id: 'd', label: 'HJ (Hijack)' },
      ],
      correctOptionId: 'c',
      explanation: 'The Button opens the widest range (roughly 45-55% of hands in GTO play) because it has positional advantage over every player postflop. UTG opens the tightest range (~15-20%) because it faces 5 players who could have premium hands behind.',
    },
    {
      id: 'q02-06',
      question: 'The BB is facing a BTN open. What is a key reason the BB can defend wider than most positions?',
      options: [
        { id: 'a', label: 'The BB already has a blind invested, improving their pot odds to call' },
        { id: 'b', label: 'The BB acts first postflop, giving them an information advantage' },
        { id: 'c', label: 'The BB gets to see all community cards for free' },
        { id: 'd', label: 'The BB can only call, never raise' },
      ],
      correctOptionId: 'a',
      explanation: 'The BB already has 1bb invested as a forced bet. When calling a 2.5bb BTN raise, they only need to add 1.5bb more into a pot that will be ~4bb — better odds than any other player faces. This means the BB can profitably defend a wider range.',
    },
    {
      id: 'q02-07',
      question: 'What does "position advantage" mean in practice during a hand?',
      options: [
        { id: 'a', label: 'The positional player can bet more chips' },
        { id: 'b', label: 'The positional player sees opponent actions before making their own decision on every street' },
        { id: 'c', label: 'The positional player has a stronger hand on average' },
        { id: 'd', label: 'The positional player gets a discount on the rake' },
      ],
      correctOptionId: 'b',
      explanation: 'Acting in position means your opponent reveals information (bets, checks, raises) before you must commit chips. You can exploit this — check back to control pot size, or bet when they show weakness. Acting out of position forces decisions without this information.',
    },
  ],
}
