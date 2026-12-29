import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import HomePage from '@/pages/home/HomePage'

export type ProductPillar = 'living' | 'planning' | 'service' | 'memorial'
export type SeriousModePolicy = 'keep' | 'adapt' | 'hide'
export type ReleaseStage = 'miniapp-v1' | 'miniapp-subpkg' | 'native-app'

export interface PageRouteEntry {
  component: ComponentType | LazyExoticComponent<ComponentType>
  pillar: ProductPillar
  seriousMode: SeriousModePolicy
  seriousFallback?: string
  releaseStage: ReleaseStage
  hideBottomNav?: boolean
}

const ServiceCustomPage = lazy(() => import('@/pages/service/ServiceCustomPage'))

// Note: Single source of truth for PageType, lazy code-splitting, Serious Mode policy, and rollout stage.
// See .agents/notes/implemented/architecture/2026-12-28-page-registry-and-code-splitting.md
// and .agents/notes/implemented/product/2026-12-28-serious-mode-and-unified-skeleton.md
export const PAGE_REGISTRY = {
  // Pillar 1: Living (活着：守护与轻娱乐)
  home: { component: HomePage, pillar: 'living', seriousMode: 'adapt', releaseStage: 'miniapp-v1' },
  device: { component: lazy(() => import('@/pages/device/DevicePage')), pillar: 'living', seriousMode: 'keep', releaseStage: 'native-app' },
  notifications: { component: lazy(() => import('@/pages/notifications/NotificationsPage')), pillar: 'living', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  points: { component: lazy(() => import('@/pages/points/PointsPage')), pillar: 'living', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  'eco-game': { component: lazy(() => import('@/pages/eco-game/EcoGamePage')), pillar: 'living', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-subpkg' },
  'life-countdown': { component: lazy(() => import('@/pages/life-countdown/LifeCountdownPage')), pillar: 'living', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-v1', hideBottomNav: true },
  'life-script': { component: lazy(() => import('@/pages/life-script/LifeScriptPage')), pillar: 'living', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-subpkg', hideBottomNav: true },
  reincarnation: { component: lazy(() => import('@/pages/reincarnation/ReincarnationPage')), pillar: 'living', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-subpkg', hideBottomNav: true },

  // Pillar 2: Planning (安排：生前规划盒与档案)
  profile: { component: lazy(() => import('@/pages/profile/ProfilePage')), pillar: 'planning', seriousMode: 'adapt', releaseStage: 'miniapp-v1' },
  planning: { component: lazy(() => import('@/pages/planning/PlanningPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  checklist: { component: lazy(() => import('@/pages/checklist/ChecklistPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  contacts: { component: lazy(() => import('@/pages/contacts/ContactsPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  will: { component: lazy(() => import('@/pages/will/WillPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  medical: { component: lazy(() => import('@/pages/medical/MedicalPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  funeral: { component: lazy(() => import('@/pages/funeral/FuneralPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  legacy: { component: lazy(() => import('@/pages/legacy/LegacyPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  'family-tree': { component: lazy(() => import('@/pages/family-tree/FamilyTreePage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  privacy: { component: lazy(() => import('@/pages/privacy/PrivacyPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },

  // Pillar 3: Service & Knowledge (办事：指南、应急与服务)
  'funeral-service': { component: lazy(() => import('@/pages/funeral-service/FuneralServicePage')), pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  service: { component: ServiceCustomPage, pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  'service-custom': { component: ServiceCustomPage, pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  'pickup-custom': { component: lazy(() => import('@/pages/pickup/PickupCustomPage')), pillar: 'service', seriousMode: 'hide', seriousFallback: 'funeral-service', releaseStage: 'miniapp-subpkg', hideBottomNav: true },
  shop: { component: lazy(() => import('@/pages/shop/ShopPage')), pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  'group-cremation': { component: lazy(() => import('@/pages/group-cremation/GroupCremationPage')), pillar: 'service', seriousMode: 'hide', seriousFallback: 'shop', releaseStage: 'miniapp-subpkg' },
  insurance: { component: lazy(() => import('@/pages/insurance/InsurancePage')), pillar: 'service', seriousMode: 'hide', seriousFallback: 'shop', releaseStage: 'native-app' },
  orders: { component: lazy(() => import('@/pages/orders/OrdersPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  nearby: { component: lazy(() => import('@/pages/nearby/NearbyPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  'nearby-map': { component: lazy(() => import('@/pages/nearby-map/NearbyMapPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  encyclopedia: { component: lazy(() => import('@/pages/encyclopedia/EncyclopediaPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  customs: { component: lazy(() => import('@/pages/customs/CustomsPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  'culture-map': { component: lazy(() => import('@/pages/culture-map/CultureMapPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  policy: { component: lazy(() => import('@/pages/policy/PolicyPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  'life-edu': { component: lazy(() => import('@/pages/life-edu/LifeEduPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  article: { component: lazy(() => import('@/pages/article/ArticlePage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  expert: { component: lazy(() => import('@/pages/expert/ExpertPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },

  // Pillar 4: Memorial & Healing (纪念：灵魂世界与心理安全网)
  soul: { component: lazy(() => import('@/pages/soul/SoulPage')), pillar: 'memorial', seriousMode: 'adapt', releaseStage: 'miniapp-v1' },
  memorial: { component: lazy(() => import('@/pages/memorial/MemorialPage')), pillar: 'memorial', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  'memorial-online': { component: lazy(() => import('@/pages/memorial-online/MemorialOnlinePage')), pillar: 'memorial', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  vigil: { component: lazy(() => import('@/pages/vigil/VigilPage')), pillar: 'memorial', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg', hideBottomNav: true },
  theater: { component: lazy(() => import('@/pages/theater/TheaterPage')), pillar: 'memorial', seriousMode: 'adapt', releaseStage: 'native-app', hideBottomNav: true },
  'ar-graffiti': { component: lazy(() => import('@/pages/ar-graffiti/ArGraffitiPage')), pillar: 'memorial', seriousMode: 'hide', seriousFallback: 'soul', releaseStage: 'native-app', hideBottomNav: true },
  'soul-match': { component: lazy(() => import('@/pages/soul-match/SoulMatchPage')), pillar: 'memorial', seriousMode: 'hide', seriousFallback: 'soul', releaseStage: 'miniapp-subpkg', hideBottomNav: true },
  'life-station': { component: lazy(() => import('@/pages/life-station/LifeStationPage')), pillar: 'memorial', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  counsel: { component: lazy(() => import('@/pages/counsel/CounselPage')), pillar: 'memorial', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
} as const satisfies Record<string, PageRouteEntry>

export type PageType = keyof typeof PAGE_REGISTRY

export const HIDE_BOTTOM_NAV_PAGES: PageType[] = (
  Object.entries(PAGE_REGISTRY) as [PageType, PageRouteEntry][]
)
  .filter(([, route]) => route.hideBottomNav)
  .map(([page]) => page)

export function isPageAllowedInSeriousMode(page: PageType): boolean {
  return PAGE_REGISTRY[page].seriousMode !== 'hide'
}

export function resolvePageForMode(page: PageType, seriousMode: boolean): PageType {
  if (!seriousMode) return page
  const entry = PAGE_REGISTRY[page]
  if (entry.seriousMode !== 'hide') return page
  const fallback = entry.seriousFallback
  if (fallback && fallback in PAGE_REGISTRY) {
    return fallback as PageType
  }
  return 'home'
}
