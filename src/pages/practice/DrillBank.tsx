import { useState } from 'react'
import { ALL_SCENARIOS } from '../../data/scenarios'
import { useUIStore } from '../../store/uiStore'
import type { ScenarioCard as ScenarioCardType } from '../../types'
import ScenarioCard from '../../components/scenario/ScenarioCard'
import FilterBar from '../../components/common/FilterBar'

export default function DrillBank() {
  const { drillFilters, setDrillFilter, resetDrillFilters } = useUIStore()
  const [currentIndex, setCurrentIndex] = useState(0)

  // Apply filters
  const filtered = ALL_SCENARIOS.filter(s => {
    if (drillFilters.street !== 'all' && s.street !== drillFilters.street) return false
    if (drillFilters.position !== 'all' && s.heroPosition !== drillFilters.position) return false
    if (drillFilters.potType !== 'all' && s.potType !== drillFilters.potType) return false
    if (drillFilters.difficulty !== 'all' && s.difficulty !== drillFilters.difficulty) return false
    if (drillFilters.conceptTag !== 'all' && !s.conceptTags.includes(drillFilters.conceptTag)) return false
    return true
  })

  const current: ScenarioCardType | undefined = filtered[currentIndex]

  function handleNext() {
    if (currentIndex < filtered.length - 1) {
      setCurrentIndex(i => i + 1)
    }
  }

  function handlePrev() {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 pb-24">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Drill Bank</h1>
        <p className="text-gray-400 mt-1">
          {filtered.length} scenario{filtered.length !== 1 ? 's' : ''} matching your filters
        </p>
      </div>

      {/* Filter chips */}
      <FilterBar
        filters={drillFilters}
        onFilterChange={setDrillFilter}
        onReset={resetDrillFilters}
      />

      {/* Scenario */}
      {current ? (
        <div className="mt-6">
          <div className="text-sm text-gray-500 mb-3">
            {currentIndex + 1} of {filtered.length}
          </div>
          <ScenarioCard
            key={current.id}
            scenario={current}
            onAnswer={() => {}}
          />
          <div className="flex gap-3 mt-4">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="flex-1 bg-gray-800 hover:bg-gray-700 disabled:opacity-30 text-white py-2 rounded-lg transition-colors"
            >
              ← Previous
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === filtered.length - 1}
              className="flex-1 bg-gray-800 hover:bg-gray-700 disabled:opacity-30 text-white py-2 rounded-lg transition-colors"
            >
              Next →
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 text-center py-16 text-gray-500">
          <div className="text-4xl mb-3">🔍</div>
          <p className="font-medium text-gray-400">No scenarios match these filters</p>
          <button
            onClick={resetDrillFilters}
            className="mt-3 text-yellow-400 hover:text-yellow-300 text-sm transition-colors"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
