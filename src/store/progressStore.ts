import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
import { storageGet, storageSet } from '../utils/storage'
import { DEFAULT_PROGRESS, type PlayerProgress, type DrillResult } from '../types'

// ─── Store shape ──────────────────────────────────────────────────────────────

interface ProgressActions {
  // Onboarding
  completeOnboarding: () => void

  // Lessons
  completeLesson: (lessonId: string) => void
  skipLesson: (lessonId: string) => void
  isLessonDone: (lessonId: string) => boolean

  // Tracks / test-out
  // lessonIds: all lesson IDs in the track, so they get marked as skipped
  testOutTrack: (trackId: string, lessonIds: string[]) => void
  hasTestedOut: (trackId: string) => boolean

  // Drills
  recordDrillResult: (result: DrillResult) => void
  getDrillResults: (scenarioId: string) => DrillResult[]
  getLastDrillResult: (scenarioId: string) => DrillResult | undefined

  // Concept mastery
  getConceptMastery: (tag: string) => { attempted: number; correct: number }

  // Lesson quiz
  recordQuizResult: (lessonId: string, score: number, total: number) => void
  getLatestQuizResult: (lessonId: string) => { score: number; total: number } | undefined

  // Reset (for dev / settings)
  resetAll: () => void
}

type ProgressStore = PlayerProgress & ProgressActions

const STORAGE_KEY = 'progress'

function loadProgress(): PlayerProgress {
  return storageGet<PlayerProgress>(STORAGE_KEY, {
    ...DEFAULT_PROGRESS,
    firstLaunchAt: new Date().toISOString(),
  })
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useProgressStore = create<ProgressStore>()(
  subscribeWithSelector((set, get) => {
    const initial = loadProgress()

    return {
      ...initial,

      completeOnboarding() {
        set({ onboardingDone: true })
      },

      completeLesson(lessonId) {
        const { completedLessonIds, skippedLessonIds } = get()
        if (completedLessonIds.includes(lessonId)) return
        set({
          completedLessonIds: [...completedLessonIds, lessonId],
          // Remove from skipped if previously skipped
          skippedLessonIds: skippedLessonIds.filter(id => id !== lessonId),
        })
      },

      skipLesson(lessonId) {
        const { completedLessonIds, skippedLessonIds } = get()
        // Don't mark as skipped if already completed
        if (completedLessonIds.includes(lessonId)) return
        if (skippedLessonIds.includes(lessonId)) return
        set({ skippedLessonIds: [...skippedLessonIds, lessonId] })
      },

      isLessonDone(lessonId) {
        const { completedLessonIds, skippedLessonIds } = get()
        return completedLessonIds.includes(lessonId) || skippedLessonIds.includes(lessonId)
      },

      testOutTrack(trackId, lessonIds) {
        const { testedOutTrackIds, completedLessonIds, skippedLessonIds } = get()
        if (testedOutTrackIds.includes(trackId)) return
        // Mark all lessons in the track as skipped (unless already completed)
        const newSkipped = lessonIds.filter(
          id => !completedLessonIds.includes(id) && !skippedLessonIds.includes(id)
        )
        set({
          testedOutTrackIds: [...testedOutTrackIds, trackId],
          skippedLessonIds: [...skippedLessonIds, ...newSkipped],
        })
      },

      hasTestedOut(trackId) {
        return get().testedOutTrackIds.includes(trackId)
      },

      recordDrillResult(result: DrillResult) {
        const { drillResults, conceptMastery } = get()
        const existing = drillResults[result.scenarioId] ?? []

        // Update drill results
        const updatedDrills = {
          ...drillResults,
          [result.scenarioId]: [...existing, result],
        }

        // Update concept mastery for all tags on this scenario
        // We need the scenario's concept tags — import lazily to avoid circular deps
        import('../data/scenarios').then(({ SCENARIO_MAP }) => {
          const scenario = SCENARIO_MAP[result.scenarioId]
          if (!scenario) return

          const updatedMastery = { ...conceptMastery }
          for (const tag of scenario.conceptTags) {
            const current = updatedMastery[tag] ?? { attempted: 0, correct: 0 }
            updatedMastery[tag] = {
              attempted: current.attempted + 1,
              correct: result.outcome === 'correct' ? current.correct + 1 : current.correct,
            }
          }
          set({ conceptMastery: updatedMastery })
        })

        set({ drillResults: updatedDrills })
      },

      getDrillResults(scenarioId) {
        return get().drillResults[scenarioId] ?? []
      },

      getLastDrillResult(scenarioId) {
        const results = get().drillResults[scenarioId]
        return results?.[results.length - 1]
      },

      getConceptMastery(tag) {
        return get().conceptMastery[tag] ?? { attempted: 0, correct: 0 }
      },

      recordQuizResult(lessonId, score, total) {
        const { lessonQuizResults } = get()
        const existing = lessonQuizResults[lessonId] ?? []
        set({
          lessonQuizResults: {
            ...lessonQuizResults,
            [lessonId]: [
              ...existing,
              { lessonId, score, total, attemptedAt: new Date().toISOString() },
            ],
          },
        })
      },

      getLatestQuizResult(lessonId) {
        const results = get().lessonQuizResults[lessonId]
        if (!results?.length) return undefined
        const last = results[results.length - 1]
        return { score: last.score, total: last.total }
      },

      resetAll() {
        set({ ...DEFAULT_PROGRESS, firstLaunchAt: new Date().toISOString() })
      },
    }
  })
)

// ─── Persist to localStorage on every change ─────────────────────────────────

useProgressStore.subscribe(
  state => state,
  (state) => {
    const { ...progress } = state
    // Strip functions before saving
    const toSave: PlayerProgress = {
      completedLessonIds: progress.completedLessonIds,
      skippedLessonIds: progress.skippedLessonIds,
      testedOutTrackIds: progress.testedOutTrackIds,
      drillResults: progress.drillResults,
      conceptMastery: progress.conceptMastery,
      lessonQuizResults: progress.lessonQuizResults,
      firstLaunchAt: progress.firstLaunchAt,
      onboardingDone: progress.onboardingDone,
    }
    storageSet(STORAGE_KEY, toSave)
  }
)
