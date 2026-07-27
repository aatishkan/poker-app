import type { Lesson, ListBlock } from '../../types'

interface Props {
  lesson: Lesson
}

export default function KeyTakeaways({ lesson }: Props) {
  // Extract the first list block from lesson content as takeaways,
  // or skip if no list block exists
  const listBlock = lesson.content.blocks.find(
    (b): b is ListBlock => b.type === 'list'
  )

  if (!listBlock) return null

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl p-5 mb-8">
      <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
        <span>📋</span> Key Takeaways
      </h3>
      <ul className="space-y-2">
        {listBlock.items.slice(0, 5).map((item, i) => {
          const text = item.replace(/\*\*(.*?)\*\*/g, '$1') // strip bold markers for summary
          return (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
              <span className="text-yellow-400 mt-0.5 flex-shrink-0">•</span>
              <span>{text}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
