import { createContext, useContext, useState, useRef, type ReactNode } from 'react'

interface HomeContextValue {
  expandedSection: string | null
  setExpandedSection: (s: string | null) => void
  isLongPressing: boolean
  longPressProgress: number
  showConfirmModal: boolean
  setShowConfirmModal: (v: boolean) => void
  handleLongPressStart: () => void
  handleLongPressEnd: () => void
}

const HomeContext = createContext<HomeContextValue | null>(null)

export function HomeProvider({ children }: { children: ReactNode }) {
  const [expandedSection, setExpandedSection] = useState<string | null>('checklist')
  const [isLongPressing, setIsLongPressing] = useState(false)
  const [longPressProgress, setLongPressProgress] = useState(0)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const handleLongPressStart = () => {
    setIsLongPressing(true)
    setLongPressProgress(0)
    const interval = setInterval(() => {
      setLongPressProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setShowConfirmModal(true)
          return 100
        }
        return prev + 2
      })
    }, 50)
    intervalRef.current = interval
  }

  const handleLongPressEnd = () => {
    setIsLongPressing(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  return (
    <HomeContext.Provider value={{
      expandedSection, setExpandedSection,
      isLongPressing, longPressProgress,
      showConfirmModal, setShowConfirmModal,
      handleLongPressStart, handleLongPressEnd,
    }}>
      {children}
    </HomeContext.Provider>
  )
}

export function useHome(): HomeContextValue {
  const ctx = useContext(HomeContext)
  if (!ctx) throw new Error('useHome must be used within HomeProvider')
  return ctx
}
