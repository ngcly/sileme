export const hour = 3_600_000
export const day = 24 * hour
export const duration = {
  incense: 45 * 60_000, flowers: 7 * day, candles: 6 * hour, lamp: day,
  tea: 12 * hour, wine: day, fruit: 3 * day,
}
export type Gift = keyof typeof duration
export type Gesture = 'kneel' | 'kowtow' | 'triple' | 'silence'
export type Ritual = Gesture | Gift
export type Flower = 'chrysanthemum' | 'yellow' | 'lily'
export type Visibility = 'private' | 'family' | 'visitors'
export type HallAction =
  | { kind: Exclude<Ritual, 'flowers'> | 'clear' }
  | { kind: 'flowers'; flower: Flower; message: string }
  | { kind: 'letter'; message: string; visibility: Visibility }
export type HallEvent = HallAction & {
  id: string
  memorialId: string
  visitorId: string
  visitorName: string
  createdAt: number
  expiresAt: number | null
}

export function isGift(kind: HallAction['kind']): kind is Gift {
  return Object.hasOwnProperty.call(duration, kind)
}

export function isBow(kind?: Ritual): kind is Exclude<Gesture, 'silence'> {
  return kind === 'kneel' || kind === 'kowtow' || kind === 'triple'
}

export function makeEvent(memorialId: string, visitorId: string, visitorName: string, action: HallAction, createdAt: number, id: string): HallEvent {
  return {
    ...action, id, memorialId, visitorId, visitorName, createdAt,
    expiresAt: isGift(action.kind) ? createdAt + duration[action.kind] : null,
  }
}

export type Offering = { event: HallEvent; progress: number }

// Newest first, including gifts from the oldest still-active age band.
function representatives(items: Offering[], limit: number) {
  if (items.length <= limit) return items
  return Array.from({ length: limit }, (_, i) => items[Math.round(i * (items.length - 1) / (limit - 1))])
}

export const hallZone = 'Asia/Shanghai'
const zoneClock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: hallZone })
export function hourOfDay(now: number) {
  return Number(zoneClock.format(now))
}
export function daylight(now: number) {
  const h = hourOfDay(now)
  return h < 5 || h >= 19 ? 'night' : h < 9 ? 'dawn' : h < 17 ? 'day' : 'dusk'
}

// Note: Newest-first event order and bounded scene — .agents/notes/implemented/architecture/2026-12-29-cloud-hall-scene.md
export function projectHall(log: readonly HallEvent[], now: number) {
  const active: Record<Gift, Offering[]> = {
    incense: [], flowers: [], candles: [], lamp: [], tea: [], wine: [], fruit: [],
  }
  const ash: Offering[] = []
  for (const event of log) {
    if (event.createdAt > now) continue
    if (event.kind === 'clear') break
    if (!isGift(event.kind) || !event.expiresAt) continue
    if (now >= event.expiresAt) {
      const elapsed = now - event.expiresAt
      if (event.kind === 'incense' && elapsed < hour && ash.length < 2) ash.push({ event, progress: elapsed / hour })
      continue
    }
    const progress = (now - event.createdAt) / (event.expiresAt - event.createdAt)
    active[event.kind].push({ event, progress })
  }
  const count = active.flowers.length
  const bundles = count < 3 ? count : count <= 6 ? 4 : count <= 15 ? 5 : count <= 30 ? 6 : 8
  return {
    light: daylight(now), active, ash, incense: representatives(active.incense, 7),
    flowers: representatives(active.flowers, bundles),
    candle: active.candles[0], lamp: active.lamp[0],
    drink: active.tea[0] && (!active.wine[0] || active.tea[0].event.createdAt > active.wine[0].event.createdAt)
      ? active.tea[0] : active.wine[0],
    fruit: active.fruit[0],
  }
}
export type HallScene = ReturnType<typeof projectHall>
