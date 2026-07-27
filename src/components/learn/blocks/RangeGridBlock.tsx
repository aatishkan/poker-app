import type { RangeGridConfig } from '../../../types'
import { RANKS_ORDER } from '../../../types'
import { cn } from '../../common/cn'

interface Props {
  config: RangeGridConfig
}

const CELL_COLORS: Record<string, string> = {
  raise: 'bg-green-600 hover:bg-green-500',
  call:  'bg-blue-600 hover:bg-blue-500',
  fold:  'bg-gray-800 hover:bg-gray-700',
}

const CELL_TEXT_COLORS: Record<string, string> = {
  raise: 'text-green-100',
  call:  'text-blue-100',
  fold:  'text-gray-600',
}

export default function RangeGridBlock({ config }: Props) {
  const { grid, title, legend } = config

  return (
    <div className="overflow-x-auto">
      {title && (
        <h4 className="text-white font-semibold mb-3">{title}</h4>
      )}

      {/* Grid */}
      <div className="inline-block">
        {/* Header row */}
        <div className="flex">
          <div className="w-6" /> {/* corner spacer */}
          {RANKS_ORDER.map(rank => (
            <div key={rank} className="w-9 h-5 flex items-center justify-center text-gray-500 text-xs font-mono">
              {rank}
            </div>
          ))}
        </div>

        {/* Rows */}
        {RANKS_ORDER.map((rowRank, rowIdx) => (
          <div key={rowRank} className="flex items-center">
            {/* Row header */}
            <div className="w-6 h-9 flex items-center justify-center text-gray-500 text-xs font-mono">
              {rowRank}
            </div>

            {/* Cells */}
            {RANKS_ORDER.map((colRank, colIdx) => {
              // Above diagonal = suited (rowIdx < colIdx means row rank > col rank, suited)
              // Diagonal = pairs
              // Below diagonal = offsuit
              let handKey: string
              if (rowIdx === colIdx) {
                handKey = `${rowRank}${colRank}` // pair
              } else if (rowIdx < colIdx) {
                handKey = `${rowRank}${colRank}s` // suited (top-right)
              } else {
                handKey = `${colRank}${rowRank}o` // offsuit (bottom-left)
              }

              const value = grid[handKey]
              const colorClass = value ? CELL_COLORS[value] : CELL_COLORS.fold
              const textClass = value ? CELL_TEXT_COLORS[value] : CELL_TEXT_COLORS.fold

              return (
                <div
                  key={colRank}
                  title={handKey}
                  className={cn(
                    'w-9 h-9 flex items-center justify-center text-xs font-mono rounded-sm m-px cursor-default transition-colors',
                    colorClass,
                    textClass
                  )}
                >
                  {/* Show hand label for larger cells on hover — keep short */}
                  <span className="text-[9px] leading-none select-none">
                    {rowIdx === colIdx ? rowRank + rowRank :
                     rowIdx < colIdx ? rowRank + colRank + 's' :
                     colRank + rowRank + 'o'}
                  </span>
                </div>
              )
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      {legend && legend.length > 0 ? (
        <div className="flex gap-4 mt-3 text-xs text-gray-400">
          {legend.map(item => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
              {item.label}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex gap-4 mt-3 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-green-600" />
            Raise
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-blue-600" />
            Call
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-gray-800" />
            Fold
          </div>
        </div>
      )}
    </div>
  )
}
