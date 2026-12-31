import { Illustration } from '@/components/Print'
import Office from '@/pages/orders/Office'
import { pilot } from '@/services/care'
import { path } from '@/services/business'
import { Mark } from '@/components/ContentMark'
import { useListField } from '@/contexts/navigation'
import {
  Check,
  ChevronDown,
  ChevronUp,
  Phone,
  Sparkles,
} from 'lucide-react'
import { useNavigation } from '@/contexts'
import { PageHeader } from '@/components/layout/PageHeader'
import { SeriousModeHint } from '@/components/SeriousModeHint'
import { MOCK_ORDER, PACKAGES, SERVICE_CATEGORIES, SERVICES } from './data'
import { ProxySweepingSection } from './ProxySweepingSection'

export default function FuneralServicePage() {
  return pilot?<Office initial="new"/>:<Example/>
}
function Example(){
  const { leaf, goBack, openItem, setCurrentPage } = useNavigation()

  const [mainTab, setMainTab] = useListField<'packages' | 'services' | 'proxy'>('section','packages')
  const [serviceCategory, setServiceCategory] = useListField<string>('category','全部')
  const [expandedPackageId, setExpandedPackageId] = useListField<string>('package','')
  const filteredServices = serviceCategory === '全部' ? SERVICES : SERVICES.filter(s => s.category === serviceCategory)
  return <div className="bg-surface min-h-screen pb-20">
    <PageHeader
      title="殡葬服务"
      centered
      onBack={goBack}
      right={
        <button onClick={() => setCurrentPage('advisor')} aria-label="在线咨询" className="text-brand">
          <Phone className="w-5 h-5" />
        </button>
      }
    />

    {!leaf&&<><a className="block text-center p-4 text-brand" href={path("","","new")}>局域网询价与履约</a><SeriousModeHint />

    <button onClick={()=>setCurrentPage('orders')} className="mx-5 font-bold text-brand">我的模拟预约与订单 →</button>
    <div className="mx-5 mt-4 surface-card border-accent/35 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-accent font-medium">流程演示 · 固定示例订单</p>
          <p className="text-sm font-bold text-gray-800 mt-0.5">
            {MOCK_ORDER.deceasedName} · {MOCK_ORDER.packageName}
          </p>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <span className="text-xs text-gray-500">葬礼筹备</span>
          </div>
        </div>
        <button
          onClick={() => setCurrentPage('tracking')}
          className="bg-brand text-white text-xs px-3 py-2 rounded-xl font-medium"
        >
          查看进度
        </button>
      </div>
    </div>

    <div className="flex mx-5 mt-4 bg-white rounded-2xl p-1 shadow-sm">
      <button
        onClick={() => setMainTab('packages')}
        className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
          mainTab === 'packages' ? 'bg-brand text-white' : 'text-gray-500'
        }`}
      >
        套餐推荐
      </button>
      <button
        onClick={() => setMainTab('services')}
        className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
          mainTab === 'services' ? 'bg-brand text-white' : 'text-gray-500'
        }`}
      >
        单项服务
      </button>
      <button
        onClick={() => setMainTab('proxy')}
        className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
          mainTab === 'proxy' ? 'bg-accent text-white' : 'text-gray-500'
        }`}
      >
        代祭扫墓
      </button>
    </div>

    </>}
    {mainTab === 'packages' && (
      <div className="mx-5 mt-3 space-y-3 pb-4">
        {PACKAGES.map((pkg) => {
          const isExpanded = expandedPackageId === pkg.id
          const displayItems = isExpanded ? pkg.items : pkg.items.slice(0, 3)
          return (
            <div
              key={pkg.id}
              className="service-plan overflow-hidden"
            >
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xl font-bold text-brand">{pkg.name}</span> <Mark kind="demo"/>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${pkg.tagColor}`}>
                    {pkg.tag}
                  </span>
                </div>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-2xl font-bold text-brand">
                    ¥{pkg.price.toLocaleString()}
                  </span>
                  {pkg.id === 'custom' && (
                    <span className="text-brand text-sm">起</span>
                  )}
                </div>

                <div className="space-y-1.5">
                  {displayItems.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-brand flex-shrink-0" />
                      <span className="text-gray-800 text-sm">{item}</span>
                    </div>
                  ))}
                </div>

                {pkg.items.length > 3 && (
                  <button
                    onClick={() => setExpandedPackageId(isExpanded ? '' : pkg.id)}
                    className="flex items-center gap-1 mt-3 text-brand text-xs"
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

              <div className="px-4 py-3 bg-brand/5 flex items-center justify-between">
                {pkg.id === 'custom' ? (
                  <div className="flex items-center gap-1 text-brand text-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>含创意定制</span>
                  </div>
                ) : (
                  <div />
                )}
                <button
                  onClick={() => openItem('booking',pkg.id)}
                  className="bg-brand text-white text-sm px-4 py-2 rounded-xl font-medium hover:bg-brand-deep transition-colors"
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
                  ? 'bg-brand text-white'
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
                <Illustration name="folder"/>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-800"><Mark kind="demo"/> {svc.name}</span>
                  <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full flex-shrink-0">
                    {svc.category}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{svc.desc}</p>
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <span className="text-sm font-bold text-brand">
                  {svc.price === 0 ? '免费咨询' : `¥${svc.price.toLocaleString()}`}
                </span>
                <button
                  onClick={() => openItem('booking',svc.id)}
                  className="bg-brand text-white text-xs px-3 py-1 rounded-lg"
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
  </div>
}
