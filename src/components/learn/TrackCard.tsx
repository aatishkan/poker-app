import { Link } from 'react-router-dom'
import type { Track } from '../../types'
import { useProgressStore } from '../../store/progressStore'
import { LESSON_MAP } from '../../data/lessons'
import { cn } from '../common/cn'

interface Props {
  track: Track
}

export default function TrackCard({ track }: Props) {
  const progress = useProgressStore()
  const lessons = track.lessonIds.map(id => LESSON_MAP[id]).filter(Boolean)
  const completedCount = lessons.filter(l => progress.completedLessonIds.includes(l.id)).length
  const skippedCount = lessons.filter(l => progress.skippedLessonIds.includes(l.id)).length
  const doneCount = completedCount + skippedCount
  const allDone = doneCount === lessons.length
  const testedOut = progress.hasTestedOut(track.id)
  const pct = lessons.length > 0 ? (doneCount / lessons.length) * 100 : 0

  return (
    <div className="bg-gray-900 border border-gray-700 hover:border-gray-600 rounded-xl overflow-hidden transition-all">
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-gray-500 text-xs font-semibold">Track {track.order}</span>
              {testedOut && (
                <span className="text-yellow-400 text-xs bg-yellow-400/10 px-2 py-0.5 rounded-full">
                  Tested out
                </span>
              )}
              {allDone && !testedOut && (
                <span className="text-green-400 text-xs bg-green-400/10 px-2 py-0.5 rounded-full">
                  Complete
                </span>
              )}
            </div>
            <h3 className="text-white font-bold text-lg">{track.title}</h3>
            <p className="text-gray-400 text-sm mt-1 line-clamp-2">{track.description}</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1.5">
            <span>
              {completedCount > 0 && <span className="mr-2">✅ {completedCount}</span>}
              {skippedCount > 0 && <span>⏭ {skippedCount}</span>}
              {doneCount === 0 && <span>{lessons.length} lessons</span>}
            </span>
            <span>{doneCount}/{lessons.length}</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-1.5">
            <div
              className={cn(
                'h-1.5 rounded-full transition-all',
                allDone ? 'bg-green-500' : 'bg-yellow-400'
              )}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-4">
          <Link
            to={`/learn/${track.id}`}
            className="flex-1 text-center bg-gray-800 hover:bg-gray-700 text-white font-semibold py-2 rounded-lg text-sm transition-colors"
          >
            {doneCount === 0 ? 'Start' : allDone ? 'Review' : 'Continue'}
          </Link>
          <Link
            to={`/learn/${track.id}/quiz`}
            className="border border-gray-600 hover:border-yellow-400/60 hover:text-yellow-400 text-gray-400 font-semibold py-2 px-3 rounded-lg text-sm transition-colors"
          >
            Test out
          </Link>
        </div>
      </div>
    </div>
  )
}
