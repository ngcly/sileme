import { createContext, useContext, useState, type ReactNode } from 'react'
import type { NearbyService } from '@/types'
import { nearbyServices } from '@/mock/nearby'
import { initialNearbyReviews } from '@/mock/nearby'

interface ExploreContextValue {
  // Nearby
  nearbyFilter: string
  setNearbyFilter: (v: string) => void
  filteredNearby: NearbyService[]
  nearbyMapView: 'map' | 'list'
  setNearbyMapView: (v: 'map' | 'list') => void
  nearbyReviews: Record<string, { user: string; rating: number; text: string; date: string }[]>
  setNearbyReviews: React.Dispatch<React.SetStateAction<Record<string, { user: string; rating: number; text: string; date: string }[]>>>

  // Culture Map
  cultureMapRegion: string | null
  setCultureMapRegion: (v: string | null) => void
  cultureMapProvince: string | null
  setCultureMapProvince: (v: string | null) => void

  // Counsel
  counselEmotion: string
  setCounselEmotion: (v: string) => void
  counselActiveTab: 'consult' | 'tools' | 'groups'
  setCounselActiveTab: (v: 'consult' | 'tools' | 'groups') => void
  counselingCounselorId: string | null
  setCounselingCounselorId: (v: string | null) => void
  counselingMode: 'text' | 'video' | 'phone'
  setCounselingMode: (v: 'text' | 'video' | 'phone') => void
  counselingNote: string
  setCounselingNote: (v: string) => void
  counselingDone: boolean
  setCounselingDone: (v: boolean) => void


  // Service preview
  installmentPlan: 3 | 6 | 12 | null
  setInstallmentPlan: (v: 3 | 6 | 12 | null) => void


}

const ExploreContext = createContext<ExploreContextValue | null>(null)

export function ExploreProvider({ children }: { children: ReactNode }) {
  // Nearby
  const [nearbyFilter, setNearbyFilter] = useState('全部')
  const [nearbyMapView, setNearbyMapView] = useState<'map' | 'list'>('map')
  const [nearbyReviews, setNearbyReviews] = useState<Record<string, { user: string; rating: number; text: string; date: string }[]>>(initialNearbyReviews)

  const filteredNearby = nearbyFilter === '全部'
    ? nearbyServices
    : nearbyServices.filter(s => s.type === nearbyFilter)

  // Culture Map
  const [cultureMapRegion, setCultureMapRegion] = useState<string | null>(null)
  const [cultureMapProvince, setCultureMapProvince] = useState<string | null>(null)

  // Counsel
  const [counselEmotion, setCounselEmotion] = useState('')
  const [counselActiveTab, setCounselActiveTab] = useState<'consult' | 'tools' | 'groups'>('consult')
  const [counselingCounselorId, setCounselingCounselorId] = useState<string | null>(null)
  const [counselingMode, setCounselingMode] = useState<'text' | 'video' | 'phone'>('text')
  const [counselingNote, setCounselingNote] = useState('')
  const [counselingDone, setCounselingDone] = useState(false)


  // Service preview
  const [installmentPlan, setInstallmentPlan] = useState<3 | 6 | 12 | null>(null)



  return (
    <ExploreContext.Provider value={{
      nearbyFilter, setNearbyFilter,
      filteredNearby,
      nearbyMapView, setNearbyMapView,
      nearbyReviews, setNearbyReviews,
      cultureMapRegion, setCultureMapRegion,
      cultureMapProvince, setCultureMapProvince,
      counselEmotion, setCounselEmotion,
      counselActiveTab, setCounselActiveTab,
      counselingCounselorId, setCounselingCounselorId,
      counselingMode, setCounselingMode,
      counselingNote, setCounselingNote,
      counselingDone, setCounselingDone,
      installmentPlan, setInstallmentPlan,
    }}>
      {children}
    </ExploreContext.Provider>
  )
}

export function useExplore(): ExploreContextValue {
  const ctx = useContext(ExploreContext)
  if (!ctx) throw new Error('useExplore must be used within ExploreProvider')
  return ctx
}
