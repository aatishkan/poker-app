import { useState } from 'react'
import { useProgressStore } from '../store/progressStore'
import { ALL_TRACKS } from '../data/tracks'
import { ALL_LESSONS } from '../data/lessons'
import { CONCEPT_TAGS } from '../data/concept-tags'
import PlacementQuiz from '../components/quiz/PlacementQuiz'
import type { Track } from '../types'

export default function Progress() {
  const progress = useProgressStore()
  const [quizTrack, setQuizTrack] = useState<Track | null>(null)

  const doneLessons = new Set([...progress.completedLessonIds, ...progress.skippedLessonIds])
  const totalLessons = ALL_LESSONS.length

  // Tracks with at least 1 lesson done
  const tracksExplored = ALL_TRACKS.filter(track =>
    track.lessonIds.some(id => doneLessons.has(id))
  ).length

  // Total drills attempted (no score tracking)
  const totalAttempted = Object.values(progress.drillResults).reduce((sum, arr) => sum + arr.length, 0)

  // Concepts with at least 1 attempt — sorted by most practiced
  const exploredConcepts = Object.entries(progress.conceptMastery)
    .filter(([, m]) => m.attempted > 0)
    .sort((a, b) => b[1].attempted - a[1].attempted)

  if (quizTrack) {
    return (
      <PlacementQuiz
        track={quizTrack}
        onComplete={(passed) => {
          if (passed) progress.testOutTrack(quizTrack.id, quizTrack.lessonIds)
          setQuizTrack(null)
        }}
        onExit={() => setQuizTrack(null)}
      />
    )
  }

  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Progress</h1>
      </div>

      {/* Summary — 4 activity stats (2×2 grid) */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <div className="text-2xl font-bold text-white">
            {doneLessons.size}
            <span className="text-gray-500 text-sm font-normal">/{totalLessons}</span>
          </div>
          <div className="text-gray-400 text-sm mt-1">Lessons completed</div>
          <div className="w-full bg-gray-800 rounded-full h-1.5 mt-3">
            <div
              className="bg-yellow-400 h-1.5 rounded-full transition-all"
              style={{ width: `${totalLessons > 0 ? (doneLessons.size / totalLessons) * 100 : 0}%` }}
            />
          </div>
        </div>
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <div className="text-2xl font-bold text-white">
            {tracksExplored}
            <span className="text-gray-500 text-sm font-normal">/{ALL_TRACKS.length}</span>
          </div>
          <div className="text-gray-400 text-sm mt-1">Tracks explored</div>
          <div className="w-full bg-gray-800 rounded-full h-1.5 mt-3">
            <div
              className="bg-yellow-400 h-1.5 rounded-full transition-all"
              style={{ width: `${ALL_TRACKS.length > 0 ? (tracksExplored / ALL_TRACKS.length) * 100 : 0}%` }}
            />
          </div>
        </div>
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <div className="text-2xl font-bold text-white">{totalAttempted}</div>
          <div className="text-gray-400 text-sm mt-1">Drills practiced</div>
        </div>
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <div className="text-2xl font-bold text-white">{exploredConcepts.length}</div>
          <div className="text-gray-400 text-sm mt-1">Concepts touched</div>
        </div>
      </div>

      {/* Track progress */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Track Progress</h2>
        <div className="space-y-2">
          {ALL_TRACKS.map(track => {
            const lessons = track.lessonIds.map(id => ALL_LESSONS.find(l => l.id === id)).filter(Boolean)
            const completed = lessons.filter(l => progress.completedLessonIds.includes(l!.id)).length
            const skipped = lessons.filter(l => progress.skippedLessonIds.includes(l!.id)).length
            const done = completed + skipped
            const testedOut = progress.hasTestedOut(track.id)

            return (
              <div key={track.id} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-gray-500 text-xs">Track {track.order}</span>
                    <div className="text-white font-medium">{track.title}</div>
                  </div>
                  <div className="text-right">
                    {testedOut && (
                      <span className="text-yellow-400 text-xs font-semibold bg-yellow-400/10 px-2 py-0.5 rounded-full">
                        Tested out
                      </span>
                    )}
                    <div className="text-gray-400 text-sm mt-1">{done}/{lessons.length}</div>
                  </div>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                  <div
                    className="bg-yellow-400 h-1.5 rounded-full transition-all"
                    style={{ width: `${lessons.length > 0 ? (done / lessons.length) * 100 : 0}%` }}
                  />
                </div>
                <button
                  onClick={() => setQuizTrack(track)}
                  className="mt-2 text-xs text-yellow-400 hover:text-yellow-300 transition-colors"
                >
                  {testedOut ? 'Retake placement quiz' : 'Take placement quiz'}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Concepts explored */}
      {exploredConcepts.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Concepts Explored</h2>
          <div className="space-y-2">
            {exploredConcepts.map(([tag, mastery]) => {
              const meta = CONCEPT_TAGS[tag]
              return (
                <div key={tag} className="bg-gray-900 border border-gray-800 rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm font-medium">{meta?.displayName ?? tag}</span>
                    <span className="text-gray-500 text-xs">
                      {mastery.attempted} drill{mastery.attempted !== 1 ? 's' : ''} practiced
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
