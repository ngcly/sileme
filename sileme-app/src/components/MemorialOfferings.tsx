import { useState } from 'react'

export const OFFERINGS = [
  { key: 'incense', emoji: '🕯️', label: '上香' },
  { key: 'flowers', emoji: '💐', label: '献花' },
  { key: 'candles', emoji: '🪔', label: '点灯' },
  { key: 'kneel',   emoji: '🧎', label: '跪拜' },
  { key: 'kowtow',  emoji: '🙇', label: '磕头' },
] as const

export type OfferingKey = typeof OFFERINGS[number]['key']

export const OFFERING_DEFAULTS: Record<OfferingKey, number> = {
  incense: 0, flowers: 0, candles: 0, kneel: 0, kowtow: 0,
}

interface Props {
  counts: Partial<Record<OfferingKey, number>>
  onAdd: (key: OfferingKey) => void
}

export default function MemorialOfferings({ counts, onAdd }: Props) {
  const [animKey, setAnimKey] = useState<OfferingKey | null>(null)

  const handleAdd = (key: OfferingKey) => {
    setAnimKey(key)
    setTimeout(() => setAnimKey(null), 600)
    onAdd(key)
  }

  return (
    <div className="mx-5 mt-3 bg-white/5 rounded-2xl p-4 border border-white/5">
      <div className="grid grid-cols-5 gap-1">
        {OFFERINGS.map(o => {
          const count = counts[o.key] ?? 0
          const isAnim = animKey === o.key
          return (
            <button
              key={o.key}
              onClick={() => handleAdd(o.key)}
              className="flex flex-col items-center gap-1 active:scale-90 transition-transform relative py-1"
            >
              <span className={`text-2xl transition-transform duration-150 ${isAnim ? 'scale-125' : ''}`}>{o.emoji}</span>
              <span className="text-white/60 text-xs">{o.label}</span>
              <span className="text-[#C9A962] text-xs font-medium">{count}</span>
              {isAnim && <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[#C9A962] text-xs font-bold">+1</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
