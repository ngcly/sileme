import { Suspense } from 'react'
import { Heart } from 'lucide-react'
import { CompositeProvider, useNavigation, useSoul, useHome, useProfile, usePlanning } from '@/contexts'
import { PAGE_REGISTRY, resolvePageForMode } from '@/routes/registry'
import { getCopy } from '@/lib/copy'
import BottomNav from '@/components/layout/BottomNav'

function PageFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface text-gray-400 text-sm">
      页面加载中...
    </div>
  )
}

function AppContent() {
  const { currentPage, setCurrentPage } = useNavigation()
  const { memorialInviteId, setMemorialInviteId, setMemorialInviteDone } = useSoul()
  const { showConfirmModal, setShowConfirmModal } = useHome()
  const { seriousMode } = useProfile()
  const { emergencyContacts } = usePlanning()

  const copy = getCopy(seriousMode)
  const primaryContact = emergencyContacts.find((c) => c.isPrimary) ?? emergencyContacts[0]

  // Note: Active page is resolved via PAGE_REGISTRY with Serious Mode guard —
  // see .agents/notes/implemented/product/2026-12-28-serious-mode-and-unified-skeleton.md
  const effectivePage = resolvePageForMode(currentPage, seriousMode)
  const ActivePage = PAGE_REGISTRY[effectivePage].component

  return (
    <div className="min-h-screen bg-surface">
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
                sileme://memorial/{memorialInviteId}?invite=true&amp;mode=serious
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
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-alert/10">
                <Heart className="w-8 h-8 text-alert" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{copy.emergencyModalTitle}</h3>
              <p className="text-gray-500 text-sm mb-3">{copy.emergencyModalDesc}</p>
              <div className="bg-brand/10 border border-brand/15 rounded-xl px-4 py-2.5 mb-4 text-left space-y-1">
                {primaryContact && (
                  <p className="text-brand text-xs font-medium">
                    紧急联系人：{primaryContact.name}（{primaryContact.relationship}）· {primaryContact.phone}
                  </p>
                )}
                <p className="text-gray-600 text-xs">
                  ⏱ 确认后将协助联系紧急联系人并进入{seriousMode ? '正式殡仪服务协调' : '身后事定制流程'}。
                </p>
                <p className="text-gray-400 text-xs">🔒 您的信息仅用于服务协调，不会用于任何商业用途</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmModal(false)}
                  className="flex-1 py-3 bg-surface-subtle text-gray-600 rounded-xl font-medium"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    setShowConfirmModal(false)
                    setCurrentPage(seriousMode ? 'funeral-service' : 'pickup-custom')
                  }}
                  className="flex-1 py-3 bg-alert text-white rounded-xl font-medium"
                >
                  {copy.emergencyConfirmLabel}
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
