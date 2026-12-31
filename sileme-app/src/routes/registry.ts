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
  tab?: boolean
  notice?: 'embedded' | 'parody'
}

const ServiceCustomPage = lazy(() => import('@/pages/service/ServiceCustomPage'))

// Note: Single source of truth for PageType, lazy code-splitting, Serious Mode policy, and rollout stage.
// See .agents/notes/implemented/architecture/2026-12-28-page-registry-and-code-splitting.md
// and .agents/notes/implemented/product/2026-12-28-serious-mode-and-unified-skeleton.md
export const PAGE_REGISTRY = {
  // See .agents/notes/implemented/product/2026-12-30-paper-navigation.md
  // See .agents/notes/implemented/product/2026-12-31-print-radio.md
  bulletin: { notice: 'embedded', component: lazy(() => import('@/pages/home/BulletinPage')), pillar: 'living', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  broadcast: { notice: 'embedded', component: lazy(() => import('@/pages/home/BroadcastPage')), pillar: 'living', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-subpkg' },
  recycle: { notice: 'embedded', component: lazy(() => import('@/pages/home/RecyclePage')), pillar: 'living', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-subpkg' },
  'check-in': { notice: 'embedded', component: lazy(() => import('@/pages/home/CheckInPage')), pillar: 'living', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  'coordination': { notice: 'embedded', component: lazy(() => import('@/pages/coordination/CoordinationPage')), pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  'service-step': { notice: 'embedded', component: lazy(() => import('@/pages/coordination/StepPage')), pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  records: { notice: 'embedded', component: lazy(() => import('@/pages/profile/RecordsPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  'ar-sweep': { notice: 'embedded', component: lazy(() => import('@/pages/soul/ARView')), pillar: 'memorial', seriousMode: 'keep', releaseStage: 'native-app', hideBottomNav: true },
  'ar-plots': { notice: 'embedded', component: lazy(() => import('@/pages/soul/ARView')), pillar: 'service', seriousMode: 'keep', releaseStage: 'native-app', hideBottomNav: true },
  estimate: { notice: 'embedded', component: lazy(() => import('@/pages/service/EstimatePage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  booking: { component: lazy(() => import('@/pages/funeral-service/BookingPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  tracking: { component: lazy(() => import('@/pages/funeral-service/TrackingPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  advisor: { notice: 'embedded', component: lazy(() => import('@/pages/coordination/AdvisorPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  'consult': { notice: 'embedded', component: lazy(() => import('@/pages/coordination/ConsultPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  farewell: { notice: 'embedded', component: lazy(() => import('@/pages/farewell/FarewellPage')), pillar: 'service', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-subpkg' },
  'farewell-plan': { notice: 'embedded', component: lazy(() => import('@/pages/farewell/FarewellPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  'paper-show': { notice: 'embedded', component: lazy(() => import('@/pages/coordination/PaperShowPage')), pillar: 'service', seriousMode: 'hide', seriousFallback: 'soul', releaseStage: 'miniapp-subpkg' },
  'stubs': { notice: 'embedded', component: lazy(() => import('@/pages/coordination/StubsPage')), pillar: 'memorial', seriousMode: 'hide', seriousFallback: 'soul', releaseStage: 'miniapp-subpkg' },
  'shows': { notice: 'embedded', component: lazy(() => import('@/pages/soul/ShowsPage')), pillar: 'memorial', seriousMode: 'hide', seriousFallback: 'soul', releaseStage: 'miniapp-subpkg' },
  'my-shows': { notice: 'embedded', component: lazy(() => import('@/pages/soul/MyShowsPage')), pillar: 'memorial', seriousMode: 'hide', seriousFallback: 'soul', releaseStage: 'miniapp-subpkg' },
  'friends': { notice: 'embedded', component: lazy(() => import('@/pages/soul/FriendsPage')), pillar: 'memorial', seriousMode: 'hide', seriousFallback: 'soul', releaseStage: 'miniapp-subpkg' },
  'games': { notice: 'embedded', component: lazy(() => import('@/pages/soul/GamesPage')), pillar: 'memorial', seriousMode: 'hide', seriousFallback: 'soul', releaseStage: 'miniapp-subpkg' },
  'teahouse': { notice: 'embedded', component: lazy(() => import('@/pages/soul/TeahousePage')), pillar: 'memorial', seriousMode: 'hide', seriousFallback: 'soul', releaseStage: 'miniapp-subpkg' },
  'carry': { notice: 'embedded', component: lazy(() => import('@/pages/soul/CarryPage')), pillar: 'memorial', seriousMode: 'hide', seriousFallback: 'soul', releaseStage: 'miniapp-subpkg' },
  'family': { notice: 'embedded', component: lazy(() => import('@/pages/soul/FamilyHubPage')), pillar: 'memorial', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  'product': { notice: 'embedded', component: lazy(() => import('@/pages/shop/ProductPage')), pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  'cart': { notice: 'embedded', component: lazy(() => import('@/pages/shop/CartPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  'fitting': { notice: 'embedded', component: lazy(() => import('@/pages/shop/FittingPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  'matching': { notice: 'embedded', component: lazy(() => import('@/pages/shop/MatchingPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  // Pillar 1: Living (活着：守护与轻娱乐)
  home: { tab: true, notice: 'embedded', component: HomePage, pillar: 'living', seriousMode: 'adapt', releaseStage: 'miniapp-v1' },
  care: { notice: 'embedded', component: lazy(() => import('@/pages/care/CarePage')), pillar: 'living', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  checkup: { notice: 'embedded', component: lazy(() => import('@/pages/checkup/CheckupPage')), pillar: 'living', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  device: { component: lazy(() => import('@/pages/device/DevicePage')), pillar: 'living', seriousMode: 'keep', releaseStage: 'native-app' },
  notifications: { notice: 'embedded', component: lazy(() => import('@/pages/notifications/NotificationsPage')), pillar: 'living', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  points: { component: lazy(() => import('@/pages/points/PointsPage')), pillar: 'living', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-subpkg' },
  'eco-game': { component: lazy(() => import('@/pages/eco-game/EcoGamePage')), pillar: 'living', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-subpkg' },
  'life-countdown': { component: lazy(() => import('@/pages/life-countdown/LifeCountdownPage')), pillar: 'living', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-v1', hideBottomNav: true },
  'life-script': { component: lazy(() => import('@/pages/life-script/LifeScriptPage')), pillar: 'living', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-subpkg', hideBottomNav: true },
  reincarnation: { component: lazy(() => import('@/pages/reincarnation/ReincarnationPage')), pillar: 'living', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-subpkg', hideBottomNav: true },

  // Pillar 2: Planning (安排：生前规划盒与档案)
  profile: { tab: true, notice: 'embedded', component: lazy(() => import('@/pages/profile/ProfilePage')), pillar: 'planning', seriousMode: 'adapt', releaseStage: 'miniapp-v1' },
  planning: { notice: 'embedded', component: lazy(() => import('@/pages/planning/PlanningPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  checklist: { component: lazy(() => import('@/pages/checklist/ChecklistPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  contacts: { component: lazy(() => import('@/pages/contacts/ContactsPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  will: { component: lazy(() => import('@/pages/will/WillPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  medical: { component: lazy(() => import('@/pages/medical/MedicalPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  funeral: { component: lazy(() => import('@/pages/funeral/FuneralPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  legacy: { component: lazy(() => import('@/pages/legacy/LegacyPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  'family-tree': { component: lazy(() => import('@/pages/family-tree/FamilyTreePage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  privacy: { notice: 'embedded', component: lazy(() => import('@/pages/privacy/PrivacyPage')), pillar: 'planning', seriousMode: 'keep', releaseStage: 'miniapp-v1' },

  // Pillar 3: Service & Knowledge (办事：指南、应急与服务)
  'funeral-service': { component: lazy(() => import('@/pages/funeral-service/FuneralServicePage')), pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  service: { component: ServiceCustomPage, pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  'service-custom': { component: ServiceCustomPage, pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  'pickup-custom': { component: lazy(() => import('@/pages/pickup/PickupCustomPage')), pillar: 'memorial', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-subpkg', hideBottomNav: true },
  shop: { notice: 'embedded', component: lazy(() => import('@/pages/affairs/AffairsPage')), pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-v1' },
  daily: { notice: 'embedded', component: lazy(() => import('@/pages/daily/DailyPage')), pillar: 'living', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'miniapp-v1' },
  emergency: { notice: 'embedded', component: lazy(() => import('@/pages/emergency/EmergencyPage')), pillar: 'living', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  deals: { notice: 'embedded', component: lazy(() => import('@/pages/shop/DealsPage')), pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  market: { tab: true, notice: 'embedded', component: lazy(() => import('@/pages/shop/ShopPage')), pillar: 'service', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  insurance: { component: lazy(() => import('@/pages/insurance/InsurancePage')), pillar: 'service', seriousMode: 'hide', seriousFallback: 'home', releaseStage: 'native-app' },
  orders: { component: lazy(() => import('@/pages/orders/OrdersPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  nearby: { notice: 'embedded', component: lazy(() => import('@/pages/nearby/NearbyPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  'nearby-map': { notice: 'embedded', component: lazy(() => import('@/pages/nearby-map/NearbyMapPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  encyclopedia: { notice: 'embedded', component: lazy(() => import('@/pages/encyclopedia/EncyclopediaPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  customs: { component: lazy(() => import('@/pages/customs/CustomsPage')), pillar: 'service', seriousMode: 'hide', seriousFallback: 'home', notice: 'embedded', releaseStage: 'miniapp-v1' },
  'culture-map': { component: lazy(() => import('@/pages/culture-map/CultureMapPage')), pillar: 'service', seriousMode: 'hide', seriousFallback: 'home', notice: 'parody', releaseStage: 'miniapp-subpkg' },
  compare: { notice: 'embedded', component: lazy(() => import('@/pages/orders/ComparePage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  tribute: { notice: 'embedded', component: lazy(() => import('@/pages/affairs/TributePage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  policy: { notice: 'embedded', component: lazy(() => import('@/pages/policy/PolicyPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  'life-edu': { notice:'embedded', component: lazy(() => import('@/pages/life-edu/LifeEduPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  article: { notice: 'embedded', component: lazy(() => import('@/pages/article/ArticlePage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  expert: { notice:'embedded', component: lazy(() => import('@/pages/expert/ExpertPage')), pillar: 'service', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },

  // Pillar 4: Memorial & Healing (纪念：灵魂世界与心理安全网)
  soul: { tab: true, notice: 'embedded', component: lazy(() => import('@/pages/soul/SoulPage')), pillar: 'memorial', seriousMode: 'adapt', releaseStage: 'miniapp-v1' },
  memorial: { component: lazy(() => import('@/pages/memorial/MemorialPage')), pillar: 'memorial', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  'family-lobby': { notice: 'embedded', component: lazy(() => import('@/pages/family-lobby/FamilyLobbyPage')), pillar: 'memorial', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
  'memorial-online': { notice: 'embedded', component: lazy(() => import('@/pages/memorial-online/MemorialOnlinePage')), pillar: 'memorial', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg' },
  lan: { notice: 'embedded', component: lazy(() => import('@/pages/lan/LanPage')), pillar: 'memorial', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg', hideBottomNav: true },
  vigil: { notice: 'embedded', component: lazy(() => import('@/pages/vigil/VigilPage')), pillar: 'memorial', seriousMode: 'adapt', releaseStage: 'miniapp-subpkg', hideBottomNav: true },
  theater: { notice: 'embedded', component: lazy(() => import('@/pages/theater/TheaterPage')), pillar: 'memorial', seriousMode: 'adapt', releaseStage: 'native-app', hideBottomNav: true },
  'ar-graffiti': { notice:'embedded', component: lazy(() => import('@/pages/ar-graffiti/ArGraffitiPage')), pillar: 'memorial', seriousMode: 'hide', seriousFallback: 'soul', releaseStage: 'native-app', hideBottomNav: true },
  'soul-match': { component: lazy(() => import('@/pages/soul-match/SoulMatchPage')), pillar: 'memorial', seriousMode: 'hide', seriousFallback: 'soul', releaseStage: 'miniapp-subpkg', hideBottomNav: true },
  'life-station': { notice: 'embedded', component: lazy(() => import('@/pages/life-station/LifeStationPage')), pillar: 'memorial', seriousMode: 'keep', releaseStage: 'miniapp-v1' },
  counsel: { component: lazy(() => import('@/pages/counsel/CounselPage')), pillar: 'memorial', seriousMode: 'keep', releaseStage: 'miniapp-subpkg' },
} as const satisfies Record<string, PageRouteEntry>

export type PageType = keyof typeof PAGE_REGISTRY
export type TabType = { [K in PageType]: typeof PAGE_REGISTRY[K] extends {tab:true} ? K : never }[PageType]

export function isTab(page:PageType): page is TabType {
  return 'tab' in PAGE_REGISTRY[page]
}

export const HIDE_BOTTOM_NAV_PAGES: PageType[] = (
  Object.entries(PAGE_REGISTRY) as [PageType, PageRouteEntry][]
)
  .filter(([, route]) => !route.tab || route.hideBottomNav)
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
