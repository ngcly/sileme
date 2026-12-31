import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { note } from '@/services/walk'
import { checkinKey, dateKey, readLocal, saveLocal, status } from '@/services/local'

function useSetting(key: string, fallback = false) {
  const [value, update] = useState(() => readLocal(key, fallback) === true)
  const [error, setError] = useState(false)
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (!e.key || e.key === 'sileme:' + key) update(readLocal(key, fallback) === true)
    }
    window.addEventListener('storage',sync)
    return () => window.removeEventListener('storage',sync)
  },[key, fallback])
  return [value, (v: boolean) => { update(v); setError(!saveLocal(key, v)) }, error] as const
}

import { useNavigation } from '@/contexts/navigation'

function useStateModel() {
  const [preference, setPreference, a] = useSetting('serious-mode')
  const [griefMode, setGriefMode, b] = useSetting('grief:v1')
  const [showNews, setShowNews, c] = useSetting('news:v1',true)
  const [showRadio,setShowRadio,d] = useSetting('radio:v1',true)
  const {focus,endVisit:endPreview}=useNavigation()
  const temporary=!!focus||new URLSearchParams(location.search).get('mode')==='serious'
  const seriousMode = griefMode || temporary || preference
  const [deviceConnected, setDeviceConnected] = useState(false)
  const [alertThreshold, setAlertThreshold] = useState(24)
  const [secondDevice, setSecondDevice] = useState(false)
  const [today,setToday] = useState(() => dateKey())
  const [record,setRecord] = useState(() => status(new Date()))
  const [checkError,setCheckError] = useState(false)
  useEffect(() => { document.documentElement.dataset.appMode = seriousMode ? 'serious' : 'default' },[seriousMode])
  useEffect(() => {
    let timer: number
    function refresh() {
      const now = new Date()
      setToday(dateKey(now))
      setRecord(status(now))
      const midnight = new Date(now)
      midnight.setHours(24,0,0,0)
      clearTimeout(timer)
      timer = window.setTimeout(refresh,Math.min(60000,midnight.getTime() - now.getTime() + 10))
    }
    const enter=()=>{if(!document.hidden)note('visit');refresh()}
    enter()
    window.addEventListener('storage',refresh)
    window.addEventListener('focus',enter)
    document.addEventListener('visibilitychange',enter)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('storage',refresh)
      window.removeEventListener('focus',enter)
      document.removeEventListener('visibilitychange',enter)
    }
  },[])
  function handleDailyCheckIn() {
    const now = new Date()
    const latest = status(now)
    const ok = latest.done || saveLocal(checkinKey,{lastDate: dateKey(now), time:now.toTimeString().slice(0,5), streak: latest.streak + 1, zone: Intl.DateTimeFormat().resolvedOptions().timeZone})
    if(ok&&!latest.done)note('check')
    setCheckError(!ok)
    setRecord(status(now))
    setToday(dateKey(now))
    return ok && !latest.done
  }
  return {
    preference, temporary, endPreview, seriousMode, setSeriousMode: (v:boolean) => { endPreview(); setPreference(v) },
    griefMode, setGriefMode, showNews, setShowNews, showRadio, setShowRadio, settingError: a || b || c || d,
    deviceConnected, setDeviceConnected, alertThreshold, setAlertThreshold, secondDevice, setSecondDevice,
    today, checkError, checkedInToday: record.done, checkInStreak: record.streak, handleDailyCheckIn,
  }
}
const ProfileContext = createContext<ReturnType<typeof useStateModel> | null>(null)
export function ProfileProvider({children}: {children: ReactNode}) {
  return <ProfileContext.Provider value={useStateModel()}>{children}</ProfileContext.Provider>
}
export function useProfile() {
  const value = useContext(ProfileContext)
  if (!value) throw Error('Missing profile provider')
  return value
}
