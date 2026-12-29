import { useNavigation, usePlanning, useSoul, useProfile } from '@/contexts'
import { SectionHeading, StampBadge } from '@/components/ui/EditorialPrimitives'
import { getCopy } from '@/lib/copy'
import {
  Activity,
  Award,
  Check,
  ChevronRight,
  Clock,
  FileText,
  GitBranch,
  Heart,
  Image,
  Package,
  Shield,
  ShieldCheck,
  UserRound,
} from 'lucide-react'

export default function ProfilePage() {
  const { currentPage, setCurrentPage, setPrevPage } = useNavigation()
  const { wills, emergencyContacts, medicalSaved, funeralSaved, legacyItems, checklistItems } = usePlanning()
  const { memorials, treePoints } = useSoul()
  const { seriousMode, setSeriousMode, griefMode, setGriefMode, checkInStreak } = useProfile()
  const copy = getCopy(seriousMode)

  const planItems = [
    { label: '遗嘱', done: wills.length > 0 },
    { label: '紧急联系人', done: emergencyContacts.length > 0 },
    { label: '医疗意愿', done: medicalSaved },
    { label: '丧葬偏好', done: funeralSaved },
    { label: '数字遗产', done: legacyItems.length > 0 },
  ]
  const doneCount = planItems.filter((p) => p.done).length
  const progress = Math.round((doneCount / planItems.length) * 100)

  return (
    <div className="bg-surface min-h-screen pb-24">
      <div className="tab-hero-header pb-8">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 bg-white/15 border border-accent/45 rounded-2xl flex items-center justify-center text-white flex-shrink-0">
            <UserRound className="w-7 h-7" strokeWidth={1.6} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-editorial text-white font-bold text-[22px] tracking-wide">张建国</h1>
              {seriousMode && (
                <span className="text-[10px] bg-white/15 border border-white/25 text-white px-2 py-0.5 rounded-md">
                  正经版
                </span>
              )}
            </div>
            <p className="text-white/75 text-xs mt-0.5 tabular-nums">
              北京 · 连续平安报备 {checkInStreak} 天
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('points')}
            className="flex flex-col items-end gap-1 bg-white/10 border border-accent/40 rounded-xl px-3 py-2 flex-shrink-0"
          >
            <div className="flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-accent" strokeWidth={1.75} />
              <span className="font-editorial text-accent text-sm font-bold tabular-nums">{treePoints}</span>
            </div>
            <span className="text-white/65 text-[10px]">{copy.pointsLabel}</span>
          </button>
        </div>
      </div>

      <div className="px-5 mt-5 space-y-6">
        {/* 规划完成度档案卡 */}
        <section>
          <SectionHeading
            title="生命规划档案"
            meta={<span className="text-brand font-medium tabular-nums">{doneCount}/{planItems.length} 已完成</span>}
          />
          <div className="surface-card p-4">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-xs text-gray-500">当前档案完整度</span>
              <span className="font-editorial text-lg font-bold text-brand tabular-nums">{progress}%</span>
            </div>
            <div className="w-full h-2 bg-surface-subtle rounded-full overflow-hidden mb-3.5">
              <div
                className="h-full bg-gradient-to-r from-brand to-accent rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {planItems.map((p) => (
                <StampBadge key={p.label} variant={p.done ? 'ink' : 'neutral'}>
                  {p.done ? '✓ ' : ''}
                  {p.label}
                </StampBadge>
              ))}
            </div>
          </div>
        </section>

        {/* 我的服务 */}
        <section>
          <SectionHeading title="我的服务" />
          <div className="surface-card overflow-hidden divide-y divide-surface-border/70">
            <button
              onClick={() => setCurrentPage('orders')}
              className="w-full flex items-center justify-between p-4 text-left active:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                  <Package className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-medium text-gray-800">我的订单</span>
              </div>
              <div className="flex items-center gap-2">
                <StampBadge variant="ink">1 进行中</StampBadge>
                <ChevronRight className="w-4 h-4 text-gray-300" strokeWidth={1.75} />
              </div>
            </button>
            <button
              onClick={() => setCurrentPage('device')}
              className="w-full flex items-center justify-between p-4 text-left active:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                  <Activity className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-medium text-gray-800">智能监护设备</span>
              </div>
              <div className="flex items-center gap-2">
                <StampBadge variant="ink">已连接</StampBadge>
                <ChevronRight className="w-4 h-4 text-gray-300" strokeWidth={1.75} />
              </div>
            </button>
            <button
              onClick={() => setCurrentPage('service-custom')}
              className="w-full flex items-center justify-between p-4 text-left active:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-accent/15 text-accent-deep flex items-center justify-center">
                  <Clock className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-medium text-gray-800">身后事方案</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" strokeWidth={1.75} />
            </button>
          </div>
        </section>

        {/* 规划管理 */}
        <section>
          <SectionHeading title="规划管理" />
          <div className="surface-card overflow-hidden divide-y divide-surface-border/70">
            <button
              onClick={() => setCurrentPage('checklist')}
              className="w-full flex items-center justify-between p-4 text-left active:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                  <Check className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-medium text-gray-800">生前清单</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 tabular-nums">
                  {checklistItems.filter((i) => i.isCompleted).length}/{checklistItems.length}
                </span>
                <ChevronRight className="w-4 h-4 text-gray-300" strokeWidth={1.75} />
              </div>
            </button>
            <button
              onClick={() => setCurrentPage('planning')}
              className="w-full flex items-center justify-between p-4 text-left active:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                  <FileText className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-medium text-gray-800">临终规划</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" strokeWidth={1.75} />
            </button>
            <button
              onClick={() => {
                setPrevPage(currentPage)
                setCurrentPage('legacy')
              }}
              className="w-full flex items-center justify-between p-4 text-left active:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-accent/15 text-accent-deep flex items-center justify-center">
                  <Image className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-medium text-gray-800">数字遗产</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 tabular-nums">{legacyItems.length} 项</span>
                <ChevronRight className="w-4 h-4 text-gray-300" strokeWidth={1.75} />
              </div>
            </button>
            <button
              onClick={() => {
                setPrevPage('profile')
                setCurrentPage('memorial')
              }}
              className="w-full flex items-center justify-between p-4 text-left active:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-accent/15 text-accent-deep flex items-center justify-center">
                  <Heart className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-medium text-gray-800">纪念馆管理</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 tabular-nums">{memorials.length} 个</span>
                <ChevronRight className="w-4 h-4 text-gray-300" strokeWidth={1.75} />
              </div>
            </button>
            <button
              onClick={() => setCurrentPage('family-tree')}
              className="w-full flex items-center justify-between p-4 text-left active:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                  <GitBranch className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <span className="text-sm font-medium text-gray-800">AI 族谱</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" strokeWidth={1.75} />
            </button>
          </div>
        </section>

        {/* 设置 */}
        <section>
          <SectionHeading title="偏好与设置" />
          <div className="surface-card overflow-hidden divide-y divide-surface-border/70">
            <button
              onClick={() => setCurrentPage('points')}
              className="w-full flex items-center justify-between p-4 text-left active:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-accent/15 text-accent-deep flex items-center justify-center">
                  <Award className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <div>
                  <span className="text-sm font-medium text-gray-800">{copy.pointsLabel}中心</span>
                  <p className="text-xs text-gray-400">互助赚积分，兑换殡葬服务优惠</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-editorial text-sm font-bold text-accent-deep tabular-nums">{treePoints}</span>
                <ChevronRight className="w-4 h-4 text-gray-300" strokeWidth={1.75} />
              </div>
            </button>

            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3 pr-3">
                <span className="w-9 h-9 rounded-xl bg-brand/10 text-brand flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <div>
                  <span className="text-sm font-medium text-gray-800">正经版模式</span>
                  <p className="text-xs text-gray-400">
                    开启后隐藏恶搞与虚构娱乐内容，切换为素雅实用界面
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={seriousMode}
                aria-label="正经版模式"
                onClick={() => setSeriousMode((v) => !v)}
                className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${
                  seriousMode ? 'bg-brand' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                    seriousMode ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <button
              onClick={() => setCurrentPage('privacy')}
              className="w-full flex items-center justify-between p-4 text-left active:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                  <Shield className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <div>
                  <span className="text-sm font-medium text-gray-800">隐私保护</span>
                  <p className="text-xs text-gray-400">身后数据处理与账号注销</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" strokeWidth={1.75} />
            </button>

            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3 pr-3">
                <span className="w-9 h-9 rounded-xl bg-alert/10 text-alert flex items-center justify-center shrink-0">
                  <Heart className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <div>
                  <span className="text-sm font-medium text-gray-800">哀伤保护模式</span>
                  <p className="text-xs text-gray-400">开启后界面更温和，减少刺激性内容</p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={griefMode}
                aria-label="哀伤保护模式"
                onClick={() => setGriefMode((v) => !v)}
                className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${
                  griefMode ? 'bg-brand' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                    griefMode ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
