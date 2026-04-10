import { createContext, useState, type ReactNode } from 'react'
import type {
  TabType, PageType, ChecklistItem, LegacyItem, Memorial,
  EmergencyContact, Will, MedicalWish, FuneralPreference,
  ShopProduct, CartItem, FamilyMember,
} from '@/types'
import { initialChecklistItems } from '@/mock/checklist'
import { initialLegacyItems, LEGACY_TYPES, LEGACY_METHODS, LEGACY_TYPE_META } from '@/mock/legacy'
import { initialMemorials } from '@/mock/memorials'
import { initialEmergencyContacts, initialWills } from '@/mock/contacts'
import { shopProducts as shopProductsData } from '@/mock/shop'
import { initialNearbyReviews } from '@/mock/nearby'
import { initialFamilyMembers, initialBarrageMessages } from '@/mock/soul'
import { nearbyServices } from '@/mock/nearby'

export interface AppContextValue {
  // ---- Navigation ----
  activeTab: TabType
  setActiveTab: (t: TabType) => void
  currentPage: PageType
  setCurrentPage: (p: PageType) => void
  prevPage: PageType
  setPrevPage: (p: PageType) => void

  // ---- Home UI ----
  expandedSection: string | null
  setExpandedSection: (s: string | null) => void
  isLongPressing: boolean
  longPressProgress: number
  showConfirmModal: boolean
  setShowConfirmModal: (v: boolean) => void
  handleLongPressStart: () => void
  handleLongPressEnd: () => void

  // ---- Service custom ----
  selectedDisposal: string
  setSelectedDisposal: (v: string) => void
  additionalServices: string[]
  toggleService: (s: string) => void

  // ---- AR Cemetery ----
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

  // ---- AR Sweep ----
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

  // AR handlers
  handleArStartScan: () => void
  handleArExit: () => void
  handleArSweepAction: (type: 'incense' | 'flower' | 'bow') => void
  handleArSweepAiPrayer: () => void
  handleToggleFavoritePlot: (id: string) => void
  getBookingDates: () => { value: string; label: string; weekday: string }[]

  // ---- Emergency Contacts ----
  emergencyContacts: EmergencyContact[]
  setEmergencyContacts: React.Dispatch<React.SetStateAction<EmergencyContact[]>>
  contactFormOpen: boolean
  setContactFormOpen: (v: boolean) => void
  contactEditingId: string | null
  setContactEditingId: (v: string | null) => void
  contactForm: { name: string; relationship: string; phone: string; email: string; isPrimary: boolean }
  setContactForm: React.Dispatch<React.SetStateAction<{ name: string; relationship: string; phone: string; email: string; isPrimary: boolean }>>
  contactDeleteId: string | null
  setContactDeleteId: (v: string | null) => void
  openContactAdd: () => void
  openContactEdit: (c: EmergencyContact) => void
  handleContactSave: () => void
  handleContactDelete: (id: string) => void
  handleContactSetPrimary: (id: string) => void
  handleContactMoveUp: (id: string) => void

  // ---- Wills ----
  wills: Will[]
  setWills: React.Dispatch<React.SetStateAction<Will[]>>
  willFormOpen: boolean
  setWillFormOpen: (v: boolean) => void
  willEditingId: string | null
  setWillEditingId: (v: string | null) => void
  willForm: { title: string; content: string }
  setWillForm: React.Dispatch<React.SetStateAction<{ title: string; content: string }>>
  willDeleteId: string | null
  setWillDeleteId: (v: string | null) => void
  willExpandId: string | null
  setWillExpandId: (v: string | null) => void
  openWillAdd: () => void
  openWillEdit: (will: Will) => void
  handleWillSave: () => void
  handleWillDelete: (id: string) => void
  handleWillToggleActive: (id: string) => void
  handleWillBlockchain: (id: string) => void
  willBlockchaining: string | null

  // ---- Medical ----
  medicalWish: MedicalWish
  setMedicalWish: React.Dispatch<React.SetStateAction<MedicalWish>>
  medicalSaved: boolean
  handleMedicalSave: () => void

  // ---- Funeral ----
  funeralPref: FuneralPreference
  setFuneralPref: React.Dispatch<React.SetStateAction<FuneralPreference>>
  funeralSaved: boolean
  handleFuneralSave: () => void
  funeralMusicGenerating: boolean
  funeralMusicSuggestions: string[]
  handleFuneralMusicAI: () => void

