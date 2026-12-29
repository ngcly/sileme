import { makeEvent, type HallAction, type HallEvent } from '@/lib/hall'
import { hallMemories, initialHallEvents } from '@/mock/hall'

export interface HallMemories {
  portrait: string
  life: string[][]
  album: string[][]
  keepsake: string[]
}

export type HallSnapshot = { events: readonly HallEvent[]; temporary: boolean }
export interface HallRepository {
  now: () => number
  subscribe: (id: string, receive: (data: HallSnapshot) => void) => () => void
  append: (id: string, action: HallAction) => Promise<HallEvent>
  memories: (id: string) => HallMemories
}

const rooms = new Map<string, HallSnapshot>()
const subscribers = new Map<string, Set<(data: HallSnapshot) => void>>()
const key = (id: string) => 'sileme:hall:v1:' + id

function save(id: string, events: HallEvent[]) {
  let temporary = false
  try {
    localStorage.setItem(key(id), JSON.stringify(events))
  } catch {
    temporary = true
  }
  const snapshot = { events, temporary }
  if (temporary) rooms.set(id, snapshot)
  else rooms.delete(id)
  subscribers.get(id)?.forEach(fn => fn(snapshot))
  return snapshot
}

function read(id: string): HallSnapshot {
  const cached = rooms.get(id)
  if (cached?.temporary) return cached
  let events: HallEvent[]
  try {
    const value = JSON.parse(localStorage.getItem(key(id)) ?? 'null')
    if (!Array.isArray(value) || !value.every(item => item?.memorialId === id && typeof item.createdAt === 'number')) {
      return save(id, initialHallEvents(id, Date.now()))
    }
    events = value
  } catch {
    return save(id, initialHallEvents(id, Date.now()))
  }
  return { events, temporary: false }
}

// A remote adapter owns visitor identity, access filtering, log order and the clock.
export const hallRepository: HallRepository = {
  now: Date.now,
  memories: id => hallMemories[id as keyof typeof hallMemories] ?? { portrait: '', life: [], album: [], keepsake: [] },
  subscribe(id, receive) {
    const listeners = subscribers.get(id) ?? new Set()
    subscribers.set(id, listeners)
    receive(read(id))
    listeners.add(receive)
    const refresh = (event: StorageEvent) => {
      if (event.key === key(id) && event.newValue) receive(read(id))
    }
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('storage', refresh)
      listeners.delete(receive)
      if (!listeners.size) subscribers.delete(id)
    }
  },
  async append(id, action) {
    const write = () => {
      const now = Date.now()
      const event = makeEvent(id, 'local', '我', action, now, crypto.randomUUID?.() ?? now + '-' + Math.random())
      save(id, [event, ...read(id).events])
      return event
    }
    return navigator.locks ? navigator.locks.request(key(id), write) : write()
  },
}
