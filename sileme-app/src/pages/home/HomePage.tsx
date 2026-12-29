import {
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Clapperboard,
  Dices,
  FileText,
  Flame,
  Heart,
  HeartHandshake,
  Hourglass,
  MapPin,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
} from 'lucide-react'
import { useNavigation, useHome, usePlanning, useProfile } from '@/contexts'
import { BrandLogo, SectionHeading, StampBadge } from '@/components/ui/EditorialPrimitives'
import { getCopy } from '@/lib/copy'
import type { PageType } from '@/types'

interface CoreEntry {
  page: PageType
  title: string
  sub: string
  icon: React.ReactNode
  tint: string
  badge?: string
}

interface FunEntry {
  page: PageType
  title: string
  sub: string
  icon: React.ReactNode
  tint: string
}

const FUN_ENTRIES: FunEntry[] = [
  {
    page: 'pickup-custom',
    title: '告别式彩排',
    sub: '灵车 · BGM · 脑洞定制',
    icon: <Clapperboard className="w-5 h-5" strokeWidth={1.75} />,
    tint: 'bg-brand/10 text-brand',
  },
  {
    page: 'group-cremation',
    title: '拼单火化',
    sub: '团购折扣图一乐',
    icon: <Flame className="w-5 h-5" strokeWidth={1.75} />,
    tint: 'bg-alert/10 text-alert',
  },
  {
    page: 'life-countdown',
    title: '生命倒计时',
    sub: '余生必做清单',
    icon: <Hourglass className="w-5 h-5" strokeWidth={1.75} />,
    tint: 'bg-accent/15 text-accent-deep',
  },
  {
    page: 'reincarnation',
    title: '转生模拟器',
    sub: 'AI 预测下一世身份',
    icon: <Dices className="w-5 h-5" strokeWidth={1.75} />,
    tint: 'bg-accent/15 text-accent-deep',
  },
]

