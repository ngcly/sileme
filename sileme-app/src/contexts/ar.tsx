import { createContext, useContext, useState, type ReactNode } from 'react'
import type { TabType, PageType, Memorial } from '@/types'
import { useNavigation } from './navigation'

interface ARContextValue {
  // Cemetery
  showARView: boolean
  setShowARView: (v: boolean) => void
  arScanning: boolean
  arScanDone: boolean
  arSelectedPlotId: string | null
  setArSelectedPlotId: (v: string | null) => void
  arViewMode: 'ar' | 'list'
  setArViewMode: (v: 'ar' | 'list') => void
  arPlotFilter: string
  setArPlotFilter: (v: string) => void
  favoritePlotIds: string[]
  arActionMode: 'none' | 'booking' | 'selecting' | 'done'
  setArActionMode: (v: 'none' | 'booking' | 'selecting' | 'done') => void
  arBookingDate: string
  setArBookingDate: (v: string) => void
  arBookingTime: string
  setArBookingTime: (v: string) => void
  arDoneType: 'booking' | 'selecting'
  setArDoneType: (v: 'booking' | 'selecting') => void
  arPurpose: 'select' | 'sweep'
  setArPurpose: (v: 'select' | 'sweep') => void
  arOriginTab: TabType
  setArOriginTab: (v: TabType) => void

  // Sweep
  arSweepMemorialId: string | null
  setArSweepMemorialId: (v: string | null) => void
  arSweepActions: { incense: number; flower: number; bow: number }
  setArSweepActions: (v: { incense: number; flower: number; bow: number }) => void
  arSweepMessage: string
  setArSweepMessage: (v: string) => void
  arSweepShowMsg: boolean
  setArSweepShowMsg: (v: boolean) => void
  arSweepFeedback: string
  setArSweepFeedback: (v: string) => void
  arSweepStage: 'ar-scan' | 'ceremony' | 'done'
  setArSweepStage: (v: 'ar-scan' | 'ceremony' | 'done') => void
  arSweepScanning: boolean
  setArSweepScanning: (v: boolean) => void
  arSweepOfferings: string[]
  setArSweepOfferings: (v: string[]) => void
  arSweepAiPrayer: string
  setArSweepAiPrayer: (v: string) => void
  arSweepAiPrayerLoading: boolean
  setArSweepAiPrayerLoading: (v: boolean) => void
  arSweepFamilyShared: boolean
  setArSweepFamilyShared: (v: boolean) => void

  // Handlers
  handleArStartScan: () => void
  handleArExit: () => void
  handleArSweepAction: (type: 'incense' | 'flower' | 'bow') => void
  handleArSweepAiPrayer: (memorials: Memorial[]) => void
  handleToggleFavoritePlot: (id: string) => void
  getBookingDates: () => { value: string; label: string; weekday: string }[]
}

const ARContext = createContext<ARContextValue | null>(null)

