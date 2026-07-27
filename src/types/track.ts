// ─── Placement quiz ───────────────────────────────────────────────────────────

export interface QuizChoiceOption {
  id: string
  label: string
}

export interface QuizQuestion {
  id: string
  question: string
  options: QuizChoiceOption[]
  correctOptionId: string
  explanation: string
  /** If true, this question is a stub and should not be shown to players */
  isStub?: boolean
}

// ─── Track ────────────────────────────────────────────────────────────────────

export interface Track {
  id: string
  order: number               // 1–10
  title: string
  description: string
  lessonIds: string[]
  placementQuiz: QuizQuestion[]
  /** Minimum correct answers needed to "test out" of this track */
  passThreshold: number
}
