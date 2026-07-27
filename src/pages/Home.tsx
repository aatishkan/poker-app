import { Link } from 'react-router-dom'
import { useProgressStore } from '../store/progressStore'
import { ALL_TRACKS } from '../data/tracks'
import { ALL_LESSONS } from '../data/lessons'

export default function Home() {
  const { completedLessonIds, skippedLessonIds, drillResults } = useProgressStore()
  const doneLessons = new Set([...completedLessonIds, ...skippedLessonIds])
  const totalLessons = ALL_LESSONS.length
  const totalDrills = Object.values(drillResults).reduce((sum, arr) => sum + arr.length, 0)

  // Find the next lesson to continue
  const nextLesson = ALL_LESSONS.find(l => !doneLessons.has(l.id))
  const nextTrack = nextLesson ? ALL_TRACKS.find(t => t.id === nextLesson.trackId) : null

  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">
          Poker<span className="text-yellow-400">IQ</span>
        </h1>
        <p className="text-gray-400 mt-1">No Limit Texas Hold'em</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-gray-900 rounded-xl p-4 text-center border border-gray-800">
          <div className="text-2xl font-bold text-white">{doneLessons.size}</div>
          <div className="text-gray-400 text-sm mt-1">of {totalLessons} lessons</div>
        </div>
        <div className="bg-gray-900 rounded-xl p-4 text-center border border-gray-800">
          <div className="text-2xl font-bold text-yellow-400">{totalDrills}</div>
          <div className="text-gray-400 text-sm mt-1">drills done</div>
        </div>
        <div className="bg-gray-900 rounded-xl p-4 text-center border border-gray-800">
          <div className="text-2xl font-bold text-white">
            {totalLessons > 0 ? Math.round((doneLessons.size / totalLessons) * 100) : 0}%
          </div>
          <div className="text-gray-400 text-sm mt-1">complete</div>
        </div>
      </div>

      {/* Continue / Start */}
      {nextLesson && nextTrack ? (
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
            Continue where you left off
          </h2>
          <Link
            to={`/learn/${nextTrack.id}/${nextLesson.id}`}
            className="block bg-red-600 hover:bg-red-500 text-white rounded-xl p-5 transition-colors"
          >
            <div className="text-xs font-semibold opacity-70 uppercase tracking-wider mb-1">
              Track {nextTrack.order} · {nextTrack.title}
            </div>
            <div className="text-xl font-bold">{nextLesson.title}</div>
            <div className="text-sm opacity-70 mt-1">{nextLesson.estimatedMinutes} min read →</div>
          </Link>
        </div>
      ) : (
        <div className="mb-8">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-5 text-center">
            <div className="text-3xl mb-2">🏆</div>
            <div className="text-white font-bold text-lg">All lessons complete!</div>
            <div className="text-gray-400 text-sm mt-1">Practice your skills in the Drill Bank</div>
          </div>
        </div>
      )}

      {/* Track overview (replaces Quick Access) */}
      <div>
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
          {ALL_TRACKS.length} tracks · {totalLessons} lessons
        </h2>
        <div className="space-y-2">
          {ALL_TRACKS.slice(0, 3).map(track => {
            const trackDone = track.lessonIds.filter(id => doneLessons.has(id)).length
            const pct = track.lessonIds.length > 0 ? (trackDone / track.lessonIds.length) * 100 : 0
            return (
              <Link
                key={track.id}
                to={`/learn/${track.id}`}
                className="flex items-center gap-3 bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-xl p-3 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-white text-sm font-medium truncate">{track.title}</div>
                  <div className="w-full bg-gray-800 rounded-full h-1 mt-1.5">
                    <div
                      className="bg-yellow-400 h-1 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <span className="text-gray-600 text-xs flex-shrink-0">{trackDone}/{track.lessonIds.length}</span>
              </Link>
            )
          })}
          {ALL_TRACKS.length > 3 && (
            <Link
              to="/learn"
              className="block text-center text-yellow-400 hover:text-yellow-300 text-sm py-2 transition-colors"
            >
              View all {ALL_TRACKS.length} tracks →
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