export function ARProvider({ children }: { children: ReactNode }) {
  const { setActiveTab, setCurrentPage } = useNavigation()

  // Cemetery
  const [showARView, setShowARView] = useState(false)
  const [arScanning, setArScanning] = useState(false)
  const [arScanDone, setArScanDone] = useState(false)
  const [arSelectedPlotId, setArSelectedPlotId] = useState<string | null>(null)
  const [arViewMode, setArViewMode] = useState<'ar' | 'list'>('ar')
  const [arPlotFilter, setArPlotFilter] = useState('all')
  const [favoritePlotIds, setFavoritePlotIds] = useState<string[]>([])
  const [arActionMode, setArActionMode] = useState<'none' | 'booking' | 'selecting' | 'done'>('none')
  const [arBookingDate, setArBookingDate] = useState('')
  const [arBookingTime, setArBookingTime] = useState('')
  const [arDoneType, setArDoneType] = useState<'booking' | 'selecting'>('booking')
  const [arPurpose, setArPurpose] = useState<'select' | 'sweep'>('select')
  const [arOriginTab, setArOriginTab] = useState<TabType>('home')

  // Sweep
  const [arSweepMemorialId, setArSweepMemorialId] = useState<string | null>(null)
  const [arSweepActions, setArSweepActions] = useState({ incense: 0, flower: 0, bow: 0 })
  const [arSweepMessage, setArSweepMessage] = useState('')
  const [arSweepShowMsg, setArSweepShowMsg] = useState(false)
  const [arSweepFeedback, setArSweepFeedback] = useState('')
  const [arSweepStage, setArSweepStage] = useState<'ar-scan' | 'ceremony' | 'done'>('ar-scan')
  const [arSweepScanning, setArSweepScanning] = useState(false)
  const [arSweepOfferings, setArSweepOfferings] = useState<string[]>([])
  const [arSweepAiPrayer, setArSweepAiPrayer] = useState('')
  const [arSweepAiPrayerLoading, setArSweepAiPrayerLoading] = useState(false)
  const [arSweepFamilyShared, setArSweepFamilyShared] = useState(false)

  const handleArStartScan = () => {
    setArScanning(true)
    setArScanDone(false)
    setArSelectedPlotId(null)
    setTimeout(() => {
      setArScanning(false)
      setArScanDone(true)
    }, 2200)
  }

  const handleArExit = () => {
    setShowARView(false)
    setActiveTab(arOriginTab)
    setCurrentPage(arOriginTab as PageType)
    setArScanDone(false)
    setArScanning(false)
    setArSelectedPlotId(null)
    setArViewMode('ar')
    setArActionMode('none')
    setArBookingDate('')
    setArBookingTime('')
    setArSweepMemorialId(null)
    setArSweepActions({ incense: 0, flower: 0, bow: 0 })
    setArSweepShowMsg(false)
    setArSweepFeedback('')
    setArSweepStage('ar-scan')
    setArSweepScanning(false)
    setArSweepOfferings([])
    setArSweepAiPrayer('')
    setArSweepAiPrayerLoading(false)
    setArSweepFamilyShared(false)
  }

  const handleArSweepAction = (type: 'incense' | 'flower' | 'bow') => {
    setArSweepActions(prev => ({ ...prev, [type]: prev[type] + 1 }))
    const msgs: Record<string, string> = { incense: '🕯️ 已上香', flower: '💐 已献花', bow: '🙏 已鞠躬' }
    setArSweepFeedback(msgs[type])
    setTimeout(() => setArSweepFeedback(''), 1500)
  }

  const handleArSweepAiPrayer = (memorials: Memorial[]) => {
    const m = memorials.find(x => x.id === arSweepMemorialId)
    if (!m) return
    setArSweepAiPrayerLoading(true)
    setArSweepAiPrayer('')
    setTimeout(() => {
      const prayers = [
        `${m.name}，春风送暖，思念如故。愿您在天之灵得以安息，护佑家人平安幸福，岁岁安康。`,
        `${m.name}，您的音容笑貌始终萦绕心间。今日我们来看您，愿您在彼岸世界无忧无虑，一切安好。`,
        `${m.name}，虽已天人永隔，但您永远活在我们心中。清风明月寄相思，愿您魂归自在，福在天堂。`,
      ]
      setArSweepAiPrayer(prayers[Math.floor(Math.random() * prayers.length)])
      setArSweepAiPrayerLoading(false)
    }, 1800)
  }

  const handleToggleFavoritePlot = (id: string) => {
    setFavoritePlotIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const getBookingDates = () => {
    const result: { value: string; label: string; weekday: string }[] = []
    const weekdays = ['日', '一', '二', '三', '四', '五', '六']
    for (let i = 1; i <= 5; i++) {
      const d = new Date()
      d.setDate(d.getDate() + i)
      result.push({
        value: `${d.getMonth() + 1}月${d.getDate()}日`,
        label: `${d.getMonth() + 1}/${d.getDate()}`,
        weekday: `周${weekdays[d.getDay()]}`,
      })
    }
    return result
  }

  return (
    <ARContext.Provider value={{
      showARView, setShowARView,
      arScanning, arScanDone,
      arSelectedPlotId, setArSelectedPlotId,
      arViewMode, setArViewMode,
      arPlotFilter, setArPlotFilter,
      favoritePlotIds,
      arActionMode, setArActionMode,
      arBookingDate, setArBookingDate,
      arBookingTime, setArBookingTime,
      arDoneType, setArDoneType,
      arPurpose, setArPurpose,
      arOriginTab, setArOriginTab,
      arSweepMemorialId, setArSweepMemorialId,
      arSweepActions, setArSweepActions,
      arSweepMessage, setArSweepMessage,
      arSweepShowMsg, setArSweepShowMsg,
      arSweepFeedback, setArSweepFeedback,
      arSweepStage, setArSweepStage,
      arSweepScanning, setArSweepScanning,
      arSweepOfferings, setArSweepOfferings,
      arSweepAiPrayer, setArSweepAiPrayer,
      arSweepAiPrayerLoading, setArSweepAiPrayerLoading,
      arSweepFamilyShared, setArSweepFamilyShared,
      handleArStartScan, handleArExit,
      handleArSweepAction, handleArSweepAiPrayer,
      handleToggleFavoritePlot, getBookingDates,
    }}>
      {children}
    </ARContext.Provider>
  )
}

export function useAR(): ARContextValue {
  const ctx = useContext(ARContext)
  if (!ctx) throw new Error('useAR must be used within ARProvider')
  return ctx
}
