import { Home, Sparkles, ShoppingCart, User } from 'lucide-react'
import { useAppContext } from '@/hooks/useAppContext'
import type { TabType, PageType } from '@/types'

const HIDE_BOTTOM_NAV_PAGES: PageType[] = [
  'service-custom', 'memorial', 'checklist', 'legacy', 'planning',
  'will', 'contacts', 'medical', 'funeral', 'device', 'soul-match',
  'vigil', 'eco-game', 'nearby', 'expert', 'family-tree', 'orders',
  'privacy', 'customs', 'policy', 'life-edu', 'theater', 'article',
  'points', 'insurance', 'group-cremation', 'culture-map', 'nearby-map',
  'memorial-online', 'ar-graffiti', 'reincarnation', 'life-countdown',
  'life-script', 'notifications',
]

export default function BottomNav() {
  const { activeTab, setActiveTab, currentPage, setCurrentPage } = useAppContext()

  if (HIDE_BOTTOM_NAV_PAGES.includes(currentPage)) return null

  const nav = (tab: TabType, page: PageType) => {
    setActiveTab(tab)
    setCurrentPage(page)
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe">
      <div className="flex items-center justify-around py-2">
        <button
          onClick={() => nav('home', 'home')}
          className={`flex flex-col items-center gap-1 py-2 px-3 ${activeTab === 'home' ? 'text-[#2E4E7E]' : 'text-gray-400'}`}
        >
          <Home className="w-5 h-5" />
          <span className="text-xs">生命服务</span>
        </button>
        <button
          onClick={() => nav('soul', 'soul')}
          className={`flex flex-col items-center gap-1 py-2 px-3 ${activeTab === 'soul' ? 'text-[#2E4E7E]' : 'text-gray-400'}`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-xs">灵魂广场</span>
        </button>
        <button
          onClick={() => nav('shop', 'shop')}
          className={`flex flex-col items-center gap-1 py-2 px-3 ${activeTab === 'shop' ? 'text-[#2E4E7E]' : 'text-gray-400'}`}
        >
          <ShoppingCart className="w-5 h-5" />
          <span className="text-xs">白事商城</span>
        </button>
        <button
          onClick={() => nav('profile', 'profile')}
          className={`flex flex-col items-center gap-1 py-2 px-3 ${activeTab === 'profile' ? 'text-[#2E4E7E]' : 'text-gray-400'}`}
        >
          <User className="w-5 h-5" />
          <span className="text-xs">我的</span>
        </button>
      </div>
    </div>
  )
}
