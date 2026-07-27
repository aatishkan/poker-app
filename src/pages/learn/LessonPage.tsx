import { useMemo } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { LESSON_MAP } from '../../data/lessons'
import { TRACK_MAP } from '../../data/tracks'
import { useProgressStore } from '../../store/progressStore'
import ContentRenderer from '../../components/learn/ContentRenderer'
import DrillSection from '../../components/learn/DrillSection'
import KeyTakeaways from '../../components/learn/KeyTakeaways'
import LessonQuizSection from '../../components/learn/LessonQuizSection'
import { QUESTION_BANK } from '../../data/quiz/questionBank'
import type { LessonQuizQuestion } from '../../types/lesson'

export default function LessonPage() {
  const { trackId, lessonId } = useParams<{ trackId: string; lessonId: string }>()
  const navigate = useNavigate()
  const lesson = lessonId ? LESSON_MAP[lessonId] : null
  const track = trackId ? TRACK_MAP[trackId] : null
  const {
    completeLesson, skipLesson, recordQuizResult,
    completedLessonIds, skippedLessonIds,
  } = useProgressStore()

  // Pull up to 5 questions from QUESTION_BANK for this lesson, shuffled each session.
  // Falls back to lesson.quiz if bank has none, or undefined (→ placeholder UI) if neither.
  const quizQuestions = useMemo((): LessonQuizQuestion[] | undefined => {
    if (!lesson) return undefined
    const matching = QUESTION_BANK.filter(q => q.lessonIds.includes(lesson.id))
    if (matching.length === 0) return lesson.quiz  // fall back to inline quiz data
    // Fisher-Yates shuffle so players see variety across retakes
    const shuffled = [...matching]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled.slice(0, 5).map(q => ({
      id: q.id,
      question: q.question,
      options: q.options.map(o => ({ id: o.id, label: o.text })),
      correctOptionId: q.correctOptionId,
      explanation: q.explanation,
    }))
  }, [lesson])  // re-shuffle only when lesson changes

  if (!lesson || !track) {
    return (
      <div className="p-6 text-center text-gray-400">
        Lesson not found. <Link to="/learn" className="text-yellow-400">Back to Learn</Link>
      </div>
    )
  }

  const isCompleted = completedLessonIds.includes(lesson.id)
  const isSkipped = skippedLessonIds.includes(lesson.id)
  const isDone = isCompleted || isSkipped

  // Find next lesson in track
  const lessonIndex = track.lessonIds.indexOf(lesson.id)
  const nextLessonId = track.lessonIds[lessonIndex + 1]
  const hasNextLesson = !!nextLessonId

  function goNext() {
    if (hasNextLesson) {
      navigate(`/learn/${trackId}/${nextLessonId}`)
    } else {
      navigate(`/learn/${trackId}`)
    }
  }

  function handleDrillsComplete() {
    completeLesson(lesson!.id)
    // Drills are optional practice after the quiz — no navigation here
  }

  function handleSkipDrills() {
    skipLesson(lesson!.id)
    goNext()
  }

  function handleQuizComplete(score: number, total: number) {
    recordQuizResult(lesson!.id, score, total)
    completeLesson(lesson!.id)
    // Show score summary briefly, then user can navigate
    setTimeout(goNext, 1800)
  }

  function handleSkipQuiz() {
    completeLesson(lesson!.id)
    goNext()
  }

  const hasNoDrills = lesson.drills.length === 0

  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/learn" className="hover:text-gray-300 transition-colors">Learn</Link>
        <span>/</span>
        <Link to={`/learn/${trackId}`} className="hover:text-gray-300 transition-colors">{track.title}</Link>
        <span>/</span>
        <span className="text-gray-300">{lesson.title}</span>
      </div>

      {/* Lesson header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          {isCompleted && <span className="text-lg">✅</span>}
          {isSkipped && <span className="text-lg">⏭</span>}
          <h1 className="text-2xl font-bold text-white">{lesson.title}</h1>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <span>{lesson.estimatedMinutes} min read</span>
          {lesson.conceptTags.length > 0 && (
            <>
              <span>·</span>
              <div className="flex gap-2 flex-wrap">
                {lesson.conceptTags.map(tag => (
                  <span key={tag} className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded-full text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="mb-10">
        <ContentRenderer content={lesson.content} />
      </div>

      {/* Key takeaways */}
      <KeyTakeaways lesson={lesson} />

      {/* Quiz section — comes before drills */}
      {!isDone || isCompleted ? (
        <LessonQuizSection
          questions={quizQuestions}
          onComplete={handleQuizComplete}
          onSkip={handleSkipQuiz}
          isDone={isDone}
        />
      ) : null}

      {/* Drills section — optional practice after quiz */}
      {lesson.drills.length > 0 && (
        <DrillSection
          drills={lesson.drills}
          onComplete={handleDrillsComplete}
          onSkip={handleSkipDrills}
          isDone={isDone}
        />
      )}

      {/* Already done — show continue button */}
      {isDone && (
        <div className="mt-8">
          <button
            onClick={goNext}
            className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors border border-gray-700"
          >
            {hasNextLesson ? 'Next lesson →' : 'Back to track'}
          </button>
        </div>
      )}

      {/* No drills, no quiz yet started — complete button */}
      {hasNoDrills && !isDone && !quizQuestions && !lesson.quiz && (
        <div className="mt-4">
          <button
            onClick={() => { completeLesson(lesson.id); goNext() }}
            className="w-full bg-black hover:bg-gray-900 text-white font-bold py-3 px-6 rounded-xl transition-colors"
          >
            {hasNextLesson ? 'Next lesson →' : 'Back to track'}
          </button>
        </div>
      )}
    </div>
  )
}
