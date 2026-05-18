import { createContext, useContext, useState, type ReactNode } from 'react'

interface ProfileContextValue {
  deviceConnected: boolean
  setDeviceConnected: (v: boolean) => void
  alertThreshold: number
  setAlertThreshold: (v: number) => void
  secondDevice: boolean
  setSecondDevice: (v: boolean) => void
  griefMode: boolean
  setGriefMode: React.Dispatch<React.SetStateAction<boolean>>
  privacySettings: { autoErase: boolean; lockDevice: boolean; notifyContacts: boolean; dataExecutorName: string }
  setPrivacySettings: React.Dispatch<React.SetStateAction<{ autoErase: boolean; lockDevice: boolean; notifyContacts: boolean; dataExecutorName: string }>>
}

const ProfileContext = createContext<ProfileContextValue | null>(null)

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [deviceConnected, setDeviceConnected] = useState(true)
  const [alertThreshold, setAlertThreshold] = useState(24)
  const [secondDevice, setSecondDevice] = useState(false)
  const [griefMode, setGriefMode] = useState(false)
  const [privacySettings, setPrivacySettings] = useState({
    autoErase: false,
    lockDevice: true,
    notifyContacts: true,
    dataExecutorName: '李美华',
  })

  return (
    <ProfileContext.Provider value={{
      deviceConnected, setDeviceConnected,
      alertThreshold, setAlertThreshold,
      secondDevice, setSecondDevice,
      griefMode, setGriefMode,
      privacySettings, setPrivacySettings,
    }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider')
  return ctx
}
