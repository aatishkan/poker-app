import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useProgressStore } from './store/progressStore'
import AppShell from './components/layout/AppShell'

// Pages
import Onboarding from './pages/Onboarding'
import Home from './pages/Home'
import LearnHome from './pages/learn/LearnHome'
import TrackPage from './pages/learn/TrackPage'
import LessonPage from './pages/learn/LessonPage'
import TrackQuizPage from './pages/learn/TrackQuizPage'
import DrillBank from './pages/practice/DrillBank'
import LessonDrills from './pages/practice/LessonDrills'
import OpenTable from './pages/practice/OpenTable'
import Progress from './pages/Progress'

function AppRoutes() {
  const { onboardingDone } = useProgressStore()

  // Redirect to onboarding on first launch
  if (!onboardingDone) {
    return (
      <Routes>
        <Route path="*" element={<Onboarding />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Home />} />

        {/* Learn */}
        <Route path="/learn" element={<LearnHome />} />
        <Route path="/learn/:trackId" element={<TrackPage />} />
        <Route path="/learn/:trackId/quiz" element={<TrackQuizPage />} />
        <Route path="/learn/:trackId/:lessonId" element={<LessonPage />} />

        {/* Drills (was /practice/drills and /practice/lesson-drills) */}
        <Route path="/drills" element={<DrillBank />} />
        <Route path="/drills/lessons" element={<LessonDrills />} />

        {/* Open Table (was /practice/table) */}
        <Route path="/table" element={<OpenTable />} />

        {/* Progress */}
        <Route path="/progress" element={<Progress />} />

        {/* Legacy redirects */}
        <Route path="/practice" element={<Navigate to="/drills" replace />} />
        <Route path="/practice/drills" element={<Navigate to="/drills" replace />} />
        <Route path="/practice/lesson-drills" element={<Navigate to="/drills/lessons" replace />} />
        <Route path="/practice/table" element={<Navigate to="/table" replace />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
