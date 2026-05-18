import { createContext, useContext, useState, type ReactNode } from 'react'
import type { TabType, PageType } from '@/types'

export const HIDE_BOTTOM_NAV_PAGES: PageType[] = [
  'vigil',
  'theater',
  'soul-match',
  'ar-graffiti',
  'life-script',
  'reincarnation',
  'life-countdown',
  'pickup-custom',
]

interface NavigationContextValue {
  activeTab: TabType
  setActiveTab: (t: TabType) => void
  currentPage: PageType
  setCurrentPage: (p: PageType) => void
  prevPage: PageType
  setPrevPage: (p: PageType) => void
  handleServiceCardClick: (id: string) => void
}

const NavigationContext = createContext<NavigationContextValue | null>(null)

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<TabType>('home')
  const [currentPage, setCurrentPage] = useState<PageType>('home')
  const [prevPage, setPrevPage] = useState<PageType>('home')

  const handleServiceCardClick = (id: string) => {
    switch (id) {
      case '1': setCurrentPage('planning'); break
      case '2': setCurrentPage('life-station'); break
      case '3': setCurrentPage('theater'); break
      case '4': setCurrentPage('funeral-service'); break
      case '5': setCurrentPage('nearby-map'); break
      case '6': setCurrentPage('encyclopedia'); break
    }
  }

  return (
    <NavigationContext.Provider value={{
      activeTab, setActiveTab,
      currentPage, setCurrentPage,
      prevPage, setPrevPage,
      handleServiceCardClick,
    }}>
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation(): NavigationContextValue {
  const ctx = useContext(NavigationContext)
  if (!ctx) throw new Error('useNavigation must be used within NavigationProvider')
  return ctx
}
