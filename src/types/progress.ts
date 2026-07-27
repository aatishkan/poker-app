import type { DrillResult } from './scenario'

// ─── Per-concept mastery ──────────────────────────────────────────────────────

export interface ConceptMastery {
  attempted: number
  correct: number
}

// ─── Lesson quiz attempt ──────────────────────────────────────────────────────

export interface LessonQuizAttempt {
  lessonId:    string
  score:       number   // number correct
  total:       number   // total questions
  attemptedAt: string   // ISO timestamp
}

// ─── Player progress (persisted to localStorage) ─────────────────────────────

export interface PlayerProgress {
  /** Lessons the player finished all drills for (or had at least 1 correct) */
  completedLessonIds: string[]
  /** Lessons the player clicked "Skip drills and continue" */
  skippedLessonIds: string[]
  /** Tracks where the player passed the placement quiz */
  testedOutTrackIds: string[]
  /** scenarioId → array of attempts (newest last) */
  drillResults: Record<string, DrillResult[]>
  /** conceptTag → mastery aggregate */
  conceptMastery: Record<string, ConceptMastery>
  /** lessonId → quiz attempts (newest last) */
  lessonQuizResults: Record<string, LessonQuizAttempt[]>
  /** ISO timestamp of first app launch (for onboarding state) */
  firstLaunchAt: string | null
  /** Whether the player has completed or dismissed onboarding */
  onboardingDone: boolean
}

export const DEFAULT_PROGRESS: PlayerProgress = {
  completedLessonIds: [],
  skippedLessonIds: [],
  testedOutTrackIds: [],
  drillResults: {},
  conceptMastery: {},
  lessonQuizResults: {},
  firstLaunchAt: null,
  onboardingDone: false,
}
