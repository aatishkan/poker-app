import type { LessonContent, ContentBlock, HandExampleBlock } from '../../types'
import type { Card } from '../../types'
import RangeGrid from './blocks/RangeGridBlock'
import PokerTable from '../table/PokerTable'
import { cardToString, SUIT_COLORS } from '../../utils/format'

interface Props {
  content: LessonContent
}

export default function ContentRenderer({ content }: Props) {
  return (
    <div className="space-y-6">
      {content.blocks.map((block, idx) => (
        <BlockRenderer key={idx} block={block} />
      ))}
    </div>
  )
}

function BlockRenderer({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'text':
      return <TextBlock body={block.body} />
    case 'list':
      return <ListBlock items={block.items} ordered={block.ordered} />
    case 'callout':
      return <CalloutBlock variant={block.variant} title={block.title} body={block.body} />
    case 'table-visual':
      return (
        // pt-10: headroom above so overflowing UTG/HJ seat pods don't cover preceding text
        // pb-20 (caption) / pb-10 (no caption): clearance below for BTN/SB seat pods + optional caption
        <div className={block.config.caption ? 'pt-10 pb-20' : 'pt-10 pb-10'}>
          <PokerTable config={block.config} />
        </div>
      )
    case 'range-grid':
      return <RangeGrid config={block.config} />
    case 'hand-example':
      return <HandExampleBlockRenderer block={block} />
    default:
      return null
  }
}

// ─── Text Block ───────────────────────────────────────────────────────────────
function TextBlock({ body }: { body: string }) {
  // Simple markdown-like rendering: **bold**
  const html = body.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
  return (
    <p
      className="text-gray-300 leading-relaxed"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

// ─── List Block ───────────────────────────────────────────────────────────────
function ListBlock({ items, ordered }: { items: string[]; ordered?: boolean }) {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag className={`space-y-2 ${ordered ? 'list-decimal' : 'list-disc'} list-outside pl-5`}>
      {items.map((item, i) => {
        const html = item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        return (
          <li
            key={i}
            className="text-gray-300 leading-relaxed pl-1"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )
      })}
    </Tag>
  )
}

// ─── Callout Block ────────────────────────────────────────────────────────────
const CALLOUT_STYLES = {
  tip: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    title: 'text-blue-400',
    body: 'text-blue-200',
    icon: '💡',
  },
  rule: {
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/30',
    title: 'text-yellow-400',
    body: 'text-yellow-200',
    icon: '📌',
  },
  warning: {
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    title: 'text-red-400',
    body: 'text-red-200',
    icon: '⚠️',
  },
  example: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    title: 'text-purple-400',
    body: 'text-purple-200',
    icon: '🃏',
  },
}

function CalloutBlock({
  variant,
  title,
  body,
}: {
  variant: 'tip' | 'rule' | 'warning' | 'example'
  title?: string
  body: string
}) {
  const style = CALLOUT_STYLES[variant]
  const html = body.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')

  return (
    <div className={`${style.bg} border ${style.border} rounded-xl p-4`}>
      {title && (
        <div className={`font-semibold ${style.title} mb-1 flex items-center gap-2`}>
          <span>{style.icon}</span>
          {title}
        </div>
      )}
      <p
        className={`${style.body} text-sm leading-relaxed`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

// ─── Hand Example Block ───────────────────────────────────────────────────────
function HandExampleBlockRenderer({ block }: { block: HandExampleBlock }) {
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
      {/* Header row */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 bg-gray-800/60">
        <div className="flex items-center gap-3">
          {block.rank && (
            <span className="text-gray-500 text-xs font-mono w-5">#{block.rank}</span>
          )}
          <span className="text-white font-bold text-base">{block.handName}</span>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
          block.isCommon
            ? 'bg-green-900/60 text-green-400'
            : 'bg-gray-700 text-gray-400'
        }`}>
          {block.frequency}
        </span>
      </div>

      {/* Card display */}
      <div className="px-4 py-4">
        <div className="flex gap-2 flex-wrap mb-3">
          {block.cards.map((card, i) => (
            <InlineCard key={i} card={card} />
          ))}
        </div>
        <p
          className="text-gray-300 text-sm leading-relaxed"
          dangerouslySetInnerHTML={{ __html: block.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}
        />
      </div>
    </div>
  )
}

function InlineCard({ card }: { card: Card }) {
  const color = SUIT_COLORS[card.suit]
  const label = cardToString(card)
  return (
    <span
      className="inline-flex items-center justify-center bg-white rounded-md font-bold font-mono shadow-sm select-none"
      style={{ color, minWidth: '2.2rem', height: '3rem', fontSize: '1rem', padding: '0 0.4rem', lineHeight: 1.1 }}
    >
      {label}
    </span>
  )
}
