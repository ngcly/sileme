import { useState } from 'react'
import {
  ChevronRight,
  MessageCircle,
  X,
  Check,
  Phone,
  FileText,
  CreditCard,
  Clock,
  Star,
  Send,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Bell,
  Users,
} from 'lucide-react'
import { useAppContext } from '@/hooks/useAppContext'

const PACKAGES = [
  {
    id: 'economy',
    name: '经济型',
    price: 8800,
    tag: '性价比之选',
    tagColor: 'bg-slate-100 text-slate-600',
    gradient: 'from-slate-600 to-slate-800',
    items: ['遗体接运', '基础告别仪式（1小时）', '火化服务', '骨灰盒（标准实木）', '殡仪馆使用 2 小时'],
  },
  {
    id: 'traditional',
    name: '传统型',
    price: 18800,
    tag: '家庭首选',
    tagColor: 'bg-blue-50 text-[#2E4E7E]',
    gradient: 'from-[#2E4E7E] to-[#1a3a5c]',
    items: ['专用灵车接运', '传统告别仪式（3小时）', '火化服务', '骨灰盒（精选红木）', '殡仪馆使用 4 小时', '鲜花布置', '悼词代写', '遗像制作'],
  },
  {
    id: 'custom',
    name: '定制型',
    price: 38800,
    tag: '尊享定制',
    tagColor: 'bg-amber-50 text-[#8B6914]',
    gradient: 'from-[#8B6914] to-[#C9A962]',
    items: ['一对一全程服务顾问', '个性化灵车选择', '定制告别仪式（全天）', 'AI 生命纪录片', '虚拟纪念馆建设', '元宇宙陵园选购', '法事超度（可选）', '全程摄影摄像'],
  },
]

const SERVICE_CATEGORIES = ['全部', '遗体接运', '火化', '葬礼策划', '墓地选购', '法事超度', '丧葬用品']

const PROXY_SUPPLY_ITEMS = [
  { id: '鲜花', label: '鲜花', emoji: '🌸', price: 28 },
  { id: '香烛', label: '香烛', emoji: '🕯️', price: 15 },
  { id: '水果', label: '水果拼盘', emoji: '🍎', price: 38 },
  { id: '酒水', label: '酒水', emoji: '🍶', price: 25 },
  { id: '纸钱', label: '纸钱', emoji: '📜', price: 12 },
  { id: '点心', label: '点心', emoji: '🍰', price: 22 },
]

const PROXY_ADDON_ITEMS = [
  { id: 'livestream', label: '实时直播', emoji: '📱', price: 99, desc: '家人可远程同步观看' },
  { id: 'photos', label: '照片记录', emoji: '📷', price: 49, desc: '全程拍摄，生成精美相册' },
  { id: 'prayer', label: '代诵祭文', emoji: '📖', price: 39, desc: '代祭师现场朗诵您的留言' },
  { id: 'ritual', label: '法事超度', emoji: '🙏', price: 199, desc: '道士或僧侣诵经超度' },
]

const PROXY_BASE_PRICE = 98

const DEMO_MEMORIALS = ['张建国（父亲）', '李秀英（母亲）', '王大明（祖父）']

const SERVICES = [
  { id: 's1', name: '24小时遗体接运', category: '遗体接运', price: 1200, desc: '专业团队全市覆盖，30分钟响应', emoji: '🚐' },
  { id: 's2', name: '异地遗体接运', category: '遗体接运', price: 3800, desc: '跨城跨省，手续全程代办', emoji: '✈️' },
  { id: 's3', name: '遗体防腐处理', category: '遗体接运', price: 800, desc: '专业低温保存技术', emoji: '❄️' },
  { id: 's4', name: '普通火化', category: '火化', price: 680, desc: '市内合作公墓，手续齐全', emoji: '🔥' },
  { id: 's5', name: '环保型火化', category: '火化', price: 980, desc: '低排放工艺，绿色殡葬', emoji: '🌿' },
  { id: 's6', name: '基础告别仪式', category: '葬礼策划', price: 3800, desc: '1小时，20席位以内', emoji: '🕯️' },
  { id: 's7', name: '传统葬礼策划', category: '葬礼策划', price: 8800, desc: '全程策划含场地布置', emoji: '📋' },
  { id: 's8', name: 'AI 生命纪录片', category: '葬礼策划', price: 2800, desc: '照片生成专属影片，仪式放映', emoji: '🎬' },
  { id: 's9', name: '公墓墓地选购', category: '墓地选购', price: 0, desc: '协助选墓，无中介费', emoji: '🏞️' },
  { id: 's10', name: '海葬套餐', category: '墓地选购', price: 4800, desc: '生态环保，含撒海仪式', emoji: '🌊' },
  { id: 's11', name: '道教超度法事', category: '法事超度', price: 2400, desc: '3位道士，6小时', emoji: '☯️' },
  { id: 's12', name: '佛教超度法事', category: '法事超度', price: 2800, desc: '5位僧侣，8小时诵经', emoji: '🙏' },
  { id: 's13', name: '骨灰盒（标准）', category: '丧葬用品', price: 680, desc: '实木材质，含刻字', emoji: '📦' },
  { id: 's14', name: '骨灰盒（精选）', category: '丧葬用品', price: 1880, desc: '红木雕花，附证书', emoji: '📦' },
  { id: 's15', name: '寿衣套装', category: '丧葬用品', price: 380, desc: '全套，含配饰头面', emoji: '👘' },
]

