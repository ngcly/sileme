import { useEffect, useRef } from 'react'
import type { Gesture } from '@/lib/hall'
import { playback } from '@/pages/theater/data'

// Each exposure is a separately posed body. Anchor both heels to the mat throughout.
export default function Bow({ kind }: { kind: Gesture }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const poses = [[0, 0], [0.65, 0], [.84, 1], [1.06, 2], [1.28, 3]]
    const cycles = kind === 'triple' ? 3 : kind === 'kneel' ? 0 : 1
    for (let i = 0; i < cycles; i++) {
      const t = 1.42 + i * 2.2
      poses.push([t, 3], [t + .16, 4], [t + .31, 5], [t + .46, 6], [t + .62, 7],
        [t + 1.11, 7], [t + 1.28, 6], [t + 1.43, 5], [t + 1.57, 4], [t + 1.76, 3])
    }
    const end = playback[kind] / 1000
    poses.push([end - 1.17, 3], [end - .97, 2], [end - .76, 1], [end - .55, 0], [end, 0])
    const clips = Array.from(root.children, (node, index) => node.animate(
      poses.map(([time, pose]) => ({ opacity: pose === index ? 1 : 0, offset: time / end, easing: 'steps(1, end)' })),
      { duration: end * 1000, fill: 'both', easing: 'linear' },
    ))
    return () => clips.forEach(clip => clip.cancel())
  }, [kind])
  return <div aria-hidden className="hall-visitor" ref={ref}>
    {Array.from({ length: 8 }, (_, i) => <i key={i} style={{
      backgroundPosition: (i % 4) * 100 / 3 + '% ' + (i < 4 ? 0 : 100) + '%',
    }} />)}
  </div>
}
