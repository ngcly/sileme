export type TabType = 'home' | 'soul' | 'shop' | 'profile'
export type PageType =
  | 'home'
  | 'service'
  | 'soul'
  | 'memorial'
  | 'encyclopedia'
  | 'profile'
  | 'checklist'
  | 'legacy'
  | 'knowledge'
  | 'counsel'
  | 'service-custom'
  | 'planning'
  | 'will'
  | 'contacts'
  | 'medical'
  | 'funeral'
  | 'device'
  | 'shop'
  | 'soul-match'
  | 'vigil'
  | 'eco-game'
  | 'nearby'
  | 'expert'
  | 'family-tree'
  | 'orders'
  | 'privacy'
  | 'customs'
  | 'policy'
  | 'life-edu'
  | 'theater'
  | 'article'
  | 'points'
  | 'insurance'
  | 'group-cremation'
  | 'culture-map'
  | 'nearby-map'
  | 'memorial-online'
  | 'ar-graffiti'
  | 'reincarnation'
  | 'life-countdown'
  | 'life-script'
  | 'notifications'
  | 'life-station'
  | 'funeral-service'
  | 'pickup-custom'

export interface ServiceItem {
  id: string
  title: string
  icon: React.ReactNode
  color: string
}

export interface ChecklistItem {
  id: string
  title: string
  description: string
  isCompleted: boolean
  dueDate: string
  priority: 'high' | 'normal' | 'low'
}

export interface LegacyItem {
  id: string
  type: string
  name: string
  account: string
  method: string
  notes?: string
  passwordHint?: string
  inheritTo?: string
}

export interface Memorial {
  id: string
  name: string
  birthDate: string
  deathDate: string
  visits: number
  avatar: string
  biography: string
}

export interface EmergencyContact {
  id: string
  name: string
  relationship: string
  phone: string
  email: string
  isPrimary: boolean
  notifyOrder: number
}

export interface Will {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
  isActive: boolean
  blockchainStatus?: 'none' | 'pending' | 'verified'
  blockchainTxHash?: string
}

export interface MedicalWish {
  cprWish: 'yes' | 'no' | 'unsure'
  ventilatorWish: 'yes' | 'no' | 'unsure'
  tubeFeedingWish: 'yes' | 'no' | 'unsure'
  dialysisWish: 'yes' | 'no' | 'unsure'
  organDonor: 'yes' | 'no' | 'unsure'
  painManagement: 'comfort' | 'extend' | 'unsure'
  additionalNotes: string
}

export interface FuneralPreference {
  bodyDisposal: string
  ceremonyType: string
  religionType: string
  burialLocation: string
  coffinType: string
  musicPreferences: string
  flowerPreferences: string
  obituaryText: string
  budgetRange: string
  specialInstructions: string
}

export interface ShopProduct {
  id: string
  name: string
  category: string
  price: number
  emoji: string
  isRecommended?: boolean
  isEmergency?: boolean
  isHeritage?: boolean
  deliveryTime?: string
  craftsmanName?: string
  craftsmanCert?: string
  canARTryOn?: boolean
  pattern?: string
}

export interface CartItem {
  productId: string
  quantity: number
}

export interface CounselorItem {
  id: string
  name: string
  specialty: string
  rating: number
  isOnline: boolean
  experience: string
  emoji: string
  sessions: number
}

export interface ExpertItem {
  id: string
  name: string
  region: string
  specialty: string
  rating: number
  answeredCount: number
  emoji: string
  methods: string[]
}

export interface NearbyService {
  id: string
  name: string
  type: string
  distance: string
  rating: number
  phone: string
  hours: string
}

export interface FamilyMember {
  id: string
  name: string
  relation: string
  generation: number
  isUser?: boolean
}

export interface CemeteryPlot {
  id: string
  name: string
  type: 'normal' | 'eco' | 'art' | 'sea'
  price: number
  area: string
  orientation: string
  features: string[]
  available: boolean
  position: { x: number; y: number }
}