const CONSULTANTS = [
  { id: 'c1', name: '王丽华', title: '高级殡葬顾问', exp: '12年经验', rating: 4.9, emoji: '👩' },
  { id: 'c2', name: '张建明', title: '殡葬礼仪师', exp: '8年经验', rating: 4.8, emoji: '👨' },
  { id: 'c3', name: '李晓兰', title: '丧事策划师', exp: '15年经验', rating: 5.0, emoji: '👩' },
]

const HEARSE_STYLES = [
  { id: 'classic', name: '传统黑色灵车', emoji: '🚗' },
  { id: 'vintage', name: '古风马车', emoji: '🐎' },
  { id: 'cyber', name: '赛博朋克飞艇', emoji: '🚀' },
  { id: 'floral', name: '鲜花装饰灵车', emoji: '🌸' },
]

const CEMETERY_STYLES = [
  { id: 'traditional', name: '传统陵园', emoji: '⛪' },
  { id: 'eco', name: '生态花园葬', emoji: '🌿' },
  { id: 'metaverse', name: '元宇宙陵园', emoji: '🌐' },
  { id: 'ocean', name: '星辰大海', emoji: '🌊' },
]

const CEREMONY_TEMPLATES = [
  { id: 'traditional', name: '传统仪式', emoji: '🕯️' },
  { id: 'modern', name: '现代简约', emoji: '⚪' },
  { id: 'ai_video', name: 'AI 生命回顾', emoji: '🎬' },
  { id: 'theme', name: '主题定制', emoji: '✨' },
]

const MOCK_ORDER = {
  id: 'ORD-20241105-001',
  packageName: '传统型',
  deceasedName: '张建国',
  totalPrice: 18800,
  date: '2024-11-08',
  stages: [
    { name: '遗体接运', status: 'done' as const, time: '2024-11-05 14:30', note: '已由专业团队完成接运' },
    { name: '火化手续', status: 'done' as const, time: '2024-11-06 09:00', note: '手续办理完毕，骨灰已装盒' },
    { name: '葬礼筹备', status: 'active' as const, time: '进行中', note: '布置工作预计11月8日前完成' },
    { name: '告别仪式', status: 'pending' as const, time: '2024-11-08 10:00', note: '' },
    { name: '后续安葬', status: 'pending' as const, time: '待定', note: '' },
  ],
}

const BILLING_ITEMS = [
  { name: '传统型套餐基础费', amount: 15800, paid: true },
  { name: '鲜花布置（菊花+百合）', amount: 1200, paid: true },
  { name: '遗像制作', amount: 800, paid: false },
  { name: '悼词代写', amount: 600, paid: false },
  { name: '殡仪馆使用费（4小时）', amount: 400, paid: false },
]

