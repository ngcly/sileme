import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import HomePage from '@/pages/home/HomePage'

export interface PageRouteEntry {
  component: ComponentType | LazyExoticComponent<ComponentType>
  hideBottomNav?: boolean
}

const ServiceCustomPage = lazy(() => import('@/pages/service/ServiceCustomPage'))

// Note: Single source of truth for PageType, lazy code-splitting, and BottomNav visibility.
// See .agents/notes/implemented/architecture/2026-12-28-page-registry-and-code-splitting.md
export const PAGE_REGISTRY = {
  home: { component: HomePage },
  planning: { component: lazy(() => import('@/pages/planning/PlanningPage')) },
  will: { component: lazy(() => import('@/pages/will/WillPage')) },
  contacts: { component: lazy(() => import('@/pages/contacts/ContactsPage')) },
  medical: { component: lazy(() => import('@/pages/medical/MedicalPage')) },
  funeral: { component: lazy(() => import('@/pages/funeral/FuneralPage')) },
  service: { component: ServiceCustomPage },
  'service-custom': { component: ServiceCustomPage },
  soul: { component: lazy(() => import('@/pages/soul/SoulPage')) },
  memorial: { component: lazy(() => import('@/pages/memorial/MemorialPage')) },
  encyclopedia: { component: lazy(() => import('@/pages/encyclopedia/EncyclopediaPage')) },
  profile: { component: lazy(() => import('@/pages/profile/ProfilePage')) },
  checklist: { component: lazy(() => import('@/pages/checklist/ChecklistPage')) },
  legacy: { component: lazy(() => import('@/pages/legacy/LegacyPage')) },
  device: { component: lazy(() => import('@/pages/device/DevicePage')) },
  shop: { component: lazy(() => import('@/pages/shop/ShopPage')) },
  'soul-match': { component: lazy(() => import('@/pages/soul-match/SoulMatchPage')), hideBottomNav: true },
  vigil: { component: lazy(() => import('@/pages/vigil/VigilPage')), hideBottomNav: true },
  'eco-game': { component: lazy(() => import('@/pages/eco-game/EcoGamePage')) },
  counsel: { component: lazy(() => import('@/pages/counsel/CounselPage')) },
  nearby: { component: lazy(() => import('@/pages/nearby/NearbyPage')) },
  expert: { component: lazy(() => import('@/pages/expert/ExpertPage')) },
  'family-tree': { component: lazy(() => import('@/pages/family-tree/FamilyTreePage')) },
  orders: { component: lazy(() => import('@/pages/orders/OrdersPage')) },
  privacy: { component: lazy(() => import('@/pages/privacy/PrivacyPage')) },
  customs: { component: lazy(() => import('@/pages/customs/CustomsPage')) },
  policy: { component: lazy(() => import('@/pages/policy/PolicyPage')) },
  'life-edu': { component: lazy(() => import('@/pages/life-edu/LifeEduPage')) },
  theater: { component: lazy(() => import('@/pages/theater/TheaterPage')), hideBottomNav: true },
  article: { component: lazy(() => import('@/pages/article/ArticlePage')) },
  points: { component: lazy(() => import('@/pages/points/PointsPage')) },
  insurance: { component: lazy(() => import('@/pages/insurance/InsurancePage')) },
  'group-cremation': { component: lazy(() => import('@/pages/group-cremation/GroupCremationPage')) },
  'culture-map': { component: lazy(() => import('@/pages/culture-map/CultureMapPage')) },
  'nearby-map': { component: lazy(() => import('@/pages/nearby-map/NearbyMapPage')) },
  'memorial-online': { component: lazy(() => import('@/pages/memorial-online/MemorialOnlinePage')) },
  notifications: { component: lazy(() => import('@/pages/notifications/NotificationsPage')) },
  'ar-graffiti': { component: lazy(() => import('@/pages/ar-graffiti/ArGraffitiPage')), hideBottomNav: true },
  reincarnation: { component: lazy(() => import('@/pages/reincarnation/ReincarnationPage')), hideBottomNav: true },
  'life-countdown': { component: lazy(() => import('@/pages/life-countdown/LifeCountdownPage')), hideBottomNav: true },
  'life-script': { component: lazy(() => import('@/pages/life-script/LifeScriptPage')), hideBottomNav: true },
  'life-station': { component: lazy(() => import('@/pages/life-station/LifeStationPage')) },
  'funeral-service': { component: lazy(() => import('@/pages/funeral-service/FuneralServicePage')) },
  'pickup-custom': { component: lazy(() => import('@/pages/pickup/PickupCustomPage')), hideBottomNav: true },
} as const satisfies Record<string, PageRouteEntry>

export type PageType = keyof typeof PAGE_REGISTRY

export const HIDE_BOTTOM_NAV_PAGES: PageType[] = (
  Object.entries(PAGE_REGISTRY) as [PageType, PageRouteEntry][]
)
  .filter(([, route]) => route.hideBottomNav)
  .map(([page]) => page)