  // ---- Checklist ----
  checklistItems: ChecklistItem[]
  setChecklistItems: React.Dispatch<React.SetStateAction<ChecklistItem[]>>

  // ---- Legacy ----
  legacyItems: LegacyItem[]
  setLegacyItems: React.Dispatch<React.SetStateAction<LegacyItem[]>>
  legacyFormOpen: boolean
  setLegacyFormOpen: (v: boolean) => void
  legacyEditingId: string | null
  setLegacyEditingId: (v: string | null) => void
  legacyForm: Omit<LegacyItem, 'id'>
  setLegacyForm: React.Dispatch<React.SetStateAction<Omit<LegacyItem, 'id'>>>
  legacyDeleteId: string | null
  setLegacyDeleteId: (v: string | null) => void
  legacyFilter: string
  setLegacyFilter: (v: string) => void
  filteredLegacy: LegacyItem[]
  openLegacyAdd: () => void
  openLegacyEdit: (item: LegacyItem) => void
  handleLegacySave: () => void
  handleLegacyDelete: (id: string) => void
  LEGACY_TYPES: string[]
  LEGACY_METHODS: string[]
  LEGACY_TYPE_META: Record<string, { emoji: string; color: string; bg: string }>

  // ---- Memorials ----
  memorials: Memorial[]
  memorialInviteId: string | null
  setMemorialInviteId: (v: string | null) => void
  memorialInviteDone: string[]
  setMemorialInviteDone: React.Dispatch<React.SetStateAction<string[]>>

  // ---- Device ----
  deviceConnected: boolean
  setDeviceConnected: (v: boolean) => void
  alertThreshold: number
  setAlertThreshold: (v: number) => void
  secondDevice: boolean
  setSecondDevice: (v: boolean) => void

  // ---- Shop ----
  shopProducts: ShopProduct[]
  shopCategory: string
  setShopCategory: (v: string) => void
  cartItems: CartItem[]
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>
  shopSearchQuery: string
  setShopSearchQuery: (v: string) => void
  shopVoiceActive: 'idle' | 'listening' | 'done'
  setShopVoiceActive: (v: 'idle' | 'listening' | 'done') => void
  shopARProductId: string | null
  setShopARProductId: (v: string | null) => void
  shopARStage: 'init' | 'scanning' | 'fitting'
  setShopARStage: (v: 'init' | 'scanning' | 'fitting') => void
  shopARMaterial: 'silk' | 'hemp' | 'lace'
  setShopARMaterial: (v: 'silk' | 'hemp' | 'lace') => void
  shopARReflect: number
  setShopARReflect: (v: number) => void
  shopSceneOpen: boolean
  setShopSceneOpen: (v: boolean) => void
  shopSceneGender: 'male' | 'female'
  setShopSceneGender: (v: 'male' | 'female') => void
  shopSceneAge: string
  setShopSceneAge: (v: string) => void
  shopSceneDone: boolean
  setShopSceneDone: (v: boolean) => void
  shopCheckoutOpen: boolean
  setShopCheckoutOpen: (v: boolean) => void
  shopOrderDone: boolean
  setShopOrderDone: (v: boolean) => void
  cartTotal: number
  filteredProducts: ShopProduct[]
  handleAddToCart: (productId: string) => void
  handleShopVoiceSearch: () => void
  handleShopARStart: (productId: string) => void
  handleShopARScan: () => void
  getSceneProducts: () => ShopProduct[]

  // ---- Soul Match ----
  matchState: 'idle' | 'searching' | 'matched'
  setMatchState: React.Dispatch<React.SetStateAction<'idle' | 'searching' | 'matched'>>
  handleSoulMatch: () => void

  // ---- Eco Game ----
  treePoints: number
  setTreePoints: React.Dispatch<React.SetStateAction<number>>
  waterCooldown: boolean
  handleWaterTree: () => void
  getTreeStage: (pts: number) => { emoji: string; name: string; next: number | null; color: string }

  // ---- Nearby ----
  nearbyFilter: string
  setNearbyFilter: (v: string) => void
  filteredNearby: import('@/types').NearbyService[]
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

  // ---- Family Tree ----
  familyMembers: FamilyMember[]
  setFamilyMembers: React.Dispatch<React.SetStateAction<FamilyMember[]>>
  aiGenerating: boolean
  showAddMember: boolean
  setShowAddMember: (v: boolean) => void
  newMemberName: string
  setNewMemberName: (v: string) => void
  newMemberRelation: string
  setNewMemberRelation: (v: string) => void
  handleAiGenerate: () => void
  handleAddFamilyMember: () => void

