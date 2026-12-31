export function readLocal<T>(key: string, fallback: T, session = false): T {
  try {
    const raw = (session ? sessionStorage : localStorage).getItem('sileme:' + key)
    return raw ? JSON.parse(raw) ?? fallback : fallback
  } catch { return fallback }
}

export function saveLocal(key: string, data: unknown, session = false) {
  try {
    (session ? sessionStorage : localStorage).setItem('sileme:' + key, JSON.stringify(data))
    return true
  } catch { return false }
}

export function dateKey(date = new Date(), offset = 0) {
  const day = new Date(date)
  day.setDate(day.getDate() + offset)
  return [day.getFullYear(), day.getMonth() + 1, day.getDate()].map(n => String(n).padStart(2,'0')).join('-')
}

export const checkinKey = 'checkin:v2'
export function status(date: Date) {
  const record = readLocal(checkinKey, {lastDate: '', streak: 0})
  const valid = Number.isSafeInteger(record.streak) && record.streak > 0
  const done = valid && record.lastDate === dateKey(date)
  return { done, streak: valid && (done || record.lastDate === dateKey(date,-1)) ? record.streak : 0 }
}
