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
  activeRitual?: OfferingKey | null
}

/** Refined neo-Chinese vector ritual icons matching the memorial hall aesthetic. */
function OfferingIcon({ kind, active }: { kind: OfferingKey; active: boolean }) {
  const stroke = active ? 'rgb(var(--accent-rgb))' : 'currentColor'

  switch (kind) {
    case 'incense':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6" aria-hidden="true">
          {/* Smoke wisps */}
          <path d="M11 8C11 6.2 12.2 5.6 11.4 3.8" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M14 7C14 5 15.4 4.3 14.5 2.5" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.85" />
          <path d="M17 8C17 6.2 18.2 5.6 17.4 3.8" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.65" />
          {/* Three incense sticks */}
          <path d="M10.5 16L11.2 9.5M14 16V8.5M17.5 16L16.8 9.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          {/* Glowing ember tips */}
          <circle cx="11.2" cy="9.5" r="0.9" fill="rgb(var(--accent-rgb))" />
          <circle cx="14" cy="8.5" r="1" fill="rgb(var(--accent-rgb))" />
          <circle cx="16.8" cy="9.5" r="0.9" fill="rgb(var(--accent-rgb))" />
          {/* Ceramic censer */}
          <path d="M7.5 16.5H20.5L19.2 21.5C18.9 22.7 17.8 23.5 16.5 23.5H11.5C10.2 23.5 9.1 22.7 8.8 21.5L7.5 16.5Z" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M10 25H18" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case 'flowers':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6" aria-hidden="true">
          {/* Chrysanthemum petals */}
          <circle cx="14" cy="11.5" r="2.2" fill="rgb(var(--accent-rgb))" fillOpacity="0.85" />
          <path d="M14 4.5V8.5M14 14.5V18M7 11.5H11M17 11.5H21" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M9.1 6.6L11.8 9.3M16.2 13.7L18.9 16.4M18.9 6.6L16.2 9.3M11.8 13.7L9.1 16.4" stroke={stroke} strokeWidth="1.35" strokeLinecap="round" />
          {/* Stem & leaves */}
          <path d="M14 18V24.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M14 21.5C11.5 21.5 9.8 20.2 9 18.8C11 18.8 12.8 19.6 14 21.5Z" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M14 22.5C16.5 22.5 18.2 21.2 19 19.8C17 19.8 15.2 20.6 14 22.5Z" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      )
    case 'candles':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6" aria-hidden="true">
          {/* Flame */}
          <path d="M14 4C14 4 17.5 8.2 17.5 11C17.5 13 15.9 14.5 14 14.5C12.1 14.5 10.5 13 10.5 11C10.5 8.2 14 4 14 4Z" fill="rgb(var(--accent-rgb))" fillOpacity="0.3" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          {/* Lotus lamp dish */}
          <path d="M5.5 17.5C7.2 15.8 9.5 16 11 17.5C12.2 16 15.8 16 17 17.5C18.5 16 20.8 15.8 22.5 17.5C21.2 21 18.2 22.5 14 22.5C9.8 22.5 6.8 21 5.5 17.5Z" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M10.5 24.5H17.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case 'kneel':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6" aria-hidden="true">
          {/* Respectful clasped hands (合十礼敬) */}
          <path d="M14 5.5L10.5 13.5C9.8 15.2 10.2 17.4 11.6 18.6L14 20.5V5.5Z" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M14 5.5L17.5 13.5C18.2 15.2 17.8 17.4 16.4 18.6L14 20.5V5.5Z" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M9.5 23.5C11 22.4 12.4 22 14 22C15.6 22 17 22.4 18.5 23.5" stroke={stroke} strokeWidth="1.35" strokeLinecap="round" />
          <circle cx="14" cy="3" r="1" fill="rgb(var(--accent-rgb))" />
        </svg>
      )
    case 'kowtow':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6" aria-hidden="true">
          {/* Reverent triple-bow halo & serene kneeling mat arc (三叩致礼) */}
          <path d="M7.5 10.5C9.3 8.3 11.5 7.2 14 7.2C16.5 7.2 18.7 8.3 20.5 10.5" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.55" />
          <path d="M9.5 13.5C10.9 11.9 12.4 11.1 14 11.1C15.6 11.1 17.1 11.9 18.5 13.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.8" />
          <circle cx="14" cy="16.5" r="2.2" fill="rgb(var(--accent-rgb))" fillOpacity="0.3" stroke={stroke} strokeWidth="1.4" />
          <path d="M6.5 22.5H21.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M9.5 22.5C10.5 20.2 12.1 19.2 14 19.2C15.9 19.2 17.5 20.2 18.5 22.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
  }
}

export default function MemorialOfferings({ counts, onAdd, activeRitual }: Props) {
  const [animKey, setAnimKey] = useState<OfferingKey | null>(null)

  const handleAdd = (key: OfferingKey) => {
    setAnimKey(key)
    setTimeout(() => setAnimKey((prev) => (prev === key ? null : prev)), 700)
    onAdd(key)
  }

  return (
    <div className="mx-5 mt-3 bg-white/5 rounded-2xl px-2.5 py-3 border border-white/10">
      <div className="grid grid-cols-5 gap-1">
        {OFFERINGS.map((o) => {
          const count = counts[o.key] ?? 0
          const isAnim = animKey === o.key
          const isActive = activeRitual === o.key || isAnim
          return (
            <button
              key={o.key}
              type="button"
              onClick={() => handleAdd(o.key)}
              className={`flex flex-col items-center gap-1 rounded-xl py-2 transition-all relative active:scale-95 border ${
                isActive
                  ? 'bg-accent/15 border-accent/40 text-accent'
                  : 'bg-transparent border-transparent text-white/75 active:bg-white/10'
              }`}
            >
              <span className={`transition-transform duration-200 ${isAnim ? 'scale-110 -translate-y-0.5' : ''}`}>
                <OfferingIcon kind={o.key} active={isActive} />
              </span>
              <span className={`text-[11px] ${isActive ? 'text-accent font-medium' : 'text-white/65'}`}>
                {o.label}
              </span>
              <span className="text-accent/90 text-[11px] font-medium tabular-nums leading-none">
                {count}
              </span>
              {isAnim && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-accent text-[11px] font-bold pointer-events-none animate-pulse">
                  +1
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