  // ---- Memorial Online ----
  barrageInput: string
  setBarrageInput: (v: string) => void
  barrageMessages: string[]
  candleCount: number
  setCandleCount: React.Dispatch<React.SetStateAction<number>>
  flowerCount: number
  setFlowerCount: React.Dispatch<React.SetStateAction<number>>
  handleSendBarrage: () => void

  // ---- Grief / Privacy ----
  griefMode: boolean
  setGriefMode: React.Dispatch<React.SetStateAction<boolean>>
  privacySettings: { autoErase: boolean; lockDevice: boolean; notifyContacts: boolean; dataExecutorName: string }
  setPrivacySettings: React.Dispatch<React.SetStateAction<{ autoErase: boolean; lockDevice: boolean; notifyContacts: boolean; dataExecutorName: string }>>

  // ---- Article ----
  selectedArticle: { title: string; tag: string; content: string } | null
  setSelectedArticle: (v: { title: string; tag: string; content: string } | null) => void

  // ---- Points ----
  installmentPlan: 3 | 6 | 12 | null
  setInstallmentPlan: (v: 3 | 6 | 12 | null) => void
  completedTasks: string[]
  setCompletedTasks: React.Dispatch<React.SetStateAction<string[]>>

  // ---- Notifications ----
  notifTab: 'system' | 'social'
  setNotifTab: (v: 'system' | 'social') => void

  // ---- Group Cremation ----
  joinedGroupId: string | null
  setJoinedGroupId: (v: string | null) => void
  groupJoinDone: boolean
  setGroupJoinDone: (v: boolean) => void

  // ---- Culture Map ----
  cultureMapRegion: string | null
  setCultureMapRegion: (v: string | null) => void
  cultureMapProvince: string | null
  setCultureMapProvince: (v: string | null) => void
  cultureUnlocked: string[]
  setCultureUnlocked: React.Dispatch<React.SetStateAction<string[]>>

  // ---- Counsel ----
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

  // ---- handleServiceCardClick ----
  handleServiceCardClick: (id: string) => void
}

