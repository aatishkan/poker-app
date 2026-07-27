import { Link, useParams } from 'react-router-dom'
import { TRACK_MAP } from '../../data/tracks'
import { LESSON_MAP } from '../../data/lessons'
import { useProgressStore } from '../../store/progressStore'

export default function TrackPage() {
  const { trackId } = useParams<{ trackId: string }>()
  const track = trackId ? TRACK_MAP[trackId] : null
  const progress = useProgressStore()

  if (!track) {
    return (
      <div className="p-6 text-center text-gray-400">
        Track not found. <Link to="/learn" className="text-yellow-400">Back to Learn</Link>
      </div>
    )
  }

  const lessons = track.lessonIds.map(id => LESSON_MAP[id]).filter(Boolean)
  const completedCount = lessons.filter(l => progress.completedLessonIds.includes(l.id)).length
  const skippedCount = lessons.filter(l => progress.skippedLessonIds.includes(l.id)).length

  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <Link to="/learn" className="text-gray-400 hover:text-white text-sm mb-4 flex items-center gap-1 transition-colors">
        ← Tracks
      </Link>

      <div className="mb-6">
        <div className="text-yellow-400 text-sm font-semibold mb-1">Track {track.order}</div>
        <h1 className="text-2xl font-bold text-white">{track.title}</h1>
        <p className="text-gray-400 mt-2">{track.description}</p>
        <div className="flex gap-4 mt-3 text-sm text-gray-500">
          <span>✅ {completedCount} completed</span>
          <span>⏭ {skippedCount} skipped</span>
          <span>{lessons.length - completedCount - skippedCount} remaining</span>
        </div>
      </div>

      {/* Test out button */}
      <div className="mb-6">
        <Link
          to={`/learn/${track.id}/quiz`}
          className="inline-block border border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 rounded-lg px-4 py-2 text-sm font-semibold transition-colors"
        >
          Test out of this track
        </Link>
      </div>

      {/* Lesson list */}
      <div className="space-y-2">
        {lessons.map((lesson, idx) => {
          const isCompleted = progress.completedLessonIds.includes(lesson.id)
          const isSkipped = progress.skippedLessonIds.includes(lesson.id)
          const isDone = isCompleted || isSkipped

          return (
            <Link
              key={lesson.id}
              to={`/learn/${track.id}/${lesson.id}`}
              className="flex items-center gap-4 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-gray-700 rounded-xl p-4 transition-all"
            >
              <div className="text-lg w-8 text-center flex-shrink-0">
                {isCompleted ? '✅' : isSkipped ? '⏭' : (
                  <span className="text-gray-600 font-mono text-sm">{idx + 1}</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white font-medium truncate">{lesson.title}</div>
                <div className="text-gray-500 text-sm mt-0.5">
                  {lesson.estimatedMinutes} min
                  {lesson.drills.length > 0 && ` · ${lesson.drills.length} drills`}
                </div>
              </div>
              {isDone && (
                <div className="text-gray-600 text-sm flex-shrink-0">done</div>
              )}
              <span className="text-gray-600 flex-shrink-0">→</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