export default function FuneralServicePage() {
  const { setCurrentPage } = useAppContext()

  const [view, setView] = useState<'main' | 'order'>('main')
  const [mainTab, setMainTab] = useState<'packages' | 'services' | 'proxy'>('packages')
  const [serviceCategory, setServiceCategory] = useState('全部')
  const [expandedPackageId, setExpandedPackageId] = useState<string | null>(null)

  // Booking sheet
  const [showBooking, setShowBooking] = useState(false)
  const [bookingStep, setBookingStep] = useState(1)
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null)
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
  const [selectedConsultant, setSelectedConsultant] = useState<string | null>(null)
  const [bookingDate, setBookingDate] = useState('')
  const [bookingTime, setBookingTime] = useState('10:00')
  const [bookingLocation, setBookingLocation] = useState('')
  const [bookingNotes, setBookingNotes] = useState('')
  const [selectedHearse, setSelectedHearse] = useState<string | null>(null)
  const [selectedCemetery, setSelectedCemetery] = useState<string | null>(null)
  const [selectedCeremony, setSelectedCeremony] = useState<string | null>(null)
  const [bookingDone, setBookingDone] = useState(false)

  // Proxy configurator
  const [proxyMemorial, setProxyMemorial] = useState('')
  const [proxyDateType, setProxyDateType] = useState<'qingming' | 'chongyang' | 'custom'>('qingming')
  const [proxyCustomDate, setProxyCustomDate] = useState('')
  const [proxyCemetery, setProxyCemetery] = useState('')
  const [proxySupplies, setProxySupplies] = useState<Set<string>>(new Set())
  const [proxyAddons, setProxyAddons] = useState<Set<string>>(new Set())
  const [proxyNote, setProxyNote] = useState('')
  const [showProxyConfirm, setShowProxyConfirm] = useState(false)
  const [proxyDone, setProxyDone] = useState(false)

  const toggleProxySupply = (id: string) =>
    setProxySupplies(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })

  const toggleProxyAddon = (id: string) =>
    setProxyAddons(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })

  const proxyTotal =
    PROXY_BASE_PRICE +
    PROXY_SUPPLY_ITEMS.filter(s => proxySupplies.has(s.id)).reduce((sum, s) => sum + s.price, 0) +
    PROXY_ADDON_ITEMS.filter(a => proxyAddons.has(a.id)).reduce((sum, a) => sum + a.price, 0)

  const proxyReady = proxyMemorial !== '' && proxyCemetery !== '' && (proxyDateType !== 'custom' || proxyCustomDate !== '')

  // Order detail
  const [orderTab, setOrderTab] = useState<'progress' | 'contract' | 'billing'>('progress')
  const [contractSigned, setContractSigned] = useState(false)
  const [notifyEnabled, setNotifyEnabled] = useState(true)

  // Chat
  const [showChat, setShowChat] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState([
    { from: 'agent', text: '您好，我是您的专属服务顾问。请问有什么可以帮助您？', time: '刚刚' },
  ])

  const openBooking = (packageId: string) => {
    setSelectedPackageId(packageId)
    setSelectedServiceId(null)
    setBookingStep(1)
    setBookingDone(false)
    setSelectedConsultant(null)
    setBookingDate('')
    setBookingTime('10:00')
    setBookingLocation('')
    setBookingNotes('')
    setSelectedHearse(null)
    setSelectedCemetery(null)
    setSelectedCeremony(null)
    setShowBooking(true)
  }

  const openServiceBooking = (serviceId: string) => {
    setSelectedServiceId(serviceId)
    setSelectedPackageId(null)
    setBookingStep(1)
    setBookingDone(false)
    setSelectedConsultant(null)
    setBookingDate('')
    setBookingTime('10:00')
    setBookingLocation('')
    setBookingNotes('')
    setSelectedHearse(null)
    setSelectedCemetery(null)
    setSelectedCeremony(null)
    setShowBooking(true)
  }

  const sendChat = () => {
    if (!chatInput.trim()) return
    const userMsg = { from: 'user', text: chatInput.trim(), time: '刚刚' }
    setChatMessages((prev) => [...prev, userMsg])
    setChatInput('')
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        { from: 'agent', text: '感谢您的咨询，我们的顾问正在为您处理，请稍候。', time: '刚刚' },
      ])
    }, 1200)
  }

  const isCustomPackage = selectedPackageId === 'custom'

  const getSelectedName = () => {
    if (selectedPackageId) {
      const pkg = PACKAGES.find((p) => p.id === selectedPackageId)
      return pkg ? pkg.name + '套餐' : ''
    }
    if (selectedServiceId) {
      const svc = SERVICES.find((s) => s.id === selectedServiceId)
      return svc ? svc.name : ''
    }
    return ''
  }

  const getSelectedPrice = () => {
    if (selectedPackageId) {
      const pkg = PACKAGES.find((p) => p.id === selectedPackageId)
      return pkg ? pkg.price : 0
    }
    if (selectedServiceId) {
      const svc = SERVICES.find((s) => s.id === selectedServiceId)
      return svc ? svc.price : 0
    }
    return 0
  }

  const getSelectedConsultantName = () => {
    if (!selectedConsultant) return '未选择'
    const c = CONSULTANTS.find((c) => c.id === selectedConsultant)
    return c ? c.name : '未选择'
  }

  const filteredServices =
    serviceCategory === '全部' ? SERVICES : SERVICES.filter((s) => s.category === serviceCategory)

  const bookingStepTitle = () => {
    if (bookingDone) return '预约成功'
    switch (bookingStep) {
      case 1: return '服务确认'
      case 2: return '时间地点'
      case 3: return '个性化定制'
      case 4: return '确认预约'
      default: return '预约'
    }
  }

  const totalSteps = isCustomPackage ? 4 : 3

  const handleNextStep = () => {
    if (bookingStep === 2 && !isCustomPackage) {
      setBookingStep(4)
    } else {
      setBookingStep((prev) => prev + 1)
    }
  }

  const getStepDisplay = (step: number) => {
    if (!isCustomPackage && step >= 3) return step + 1
    return step
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* ===== ORDER TRACKING VIEW ===== */}
      {view === 'order' ? (
        <>
          {/* Order Header */}
          <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setView('main')}
                className="flex items-center text-white/80 text-sm"
              >
                <ChevronRight className="w-5 h-5 rotate-180 mr-1" />
                返回
              </button>
              <h1 className="text-white text-lg font-bold">我的订单</h1>
              <span className="text-white/60 text-xs">{MOCK_ORDER.id}</span>
            </div>
          </div>

          {/* Order Info Card */}
          <div className="mx-5 mt-4 bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-base font-bold text-gray-800">
                  {MOCK_ORDER.deceasedName} · {MOCK_ORDER.packageName}
                </p>
                <p className="text-xs text-gray-400 mt-1">订单号：{MOCK_ORDER.id}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  总价：¥{MOCK_ORDER.totalPrice.toLocaleString()}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">服务日期：{MOCK_ORDER.date}</p>
              </div>
              <span className="bg-green-50 text-green-600 text-xs font-medium px-2 py-1 rounded-lg">
                服务中
              </span>
            </div>
          </div>

          {/* Order Tab Bar */}
          <div className="flex mx-5 mt-4 bg-white rounded-2xl p-1 shadow-sm">
            {(['progress', 'contract', 'billing'] as const).map((tab) => {
              const labels = { progress: '进度', contract: '合同', billing: '费用' }
              const icons = {
                progress: <Clock className="w-4 h-4" />,
                contract: <FileText className="w-4 h-4" />,
                billing: <CreditCard className="w-4 h-4" />,
              }
              return (
                <button
                  key={tab}
                  onClick={() => setOrderTab(tab)}
                  className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                    orderTab === tab
                      ? 'bg-[#2E4E7E] text-white'
                      : 'text-gray-500'
                  }`}
                >
                  {icons[tab]}
                  {labels[tab]}
                </button>
              )
            })}
          </div>

          {/* Order Tab Content */}
          <div className="mx-5 mt-4">
            {orderTab === 'progress' && (
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                {/* Notification toggle */}
                <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#2E4E7E]" />
                    <span className="text-sm font-medium text-gray-700">推送提醒</span>
                  </div>
                  <button
                    onClick={() => setNotifyEnabled(!notifyEnabled)}
                    className={`w-12 h-6 rounded-full transition-colors relative ${
                      notifyEnabled ? 'bg-[#2E4E7E]' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                        notifyEnabled ? 'translate-x-6' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>

                {/* Timeline */}
                <div className="relative">
                  {MOCK_ORDER.stages.map((stage, idx) => (
                    <div key={idx} className="flex gap-4 relative">
                      {/* Vertical line */}
                      {idx < MOCK_ORDER.stages.length - 1 && (
                        <div
                          className={`absolute left-[15px] top-8 w-0.5 h-full -translate-x-1/2 ${
                            stage.status === 'done' ? 'bg-green-300' : 'bg-gray-200'
                          }`}
                        />
                      )}

                      {/* Circle */}
                      <div className="flex-shrink-0 w-8 h-8 relative z-10">
                        {stage.status === 'done' && (
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                        {stage.status === 'active' && (
                          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center animate-pulse">
                            <div className="w-3 h-3 bg-white rounded-full" />
                          </div>
                        )}
                        {stage.status === 'pending' && (
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <div className="w-3 h-3 bg-gray-400 rounded-full" />
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 pb-6">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-sm font-medium ${
                              stage.status === 'pending' ? 'text-gray-400' : 'text-gray-800'
                            }`}
                          >
                            {stage.name}
                          </span>
                          {stage.status === 'active' && (
                            <span className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded-full">
                              进行中
                            </span>
                          )}
                        </div>
                        <p
                          className={`text-xs mt-0.5 ${
                            stage.status === 'pending' ? 'text-gray-300' : 'text-gray-400'
                          }`}
                        >
                          {stage.time}
                        </p>
                        {stage.note && (
                          <p className="text-xs text-gray-500 mt-1 bg-gray-50 rounded-lg px-3 py-2">
                            {stage.note}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {orderTab === 'contract' && (
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="bg-gray-50 rounded-2xl p-4 mb-4">
                  <h3 className="text-base font-bold text-gray-800 text-center mb-3">
                    殡葬服务协议
                  </h3>
                  <div className="space-y-2 text-xs text-gray-600">
                    <div className="flex gap-2">
                      <span className="text-gray-400 flex-shrink-0">甲方：</span>
                      <span>家属代表 · {MOCK_ORDER.deceasedName}家属</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-gray-400 flex-shrink-0">乙方：</span>
                      <span>死了么殡葬服务有限公司</span>
                    </div>
                  </div>
                  <div className="mt-3 space-y-3 text-xs text-gray-600">
                    <div>
                      <p className="font-medium text-gray-700 mb-1">第一条 服务内容</p>
                      <p>乙方按照{MOCK_ORDER.packageName}套餐约定，为甲方提供完整的殡葬一站式服务，包括遗体接运、火化、告别仪式筹备及现场执行等。</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 mb-1">第二条 服务费用</p>
                      <p>本次服务总费用为人民币¥{MOCK_ORDER.totalPrice.toLocaleString()}元整。甲方应按约定时间分批支付，首付款不低于总金额的85%。</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 mb-1">第三条 服务标准</p>
                      <p>乙方承诺所有服务符合国家殡葬服务相关法规，专业人员持证上岗，全程尊重逝者及家属意愿。</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 mb-1">第四条 违约责任</p>
                      <p>任何一方违约，应按合同总金额的10%承担违约金，并赔偿对方因此遭受的实际损失。</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 text-center mt-3">
                    签署日期：2024-11-05
                  </p>
                </div>

                {!contractSigned ? (
                  <button
                    onClick={() => setContractSigned(true)}
                    className="w-full bg-[#2E4E7E] text-white py-3 rounded-2xl font-medium text-sm"
                  >
                    电子签署
                  </button>
                ) : (
                  <div className="flex items-center justify-center gap-2 bg-green-50 rounded-2xl py-3">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-green-600 font-medium text-sm">已签署</span>
                    <span className="text-green-400 text-xs">· 2024-11-05 16:22</span>
                  </div>
                )}
              </div>
            )}

            {orderTab === 'billing' && (
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <h3 className="text-sm font-bold text-gray-700 mb-3">费用明细</h3>
                <div className="space-y-3">
                  {BILLING_ITEMS.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 flex-1">{item.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-800">
                          ¥{item.amount.toLocaleString()}
                        </span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            item.paid
                              ? 'bg-green-50 text-green-600'
                              : 'bg-orange-50 text-orange-500'
                          }`}
                        >
                          {item.paid ? '已付' : '待付'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">总计</span>
                    <span className="font-bold text-gray-800">¥18,800</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">已付</span>
                    <span className="font-medium text-green-600">¥15,800</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">待付</span>
                    <span className="font-medium text-red-500">¥3,000</span>
                  </div>
                </div>

                <button className="mt-4 w-full bg-[#2E4E7E] text-white py-3 rounded-2xl font-medium text-sm">
                  在线支付剩余费用
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        /* ===== MAIN MARKETPLACE VIEW ===== */
        <>
          {/* Header */}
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

          {/* Active Order Banner */}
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

          {/* Main Tab Bar */}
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

          {/* Packages Tab */}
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
                      {pkg.id === 'custom' && (
                        <div className="flex items-center gap-1 text-white/80 text-xs">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>含创意定制</span>
                        </div>
                      )}
                      {pkg.id !== 'custom' && <div />}
                      <button
                        onClick={() => openBooking(pkg.id)}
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

          {/* Services Tab */}
          {mainTab === 'services' && (
            <div>
              {/* Category scroll */}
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

              {/* Service list */}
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
                        onClick={() => openServiceBooking(svc.id)}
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

          {/* Proxy Sweeping Tab — configurator */}
          {mainTab === 'proxy' && (
            <div className="mx-5 mt-3 pb-40 space-y-4">

              {/* Seasonal hint */}
              <div className="bg-gradient-to-r from-[#C9A962]/15 to-amber-50 rounded-2xl px-4 py-3 border border-[#C9A962]/25 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#8B6914]">🌿 清明节将近</p>
                  <p className="text-xs text-[#8B6914]/70 mt-0.5">提前预约，确保节日顺利祭扫</p>
                </div>
                <div className="text-center bg-white/60 rounded-xl px-3 py-1">
                  <p className="text-xl font-bold text-[#8B6914]">12</p>
                  <p className="text-[10px] text-[#8B6914]/70">天后</p>
                </div>
              </div>

              {/* Section 1 — 为谁祭扫 */}
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <p className="text-sm font-bold text-gray-800 mb-3">为谁祭扫</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {DEMO_MEMORIALS.map(m => (
                    <button
                      key={m}
                      onClick={() => setProxyMemorial(proxyMemorial === m ? '' : m)}
                      className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                        proxyMemorial === m
                          ? 'bg-[#C9A962] border-[#C9A962] text-white'
                          : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                {proxyMemorial === '' && (
                  <input
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
                    placeholder="或手动输入逝者姓名"
                    onChange={e => setProxyMemorial(e.target.value)}
                  />
                )}
              </div>

              {/* Section 2 — 祭扫日期 */}
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <p className="text-sm font-bold text-gray-800 mb-3">祭扫日期</p>
                <div className="flex gap-2 mb-3">
                  {([
                    { id: 'qingming', label: '清明节', sub: '4月5日' },
                    { id: 'chongyang', label: '重阳节', sub: '10月2日' },
                    { id: 'custom', label: '自定义', sub: '选择日期' },
                  ] as const).map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setProxyDateType(opt.id)}
                      className={`flex-1 py-2 rounded-xl border text-center transition-colors ${
                        proxyDateType === opt.id
                          ? 'bg-[#C9A962] border-[#C9A962] text-white'
                          : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      <p className="text-xs font-medium">{opt.label}</p>
                      <p className={`text-[10px] mt-0.5 ${proxyDateType === opt.id ? 'text-white/80' : 'text-gray-400'}`}>{opt.sub}</p>
                    </button>
                  ))}
                </div>
                {proxyDateType === 'custom' && (
                  <input
                    type="date"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
                    value={proxyCustomDate}
                    onChange={e => setProxyCustomDate(e.target.value)}
                  />
                )}
              </div>

              {/* Section 3 — 墓地信息 */}
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <p className="text-sm font-bold text-gray-800 mb-3">墓地信息</p>
                <input
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
                  placeholder="公墓名称 + 墓区 / 编号，如：八达岭陵园 A3-0256"
                  value={proxyCemetery}
                  onChange={e => setProxyCemetery(e.target.value)}
                />
                <p className="text-xs text-gray-400 mt-2">合作公墓可免费核查位置，非合作公墓需提供详细地址</p>
              </div>

              {/* Section 4 — 供品偏好 */}
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-bold text-gray-800">供品偏好</p>
                  <span className="text-xs text-gray-400">可多选</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {PROXY_SUPPLY_ITEMS.map(s => (
                    <button
                      key={s.id}
                      onClick={() => toggleProxySupply(s.id)}
                      className={`flex flex-col items-center py-3 rounded-xl border transition-colors ${
                        proxySupplies.has(s.id)
                          ? 'bg-[#C9A962]/10 border-[#C9A962] text-[#8B6914]'
                          : 'border-gray-100 text-gray-600'
                      }`}
                    >
                      <span className="text-xl">{s.emoji}</span>
                      <span className="text-xs mt-1">{s.label}</span>
                      <span className={`text-[10px] mt-0.5 ${proxySupplies.has(s.id) ? 'text-[#C9A962]' : 'text-gray-400'}`}>+¥{s.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Section 5 — 附加服务 */}
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-bold text-gray-800">附加服务</p>
                  <span className="text-xs text-gray-400">可多选</span>
                </div>
                <div className="space-y-2">
                  {PROXY_ADDON_ITEMS.map(a => (
                    <button
                      key={a.id}
                      onClick={() => toggleProxyAddon(a.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-colors ${
                        proxyAddons.has(a.id)
                          ? 'bg-[#C9A962]/10 border-[#C9A962]'
                          : 'border-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{a.emoji}</span>
                        <div className="text-left">
                          <p className={`text-sm font-medium ${proxyAddons.has(a.id) ? 'text-[#8B6914]' : 'text-gray-700'}`}>{a.label}</p>
                          <p className="text-xs text-gray-400">{a.desc}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-bold ${proxyAddons.has(a.id) ? 'text-[#C9A962]' : 'text-gray-500'}`}>+¥{a.price}</span>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          proxyAddons.has(a.id) ? 'bg-[#C9A962] border-[#C9A962]' : 'border-gray-300'
                        }`}>
                          {proxyAddons.has(a.id) && <Check className="w-3 h-3 text-white" />}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Section 6 — 留言 */}
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <p className="text-sm font-bold text-gray-800 mb-3">给逝者留言 <span className="text-gray-400 font-normal">（可选）</span></p>
                <textarea
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none"
                  rows={4}
                  placeholder="写下想对逝者说的话。如选择了「代诵祭文」，代祭师将于墓前朗诵。"
                  value={proxyNote}
                  onChange={e => setProxyNote(e.target.value)}
                />
              </div>
            </div>
          )}
        </>
      )}

      {/* ===== PROXY CONFIRM BAR ===== */}
      {mainTab === 'proxy' && view === 'main' && !showProxyConfirm && (
        <div className="fixed bottom-20 left-0 right-0 z-30 px-5 pb-3">
          <div className="bg-white rounded-2xl shadow-lg px-5 py-3 flex items-center justify-between border border-gray-100">
            <div>
              <p className="text-xs text-gray-400">预计费用</p>
              <p className="text-xl font-bold text-[#C9A962]">¥{proxyTotal}
                <span className="text-xs text-gray-400 font-normal ml-1">起</span>
              </p>
            </div>
            <button
              disabled={!proxyReady}
              onClick={() => setShowProxyConfirm(true)}
              className="bg-[#C9A962] text-white px-6 py-3 rounded-xl font-medium text-sm disabled:opacity-40 transition-opacity"
            >
              确认预约
            </button>
          </div>
        </div>
      )}

      {/* ===== PROXY CONFIRM SHEET ===== */}
      {showProxyConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-800">{proxyDone ? '预约成功' : '确认预约信息'}</h2>
              {!proxyDone && (
                <button
                  onClick={() => setShowProxyConfirm(false)}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              )}
            </div>

            <div className="px-5 py-5">
              {proxyDone ? (
                <div className="flex flex-col items-center py-6 gap-3">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="w-8 h-8 text-green-500" />
                  </div>
                  <p className="text-lg font-bold text-gray-800">预约成功</p>
                  <p className="text-sm text-gray-500 text-center">
                    我们将安排专业代祭师按您的心意完成这次祭扫，并通过照片或直播与您分享全程。
                  </p>
                  <button
                    onClick={() => { setShowProxyConfirm(false); setProxyDone(false) }}
                    className="mt-4 w-full bg-[#C9A962] text-white py-3 rounded-2xl font-medium text-sm"
                  >
                    完成
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">为</span>
                      <span className="font-medium text-gray-800">{proxyMemorial}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">日期</span>
                      <span className="font-medium text-gray-800">
                        {proxyDateType === 'qingming' ? '清明节 4月5日' : proxyDateType === 'chongyang' ? '重阳节 10月2日' : proxyCustomDate}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">墓地</span>
                      <span className="font-medium text-gray-800 text-right max-w-[60%]">{proxyCemetery}</span>
                    </div>
                    {proxySupplies.size > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">供品</span>
                        <span className="font-medium text-gray-800">
                          {PROXY_SUPPLY_ITEMS.filter(s => proxySupplies.has(s.id)).map(s => s.label).join('、')}
                        </span>
                      </div>
                    )}
                    {proxyAddons.size > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">附加</span>
                        <span className="font-medium text-gray-800">
                          {PROXY_ADDON_ITEMS.filter(a => proxyAddons.has(a.id)).map(a => a.label).join('、')}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm pt-3 border-t border-gray-200">
                      <span className="text-gray-500">代祭师上门</span>
                      <span className="text-gray-800">¥{PROXY_BASE_PRICE}</span>
                    </div>
                    {PROXY_SUPPLY_ITEMS.filter(s => proxySupplies.has(s.id)).map(s => (
                      <div key={s.id} className="flex justify-between text-sm">
                        <span className="text-gray-500">{s.label}</span>
                        <span className="text-gray-800">¥{s.price}</span>
                      </div>
                    ))}
                    {PROXY_ADDON_ITEMS.filter(a => proxyAddons.has(a.id)).map(a => (
                      <div key={a.id} className="flex justify-between text-sm">
                        <span className="text-gray-500">{a.label}</span>
                        <span className="text-gray-800">¥{a.price}</span>
                      </div>
                    ))}
                    <div className="flex justify-between font-bold text-base pt-3 border-t border-gray-200">
                      <span className="text-gray-700">合计</span>
                      <span className="text-[#C9A962]">¥{proxyTotal}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setProxyDone(true)}
                    className="w-full bg-[#C9A962] text-white py-3 rounded-2xl font-medium text-sm"
                  >
                    确认并支付
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===== FLOATING CHAT BUTTON ===== */}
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

      {/* ===== BOOKING BOTTOM SHEET ===== */}
      {showBooking && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white rounded-t-3xl w-full max-h-[85vh] overflow-y-auto">
            {/* Sheet Header */}
            <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-800">{bookingStepTitle()}</h2>
              <button
                onClick={() => {
                  setShowBooking(false)
                  setBookingDone(false)
                }}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {!bookingDone && (
              /* Step indicator */
              <div className="flex items-center justify-center gap-2 py-4 px-5">
                {[1, 2, 3, 4].map((step) => {
                  const displayStep = step
                  const isSkipped = !isCustomPackage && step === 3
                  if (isSkipped) return null
                  const actualStep = !isCustomPackage && step === 4 ? 3 : step
                  const isActive = bookingStep === step || (!isCustomPackage && bookingStep === 4 && step === 4)
                  const isDone = bookingStep > step || (!isCustomPackage && bookingStep === 4 && step < 4)
                  const stepLabels: Record<number, string> = { 1: '服务确认', 2: '时间地点', 3: '个性定制', 4: '确认预约' }
                  return (
                    <div key={step} className="flex items-center gap-2">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                            isActive
                              ? 'bg-[#2E4E7E] text-white'
                              : isDone
                              ? 'bg-green-500 text-white'
                              : 'bg-gray-100 text-gray-400'
                          }`}
                        >
                          {isDone && !isActive ? <Check className="w-3.5 h-3.5" /> : !isCustomPackage && step === 4 ? actualStep : displayStep}
                        </div>
                        <span className="text-[10px] text-gray-400 mt-0.5 whitespace-nowrap">
                          {stepLabels[step]}
                        </span>
                      </div>
                      {step < (isCustomPackage ? 4 : 3) && (
                        <div className={`w-6 h-0.5 mb-3 ${bookingStep > step ? 'bg-green-400' : 'bg-gray-200'}`} />
                      )}
                    </div>
                  )
                })}
              </div>
            )}

            <div className="px-5 pb-8">
              {/* Step 1: Service Confirmation */}
              {bookingStep === 1 && !bookingDone && (
                <div>
                  <div className="bg-gray-50 rounded-2xl p-4 mb-4">
                    <p className="text-xs text-gray-400 mb-1">已选服务</p>
                    <p className="text-base font-bold text-gray-800">{getSelectedName()}</p>
                    {getSelectedPrice() > 0 && (
                      <p className="text-[#2E4E7E] font-bold mt-1">
                        ¥{getSelectedPrice().toLocaleString()}
                      </p>
                    )}
                    {getSelectedPrice() === 0 && (
                      <p className="text-[#2E4E7E] font-bold mt-1">免费咨询</p>
                    )}
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Users className="w-4 h-4 text-[#2E4E7E]" />
                      <p className="text-sm font-medium text-gray-700">选择顾问</p>
                    </div>
                    <div className="flex gap-3 overflow-x-auto pb-2">
                      {CONSULTANTS.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => setSelectedConsultant(c.id)}
                          className={`flex-shrink-0 bg-white rounded-2xl p-3 w-36 text-left border-2 transition-colors ${
                            selectedConsultant === c.id
                              ? 'border-[#2E4E7E] bg-[#2E4E7E]/5'
                              : 'border-gray-100'
                          }`}
                        >
                          <div className="text-2xl mb-2">{c.emoji}</div>
                          <p className="text-sm font-bold text-gray-800">{c.name}</p>
                          <p className="text-xs text-gray-400">{c.title}</p>
                          <p className="text-xs text-gray-400">{c.exp}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <Star className="w-3 h-3 text-[#C9A962] fill-[#C9A962]" />
                            <span className="text-xs text-[#C9A962] font-medium">{c.rating}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setBookingStep(2)}
                    className="w-full bg-[#2E4E7E] text-white py-3 rounded-2xl font-medium text-sm"
                  >
                    下一步
                  </button>
                </div>
              )}

              {/* Step 2: Time & Location */}
              {bookingStep === 2 && !bookingDone && (
                <div>
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">服务日期</label>
                      <input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#2E4E7E]"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">服务时间</label>
                      <div className="flex gap-2 flex-wrap">
                        {['09:00', '10:00', '14:00', '自定义'].map((t) => (
                          <button
                            key={t}
                            onClick={() => setBookingTime(t)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${
                              bookingTime === t
                                ? 'bg-[#2E4E7E] text-white border-[#2E4E7E]'
                                : 'bg-white text-gray-600 border-gray-200'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">服务地点</label>
                      <input
                        type="text"
                        value={bookingLocation}
                        onChange={(e) => setBookingLocation(e.target.value)}
                        placeholder="请输入服务地点或殡仪馆名称"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-[#2E4E7E]"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">备注</label>
                      <textarea
                        value={bookingNotes}
                        onChange={(e) => setBookingNotes(e.target.value)}
                        placeholder="其他特殊需求或说明..."
                        rows={3}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-[#2E4E7E] resize-none"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleNextStep}
                    className="w-full bg-[#2E4E7E] text-white py-3 rounded-2xl font-medium text-sm"
                  >
                    下一步
                  </button>
                </div>
              )}

              {/* Step 3: Customization (only for 定制型) */}
              {bookingStep === 3 && isCustomPackage && !bookingDone && (
                <div>
                  <div className="space-y-5 mb-6">
                    {/* Hearse */}
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">灵车风格</p>
                      <div className="grid grid-cols-2 gap-2">
                        {HEARSE_STYLES.map((h) => (
                          <button
                            key={h.id}
                            onClick={() => setSelectedHearse(h.id)}
                            className={`flex items-center gap-2 p-3 rounded-xl border transition-colors ${
                              selectedHearse === h.id
                                ? 'border-[#2E4E7E] bg-[#2E4E7E]/5'
                                : 'border-gray-100 bg-white'
                            }`}
                          >
                            <span className="text-xl">{h.emoji}</span>
                            <span className="text-xs text-gray-700 text-left">{h.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Cemetery */}
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">虚拟墓地景观</p>
                      <div className="grid grid-cols-2 gap-2">
                        {CEMETERY_STYLES.map((c) => (
                          <button
                            key={c.id}
                            onClick={() => setSelectedCemetery(c.id)}
                            className={`flex items-center gap-2 p-3 rounded-xl border transition-colors ${
                              selectedCemetery === c.id
                                ? 'border-[#2E4E7E] bg-[#2E4E7E]/5'
                                : 'border-gray-100 bg-white'
                            }`}
                          >
                            <span className="text-xl">{c.emoji}</span>
                            <span className="text-xs text-gray-700 text-left">{c.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Ceremony */}
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">告别仪式模板</p>
                      <div className="grid grid-cols-2 gap-2">
                        {CEREMONY_TEMPLATES.map((t) => (
                          <button
                            key={t.id}
                            onClick={() => setSelectedCeremony(t.id)}
                            className={`flex items-center gap-2 p-3 rounded-xl border transition-colors ${
                              selectedCeremony === t.id
                                ? 'border-[#2E4E7E] bg-[#2E4E7E]/5'
                                : 'border-gray-100 bg-white'
                            }`}
                          >
                            <span className="text-xl">{t.emoji}</span>
                            <span className="text-xs text-gray-700 text-left">{t.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setBookingStep(4)}
                    className="w-full bg-[#2E4E7E] text-white py-3 rounded-2xl font-medium text-sm"
                  >
                    下一步
                  </button>
                </div>
              )}

              {/* Step 4: Confirm */}
              {bookingStep === 4 && !bookingDone && (
                <div>
                  <div className="bg-gray-50 rounded-2xl p-4 mb-4 space-y-3">
                    <h3 className="text-sm font-bold text-gray-700 mb-2">预约信息确认</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">服务</span>
                        <span className="text-gray-800 font-medium">{getSelectedName()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">顾问</span>
                        <span className="text-gray-800 font-medium">{getSelectedConsultantName()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">日期</span>
                        <span className="text-gray-800 font-medium">{bookingDate || '待确认'}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">时间</span>
                        <span className="text-gray-800 font-medium">{bookingTime}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">地点</span>
                        <span className="text-gray-800 font-medium text-right max-w-[60%]">
                          {bookingLocation || '待确认'}
                        </span>
                      </div>
                      {isCustomPackage && (
                        <>
                          {selectedHearse && (
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-400">灵车</span>
                              <span className="text-gray-800 font-medium">
                                {HEARSE_STYLES.find((h) => h.id === selectedHearse)?.name}
                              </span>
                            </div>
                          )}
                          {selectedCemetery && (
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-400">墓地景观</span>
                              <span className="text-gray-800 font-medium">
                                {CEMETERY_STYLES.find((c) => c.id === selectedCemetery)?.name}
                              </span>
                            </div>
                          )}
                          {selectedCeremony && (
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-400">仪式模板</span>
                              <span className="text-gray-800 font-medium">
                                {CEREMONY_TEMPLATES.find((t) => t.id === selectedCeremony)?.name}
                              </span>
                            </div>
                          )}
                        </>
                      )}
                      <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                        <span className="text-gray-500 font-medium">费用</span>
                        <span className="text-[#2E4E7E] font-bold">
                          {getSelectedPrice() === 0
                            ? '免费咨询'
                            : `¥${getSelectedPrice().toLocaleString()}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setBookingDone(true)}
                    className="w-full bg-[#2E4E7E] text-white py-3 rounded-2xl font-medium text-sm"
                  >
                    提交预约
                  </button>
                </div>
              )}

              {/* Booking Done */}
              {bookingDone && (
                <div className="flex flex-col items-center py-6">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <Check className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">预约成功！</h3>
                  <p className="text-sm text-gray-400 text-center mb-8">
                    顾问将在1小时内联系您确认细节
                  </p>
                  <button
                    onClick={() => {
                      setShowBooking(false)
                      setView('order')
                    }}
                    className="w-full bg-[#2E4E7E] text-white py-3 rounded-2xl font-medium text-sm mb-3"
                  >
                    查看订单进度
                  </button>
                  <button
                    onClick={() => {
                      setShowBooking(false)
                      setBookingDone(false)
                    }}
                    className="w-full bg-gray-100 text-gray-600 py-3 rounded-2xl font-medium text-sm"
                  >
                    返回首页
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===== CHAT MODAL ===== */}
      {showChat && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">
          {/* Chat Header */}
          <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-white text-lg font-bold">在线咨询</h2>
                <p className="text-white/60 text-xs mt-0.5">专属顾问 · 24小时在线</p>
              </div>
              <button
                onClick={() => setShowChat(false)}
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Agent Info */}
          <div className="flex items-center gap-3 px-5 py-3 border-b border-gray-100">
            <div className="w-10 h-10 bg-[#2E4E7E]/10 rounded-full flex items-center justify-center text-xl">
              👩
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">客服小王</p>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="text-xs text-gray-400">在线</span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                    msg.from === 'user'
                      ? 'bg-[#2E4E7E] text-white rounded-tr-sm'
                      : 'bg-gray-100 text-gray-800 rounded-tl-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                  <p
                    className={`text-[10px] mt-1 ${
                      msg.from === 'user' ? 'text-white/60' : 'text-gray-400'
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input Bar */}
          <div className="border-t border-gray-100 px-4 py-3 flex items-center gap-3 bg-white">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendChat()}
              placeholder="输入消息..."
              className="flex-1 bg-gray-100 rounded-full px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
            />
            <button
              onClick={sendChat}
              className="w-10 h-10 bg-[#2E4E7E] rounded-full flex items-center justify-center flex-shrink-0"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
