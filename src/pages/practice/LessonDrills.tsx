import { useState } from 'react'
import { ALL_LESSONS } from '../../data/lessons'
import { ALL_TRACKS } from '../../data/tracks'
import { useProgressStore } from '../../store/progressStore'
import ScenarioCard from '../../components/scenario/ScenarioCard'

export default function LessonDrills() {
  const progress = useProgressStore()
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null)
  const [drillIndex, setDrillIndex] = useState(0)

  const lessonsWithDrills = ALL_LESSONS.filter(l => l.drills.length > 0)

  // If a lesson is selected, show its drills
  if (selectedLessonId) {
    const lesson = ALL_LESSONS.find(l => l.id === selectedLessonId)
    if (!lesson) return null

    const current = lesson.drills[drillIndex]

    return (
      <div className="max-w-2xl mx-auto p-6 pb-24">
        <button
          onClick={() => { setSelectedLessonId(null); setDrillIndex(0) }}
          className="text-gray-400 hover:text-white mb-4 flex items-center gap-2 transition-colors text-sm"
        >
          ← Back to lessons
        </button>

        <h1 className="text-xl font-bold text-white mb-1">{lesson.title}</h1>
        <div className="text-gray-500 text-sm mb-6">
          Drill {drillIndex + 1} of {lesson.drills.length}
        </div>

        {current && (
          <div>
            <ScenarioCard key={current.id} scenario={current} onAnswer={() => {}} />
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setDrillIndex(i => Math.max(0, i - 1))}
                disabled={drillIndex === 0}
                className="flex-1 bg-gray-800 hover:bg-gray-700 disabled:opacity-30 text-white py-2 rounded-lg transition-colors"
              >
                ← Previous
              </button>
              <button
                onClick={() => setDrillIndex(i => Math.min(lesson.drills.length - 1, i + 1))}
                disabled={drillIndex === lesson.drills.length - 1}
                className="flex-1 bg-gray-800 hover:bg-gray-700 disabled:opacity-30 text-white py-2 rounded-lg transition-colors"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  // Lesson list
  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Lesson Drills</h1>
        <p className="text-gray-400 mt-1">Re-do drills from any lesson you've visited.</p>
      </div>

      <div className="space-y-2">
        {ALL_TRACKS.map(track => {
          const trackLessons = lessonsWithDrills.filter(l => l.trackId === track.id)
          if (trackLessons.length === 0) return null

          return (
            <div key={track.id}>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-4">
                Track {track.order}: {track.title}
              </div>
              {trackLessons.map(lesson => {
                const results = lesson.drills.flatMap(d => progress.getDrillResults(d.id))
                const lastAttempt = results.length > 0 ? results[results.length - 1] : null

                return (
                  <button
                    key={lesson.id}
                    onClick={() => { setSelectedLessonId(lesson.id); setDrillIndex(0) }}
                    className="w-full text-left flex items-center gap-4 bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-xl p-4 transition-all mb-2"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-white font-medium truncate">{lesson.title}</div>
                      <div className="text-gray-500 text-sm mt-0.5">
                        {lesson.drills.length} drills
                        {lastAttempt && (
                          <span className="ml-2 text-gray-600">
                            · Last: {new Date(lastAttempt.attemptedAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-gray-600">→</span>
                  </button>
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}
