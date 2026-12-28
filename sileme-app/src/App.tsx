import { Suspense } from 'react'
import { Heart } from 'lucide-react'
import { CompositeProvider, useNavigation, useSoul, useHome } from '@/contexts'
import { PAGE_REGISTRY } from '@/routes/registry'
import BottomNav from '@/components/layout/BottomNav'

function PageFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-400 text-sm">
      页面加载中...
    </div>
  )
}

function AppContent() {
  const { currentPage, setCurrentPage } = useNavigation()
  const { memorialInviteId, setMemorialInviteId, setMemorialInviteDone } = useSoul()
  const { showConfirmModal, setShowConfirmModal } = useHome()

  // Note: Active page is resolved via PAGE_REGISTRY — see .agents/notes/implemented/architecture/2026-12-28-page-registry-and-code-splitting.md
  const ActivePage = PAGE_REGISTRY[currentPage].component

  return (
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={<PageFallback />}>
        <ActivePage />
      </Suspense>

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
                    setMemorialInviteDone(prev => [...prev, memorialInviteId])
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
