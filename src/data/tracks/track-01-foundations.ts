import type { Track } from '../../types'

export const track01: Track = {
  id: 'track-01',
  order: 1,
  title: 'Foundations',
  description: 'The absolute basics: hand rankings, how a hand plays out, and the four actions every player must know.',
  lessonIds: [
    'lesson-01-01-hand-rankings',
    'lesson-01-02-game-structure',
    'lesson-01-03-basic-actions',
  ],
  passThreshold: 4,
  placementQuiz: [
    {
      id: 'q01-01',
      question: 'Which hand beats which in Texas Hold\'em?',
      options: [
        { id: 'a', label: 'Two pair beats a flush' },
        { id: 'b', label: 'A straight beats a full house' },
        { id: 'c', label: 'A flush beats a straight' },
        { id: 'd', label: 'Three of a kind beats a straight' },
      ],
      correctOptionId: 'c',
      explanation: 'A flush (five cards of the same suit) beats a straight (five consecutive cards). The ranking from lowest to highest is: high card → pair → two pair → three of a kind → straight → flush → full house → four of a kind → straight flush → royal flush.',
    },
    {
      id: 'q01-02',
      question: 'In a standard 6-max no-limit Hold\'em cash game, who posts the small blind?',
      options: [
        { id: 'a', label: 'The player to the left of the big blind' },
        { id: 'b', label: 'The player to the left of the dealer button' },
        { id: 'c', label: 'The player on the dealer button' },
        { id: 'd', label: 'The player to the right of the dealer button' },
      ],
      correctOptionId: 'b',
      explanation: 'The small blind is posted by the player immediately to the left of the dealer button. The big blind is posted by the player one seat further to the left (two seats left of the button).',
    },
    {
      id: 'q01-03',
      question: 'What does "checking" mean in poker?',
      options: [
        { id: 'a', label: 'Folding your hand without losing any chips' },
        { id: 'b', label: 'Passing the action without betting (only allowed when no bet is facing you)' },
        { id: 'c', label: 'Matching the current bet' },
        { id: 'd', label: 'Looking at your opponent\'s cards' },
      ],
      correctOptionId: 'b',
      explanation: 'Checking means declining to bet and passing the action to the next player. You can only check when no bet has been made in the current street — if someone has bet, you must call, raise, or fold.',
    },
    {
      id: 'q01-04',
      question: 'What are the four betting streets in Texas Hold\'em, in order?',
      options: [
        { id: 'a', label: 'Preflop → Flop → River → Turn' },
        { id: 'b', label: 'Flop → Preflop → Turn → River' },
        { id: 'c', label: 'Preflop → Flop → Turn → River' },
        { id: 'd', label: 'Preflop → Turn → Flop → River' },
      ],
      correctOptionId: 'c',
      explanation: 'The streets in order are: Preflop (dealt 2 hole cards), Flop (3 community cards), Turn (4th community card), River (5th community card). Betting occurs after each street is dealt.',
    },
    {
      id: 'q01-05',
      question: 'You hold A♠K♥. The board is A♦A♣K♠. What do you have?',
      options: [
        { id: 'a', label: 'Full house (Aces full of Kings)' },
        { id: 'b', label: 'Three of a kind (Aces)' },
        { id: 'c', label: 'Two pair (Aces and Kings)' },
        { id: 'd', label: 'Four of a kind (Aces)' },
      ],
      correctOptionId: 'a',
      explanation: 'Your A♠K♥ combined with A♦A♣K♠ gives you three aces and two kings — a full house (Aces full of Kings). A full house is three of a kind plus a pair and ranks above a flush.',
    },
    {
      id: 'q01-06',
      question: 'When can a player go "all-in" in no-limit Hold\'em?',
      options: [
        { id: 'a', label: 'Only before the flop' },
        { id: 'b', label: 'Only if they have fewer chips than the current bet' },
        { id: 'c', label: 'At any point, for any amount up to their full stack' },
        { id: 'd', label: 'Only on the river' },
      ],
      correctOptionId: 'c',
      explanation: 'In no-limit Hold\'em, a player can bet or raise any amount up to their entire stack at any point in the hand. This is the defining feature of no-limit games — there is no cap on bet size.',
    },
  ],
}
