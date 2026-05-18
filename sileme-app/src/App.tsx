import { Heart } from 'lucide-react'
import { CompositeProvider, useNavigation, useSoul, useHome } from '@/contexts'
import BottomNav from '@/components/layout/BottomNav'

// Pages
import HomePage from '@/pages/home/HomePage'
import SoulPage from '@/pages/soul/SoulPage'
import ShopPage from '@/pages/shop/ShopPage'
import ProfilePage from '@/pages/profile/ProfilePage'
import PlanningPage from '@/pages/planning/PlanningPage'
import WillPage from '@/pages/will/WillPage'
import ContactsPage from '@/pages/contacts/ContactsPage'
import MedicalPage from '@/pages/medical/MedicalPage'
import FuneralPage from '@/pages/funeral/FuneralPage'
import ServiceCustomPage from '@/pages/service/ServiceCustomPage'
import EncyclopediaPage from '@/pages/encyclopedia/EncyclopediaPage'
import ChecklistPage from '@/pages/checklist/ChecklistPage'
import LegacyPage from '@/pages/legacy/LegacyPage'
import MemorialPage from '@/pages/memorial/MemorialPage'
import DevicePage from '@/pages/device/DevicePage'
import SoulMatchPage from '@/pages/soul-match/SoulMatchPage'
import VigilPage from '@/pages/vigil/VigilPage'
import EcoGamePage from '@/pages/eco-game/EcoGamePage'
import CounselPage from '@/pages/counsel/CounselPage'
import NearbyPage from '@/pages/nearby/NearbyPage'
import ExpertPage from '@/pages/expert/ExpertPage'
import FamilyTreePage from '@/pages/family-tree/FamilyTreePage'
import OrdersPage from '@/pages/orders/OrdersPage'
import PrivacyPage from '@/pages/privacy/PrivacyPage'
import CustomsPage from '@/pages/customs/CustomsPage'
import PolicyPage from '@/pages/policy/PolicyPage'
import LifeEduPage from '@/pages/life-edu/LifeEduPage'
import TheaterPage from '@/pages/theater/TheaterPage'
import ArticlePage from '@/pages/article/ArticlePage'
import PointsPage from '@/pages/points/PointsPage'
import InsurancePage from '@/pages/insurance/InsurancePage'
import GroupCremationPage from '@/pages/group-cremation/GroupCremationPage'
import CultureMapPage from '@/pages/culture-map/CultureMapPage'
import NearbyMapPage from '@/pages/nearby-map/NearbyMapPage'
import MemorialOnlinePage from '@/pages/memorial-online/MemorialOnlinePage'
import NotificationsPage from '@/pages/notifications/NotificationsPage'
import ArGraffitiPage from '@/pages/ar-graffiti/ArGraffitiPage'
import ReincarnationPage from '@/pages/reincarnation/ReincarnationPage'
import LifeCountdownPage from '@/pages/life-countdown/LifeCountdownPage'
import LifeScriptPage from '@/pages/life-script/LifeScriptPage'
import LifeStationPage from '@/pages/life-station/LifeStationPage'
import FuneralServicePage from '@/pages/funeral-service/FuneralServicePage'
import PickupCustomPage from '@/pages/pickup/PickupCustomPage'

function AppContent() {
  const { currentPage } = useNavigation()
  const { memorialInviteId, setMemorialInviteId, setMemorialInviteDone } = useSoul()
  const { showConfirmModal, setShowConfirmModal } = useHome()
  const { setCurrentPage } = useNavigation()

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'planning': return <PlanningPage />
      case 'will': return <WillPage />
      case 'contacts': return <ContactsPage />
      case 'medical': return <MedicalPage />
      case 'funeral': return <FuneralPage />
      case 'service':
      case 'service-custom': return <ServiceCustomPage />
      case 'soul': return <SoulPage />
      case 'memorial': return <MemorialPage />
      case 'encyclopedia': return <EncyclopediaPage />
      case 'profile': return <ProfilePage />
      case 'checklist': return <ChecklistPage />
      case 'legacy': return <LegacyPage />
      case 'device': return <DevicePage />
      case 'shop': return <ShopPage />
      case 'soul-match': return <SoulMatchPage />
      case 'vigil': return <VigilPage />
      case 'eco-game': return <EcoGamePage />
      case 'counsel': return <CounselPage />
      case 'nearby': return <NearbyPage />
      case 'expert': return <ExpertPage />
      case 'family-tree': return <FamilyTreePage />
      case 'orders': return <OrdersPage />
      case 'privacy': return <PrivacyPage />
      case 'customs': return <CustomsPage />
      case 'policy': return <PolicyPage />
      case 'life-edu': return <LifeEduPage />
      case 'theater': return <TheaterPage />
      case 'article': return <ArticlePage />
      case 'points': return <PointsPage />
      case 'insurance': return <InsurancePage />
      case 'group-cremation': return <GroupCremationPage />
      case 'culture-map': return <CultureMapPage />
      case 'nearby-map': return <NearbyMapPage />
      case 'memorial-online': return <MemorialOnlinePage />
      case 'notifications': return <NotificationsPage />
      case 'ar-graffiti': return <ArGraffitiPage />
      case 'reincarnation': return <ReincarnationPage />
      case 'life-countdown': return <LifeCountdownPage />
      case 'life-script': return <LifeScriptPage />
      case 'life-station': return <LifeStationPage />
      case 'funeral-service': return <FuneralServicePage />
      case 'pickup-custom': return <PickupCustomPage />
      default: return <HomePage />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {renderCurrentPage()}

      <BottomNav />

      {/* 纪念馆家族协作邀请弹窗 */}
      {memorialInviteId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm">
            <div className="text-center">
              <div className="text-4xl mb-3">👨‍👩‍👧</div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">邀请家人共同编辑</h3>
              <p className="text-gray-500 text-sm mb-4">家人可以补充照片、文字、回忆，共同守护这份纪念</p>
              <div className="bg-gray-50 rounded-xl p-3 mb-4 font-mono text-sm text-gray-600 break-all">
                sileme://memorial/{memorialInviteId}?invite=true
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setMemorialInviteId(null)}
                  className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-medium"
                >
                  关闭
                </button>
                <button
                  onClick={() => {
                    setMemorialInviteDone(prev => [...prev, memorialInviteId!])
                    setMemorialInviteId(null)
                  }}
                  className="flex-1 py-3 bg-[#2E4E7E] text-white rounded-xl font-medium"
                >
                  复制链接
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">确认启动服务</h3>
              <p className="text-gray-500 text-sm mb-2">您确定要启动身后事服务吗？此操作将联系您的紧急联系人并安排殡仪服务。</p>
              <div className="bg-blue-50 rounded-xl px-4 py-2 mb-4 text-left">
                <p className="text-blue-700 text-xs font-medium">⏱ 15分钟应急承诺</p>
                <p className="text-blue-600 text-xs mt-0.5">确认后，专属顾问将在 15 分钟内联系您的紧急联系人并协调殡仪安排。</p>
                <p className="text-blue-400 text-xs mt-1">🔒 您的信息仅用于服务协调，不会用于任何商业用途</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmModal(false)}
                  className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-medium"
                >
                  取消
                </button>
                <button
                  onClick={() => { setShowConfirmModal(false); setCurrentPage('pickup-custom') }}
                  className="flex-1 py-3 bg-red-500 text-white rounded-xl font-medium"
                >
                  确认
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <CompositeProvider>
      <AppContent />
    </CompositeProvider>
  )
}
