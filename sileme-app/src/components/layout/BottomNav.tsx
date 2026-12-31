import { Home, Landmark, ShoppingCart, UserRound } from 'lucide-react'
import { useNavigation, useProfile, HIDE_BOTTOM_NAV_PAGES } from '@/contexts'

export default function BottomNav() {
  const { activeTab, currentPage, setCurrentPage, invalid, depth, closeLeaves } = useNavigation()
  const { seriousMode } = useProfile()
  if (HIDE_BOTTOM_NAV_PAGES.includes(currentPage) || invalid) return null
  return <nav aria-label="主导航" className="dock pb-safe">
    {([['home',Home,'首页'],['soul',Landmark,seriousMode?'纪念':'地府'],
       ['market',ShoppingCart,'白事商城'],['profile',UserRound,'我的']] as const).map(([id,Icon,label]) =>
      <button key={id} aria-current={id===activeTab ? 'page':undefined}
        onClick={()=>id===currentPage&&depth ? closeLeaves() : setCurrentPage(id)}>
        <Icon aria-hidden="true" size={22} strokeWidth={id===activeTab?2.25:1.8}/>{label}</button>)}
  </nav>
}
