import { useEffect, useRef } from 'react'

// The moving filaments start exactly at the ember, even as the stick burns down.
export default function Smoke({ density, height }: { density: number; height: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const context = ref.current?.getContext('2d')
    if (!context) return
    let frame = 0
    let previous = -100
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const draw = (ms: number) => {
      if (!reduced.matches) frame = requestAnimationFrame(draw)
      if (ms - previous < 40) return
      previous = ms
      context.clearRect(0, 0, 240, 300)
      for (let i = 0; i < density; i++) {
        const fade = context.createLinearGradient(0, 300, 0, 0)
        fade.addColorStop(0, 'rgba(247,243,238,.49)')
        fade.addColorStop(.34, 'rgba(244,241,238,.29)')
        fade.addColorStop(1, 'rgba(246,243,240,0)')
        context.strokeStyle = fade
        context.shadowColor = 'rgba(245,245,238,.7)'
        context.shadowBlur = 3
        for (let strand = 0; strand < 4; strand++) {
          context.lineWidth = strand === 0 ? 2.3 : 4
          context.globalAlpha = strand === 0 ? .68 : .22
          context.beginPath()
          for (let j = 0; j <= 75; j++) {
            const p = j / 75
            const t = ms / 1000 - p * 5.2 + i * .67
            const x = 120 + (i % 3 - 1) * 21 + p * (41 * Math.sin(t * 1.4) + 24 * Math.sin(t * 3.7 + strand * .35) + 8 * strand)
            context.lineTo(x, 300 - j * 4)
          }
          context.stroke()
        }
      }
    }
    const start = () => {
      cancelAnimationFrame(frame)
      previous = -100
      if (!document.hidden) draw(performance.now())
    }
    start()
    reduced.addEventListener('change', start)
    document.addEventListener('visibilitychange', start)
    return () => {
      cancelAnimationFrame(frame)
      reduced.removeEventListener('change', start)
      document.removeEventListener('visibilitychange', start)
    }
  }, [density])
  return <canvas aria-hidden ref={ref} width="240" height="300" className="hall-smoke" style={{ bottom: height + '%' }} />
}
