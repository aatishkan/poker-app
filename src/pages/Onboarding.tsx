import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProgressStore } from '../store/progressStore'
import { ALL_TRACKS } from '../data/tracks'
import PlacementQuiz from '../components/quiz/PlacementQuiz'
import type { Track } from '../types'

type OnboardingStep = 'choice' | 'quiz' | 'quiz-select'

export default function Onboarding() {
  const navigate = useNavigate()
  const { completeOnboarding, testOutTrack } = useProgressStore()
  const [step, setStep] = useState<OnboardingStep>('choice')
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null)

  function handleSelfSelect() {
    completeOnboarding()
    navigate('/learn')
  }

  function handleTakePlacement() {
    setStep('quiz-select')
  }

  function handleQuizTrackSelect(track: Track) {
    setSelectedTrack(track)
    setStep('quiz')
  }

  function handleQuizComplete(passed: boolean) {
    if (passed && selectedTrack) {
      testOutTrack(selectedTrack.id, selectedTrack.lessonIds)
    }
    // After first quiz, go to learn
    completeOnboarding()
    navigate('/learn')
  }

  // ── Step: choice ──────────────────────────────────────────────────────────
  if (step === 'choice') {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
        <div className="max-w-lg w-full text-center">
          {/* Logo / title */}
          <div className="mb-8">
            <span className="text-5xl">♠</span>
            <h1 className="text-4xl font-bold text-white mt-4">
              Poker<span className="text-yellow-400">IQ</span>
            </h1>
            <p className="text-gray-400 mt-3 text-lg">
              6-player No Limit Texas Hold'em, from the basics to advanced play.
            </p>
          </div>

          <h2 className="text-xl font-semibold text-white mb-6">
            Want to find your starting point?
          </h2>

          <div className="space-y-4">
            <button
              onClick={handleTakePlacement}
              className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-4 px-6 rounded-xl text-lg transition-colors"
            >
              Take placement quiz
              <p className="text-sm font-normal mt-1 opacity-75">
                5–7 questions per track to skip ahead
              </p>
            </button>

            <button
              onClick={handleSelfSelect}
              className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-4 px-6 rounded-xl text-lg transition-colors border border-gray-700"
            >
              I'll choose myself
              <p className="text-sm font-normal mt-1 text-gray-400">
                Start from Track 1 and go at your own pace
              </p>
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ── Step: quiz track select ────────────────────────────────────────────────
  if (step === 'quiz-select') {
    return (
      <div className="min-h-screen bg-gray-950 p-6">
        <div className="max-w-xl mx-auto">
          <button
            onClick={() => setStep('choice')}
            className="text-gray-400 hover:text-white mb-6 flex items-center gap-2 transition-colors"
          >
            ← Back
          </button>
          <h2 className="text-2xl font-bold text-white mb-2">Choose a track to test out of</h2>
          <p className="text-gray-400 mb-6">
            Pass the quiz and all lessons in that track will be marked complete.
            You can test out of any track from the Progress tab later.
          </p>

          <div className="space-y-3">
            {ALL_TRACKS.map(track => (
              <button
                key={track.id}
                onClick={() => handleQuizTrackSelect(track)}
                className="w-full text-left bg-gray-900 hover:bg-gray-800 border border-gray-700 hover:border-yellow-500 rounded-xl p-4 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-gray-500 text-sm">Track {track.order}</span>
                    <h3 className="text-white font-semibold">{track.title}</h3>
                    <p className="text-gray-400 text-sm mt-1">{track.description}</p>
                  </div>
                  <span className="text-gray-500 ml-4">→</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // ── Step: quiz ────────────────────────────────────────────────────────────
  if (step === 'quiz' && selectedTrack) {
    return (
      <PlacementQuiz
        track={selectedTrack}
        onComplete={handleQuizComplete}
        onExit={() => setStep('quiz-select')}
      />
    )
  }

  return null
}
