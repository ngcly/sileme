import { Home, Sparkles, ShoppingCart, User } from 'lucide-react'
import { useNavigation, useProfile, HIDE_BOTTOM_NAV_PAGES } from '@/contexts'
import { resolvePageForMode } from '@/routes/registry'
import { getCopy } from '@/lib/copy'
import type { TabType, PageType } from '@/types'

export default function BottomNav() {
  const { activeTab, setActiveTab, currentPage, setCurrentPage } = useNavigation()
  const { seriousMode } = useProfile()
  const copy = getCopy(seriousMode)

  const effectivePage = resolvePageForMode(currentPage, seriousMode)
  if (HIDE_BOTTOM_NAV_PAGES.includes(effectivePage)) return null

  const nav = (tab: TabType, page: PageType) => {
    setActiveTab(tab)
    setCurrentPage(page)
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-surface-card/95 backdrop-blur-sm border-t border-surface-border pb-safe">
      <div className="flex items-center justify-around py-2">
        <button
          onClick={() => nav('home', 'home')}
          className={`flex flex-col items-center gap-1 py-2 px-3 transition-colors ${
            activeTab === 'home' ? 'text-brand font-semibold' : 'text-gray-400'
          }`}
        >
          <Home className="w-5 h-5" strokeWidth={1.75} />
          <span className="text-xs">{copy.navTabs.home}</span>
        </button>
        <button
          onClick={() => nav('soul', 'soul')}
          className={`flex flex-col items-center gap-1 py-2 px-3 transition-colors ${
            activeTab === 'soul' ? 'text-brand font-semibold' : 'text-gray-400'
          }`}
        >
          <Sparkles className="w-5 h-5" strokeWidth={1.75} />
          <span className="text-xs">{copy.navTabs.soul}</span>
        </button>
        <button
          onClick={() => nav('shop', 'shop')}
          className={`flex flex-col items-center gap-1 py-2 px-3 transition-colors ${
            activeTab === 'shop' ? 'text-brand font-semibold' : 'text-gray-400'
          }`}
        >
          <ShoppingCart className="w-5 h-5" strokeWidth={1.75} />
          <span className="text-xs">{copy.navTabs.shop}</span>
        </button>
        <button
          onClick={() => nav('profile', 'profile')}
          className={`flex flex-col items-center gap-1 py-2 px-3 transition-colors ${
            activeTab === 'profile' ? 'text-brand font-semibold' : 'text-gray-400'
          }`}
        >
          <User className="w-5 h-5" strokeWidth={1.75} />
          <span className="text-xs">{copy.navTabs.profile}</span>
        </button>
      </div>
    </div>
  )
}
