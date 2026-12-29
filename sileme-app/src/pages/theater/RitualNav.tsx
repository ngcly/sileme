interface Props { onIncense: () => void; onFlower: () => void; onBow: () => void }

export default function RitualNav({ onIncense, onFlower, onBow }: Props) {
  return <nav className="hall-nav" aria-label="祭拜">
    <button onClick={onIncense}>
      <svg viewBox="0 0 40 40" aria-hidden>
        <path d="M15 21 14 9m6 12V6m5 15 1-12M9 21h22l-2 9q-1 4-9 4t-9-4zM9 23C3 22 6 30 11 30m20-7c6-1 3 7-2 7M14 34l-1 3m13-3 1 3M14 6q-2-2 0-4m6 1 1-2m5 5q2-2 0-4" />
      </svg>上香
    </button>
    <button onClick={onFlower}>
      <svg viewBox="0 0 40 40" aria-hidden>
        {Array.from({ length: 12 }, (_, i) => <path key={i} transform={'rotate(' + i * 30 + ' 20 15)'} d="M20 12C12 2 28-3 20 12Z" />)}
        <circle cx="20" cy="15" r="3" /><path d="M20 28v10m0-2Q17 27 6 28q4 8 14 8Zm0-2q6-9 14-7-3 7-14 7Z" />
      </svg>献花
    </button>
    <button onClick={onBow}>
      <svg viewBox="0 0 40 40" aria-hidden>
        <path d="M7 28q-2-9 1-14 3-5 8-2l12 7q4 3 4 10h3q3 0 3 4H17q-3-1-2-5l4-7-3-2-4 11q-1 3-4 3H3q-1-3 4-5Zm12-7 5 4-2 4h10M7 33h11" />
        <circle cx="5.5" cy="12" r="4.2" />
      </svg>叩首
    </button>
  </nav>
}