export const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  // ---- Navigation ----
  const [activeTab, setActiveTab] = useState<TabType>('home')
  const [currentPage, setCurrentPage] = useState<PageType>('home')
  const [prevPage, setPrevPage] = useState<PageType>('home')

  // ---- Home UI ----
  const [expandedSection, setExpandedSection] = useState<string | null>('checklist')
  const [isLongPressing, setIsLongPressing] = useState(false)
  const [longPressProgress, setLongPressProgress] = useState(0)
  const [showConfirmModal, setShowConfirmModal] = useState(false)

  // ---- Service custom ----
  const [selectedDisposal, setSelectedDisposal] = useState('火化')
  const [additionalServices, setAdditionalServices] = useState<string[]>([])

  // ---- AR Cemetery ----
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

  // ---- AR Sweep ----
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

  // ---- Emergency Contacts ----
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>(initialEmergencyContacts)
  const [contactFormOpen, setContactFormOpen] = useState(false)
  const [contactEditingId, setContactEditingId] = useState<string | null>(null)
  const [contactForm, setContactForm] = useState({ name: '', relationship: '', phone: '', email: '', isPrimary: false })
  const [contactDeleteId, setContactDeleteId] = useState<string | null>(null)

  // ---- Wills ----
  const [wills, setWills] = useState<Will[]>(initialWills)
  const [willFormOpen, setWillFormOpen] = useState(false)
  const [willEditingId, setWillEditingId] = useState<string | null>(null)
  const [willForm, setWillForm] = useState({ title: '', content: '' })
  const [willDeleteId, setWillDeleteId] = useState<string | null>(null)
  const [willExpandId, setWillExpandId] = useState<string | null>(null)
  const [willBlockchaining, setWillBlockchaining] = useState<string | null>(null)

  // ---- Medical ----
  const [medicalWish, setMedicalWish] = useState<MedicalWish>({
    cprWish: 'no',
    ventilatorWish: 'no',
    tubeFeedingWish: 'unsure',
    dialysisWish: 'no',
    organDonor: 'yes',
    painManagement: 'comfort',
    additionalNotes: '希望在家中安详离世，不希望过度治疗。',
  })
  const [medicalSaved, setMedicalSaved] = useState(false)

  // ---- Funeral ----
  const [funeralPref, setFuneralPref] = useState<FuneralPreference>({
    bodyDisposal: '火化',
    ceremonyType: '告别仪式',
    religionType: '佛教',
    burialLocation: '北京八达岭陵园',
    coffinType: '实木',
    musicPreferences: '佛教音乐',
    flowerPreferences: '白菊',
    obituaryText: '张建国先生于2026年逝世，享年76岁...',
    budgetRange: '5-10万元',
    specialInstructions: '希望一切从简，亲友送别即可。',
  })
  const [funeralSaved, setFuneralSaved] = useState(false)
  const [funeralMusicGenerating, setFuneralMusicGenerating] = useState(false)
  const [funeralMusicSuggestions, setFuneralMusicSuggestions] = useState<string[]>([])

  // ---- Checklist ----
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(initialChecklistItems)

  // ---- Legacy ----
  const [legacyItems, setLegacyItems] = useState<LegacyItem[]>(initialLegacyItems)
  const [legacyFormOpen, setLegacyFormOpen] = useState(false)
  const [legacyEditingId, setLegacyEditingId] = useState<string | null>(null)
  const [legacyForm, setLegacyForm] = useState<Omit<LegacyItem, 'id'>>({
    type: '社交账号', name: '', account: '', method: '指定继承人',
    notes: '', passwordHint: '', inheritTo: '',
  })
  const [legacyDeleteId, setLegacyDeleteId] = useState<string | null>(null)
  const [legacyFilter, setLegacyFilter] = useState('全部')

  // ---- Memorials ----
  const [memorials] = useState<Memorial[]>(initialMemorials)
  const [memorialInviteId, setMemorialInviteId] = useState<string | null>(null)
  const [memorialInviteDone, setMemorialInviteDone] = useState<string[]>([])

  // ---- Device ----
  const [deviceConnected, setDeviceConnected] = useState(true)
  const [alertThreshold, setAlertThreshold] = useState(24)
  const [secondDevice, setSecondDevice] = useState(false)

  // ---- Shop ----
  const shopProducts = shopProductsData
  const [shopCategory, setShopCategory] = useState('全部')
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [shopSearchQuery, setShopSearchQuery] = useState('')
  const [shopVoiceActive, setShopVoiceActive] = useState<'idle' | 'listening' | 'done'>('idle')
  const [shopARProductId, setShopARProductId] = useState<string | null>(null)
  const [shopARStage, setShopARStage] = useState<'init' | 'scanning' | 'fitting'>('init')
  const [shopARMaterial, setShopARMaterial] = useState<'silk' | 'hemp' | 'lace'>('silk')
  const [shopARReflect, setShopARReflect] = useState(60)
  const [shopSceneOpen, setShopSceneOpen] = useState(false)
  const [shopSceneGender, setShopSceneGender] = useState<'male' | 'female'>('male')
  const [shopSceneAge, setShopSceneAge] = useState('')
  const [shopSceneDone, setShopSceneDone] = useState(false)
  const [shopCheckoutOpen, setShopCheckoutOpen] = useState(false)
  const [shopOrderDone, setShopOrderDone] = useState(false)

  // ---- Soul Match ----
  const [matchState, setMatchState] = useState<'idle' | 'searching' | 'matched'>('idle')

  // ---- Eco Game ----
  const [treePoints, setTreePoints] = useState(280)
  const [waterCooldown, setWaterCooldown] = useState(false)

  // ---- Nearby ----
  const [nearbyFilter, setNearbyFilter] = useState('全部')
  const [nearbyMapView, setNearbyMapView] = useState<'map' | 'list'>('map')
  const [nearbyMapCategory, setNearbyMapCategory] = useState('全部')
  const [nearbyMapSelected, setNearbyMapSelected] = useState<string | null>(null)
  const [nearbyReviewInput, setNearbyReviewInput] = useState('')
  const [nearbyReviews, setNearbyReviews] = useState<Record<string, { user: string; rating: number; text: string; date: string }[]>>(initialNearbyReviews)

  // ---- Family Tree ----
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(initialFamilyMembers)
  const [aiGenerating, setAiGenerating] = useState(false)
  const [showAddMember, setShowAddMember] = useState(false)
  const [newMemberName, setNewMemberName] = useState('')
  const [newMemberRelation, setNewMemberRelation] = useState('')

  // ---- Memorial Online ----
  const [barrageInput, setBarrageInput] = useState('')
  const [barrageMessages, setBarrageMessages] = useState<string[]>(initialBarrageMessages)
  const [candleCount, setCandleCount] = useState(42)
  const [flowerCount, setFlowerCount] = useState(28)

  // ---- Grief / Privacy ----
  const [griefMode, setGriefMode] = useState(false)
  const [privacySettings, setPrivacySettings] = useState({
    autoErase: false,
    lockDevice: true,
    notifyContacts: true,
    dataExecutorName: '李美华',
  })

  // ---- Article ----
  const [selectedArticle, setSelectedArticle] = useState<{ title: string; tag: string; content: string } | null>(null)

  // ---- Points ----
  const [installmentPlan, setInstallmentPlan] = useState<3 | 6 | 12 | null>(null)
  const [completedTasks, setCompletedTasks] = useState<string[]>(['daily-checkin', 'fill-will'])

  // ---- Notifications ----
  const [notifTab, setNotifTab] = useState<'system' | 'social'>('system')

  // ---- Group Cremation ----
  const [joinedGroupId, setJoinedGroupId] = useState<string | null>(null)
  const [groupJoinDone, setGroupJoinDone] = useState(false)

  // ---- Culture Map ----
  const [cultureMapRegion, setCultureMapRegion] = useState<string | null>(null)
  const [cultureMapProvince, setCultureMapProvince] = useState<string | null>(null)
  const [cultureUnlocked, setCultureUnlocked] = useState<string[]>([])

  // ---- Counsel ----
  const [counselEmotion, setCounselEmotion] = useState('')
  const [counselActiveTab, setCounselActiveTab] = useState<'consult' | 'tools' | 'groups'>('consult')
  const [counselingCounselorId, setCounselingCounselorId] = useState<string | null>(null)
  const [counselingMode, setCounselingMode] = useState<'text' | 'video' | 'phone'>('text')
  const [counselingNote, setCounselingNote] = useState('')
  const [counselingDone, setCounselingDone] = useState(false)

  // ======= Handlers =======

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
  }

  const handleLongPressEnd = () => {
    setIsLongPressing(false)
    if (longPressProgress < 100) {
      setLongPressProgress(0)
    }
  }

  const toggleService = (service: string) => {
    setAdditionalServices(prev =>
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    )
  }

  // AR handlers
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

  const handleArSweepAiPrayer = () => {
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
    const result = []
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

  // Contact CRUD
  const openContactAdd = () => {
    setContactEditingId(null)
    setContactForm({ name: '', relationship: '', phone: '', email: '', isPrimary: false })
    setContactFormOpen(true)
  }

  const openContactEdit = (c: EmergencyContact) => {
    setContactEditingId(c.id)
    setContactForm({ name: c.name, relationship: c.relationship, phone: c.phone, email: c.email, isPrimary: c.isPrimary })
    setContactFormOpen(true)
  }

  const handleContactSave = () => {
    if (!contactForm.name.trim() || !contactForm.phone.trim()) return
    if (contactEditingId) {
      setEmergencyContacts(prev => prev.map(c => {
        if (c.id === contactEditingId) return { ...c, ...contactForm }
        if (contactForm.isPrimary) return { ...c, isPrimary: false }
        return c
      }))
    } else {
      const newContact: EmergencyContact = {
        id: String(Date.now()),
        ...contactForm,
        notifyOrder: emergencyContacts.length + 1,
      }
      setEmergencyContacts(prev =>
        contactForm.isPrimary
          ? [...prev.map(c => ({ ...c, isPrimary: false })), newContact]
          : [...prev, newContact]
      )
    }
    setContactFormOpen(false)
    setContactEditingId(null)
    setContactForm({ name: '', relationship: '', phone: '', email: '', isPrimary: false })
  }

  const handleContactDelete = (id: string) => {
    setEmergencyContacts(prev =>
      prev.filter(c => c.id !== id).map((c, i) => ({ ...c, notifyOrder: i + 1 }))
    )
    setContactDeleteId(null)
  }

  const handleContactSetPrimary = (id: string) => {
    setEmergencyContacts(prev => prev.map(c => ({ ...c, isPrimary: c.id === id })))
  }

  const handleContactMoveUp = (id: string) => {
    setEmergencyContacts(prev => {
      const idx = prev.findIndex(c => c.id === id)
      if (idx <= 0) return prev
      const next = [...prev]
      ;[next[idx - 1], next[idx]] = [next[idx], next[idx - 1]]
      return next.map((c, i) => ({ ...c, notifyOrder: i + 1 }))
    })
  }

  // Will CRUD
  const today = new Date().toISOString().split('T')[0]

  const openWillAdd = () => {
    setWillEditingId(null)
    setWillForm({ title: '', content: '' })
    setWillFormOpen(true)
  }

  const openWillEdit = (will: Will) => {
    setWillEditingId(will.id)
    setWillForm({ title: will.title, content: will.content })
    setWillFormOpen(true)
  }

  const handleWillSave = () => {
    if (!willForm.title.trim() || !willForm.content.trim()) return
    if (willEditingId) {
      setWills(prev => prev.map(w =>
        w.id === willEditingId ? { ...w, title: willForm.title, content: willForm.content, updatedAt: today } : w
      ))
    } else {
      setWills(prev => [...prev, {
        id: String(Date.now()),
        title: willForm.title,
        content: willForm.content,
        createdAt: today,
        updatedAt: today,
        isActive: prev.length === 0,
      }])
    }
    setWillFormOpen(false)
    setWillEditingId(null)
    setWillForm({ title: '', content: '' })
  }

  const handleWillDelete = (id: string) => {
    setWills(prev => {
      const next = prev.filter(w => w.id !== id)
      if (prev.find(w => w.id === id)?.isActive && next.length > 0) {
        next[0].isActive = true
      }
      return next
    })
    setWillDeleteId(null)
  }

  const handleWillToggleActive = (id: string) => {
    setWills(prev => prev.map(w => ({ ...w, isActive: w.id === id })))
  }

  const handleWillBlockchain = (id: string) => {
    setWillBlockchaining(id)
    setWills(prev => prev.map(w => w.id === id ? { ...w, blockchainStatus: 'pending' } : w))
    setTimeout(() => {
      const hash = '0x' + Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + '...'
      setWills(prev => prev.map(w => w.id === id ? { ...w, blockchainStatus: 'verified', blockchainTxHash: hash } : w))
      setWillBlockchaining(null)
    }, 2000)
  }

  // Medical / Funeral
  const handleMedicalSave = () => {
    setMedicalSaved(true)
    setTimeout(() => setMedicalSaved(false), 2000)
  }

  const handleFuneralSave = () => {
    setFuneralSaved(true)
    setTimeout(() => setFuneralSaved(false), 2000)
  }

  const handleFuneralMusicAI = () => {
    setFuneralMusicGenerating(true)
    setFuneralMusicSuggestions([])
    setTimeout(() => {
      setFuneralMusicSuggestions(['《高山流水》古琴独奏', '《送别》李叔同词·弘一法师', '《梁祝》小提琴协奏曲'])
      setFuneralMusicGenerating(false)
    }, 1800)
  }

  // Legacy CRUD
  const openLegacyAdd = () => {
    setLegacyEditingId(null)
    setLegacyForm({ type: '社交账号', name: '', account: '', method: '指定继承人', notes: '', passwordHint: '', inheritTo: '' })
    setLegacyFormOpen(true)
  }

  const openLegacyEdit = (item: LegacyItem) => {
    setLegacyEditingId(item.id)
    setLegacyForm({ type: item.type, name: item.name, account: item.account, method: item.method, notes: item.notes ?? '', passwordHint: item.passwordHint ?? '', inheritTo: item.inheritTo ?? '' })
    setLegacyFormOpen(true)
  }

  const handleLegacySave = () => {
    if (!legacyForm.name.trim() || !legacyForm.account.trim()) return
    if (legacyEditingId) {
      setLegacyItems(prev => prev.map(i => i.id === legacyEditingId ? { ...i, ...legacyForm } : i))
    } else {
      setLegacyItems(prev => [...prev, { id: String(Date.now()), ...legacyForm }])
    }
    setLegacyFormOpen(false)
    setLegacyEditingId(null)
  }

  const handleLegacyDelete = (id: string) => {
    setLegacyItems(prev => prev.filter(i => i.id !== id))
    setLegacyDeleteId(null)
  }

  const filteredLegacy = legacyFilter === '全部'
    ? legacyItems
    : legacyItems.filter(i => i.type === legacyFilter)

  // Shop
  const cartTotal = cartItems.reduce((sum, item) => {
    const product = shopProducts.find(p => p.id === item.productId)
    return sum + (product ? product.price * item.quantity : 0)
  }, 0)

  const filteredProducts = (() => {
    let list = shopCategory === '全部' ? shopProducts : shopProducts.filter(p => p.category === shopCategory)
    if (shopSearchQuery) list = list.filter(p => p.name.includes(shopSearchQuery))
    if (shopVoiceActive === 'done') list = shopProducts.filter(p => p.isEmergency)
    return list
  })()

  const handleAddToCart = (productId: string) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.productId === productId)
      if (existing) {
        return prev.map(i => i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i)
      }
      return [...prev, { productId, quantity: 1 }]
    })
  }

  const handleShopVoiceSearch = () => {
    setShopVoiceActive('listening')
    setShopSearchQuery('')
    setTimeout(() => {
      setShopVoiceActive('done')
      setShopCategory('应急物资')
    }, 2000)
  }

  const handleShopARStart = (productId: string) => {
    setShopARProductId(productId)
    setShopARStage('init')
    setShopARMaterial('silk')
    setShopARReflect(60)
  }

  const handleShopARScan = () => {
    setShopARStage('scanning')
    setTimeout(() => setShopARStage('fitting'), 2200)
  }

  const getSceneProducts = () => {
    const age = parseInt(shopSceneAge) || 0
    if (age >= 70) {
      const garment = shopSceneGender === 'male' ? shopProducts.find(p => p.id === '4') : shopProducts.find(p => p.id === '5')
      return [garment, shopProducts.find(p => p.id === '1'), shopProducts.find(p => p.id === '8'), shopProducts.find(p => p.id === '12')].filter(Boolean) as ShopProduct[]
    } else if (age >= 40) {
      const garment = shopSceneGender === 'male' ? shopProducts.find(p => p.id === '6') : shopProducts.find(p => p.id === '7')
      return [garment, shopProducts.find(p => p.id === '3'), shopProducts.find(p => p.id === '9')].filter(Boolean) as ShopProduct[]
    } else {
      const garment = shopSceneGender === 'male' ? shopProducts.find(p => p.id === '6') : shopProducts.find(p => p.id === '7')
      return [garment, shopProducts.find(p => p.id === '10'), shopProducts.find(p => p.id === '13')].filter(Boolean) as ShopProduct[]
    }
  }

  // Soul Match
  const handleSoulMatch = () => {
    setMatchState('searching')
    setTimeout(() => setMatchState('matched'), 2200)
  }

  // Eco Game
  const handleWaterTree = () => {
    setTreePoints(prev => prev + 50)
    setWaterCooldown(true)
    setTimeout(() => setWaterCooldown(false), 5000)
  }

  const getTreeStage = (pts: number) => {
    if (pts < 100) return { emoji: '🌱', name: '萌芽期', next: 100, color: 'text-green-400' }
    if (pts < 300) return { emoji: '🌿', name: '生长期', next: 300, color: 'text-green-500' }
    if (pts < 600) return { emoji: '🌳', name: '茁壮期', next: 600, color: 'text-green-600' }
    if (pts < 1000) return { emoji: '🌲', name: '成熟期', next: 1000, color: 'text-emerald-600' }
    return { emoji: '🎋', name: '参天古树', next: null, color: 'text-teal-600' }
  }

  // Nearby
  const filteredNearby = nearbyFilter === '全部'
    ? nearbyServices
    : nearbyServices.filter((s: import('@/types').NearbyService) => s.type === nearbyFilter)

  // Family Tree
  const handleAiGenerate = () => {
    setAiGenerating(true)
    setTimeout(() => setAiGenerating(false), 2000)
  }

  const handleAddFamilyMember = () => {
    if (!newMemberName.trim()) return
    const gen = Number(newMemberRelation) || 3
    setFamilyMembers(prev => [...prev, {
      id: String(Date.now()),
      name: newMemberName.trim(),
      relation: '家庭成员',
      generation: gen,
    }])
    setNewMemberName('')
    setNewMemberRelation('')
    setShowAddMember(false)
  }

  // Memorial Online
  const handleSendBarrage = () => {
    if (barrageInput.trim()) {
      setBarrageMessages(prev => [...prev, barrageInput.trim()])
      setBarrageInput('')
    }
  }

  // Service card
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

  const value: AppContextValue = {
    activeTab, setActiveTab,
    currentPage, setCurrentPage,
    prevPage, setPrevPage,
    expandedSection, setExpandedSection,
    isLongPressing, longPressProgress,
    showConfirmModal, setShowConfirmModal,
    handleLongPressStart, handleLongPressEnd,
    selectedDisposal, setSelectedDisposal,
    additionalServices, toggleService,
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
    emergencyContacts, setEmergencyContacts,
    contactFormOpen, setContactFormOpen,
    contactEditingId, setContactEditingId,
    contactForm, setContactForm,
    contactDeleteId, setContactDeleteId,
    openContactAdd, openContactEdit,
    handleContactSave, handleContactDelete,
    handleContactSetPrimary, handleContactMoveUp,
    wills, setWills,
    willFormOpen, setWillFormOpen,
    willEditingId, setWillEditingId,
    willForm, setWillForm,
    willDeleteId, setWillDeleteId,
    willExpandId, setWillExpandId,
    openWillAdd, openWillEdit,
    handleWillSave, handleWillDelete,
    handleWillToggleActive, handleWillBlockchain,
    willBlockchaining,
    medicalWish, setMedicalWish,
    medicalSaved, handleMedicalSave,
    funeralPref, setFuneralPref,
    funeralSaved, handleFuneralSave,
    funeralMusicGenerating, funeralMusicSuggestions, handleFuneralMusicAI,
    checklistItems, setChecklistItems,
    legacyItems, setLegacyItems,
    legacyFormOpen, setLegacyFormOpen,
    legacyEditingId, setLegacyEditingId,
    legacyForm, setLegacyForm,
    legacyDeleteId, setLegacyDeleteId,
    legacyFilter, setLegacyFilter,
    filteredLegacy,
    openLegacyAdd, openLegacyEdit,
    handleLegacySave, handleLegacyDelete,
    LEGACY_TYPES, LEGACY_METHODS, LEGACY_TYPE_META,
    memorials,
    memorialInviteId, setMemorialInviteId,
    memorialInviteDone, setMemorialInviteDone,
    deviceConnected, setDeviceConnected,
    alertThreshold, setAlertThreshold,
    secondDevice, setSecondDevice,
    shopProducts,
    shopCategory, setShopCategory,
    cartItems, setCartItems,
    shopSearchQuery, setShopSearchQuery,
    shopVoiceActive, setShopVoiceActive,
    shopARProductId, setShopARProductId,
    shopARStage, setShopARStage,
    shopARMaterial, setShopARMaterial,
    shopARReflect, setShopARReflect,
    shopSceneOpen, setShopSceneOpen,
    shopSceneGender, setShopSceneGender,
    shopSceneAge, setShopSceneAge,
    shopSceneDone, setShopSceneDone,
    shopCheckoutOpen, setShopCheckoutOpen,
    shopOrderDone, setShopOrderDone,
    cartTotal, filteredProducts,
    handleAddToCart, handleShopVoiceSearch,
    handleShopARStart, handleShopARScan,
    getSceneProducts,
    matchState, setMatchState, handleSoulMatch,
    treePoints, setTreePoints,
    waterCooldown, handleWaterTree, getTreeStage,
    nearbyFilter, setNearbyFilter,
    filteredNearby,
    nearbyMapView, setNearbyMapView,
    nearbyMapCategory, setNearbyMapCategory,
    nearbyMapSelected, setNearbyMapSelected,
    nearbyReviewInput, setNearbyReviewInput,
    nearbyReviews, setNearbyReviews,
    familyMembers, setFamilyMembers,
    aiGenerating,
    showAddMember, setShowAddMember,
    newMemberName, setNewMemberName,
    newMemberRelation, setNewMemberRelation,
    handleAiGenerate, handleAddFamilyMember,
    barrageInput, setBarrageInput,
    barrageMessages,
    candleCount, setCandleCount,
    flowerCount, setFlowerCount,
    handleSendBarrage,
    griefMode, setGriefMode,
    privacySettings, setPrivacySettings,
    selectedArticle, setSelectedArticle,
    installmentPlan, setInstallmentPlan,
    completedTasks, setCompletedTasks,
    notifTab, setNotifTab,
    joinedGroupId, setJoinedGroupId,
    groupJoinDone, setGroupJoinDone,
    cultureMapRegion, setCultureMapRegion,
    cultureMapProvince, setCultureMapProvince,
    cultureUnlocked, setCultureUnlocked,
    counselEmotion, setCounselEmotion,
    counselActiveTab, setCounselActiveTab,
    counselingCounselorId, setCounselingCounselorId,
    counselingMode, setCounselingMode,
    counselingNote, setCounselingNote,
    counselingDone, setCounselingDone,
    handleServiceCardClick,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
