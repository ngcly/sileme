import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

const SERIOUS_MODE_KEY = 'sileme:serious-mode'
const CHECKIN_KEY = 'sileme:checkin'

interface CheckInRecord {
  lastDate: string
  streak: number
}

function getTodayKey(): string {
  return new Date().toISOString().split('T')[0]
}

function readInitialSeriousMode(): boolean {
  try {
    const params = new URLSearchParams(window.location.search)
    if (params.get('mode') === 'serious') return true
    if (params.get('mode') === 'default') return false
    return window.localStorage.getItem(SERIOUS_MODE_KEY) === 'true'
  } catch {
    return false
  }
}

function readInitialCheckIn(): CheckInRecord {
  try {
    const raw = window.localStorage.getItem(CHECKIN_KEY)
    if (!raw) return { lastDate: '', streak: 7 }
    const parsed = JSON.parse(raw) as Partial<CheckInRecord>
    return {
      lastDate: typeof parsed.lastDate === 'string' ? parsed.lastDate : '',
      streak: typeof parsed.streak === 'number' ? parsed.streak : 7,
    }
  } catch {
    return { lastDate: '', streak: 7 }
  }
}

interface ProfileContextValue {
  deviceConnected: boolean
  setDeviceConnected: (v: boolean) => void
  alertThreshold: number
  setAlertThreshold: (v: number) => void
  secondDevice: boolean
  setSecondDevice: (v: boolean) => void
  seriousMode: boolean
  setSeriousMode: React.Dispatch<React.SetStateAction<boolean>>
  griefMode: boolean
  setGriefMode: React.Dispatch<React.SetStateAction<boolean>>
  checkedInToday: boolean
  checkInStreak: number
  handleDailyCheckIn: () => void
  privacySettings: { autoErase: boolean; lockDevice: boolean; notifyContacts: boolean; dataExecutorName: string }
  setPrivacySettings: React.Dispatch<React.SetStateAction<{ autoErase: boolean; lockDevice: boolean; notifyContacts: boolean; dataExecutorName: string }>>
}

const ProfileContext = createContext<ProfileContextValue | null>(null)

// Note: Manages global Serious Mode (persisted + ?mode=serious query support) and daily safe check-in.
// See .agents/notes/implemented/product/2026-12-28-serious-mode-and-unified-skeleton.md
export function ProfileProvider({ children }: { children: ReactNode }) {
  const [deviceConnected, setDeviceConnected] = useState(true)
  const [alertThreshold, setAlertThreshold] = useState(24)
  const [secondDevice, setSecondDevice] = useState(false)
  const [seriousMode, setSeriousMode] = useState<boolean>(readInitialSeriousMode)
  const [griefMode, setGriefMode] = useState(false)
  const [checkIn, setCheckIn] = useState<CheckInRecord>(readInitialCheckIn)
  const [privacySettings, setPrivacySettings] = useState({
    autoErase: false,
    lockDevice: true,
    notifyContacts: true,
    dataExecutorName: '李美华',
  })

  useEffect(() => {
    document.documentElement.dataset.appMode = seriousMode ? 'serious' : 'default'
    try {
      window.localStorage.setItem(SERIOUS_MODE_KEY, String(seriousMode))
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [seriousMode])

  const today = getTodayKey()
  const checkedInToday = checkIn.lastDate === today

  const handleDailyCheckIn = () => {
    if (checkedInToday) return
    const next: CheckInRecord = { lastDate: today, streak: checkIn.streak + 1 }
    setCheckIn(next)
    try {
      window.localStorage.setItem(CHECKIN_KEY, JSON.stringify(next))
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <ProfileContext.Provider
      value={{
        deviceConnected,
        setDeviceConnected,
        alertThreshold,
        setAlertThreshold,
        secondDevice,
        setSecondDevice,
        seriousMode,
        setSeriousMode,
        griefMode,
        setGriefMode,
        checkedInToday,
        checkInStreak: checkIn.streak,
        handleDailyCheckIn,
        privacySettings,
        setPrivacySettings,
      }}
    >
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider')
  return ctx
}
