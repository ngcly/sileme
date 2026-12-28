import { useState } from 'react'
import {
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react'
import { useNavigation } from '@/contexts'
import { BookingSheet, type BookingTarget } from './BookingSheet'
import { ConsultantChatModal } from './ConsultantChatModal'
import { MOCK_ORDER, PACKAGES, SERVICE_CATEGORIES, SERVICES } from './data'
import { OrderTrackingView } from './OrderTrackingView'
import { ProxySweepingSection } from './ProxySweepingSection'

export default function FuneralServicePage() {
  const { setCurrentPage } = useNavigation()

  const [view, setView] = useState<'main' | 'order'>('main')
  const [mainTab, setMainTab] = useState<'packages' | 'services' | 'proxy'>('packages')
  const [serviceCategory, setServiceCategory] = useState<string>('全部')
  const [expandedPackageId, setExpandedPackageId] = useState<string | null>(null)
  const [bookingTarget, setBookingTarget] = useState<BookingTarget | null>(null)
  const [showChat, setShowChat] = useState(false)

  const filteredServices =
    serviceCategory === '全部' ? SERVICES : SERVICES.filter((s) => s.category === serviceCategory)

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {view === 'order' ? (
        <OrderTrackingView onBack={() => setView('main')} />
      ) : (
        <>
          <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setCurrentPage('home')}
                className="flex items-center text-white/80"
              >
                <ChevronRight className="w-6 h-6 rotate-180" />
              </button>
              <h1 className="text-white text-lg font-bold">殡葬服务</h1>
              <button onClick={() => setShowChat(true)} className="text-white/80">
                <Phone className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="mx-5 mt-4 bg-white rounded-2xl p-4 shadow-sm border-l-4 border-[#C9A962]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[#C9A962] font-medium">进行中订单</p>
                <p className="text-sm font-bold text-gray-800 mt-0.5">
                  {MOCK_ORDER.deceasedName} · {MOCK_ORDER.packageName}
                </p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  <span className="text-xs text-gray-500">葬礼筹备</span>
                </div>
              </div>
              <button
                onClick={() => setView('order')}
                className="bg-[#2E4E7E] text-white text-xs px-3 py-2 rounded-xl font-medium"
              >
                查看进度
              </button>
            </div>
          </div>

          <div className="flex mx-5 mt-4 bg-white rounded-2xl p-1 shadow-sm">
            <button
              onClick={() => setMainTab('packages')}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                mainTab === 'packages' ? 'bg-[#2E4E7E] text-white' : 'text-gray-500'
              }`}
            >
              套餐推荐
            </button>
            <button
              onClick={() => setMainTab('services')}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                mainTab === 'services' ? 'bg-[#2E4E7E] text-white' : 'text-gray-500'
              }`}
            >
              单项服务
            </button>
            <button
              onClick={() => setMainTab('proxy')}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                mainTab === 'proxy' ? 'bg-[#C9A962] text-white' : 'text-gray-500'
              }`}
            >
              代祭扫墓
            </button>
          </div>

          {mainTab === 'packages' && (
            <div className="mx-5 mt-3 space-y-3 pb-4">
              {PACKAGES.map((pkg) => {
                const isExpanded = expandedPackageId === pkg.id
                const displayItems = isExpanded ? pkg.items : pkg.items.slice(0, 3)
                return (
                  <div
                    key={pkg.id}
                    className={`bg-gradient-to-br ${pkg.gradient} rounded-2xl overflow-hidden`}
                  >
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-xl font-bold text-white">{pkg.name}</span>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${pkg.tagColor}`}>
                          {pkg.tag}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-1 mb-4">
                        <span className="text-2xl font-bold text-white">
                          ¥{pkg.price.toLocaleString()}
                        </span>
                        {pkg.id === 'custom' && (
                          <span className="text-white/70 text-sm">起</span>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        {displayItems.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-white/70 flex-shrink-0" />
                            <span className="text-white/90 text-sm">{item}</span>
                          </div>
                        ))}
                      </div>

                      {pkg.items.length > 3 && (
                        <button
                          onClick={() => setExpandedPackageId(isExpanded ? null : pkg.id)}
                          className="flex items-center gap-1 mt-3 text-white/70 text-xs"
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp className="w-3.5 h-3.5" />
                              收起
                            </>
                          ) : (
                            <>
                              <ChevronDown className="w-3.5 h-3.5" />
                              查看全部 {pkg.items.length} 项服务
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <div className="px-4 py-3 bg-black/20 flex items-center justify-between">
                      {pkg.id === 'custom' ? (
                        <div className="flex items-center gap-1 text-white/80 text-xs">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>含创意定制</span>
                        </div>
                      ) : (
                        <div />
                      )}
                      <button
                        onClick={() => setBookingTarget({ packageId: pkg.id, serviceId: null })}
                        className="bg-white/20 text-white text-sm px-4 py-2 rounded-xl font-medium hover:bg-white/30 transition-colors"
                      >
                        立即预约
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {mainTab === 'services' && (
            <div>
              <div className="flex gap-2 mx-5 mt-3 overflow-x-auto pb-2 scrollbar-hide">
                {SERVICE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setServiceCategory(cat)}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      serviceCategory === cat
                        ? 'bg-[#2E4E7E] text-white'
                        : 'bg-white text-gray-500 shadow-sm'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="mx-5 mt-3 space-y-3 pb-4">
                {filteredServices.map((svc) => (
                  <div
                    key={svc.id}
                    className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3"
                  >
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                      {svc.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-800 truncate">{svc.name}</span>
                        <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full flex-shrink-0">
                          {svc.category}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5 truncate">{svc.desc}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <span className="text-sm font-bold text-[#2E4E7E]">
                        {svc.price === 0 ? '免费咨询' : `¥${svc.price.toLocaleString()}`}
                      </span>
                      <button
                        onClick={() => setBookingTarget({ packageId: null, serviceId: svc.id })}
                        className="bg-[#2E4E7E] text-white text-xs px-3 py-1 rounded-lg"
                      >
                        预约
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {mainTab === 'proxy' && <ProxySweepingSection />}
        </>
      )}

      {!showChat && view === 'main' && (
        <div className="fixed bottom-24 right-5 z-40">
          <button
            onClick={() => setShowChat(true)}
            className="w-12 h-12 bg-[#2E4E7E] rounded-full shadow-lg flex items-center justify-center relative"
          >
            <MessageCircle className="w-6 h-6 text-white" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold px-1 py-0.5 rounded-full leading-none">
              24H
            </span>
          </button>
        </div>
      )}

      {bookingTarget && (
        <BookingSheet
          target={bookingTarget}
          onClose={() => setBookingTarget(null)}
          onViewOrder={() => {
            setBookingTarget(null)
            setView('order')
          }}
        />
      )}

      {showChat && <ConsultantChatModal onClose={() => setShowChat(false)} />}
    </div>
  )
}
