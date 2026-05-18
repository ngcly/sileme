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
  nearbyMapCategory: string
  setNearbyMapCategory: (v: string) => void
  nearbyMapSelected: string | null
  setNearbyMapSelected: (v: string | null) => void
  nearbyReviewInput: string
  setNearbyReviewInput: (v: string) => void
  nearbyReviews: Record<string, { user: string; rating: number; text: string; date: string }[]>
  setNearbyReviews: React.Dispatch<React.SetStateAction<Record<string, { user: string; rating: number; text: string; date: string }[]>>>

  // Culture Map
  cultureMapRegion: string | null
  setCultureMapRegion: (v: string | null) => void
  cultureMapProvince: string | null
  setCultureMapProvince: (v: string | null) => void
  cultureUnlocked: string[]
  setCultureUnlocked: React.Dispatch<React.SetStateAction<string[]>>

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

  // Article
  selectedArticle: { title: string; tag: string; content: string } | null
  setSelectedArticle: (v: { title: string; tag: string; content: string } | null) => void

  // Points
  installmentPlan: 3 | 6 | 12 | null
  setInstallmentPlan: (v: 3 | 6 | 12 | null) => void
  completedTasks: string[]
  setCompletedTasks: React.Dispatch<React.SetStateAction<string[]>>

  // Notifications
  notifTab: 'system' | 'social'
  setNotifTab: (v: 'system' | 'social') => void

  // Group Cremation
  joinedGroupId: string | null
  setJoinedGroupId: (v: string | null) => void
  groupJoinDone: boolean
  setGroupJoinDone: (v: boolean) => void
}

const ExploreContext = createContext<ExploreContextValue | null>(null)

export function ExploreProvider({ children }: { children: ReactNode }) {
  // Nearby
  const [nearbyFilter, setNearbyFilter] = useState('全部')
  const [nearbyMapView, setNearbyMapView] = useState<'map' | 'list'>('map')
  const [nearbyMapCategory, setNearbyMapCategory] = useState('全部')
  const [nearbyMapSelected, setNearbyMapSelected] = useState<string | null>(null)
  const [nearbyReviewInput, setNearbyReviewInput] = useState('')
  const [nearbyReviews, setNearbyReviews] = useState<Record<string, { user: string; rating: number; text: string; date: string }[]>>(initialNearbyReviews)

  const filteredNearby = nearbyFilter === '全部'
    ? nearbyServices
    : nearbyServices.filter(s => s.type === nearbyFilter)

  // Culture Map
  const [cultureMapRegion, setCultureMapRegion] = useState<string | null>(null)
  const [cultureMapProvince, setCultureMapProvince] = useState<string | null>(null)
  const [cultureUnlocked, setCultureUnlocked] = useState<string[]>([])

  // Counsel
  const [counselEmotion, setCounselEmotion] = useState('')
  const [counselActiveTab, setCounselActiveTab] = useState<'consult' | 'tools' | 'groups'>('consult')
  const [counselingCounselorId, setCounselingCounselorId] = useState<string | null>(null)
  const [counselingMode, setCounselingMode] = useState<'text' | 'video' | 'phone'>('text')
  const [counselingNote, setCounselingNote] = useState('')
  const [counselingDone, setCounselingDone] = useState(false)

  // Article
  const [selectedArticle, setSelectedArticle] = useState<{ title: string; tag: string; content: string } | null>(null)

  // Points
  const [installmentPlan, setInstallmentPlan] = useState<3 | 6 | 12 | null>(null)
  const [completedTasks, setCompletedTasks] = useState<string[]>(['daily-checkin', 'fill-will'])

  // Notifications
  const [notifTab, setNotifTab] = useState<'system' | 'social'>('system')

  // Group Cremation
  const [joinedGroupId, setJoinedGroupId] = useState<string | null>(null)
  const [groupJoinDone, setGroupJoinDone] = useState(false)

  return (
    <ExploreContext.Provider value={{
      nearbyFilter, setNearbyFilter,
      filteredNearby,
      nearbyMapView, setNearbyMapView,
      nearbyMapCategory, setNearbyMapCategory,
      nearbyMapSelected, setNearbyMapSelected,
      nearbyReviewInput, setNearbyReviewInput,
      nearbyReviews, setNearbyReviews,
      cultureMapRegion, setCultureMapRegion,
      cultureMapProvince, setCultureMapProvince,
      cultureUnlocked, setCultureUnlocked,
      counselEmotion, setCounselEmotion,
      counselActiveTab, setCounselActiveTab,
      counselingCounselorId, setCounselingCounselorId,
      counselingMode, setCounselingMode,
      counselingNote, setCounselingNote,
      counselingDone, setCounselingDone,
      selectedArticle, setSelectedArticle,
      installmentPlan, setInstallmentPlan,
      completedTasks, setCompletedTasks,
      notifTab, setNotifTab,
      joinedGroupId, setJoinedGroupId,
      groupJoinDone, setGroupJoinDone,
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
