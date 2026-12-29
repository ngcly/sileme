import type { OfferingKey } from '@/components/MemorialOfferings'

let sharedCtx: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  if (!sharedCtx) sharedCtx = new Ctor()
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {})
  }
  return sharedCtx
}

function playSineNote(ctx: AudioContext, freq: number, delay: number, duration: number, peakGain: number) {
  const now = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'sine'
  osc.frequency.setValueAtTime(freq, now)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.03)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + duration + 0.05)
}

/** Synthesize a soft, meditative bronze-chime / guqin harmonic tone with zero audio asset overhead. */
export function playRitualTone(key: OfferingKey): void {
  try {
    const ctx = getAudioContext()
    if (!ctx) return

    switch (key) {
      case 'incense':
        playSineNote(ctx, 528, 0, 1.5, 0.06)
        playSineNote(ctx, 792, 0.02, 1.1, 0.025)
        break
      case 'flowers':
        playSineNote(ctx, 659.25, 0, 1.1, 0.05)
        playSineNote(ctx, 587.33, 0.14, 1.2, 0.04)
        break
      case 'candles':
        playSineNote(ctx, 440, 0, 1.6, 0.055)
        playSineNote(ctx, 880, 0.03, 1.2, 0.02)
        break
      case 'kneel':
        playSineNote(ctx, 293.66, 0, 2.0, 0.07)
        playSineNote(ctx, 440, 0.04, 1.6, 0.03)
        break
      case 'kowtow':
        playSineNote(ctx, 261.63, 0, 2.3, 0.075)
        playSineNote(ctx, 392.0, 0.05, 1.8, 0.032)
        break
    }
  } catch {
    // Ignore autoplay or restricted audio context errors
  }
}