export default function HomePage() {
  const { setCurrentPage, setActiveTab, setPrevPage } = useNavigation()
  const {
    expandedSection,
    setExpandedSection,
    isLongPressing,
    longPressProgress,
    handleLongPressStart,
    handleLongPressEnd,
  } = useHome()
  const {
    checklistItems,
    setChecklistItems,
    emergencyContacts,
    wills,
    medicalSaved,
    funeralSaved,
    legacyItems,
  } = usePlanning()
  const {
    seriousMode,
    deviceConnected,
    checkedInToday,
    checkInStreak,
    handleDailyCheckIn,
  } = useProfile()

  const copy = getCopy(seriousMode)
  const primaryContact = emergencyContacts.find((c) => c.isPrimary) ?? emergencyContacts[0]

  const planDoneCount = [
    wills.length > 0,
    emergencyContacts.length > 0,
    medicalSaved,
    funeralSaved,
    legacyItems.length > 0,
  ].filter(Boolean).length

  const coreEntries: CoreEntry[] = [
    {
      page: 'planning',
      title: '临终规划',
      sub: '遗嘱 · 联系人',
      icon: <FileText className="w-5 h-5" strokeWidth={1.75} />,
      tint: 'bg-brand/10 text-brand',
      badge: `${planDoneCount}/5`,
    },
    {
      page: 'funeral-service',
      title: '服务预约',
      sub: '殡仪 · 代祭',
      icon: <ShoppingCart className="w-5 h-5" strokeWidth={1.75} />,
      tint: 'bg-alert/10 text-alert',
    },
    {
      page: 'nearby-map',
      title: '周边服务',
      sub: '附近殡仪馆',
      icon: <MapPin className="w-5 h-5" strokeWidth={1.75} />,
      tint: 'bg-brand/10 text-brand',
    },
    {
      page: 'encyclopedia',
      title: '丧葬百科',
      sub: '习俗 · 政策',
      icon: <BookOpen className="w-5 h-5" strokeWidth={1.75} />,
      tint: 'bg-accent/15 text-accent-deep',
    },
    {
      page: 'theater',
      title: '云上灵堂',
      sub: '在线祭奠',
      icon: <Heart className="w-5 h-5" strokeWidth={1.75} />,
      tint: 'bg-accent/15 text-accent-deep',
    },
    {
      page: 'life-station',
      title: '生命驿站',
      sub: '情绪 · 援助',
      icon: <HeartHandshake className="w-5 h-5" strokeWidth={1.75} />,
      tint: 'bg-brand/10 text-brand',
    },
  ]

  return (
    <div className="bg-surface min-h-screen pb-24">
      <div className="tab-hero-header pb-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <BrandLogo size="md" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-editorial text-white font-bold text-[22px] tracking-wide leading-tight">
                  {copy.brandTitle}
                </h1>
                {seriousMode && (
                  <button
                    onClick={() => {
                      setActiveTab('profile')
                      setCurrentPage('profile')
                    }}
                    className="flex items-center gap-1 bg-white/15 border border-white/25 text-white text-[10px] px-2 py-0.5 rounded-md"
                  >
                    <ShieldCheck className="w-3 h-3" strokeWidth={1.75} />
                    正经版
                  </button>
                )}
              </div>
              <p className="text-white/75 text-xs mt-0.5 tracking-wide">{copy.brandSlogan}</p>
            </div>
          </div>
          <button
            onClick={() => setCurrentPage('notifications')}
            aria-label="通知"
            className="w-9 h-9 bg-white/15 border border-white/15 rounded-full flex items-center justify-center"
          >
            <Bell className="w-4 h-4 text-white" strokeWidth={1.75} />
          </button>
        </div>

        {/* 每日平安签到 + 智能监护联动卡 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/15 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="font-editorial text-white text-[15px] font-semibold tracking-wide">
                {copy.checkInTitle}
              </div>
              <p className="text-white/75 text-xs mt-0.5 truncate tabular-nums">
                {copy.checkInSub(checkInStreak, primaryContact?.name ?? '未设置联系人')}
              </p>
            </div>
            <button
              onClick={handleDailyCheckIn}
              disabled={checkedInToday}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex-shrink-0 transition-all ${
                checkedInToday
                  ? 'bg-emerald-400/20 text-emerald-100 border border-emerald-300/35'
                  : 'bg-surface-card text-brand active:scale-95'
              }`}
            >
              {checkedInToday ? '✓ 已确认' : copy.checkInAction}
            </button>
          </div>
          {checkedInToday && (
            <div className="text-xs text-white/90 bg-white/10 rounded-xl px-3 py-1.5">
              {copy.checkInDoneText}
            </div>
          )}

          <div
            onClick={() => setCurrentPage('device')}
            className="pt-2.5 border-t border-white/15 flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-4 text-xs text-white/80 tabular-nums">
              <span className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${deviceConnected ? 'bg-emerald-400' : 'bg-gray-300'}`} />
                {deviceConnected ? '设备已连接' : '未连接设备'}
              </span>
              <span>心率 72</span>
              <span>血氧 98%</span>
            </div>
            <span className="flex items-center gap-1 text-white/65 text-xs">
              <Smartphone className="w-3.5 h-3.5" strokeWidth={1.75} />
              监护
            </span>
          </div>
        </div>
      </div>

      {/* 紧急长按触发条 */}
      <div className="px-5 -mt-5 relative z-10">
        <div
          className={`bg-gradient-to-r from-alert to-alert-deep border border-white/15 rounded-2xl h-13 py-3.5 flex items-center justify-center relative overflow-hidden shadow-md select-none transition-transform ${
            isLongPressing ? 'scale-95' : ''
          }`}
          onMouseDown={handleLongPressStart}
          onMouseUp={handleLongPressEnd}
          onMouseLeave={handleLongPressEnd}
          onTouchStart={handleLongPressStart}
          onTouchEnd={handleLongPressEnd}
        >
          {isLongPressing && (
            <div
              className="absolute inset-0 bg-white/20 transition-all duration-75"
              style={{ width: `${longPressProgress}%` }}
            />
          )}
          <span className="font-editorial text-white font-semibold text-sm tracking-wider relative z-10 tabular-nums">
            {isLongPressing ? `${Math.round(longPressProgress)}%` : copy.emergencyButton}
          </span>
        </div>
      </div>

      {/* 核心实用主干 */}
      <div className="px-5 mt-6">
        <SectionHeading title="核心服务与规划" meta="实用底座 · 全程可查" />
        <div className="grid grid-cols-3 gap-2.5">
          {coreEntries.map((item) => (
            <button
              key={item.page}
              onClick={() => {
                setPrevPage('home')
                setCurrentPage(item.page)
              }}
              className="surface-card p-3.5 flex flex-col items-center text-center gap-1.5 active:scale-95 transition-transform relative"
            >
              {item.badge && (
                <StampBadge variant="ink" className="absolute top-2 right-2 px-1.5 text-[10px]">
                  {item.badge}
                </StampBadge>
              )}
              <div className={`${item.tint} w-10 h-10 rounded-xl flex items-center justify-center`}>
                {item.icon}
              </div>
              <span className="text-xs font-semibold text-gray-800">{item.title}</span>
              <span className="text-[10px] text-gray-400 leading-tight">{item.sub}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 娱乐彩蛋区（正经版整块隐藏） */}
      {!seriousMode && (
        <div className="px-5 mt-6">
          <SectionHeading
            title="轻松彩蛋 · 图一乐"
            meta={
              <button
                onClick={() => {
                  setActiveTab('profile')
                  setCurrentPage('profile')
                }}
                className="text-xs text-gray-400"
              >
                设置可切正经版 ›
              </button>
            }
          />
          <div className="grid grid-cols-2 gap-2.5">
            {FUN_ENTRIES.map((item) => (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className="surface-card p-3.5 flex items-center gap-3 text-left active:scale-95 transition-transform"
              >
                <span className={`${item.tint} w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0`}>
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-gray-800 truncate">{item.title}</div>
                  <div className="text-[11px] text-gray-400 truncate mt-0.5">{item.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 生前清单 */}
      <div className="px-5 mt-6">
        <div
          className="surface-card overflow-hidden"
          onClick={() => setExpandedSection(expandedSection === 'checklist' ? null : 'checklist')}
        >
          <div className="bg-gradient-to-r from-brand to-brand-deep px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent" strokeWidth={2} />
              <span className="font-editorial text-white font-semibold tracking-wide">生前清单</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white/80 text-xs tabular-nums">
                {checklistItems.filter((i) => i.isCompleted).length}/{checklistItems.length}
              </span>
              {expandedSection === 'checklist' ? (
                <ChevronDown className="w-4 h-4 text-white/80" strokeWidth={1.75} />
              ) : (
                <ChevronRight className="w-4 h-4 text-white/80" strokeWidth={1.75} />
              )}
            </div>
          </div>

          {expandedSection === 'checklist' && (
            <div className="p-3 space-y-2">
              {checklistItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3 bg-surface rounded-xl border border-surface-border/60">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setChecklistItems((prev) =>
                        prev.map((i) => (i.id === item.id ? { ...i, isCompleted: !i.isCompleted } : i)),
                      )
                    }}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      item.isCompleted ? 'bg-brand border-brand' : 'border-gray-300'
                    }`}
                  >
                    {item.isCompleted && <Check className="w-3 h-3 text-white" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm ${item.isCompleted ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                      {item.title}
                    </div>
                    <div className="text-xs text-gray-400 tabular-nums">{item.dueDate}</div>
                  </div>
                  <StampBadge
                    variant={
                      item.priority === 'high' ? 'seal' : item.priority === 'normal' ? 'ink' : 'neutral'
                    }
                  >
                    {item.priority === 'high' ? '紧急' : item.priority === 'normal' ? '普通' : '延期'}
                  </StampBadge>
                </div>
              ))}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setCurrentPage('checklist')
                }}
                className="w-full py-2.5 text-brand text-xs font-medium"
              >
                查看全部清单 ›
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
