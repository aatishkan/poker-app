import type { DrillFilters } from '../../store/uiStore'
import { cn } from './cn'

interface Props {
  filters: DrillFilters
  onFilterChange: <K extends keyof DrillFilters>(key: K, value: DrillFilters[K]) => void
  onReset: () => void
}

const STREETS = ['all', 'preflop', 'flop', 'turn', 'river'] as const
const POSITIONS = ['all', 'BTN', 'CO', 'HJ', 'UTG', 'SB', 'BB'] as const
const POT_TYPES = ['all', 'srp', '3bet', 'multiway'] as const
const DIFFICULTIES = ['all', 'beginner', 'intermediate', 'advanced'] as const

const POT_TYPE_LABELS: Record<string, string> = {
  all: 'All Pots',
  srp: 'SRP',
  '3bet': '3-Bet',
  multiway: 'Multiway',
}

export default function FilterBar({ filters, onFilterChange, onReset }: Props) {
  const hasActiveFilters = Object.values(filters).some(v => v !== 'all')

  return (
    <div className="space-y-3">
      {/* Street */}
      <FilterRow label="Street">
        {STREETS.map(s => (
          <FilterChip
            key={s}
            label={s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            active={filters.street === s}
            onClick={() => onFilterChange('street', s)}
          />
        ))}
      </FilterRow>

      {/* Position */}
      <FilterRow label="Position">
        {POSITIONS.map(p => (
          <FilterChip
            key={p}
            label={p === 'all' ? 'All' : p}
            active={filters.position === p}
            onClick={() => onFilterChange('position', p)}
          />
        ))}
      </FilterRow>

      {/* Pot type */}
      <FilterRow label="Pot Type">
        {POT_TYPES.map(p => (
          <FilterChip
            key={p}
            label={POT_TYPE_LABELS[p]}
            active={filters.potType === p}
            onClick={() => onFilterChange('potType', p)}
          />
        ))}
      </FilterRow>

      {/* Difficulty */}
      <FilterRow label="Difficulty">
        {DIFFICULTIES.map(d => (
          <FilterChip
            key={d}
            label={d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1)}
            active={filters.difficulty === d}
            onClick={() => onFilterChange('difficulty', d)}
          />
        ))}
      </FilterRow>

      {/* Reset */}
      {hasActiveFilters && (
        <button
          onClick={onReset}
          className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
        >
          × Clear all filters
        </button>
      )}
    </div>
  )
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{label}</div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-3 py-1 rounded-full text-sm font-medium transition-colors',
        active
          ? 'bg-yellow-400 text-gray-900'
          : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
      )}
    >
      {label}
    </button>
  )
}
