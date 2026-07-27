import { Link } from 'react-router-dom'

export default function PracticeHome() {
  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Practice</h1>
        <p className="text-gray-400 mt-1">Three ways to sharpen your game.</p>
      </div>

      <div className="space-y-4">
        <Link
          to="/practice/drills"
          className="block bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-yellow-500 rounded-xl p-5 transition-all"
        >
          <div className="text-3xl mb-3">🎯</div>
          <h2 className="text-white font-bold text-lg">Drill Bank</h2>
          <p className="text-gray-400 mt-1 text-sm">
            A filterable feed of scenario cards. Filter by street, position, concept, and difficulty.
          </p>
          <div className="mt-3 text-yellow-400 text-sm font-semibold">Start drilling →</div>
        </Link>

        <Link
          to="/practice/lesson-drills"
          className="block bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-yellow-500 rounded-xl p-5 transition-all"
        >
          <div className="text-3xl mb-3">📖</div>
          <h2 className="text-white font-bold text-lg">Lesson Drills</h2>
          <p className="text-gray-400 mt-1 text-sm">
            Revisit drill sets from any lesson. Track your improvement over time.
          </p>
          <div className="mt-3 text-yellow-400 text-sm font-semibold">Browse lessons →</div>
        </Link>

        <Link
          to="/practice/table"
          className="block bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-yellow-500 rounded-xl p-5 transition-all"
        >
          <div className="text-3xl mb-3">🃏</div>
          <h2 className="text-white font-bold text-lg">Open Table</h2>
          <p className="text-gray-400 mt-1 text-sm">
            Play through full hands against AI opponents. Get a full breakdown after each hand.
          </p>
          <div className="mt-3 text-yellow-400 text-sm font-semibold">Deal a hand →</div>
        </Link>
      </div>
    </div>
  )
}
