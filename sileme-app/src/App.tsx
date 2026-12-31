import { pilot } from '@/services/care'
import { ScreenGuard, useViewport } from '@/components/ScreenGuard'
import { Suspense } from 'react'
import { Mark } from '@/components/ContentMark'
import '@/world.css'
import '@/print.css'
import '@/pages/home/home.css'
import '@/pages/vigil/stage.css'
import { CompositeProvider, useNavigation, useSoul, useProfile } from '@/contexts'
import { PAGE_REGISTRY, resolvePageForMode } from '@/routes/registry'

import BottomNav from '@/components/layout/BottomNav'

function PageFallback() {
  return (
    <div role="status" className="min-h-screen flex items-center justify-center bg-surface text-gray-600 text-sm">
      页面加载中...
    </div>
  )
}

function AppContent() {
  useViewport()
  const { currentPage, goBack, room, invalid } = useNavigation()
  const { memorialInviteId, setMemorialInviteId, setMemorialInviteDone } = useSoul()

  const { seriousMode } = useProfile()
  // See .agents/notes/implemented/architecture/2026-12-29-local-scenes-and-content.md
  const effectivePage = resolvePageForMode(currentPage, seriousMode)
  const ActivePage = PAGE_REGISTRY[effectivePage].component
  const blocked = invalid || currentPage !== effectivePage || (seriousMode && room && room !== 'family')
  if (blocked) return <main className="world"><h1>此内容暂不可用</h1><p>请检查邀请或当前显示偏好。</p><button className="solid" onClick={goBack}>返回</button></main>
  const route = PAGE_REGISTRY[currentPage]
  const labelled=pilot && ['memorial','family-tree','medical','will','funeral','legacy','service','service-custom','funeral-service','orders'].includes(currentPage)
  const notice = labelled?'embedded':'notice' in route ? route.notice : route.seriousMode === 'hide' ? 'fiction' : 'demo'
  return (
    <div className="min-h-screen bg-surface app-shell" data-page={currentPage}>
      <ScreenGuard key={currentPage+(room??'')} back={goBack}><Suspense fallback={<PageFallback />}>
        {notice !== 'embedded' && <div className="notice"><Mark kind={notice}/> {pilot?"局域网联调 · 仅填虚构资料":"仅本机体验 · 不会联系、交易或提交资料"}</div>}
        <ActivePage key={currentPage + (room ?? '')} />
      </Suspense></ScreenGuard>
      <BottomNav />
      {/* 纪念馆家族协作邀请弹窗 */}
      {memorialInviteId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm">
            <div className="text-center">
              <div className="text-4xl mb-3">👨‍👩‍👧</div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">模拟家庭邀请</h3>
              <p className="text-gray-500 text-sm mb-4">家人可以补充照片、文字、回忆，共同守护这份纪念</p>
              <div className="bg-gray-50 rounded-xl p-3 mb-4 font-mono text-sm text-gray-600 break-all">
                {location.origin}/?hall={memorialInviteId}&amp;mode=serious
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
                    setMemorialInviteDone(prev => [...prev, memorialInviteId])
                    setMemorialInviteId(null)
                  }}
                  className="flex-1 py-3 bg-brand text-white rounded-xl font-medium"
                >
                  完成预览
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
