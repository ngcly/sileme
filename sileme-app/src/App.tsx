import { useState } from 'react'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

type TabType = 'home' | 'soul' | 'shop' | 'counsel' | 'profile'
type PageType = 'home' | 'service' | 'soul' | 'memorial' | 'encyclopedia' | 'profile' | 'checklist' | 'legacy' | 'knowledge' | 'counsel' | 'service-custom' | 'planning' | 'will' | 'contacts' | 'medical' | 'funeral' | 'device' | 'shop' | 'soul-match' | 'vigil' | 'eco-game' | 'nearby' | 'expert' | 'family-tree' | 'orders' | 'privacy' | 'customs' | 'policy' | 'life-edu' | 'theater' | 'article' | 'points' | 'insurance' | 'group-cremation' | 'culture-map' | 'nearby-map' | 'memorial-online' | 'ar-graffiti' | 'reincarnation' | 'life-countdown' | 'life-script' | 'notifications'

// 服务项类型
interface ServiceItem {
  id: string
  title: string
  icon: React.ReactNode
  color: string
}

// 清单项类型
interface ChecklistItem {
  id: string
  title: string
  description: string
  isCompleted: boolean
  dueDate: string
  priority: 'high' | 'normal' | 'low'
}

// 数字遗产类型
interface LegacyItem {
  id: string
  type: string
  name: string
  account: string
  method: string
  notes?: string
  passwordHint?: string
  inheritTo?: string
}

// 纪念馆类型
interface Memorial {
  id: string
  name: string
  birthDate: string
  deathDate: string
  visits: number
  avatar: string
  biography: string
}

// 紧急联系人类型
interface EmergencyContact {
  id: string
  name: string
  relationship: string
  phone: string
  email: string
  isPrimary: boolean
  notifyOrder: number
}

// 遗嘱类型
interface Will {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
  isActive: boolean
  blockchainStatus?: 'none' | 'pending' | 'verified'
  blockchainTxHash?: string
}

// 医疗意愿类型
interface MedicalWish {
  cprWish: 'yes' | 'no' | 'unsure'
  ventilatorWish: 'yes' | 'no' | 'unsure'
  tubeFeedingWish: 'yes' | 'no' | 'unsure'
  dialysisWish: 'yes' | 'no' | 'unsure'
  organDonor: 'yes' | 'no' | 'unsure'
  painManagement: 'comfort' | 'extend' | 'unsure'
  additionalNotes: string
}

// 丧葬偏好类型
interface FuneralPreference {
  bodyDisposal: string
  ceremonyType: string
  religionType: string
  burialLocation: string
  coffinType: string
  musicPreferences: string
  flowerPreferences: string
  obituaryText: string
  budgetRange: string
  specialInstructions: string
}

// 商城商品类型
interface ShopProduct {
  id: string
  name: string
  category: string
  price: number
  emoji: string
  isRecommended?: boolean
  isEmergency?: boolean
  isHeritage?: boolean
  deliveryTime?: string
  craftsmanName?: string
  craftsmanCert?: string
  canARTryOn?: boolean
  pattern?: string
}

// 购物车类型
interface CartItem {
  productId: string
  quantity: number
}

// 心理咨询师类型
interface CounselorItem {
  id: string
  name: string
  specialty: string
  rating: number
  isOnline: boolean
  experience: string
  emoji: string
  sessions: number
}

// 民俗专家类型
interface ExpertItem {
  id: string
  name: string
  region: string
  specialty: string
  rating: number
  answeredCount: number
  emoji: string
  methods: string[]
}

// 周边服务类型
interface NearbyService {
  id: string
  name: string
  type: string
  distance: string
  rating: number
  phone: string
  hours: string
}

// 家族成员类型
interface FamilyMember {
  id: string
  name: string
  relation: string
  generation: number
  isUser?: boolean
}

// 墓地信息类型
interface CemeteryPlot {
  id: string
  name: string
  type: 'normal' | 'eco' | 'art' | 'sea'
  price: number
  area: string
  orientation: string
  features: string[]
  available: boolean
  position: { x: number; y: number }
}

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home')
  const [currentPage, setCurrentPage] = useState<PageType>('home')
  const [prevPage, setPrevPage] = useState<PageType>('home')
  const [expandedSection, setExpandedSection] = useState<string | null>('checklist')
  const [isLongPressing, setIsLongPressing] = useState(false)
  const [longPressProgress, setLongPressProgress] = useState(0)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [selectedDisposal, setSelectedDisposal] = useState('火化')
  const [additionalServices, setAdditionalServices] = useState<string[]>([])
  const [showARView, setShowARView] = useState(false)
  const [arScanning, setArScanning] = useState(false)
  const [arScanDone, setArScanDone] = useState(false)
  const [arSelectedPlotId, setArSelectedPlotId] = useState<string | null>(null)
  const [arViewMode, setArViewMode] = useState<'ar' | 'list'>('ar')
  const [arPlotFilter, setArPlotFilter] = useState('all')
  const [favoritePlotIds, setFavoritePlotIds] = useState<string[]>([])
  const [arActionMode, setArActionMode] = useState<'none' | 'booking' | 'selecting' | 'done'>('none')
  const [arBookingDate, setArBookingDate] = useState('')
  const [arBookingTime, setArBookingTime] = useState('')
  const [arDoneType, setArDoneType] = useState<'booking' | 'selecting'>('booking')
  const [arPurpose, setArPurpose] = useState<'select' | 'sweep'>('select')
  const [arOriginTab, setArOriginTab] = useState<TabType>('home')
  const [arSweepMemorialId, setArSweepMemorialId] = useState<string | null>(null)
  const [arSweepActions, setArSweepActions] = useState({ incense: 0, flower: 0, bow: 0 })
  const [arSweepMessage, setArSweepMessage] = useState('')
  const [arSweepShowMsg, setArSweepShowMsg] = useState(false)
  const [arSweepFeedback, setArSweepFeedback] = useState('')
  const [arSweepStage, setArSweepStage] = useState<'ar-scan' | 'ceremony' | 'done'>('ar-scan')
  const [arSweepScanning, setArSweepScanning] = useState(false)
  const [arSweepOfferings, setArSweepOfferings] = useState<string[]>([])
  const [arSweepAiPrayer, setArSweepAiPrayer] = useState('')
  const [arSweepAiPrayerLoading, setArSweepAiPrayerLoading] = useState(false)
  const [arSweepFamilyShared, setArSweepFamilyShared] = useState(false)

  // 临终规划状态
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([
    { id: '1', name: '张三', relationship: '配偶', phone: '13800138000', email: 'zhangsan@email.com', isPrimary: true, notifyOrder: 1 },
    { id: '2', name: '李四', relationship: '儿子', phone: '13900139000', email: 'lisi@email.com', isPrimary: false, notifyOrder: 2 },
  ])

  const [wills, setWills] = useState<Will[]>([
    { id: '1', title: '主遗嘱', content: '本人去世后，所有财产由配偶张三继承...', createdAt: '2025-01-15', updatedAt: '2026-03-20', isActive: true, blockchainStatus: 'verified', blockchainTxHash: '0x7f3a9b2c1d8e4f5a...' },
  ])

  // 遗嘱增删改查状态
  const [willFormOpen, setWillFormOpen] = useState(false)
  const [willEditingId, setWillEditingId] = useState<string | null>(null)
  const [willForm, setWillForm] = useState({ title: '', content: '' })
  const [willDeleteId, setWillDeleteId] = useState<string | null>(null)
  const [willExpandId, setWillExpandId] = useState<string | null>(null)

  // 紧急联系人增删改查状态
  const [contactFormOpen, setContactFormOpen] = useState(false)
  const [contactEditingId, setContactEditingId] = useState<string | null>(null)
  const [contactForm, setContactForm] = useState({ name: '', relationship: '', phone: '', email: '', isPrimary: false })
  const [contactDeleteId, setContactDeleteId] = useState<string | null>(null)

  // 保存反馈状态
  const [medicalSaved, setMedicalSaved] = useState(false)
  const [funeralSaved, setFuneralSaved] = useState(false)
  // 哀伤保护模式
  const [griefMode, setGriefMode] = useState(false)
  // 隐私保护设置
  const [privacySettings, setPrivacySettings] = useState({
    autoErase: false,
    lockDevice: true,
    notifyContacts: true,
    dataExecutorName: '李美华',
  })
  // 文章详情
  const [selectedArticle, setSelectedArticle] = useState<{ title: string; tag: string; content: string } | null>(null)
  // 升天宝分期付款
  const [installmentPlan, setInstallmentPlan] = useState<3 | 6 | 12 | null>(null)
  // 积分任务完成状态
  const [completedTasks, setCompletedTasks] = useState<string[]>(['daily-checkin', 'fill-will'])
  // 周边服务地图
  const [nearbyMapView, setNearbyMapView] = useState<'map' | 'list'>('map')
  const [notifTab, setNotifTab] = useState<'system' | 'social'>('system')
  const [nearbyMapCategory, setNearbyMapCategory] = useState('全部')
  const [nearbyMapSelected, setNearbyMapSelected] = useState<string | null>(null)
  const [nearbyReviewInput, setNearbyReviewInput] = useState('')
  const [nearbyReviews, setNearbyReviews] = useState<Record<string, { user: string; rating: number; text: string; date: string }[]>>({
    '1': [
      { user: '王女士', rating: 5, text: '服务非常专业，人员态度温和，让家人得到了体面的安葬。', date: '2026-03-28' },
      { user: '李先生', rating: 4, text: '预约流程顺畅，等候区环境整洁，停车方便。', date: '2026-03-15' },
    ],
    '2': [
      { user: '张先生', rating: 5, text: '24小时接待，深夜处理得也很妥帖，收费透明。', date: '2026-04-01' },
      { user: '刘女士', rating: 4, text: '工作人员有耐心，帮我们办理了很多繁杂手续。', date: '2026-03-20' },
    ],
    '3': [
      { user: '赵先生', rating: 5, text: '环境优美，依山而建，是老人生前的心愿，非常满意。', date: '2026-03-10' },
    ],
    '4': [
      { user: '陈女士', rating: 4, text: '墓区规划整齐，绿化好，清明扫墓停车位充足。', date: '2026-02-28' },
    ],
    '5': [
      { user: '黄先生', rating: 4, text: '品种齐全，骨灰盒质量不错，价格实在。', date: '2026-03-25' },
    ],
    '6': [
      { user: '吴女士', rating: 5, text: '花束扎得很好看，白菊非常新鲜，配送很及时。', date: '2026-04-02' },
    ],
  })
  // 文化地图
  const [cultureMapRegion, setCultureMapRegion] = useState<string | null>(null)
  const [cultureMapProvince, setCultureMapProvince] = useState<string | null>(null)
  const [cultureUnlocked, setCultureUnlocked] = useState<string[]>([])
  // 拼单火化
  const [joinedGroupId, setJoinedGroupId] = useState<string | null>(null)
  const [groupJoinDone, setGroupJoinDone] = useState(false)
  // 区块链存证
  const [willBlockchaining, setWillBlockchaining] = useState<string | null>(null)
  // AI告别仪式
  const [funeralMusicGenerating, setFuneralMusicGenerating] = useState(false)
  const [funeralMusicSuggestions, setFuneralMusicSuggestions] = useState<string[]>([])
  // 纪念馆家族协作
  const [memorialInviteId, setMemorialInviteId] = useState<string | null>(null)
  const [memorialInviteDone, setMemorialInviteDone] = useState<string[]>([])
  // 心理援助状态
  const [counselEmotion, setCounselEmotion] = useState('')
  const [counselActiveTab, setCounselActiveTab] = useState<'consult' | 'tools' | 'groups'>('consult')
  const [counselingCounselorId, setCounselingCounselorId] = useState<string | null>(null)
  const [counselingMode, setCounselingMode] = useState<'text' | 'video' | 'phone'>('text')
  const [counselingNote, setCounselingNote] = useState('')
  const [counselingDone, setCounselingDone] = useState(false)

  const [medicalWish, setMedicalWish] = useState<MedicalWish>({
    cprWish: 'no',
    ventilatorWish: 'no',
    tubeFeedingWish: 'unsure',
    dialysisWish: 'no',
    organDonor: 'yes',
    painManagement: 'comfort',
    additionalNotes: '希望在家中安详离世，不希望过度治疗。',
  })

  const [funeralPref, setFuneralPref] = useState<FuneralPreference>({
    bodyDisposal: '火化',
    ceremonyType: '告别仪式',
    religionType: '佛教',
    burialLocation: '北京八达岭陵园',
    coffinType: '实木',
    musicPreferences: '佛教音乐',
    flowerPreferences: '白菊',
    obituaryText: '张建国先生于2026年逝世，享年76岁...',
    budgetRange: '5-10万元',
    specialInstructions: '希望一切从简，亲友送别即可。',
  })

  // 清单数据
  const [checklistItems] = useState<ChecklistItem[]>([
    { id: '1', title: '撰写遗嘱', description: '明确财产分配和身后事意愿', isCompleted: true, dueDate: '2026-06-01', priority: 'high' },
    { id: '2', title: '整理银行账户', description: '列出所有银行账户信息', isCompleted: true, dueDate: '2026-05-15', priority: 'normal' },
    { id: '3', title: '指定紧急联系人', description: '设置主要和次要紧急联系人', isCompleted: true, dueDate: '2026-04-20', priority: 'high' },
    { id: '4', title: '选择殡仪馆', description: '考察并选定服务机构', isCompleted: false, dueDate: '2026-07-01', priority: 'normal' },
    { id: '5', title: '安排告别仪式', description: '确定仪式形式和参与人员', isCompleted: false, dueDate: '2026-08-01', priority: 'low' },
  ])

  const [legacyItems, setLegacyItems] = useState<LegacyItem[]>([
    { id: '1', type: '社交账号', name: '微信', account: '138****8888', method: '指定继承人', inheritTo: '配偶张三', notes: '聊天记录请勿公开' },
    { id: '2', type: '金融账户', name: '支付宝', account: 'zhangsan@email.com', method: '家人继承', inheritTo: '儿子李四', passwordHint: '生日后四位' },
    { id: '3', type: '游戏装备', name: '王者荣耀', account: '王者ID: 123456', method: '赠与好友', inheritTo: '好友王五' },
    { id: '4', type: '虚拟资产', name: '数字藏品', account: 'NFT平台账户', method: '指定继承人', inheritTo: '配偶张三', notes: '共3件，见附件清单' },
  ])

  // 数字遗产增删改查状态
  const [legacyFormOpen, setLegacyFormOpen] = useState(false)
  const [legacyEditingId, setLegacyEditingId] = useState<string | null>(null)
  const [legacyForm, setLegacyForm] = useState<Omit<LegacyItem, 'id'>>({
    type: '社交账号', name: '', account: '', method: '指定继承人',
    notes: '', passwordHint: '', inheritTo: '',
  })
  const [legacyDeleteId, setLegacyDeleteId] = useState<string | null>(null)
  const [legacyFilter, setLegacyFilter] = useState('全部')

  const [memorials] = useState<Memorial[]>([
    { id: '1', name: '张建国', birthDate: '1950-03-15', deathDate: '2024-12-20', visits: 1203, avatar: '👨', biography: '一位慈祥的父亲，退休教师，热爱书法和钓鱼。' },
    { id: '2', name: '李秀英', birthDate: '1955-08-22', deathDate: '2025-01-05', visits: 856, avatar: '👩', biography: '贤惠的妻子，热爱烹饪和园艺。' },
  ])

  // ---- 智能设备状态 ----
  const [deviceConnected, setDeviceConnected] = useState(true)
  const [alertThreshold, setAlertThreshold] = useState(24)
  const [secondDevice, setSecondDevice] = useState(false)

  // ---- 白事商城状态 ----
  const [shopCategory, setShopCategory] = useState('全部')
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [shopSearchQuery, setShopSearchQuery] = useState('')
  const [shopVoiceActive, setShopVoiceActive] = useState<'idle' | 'listening' | 'done'>('idle')
  const [shopARProductId, setShopARProductId] = useState<string | null>(null)
  const [shopARStage, setShopARStage] = useState<'init' | 'scanning' | 'fitting'>('init')
  const [shopARMaterial, setShopARMaterial] = useState<'silk' | 'hemp' | 'lace'>('silk')
  const [shopARReflect, setShopARReflect] = useState(60)
  const [shopSceneOpen, setShopSceneOpen] = useState(false)
  const [shopSceneGender, setShopSceneGender] = useState<'male' | 'female'>('male')
  const [shopSceneAge, setShopSceneAge] = useState('')
  const [shopSceneDone, setShopSceneDone] = useState(false)
  const [shopCheckoutOpen, setShopCheckoutOpen] = useState(false)
  const [shopOrderDone, setShopOrderDone] = useState(false)

  // ---- 灵魂匹配状态 ----
  const [matchState, setMatchState] = useState<'idle' | 'searching' | 'matched'>('idle')

  // ---- 生态葬小游戏状态 ----
  const [treePoints, setTreePoints] = useState(280)
  const [waterCooldown, setWaterCooldown] = useState(false)

  // ---- 周边服务筛选 ----
  const [nearbyFilter, setNearbyFilter] = useState('全部')

  // ---- 族谱状态 ----
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([
    { id: '1', name: '张爷爷', relation: '祖父', generation: 1 },
    { id: '2', name: '张奶奶', relation: '祖母', generation: 1 },
    { id: '3', name: '张父亲', relation: '父亲', generation: 2 },
    { id: '4', name: '王母亲', relation: '母亲', generation: 2 },
    { id: '5', name: '您', relation: '本人', generation: 3, isUser: true },
    { id: '6', name: '张小明', relation: '儿子', generation: 4 },
    { id: '7', name: '张小红', relation: '女儿', generation: 4 },
  ])
  const [aiGenerating, setAiGenerating] = useState(false)
  const [showAddMember, setShowAddMember] = useState(false)
  const [newMemberName, setNewMemberName] = useState('')
  const [newMemberRelation, setNewMemberRelation] = useState('')

  // ---- 在线追思会状态 ----
  const [barrageInput, setBarrageInput] = useState('')
  const [barrageMessages, setBarrageMessages] = useState([
    '愿您一路走好 💫',
    '永远怀念您 🕯️',
    '您在天上还好吗',
    '思念如故，岁月无声',
    '感谢您给我们的一切',
    '安息吧，一路好走 🌸',
  ])
  const [candleCount, setCandleCount] = useState(42)
  const [flowerCount, setFlowerCount] = useState(28)

  // ---- 商品数据 ----
  const shopProducts: ShopProduct[] = [
    // 应急物资
    { id: 'e1', name: '低温遗体保存袋（专业级）', category: '应急物资', price: 298, emoji: '🧊', isEmergency: true, deliveryTime: '30分钟达' },
    { id: 'e2', name: '遗体清洁消毒套装', category: '应急物资', price: 188, emoji: '🧴', isEmergency: true, deliveryTime: '30分钟达' },
    { id: 'e3', name: '一次性接运手套（50双）', category: '应急物资', price: 68, emoji: '🧤', isEmergency: true, deliveryTime: '30分钟达' },
    { id: 'e4', name: '专业遗体防腐液（1L）', category: '应急物资', price: 358, emoji: '💧', isEmergency: true, deliveryTime: '30分钟达' },
    { id: 'e5', name: '遗体转运专用袋', category: '应急物资', price: 228, emoji: '🛍️', isEmergency: true, deliveryTime: '30分钟达' },
    // 非遗制品
    { id: 'h1', name: '景泰蓝骨灰盒（故宫授权）', category: '非遗制品', price: 28800, emoji: '🏺', isHeritage: true, craftsmanName: '王志远', craftsmanCert: '国家级非遗传承人' },
    { id: 'h2', name: '苏绣寿衣·松鹤延年', category: '非遗制品', price: 8800, emoji: '🧵', isHeritage: true, craftsmanName: '陈秀芳', craftsmanCert: '苏绣省级传承人', canARTryOn: true, pattern: '松鹤延年' },
    { id: 'h3', name: '景德镇青花手绘骨灰瓮', category: '非遗制品', price: 6800, emoji: '🏛️', isHeritage: true, craftsmanName: '李明远', craftsmanCert: '景德镇制瓷大师' },
    { id: 'h4', name: '蜀锦寿衣·牡丹富贵', category: '非遗制品', price: 5600, emoji: '🧶', isHeritage: true, craftsmanName: '张云锦', craftsmanCert: '蜀锦织造技艺传承人', canARTryOn: true, pattern: '牡丹富贵' },
    // 骨灰盒
    { id: '1', name: '实木桃木骨灰盒', category: '骨灰盒', price: 2800, emoji: '📦', isRecommended: true },
    { id: '2', name: '金丝楠木骨灰盒', category: '骨灰盒', price: 8800, emoji: '📦' },
    { id: '3', name: '青瓷骨灰罐', category: '骨灰盒', price: 1200, emoji: '🏺' },
    // 寿衣
    { id: '4', name: '传统寿衣·松鹤延年（男）', category: '寿衣', price: 980, emoji: '👘', isRecommended: true, canARTryOn: true, pattern: '松鹤延年' },
    { id: '5', name: '传统寿衣·牡丹凤凰（女）', category: '寿衣', price: 980, emoji: '👘', canARTryOn: true, pattern: '牡丹凤凰' },
    { id: '6', name: '现代简约寿衣（男）', category: '寿衣', price: 480, emoji: '👔', canARTryOn: true, pattern: '素雅' },
    { id: '7', name: '现代简约寿衣（女）', category: '寿衣', price: 480, emoji: '👗', canARTryOn: true, pattern: '素雅' },
    // 鲜花
    { id: '8', name: '白菊花束（大）', category: '鲜花', price: 188, emoji: '💐', isRecommended: true },
    { id: '9', name: '白玫瑰花篮', category: '鲜花', price: 288, emoji: '🌹' },
    { id: '10', name: '百合花礼盒', category: '鲜花', price: 168, emoji: '🌸' },
    // 祭祀用品
    { id: '11', name: '纸钱（传统套装）', category: '祭祀用品', price: 58, emoji: '📜' },
    { id: '12', name: '香烛礼盒', category: '祭祀用品', price: 128, emoji: '🕯️', isRecommended: true },
    { id: '13', name: '电子蜡烛（防风）', category: '祭祀用品', price: 68, emoji: '✨' },
    { id: '14', name: '祭祀礼盒（豪华）', category: '祭祀用品', price: 398, emoji: '🎁' },
  ]

  // ---- 心理咨询师数据 ----
  const counselors: CounselorItem[] = [
    { id: '1', name: '李心怡', specialty: '悲伤疗愈 · 临终关怀', rating: 4.9, isOnline: true, experience: '10年', emoji: '👩‍⚕️', sessions: 1842 },
    { id: '2', name: '王建明', specialty: '丧亲支持 · 创伤修复', rating: 4.8, isOnline: false, experience: '15年', emoji: '👨‍⚕️', sessions: 2631 },
    { id: '3', name: '张慧颖', specialty: '家庭治疗 · 情绪疏导', rating: 4.7, isOnline: true, experience: '7年', emoji: '🧑‍⚕️', sessions: 986 },
    { id: '4', name: '刘静雯', specialty: '青少年心理 · 生命教育', rating: 4.8, isOnline: false, experience: '8年', emoji: '👩‍🏫', sessions: 1203 },
  ]
  // ---- 支持小组数据 ----
  const supportGroups = [
    { id: '1', emoji: '💙', name: '丧亲互助小组', desc: '为失去亲人的朋友提供情感支持与同伴陪伴', members: 128, meetTime: '每周四 20:00', isJoined: false },
    { id: '2', emoji: '🤝', name: '临终关怀家属支持', desc: '帮助临终患者家属共同应对心理压力与照护挑战', members: 76, meetTime: '每周二 19:30', isJoined: false },
    { id: '3', emoji: '🌱', name: '生命意义探索圈', desc: '探讨生命价值与意义，共建积极面对死亡的心态', members: 54, meetTime: '每周六 10:00', isJoined: false },
  ]
  // ---- 自助工具数据 ----
  const selfHelpTools = [
    { emoji: '🫁', title: '4-7-8 呼吸法', desc: '吸气4秒，屏息7秒，呼气8秒，快速平复情绪', duration: '5分钟', color: 'bg-blue-50 text-blue-600' },
    { emoji: '📔', title: '情绪日记', desc: '用文字记录并整理今天的感受，帮助情绪流动', duration: '随时', color: 'bg-amber-50 text-amber-600' },
    { emoji: '🧘', title: '正念冥想引导', desc: '专为丧亲人群设计的10分钟引导冥想音频', duration: '10分钟', color: 'bg-purple-50 text-purple-600' },
    { emoji: '📖', title: '悲伤五阶段指南', desc: '了解否认、愤怒、协议、抑郁、接受的正常过程', duration: '阅读', color: 'bg-green-50 text-green-600' },
  ]
  // ---- 情绪评估数据 ----
  const emotionOptions = [
    { emoji: '😢', label: '悲伤', tip: '悲伤是正常且合理的。有人愿意倾听您，请不要独自承受。' },
    { emoji: '😰', label: '焦虑', tip: '焦虑时可以先试试4-7-8呼吸法，也可以预约咨询师获得专业支持。' },
    { emoji: '😕', label: '迷茫', tip: '感到迷茫是悲伤过程中常见的阶段，我们为您准备了专业疗愈指南。' },
    { emoji: '😶', label: '麻木', tip: '麻木感有时是心理的自我保护机制，请给自己多一些时间和空间。' },
    { emoji: '🙂', label: '好转', tip: '很高兴听到您有所好转，继续保持，我们一直陪伴着您。' },
  ]

  // ---- 民俗专家数据 ----
  const experts: ExpertItem[] = [
    { id: '1', name: '陈礼文', region: '华北地区', specialty: '北方丧葬习俗 · 汉族礼仪', rating: 4.9, answeredCount: 3241, emoji: '👴', methods: ['图文', '视频', '电话'] },
    { id: '2', name: '吴梅芳', region: '华南地区', specialty: '广东白事 · 潮汕风俗', rating: 4.8, answeredCount: 2156, emoji: '👩', methods: ['图文', '视频'] },
    { id: '3', name: '林宏法师', region: '全国', specialty: '佛教葬礼 · 道教仪式', rating: 4.9, answeredCount: 1892, emoji: '🧑', methods: ['图文', '电话'] },
    { id: '4', name: '赵云山', region: '西南地区', specialty: '少数民族葬俗 · 彝族火葬', rating: 4.7, answeredCount: 987, emoji: '👨', methods: ['图文'] },
  ]

  // ---- 周边服务数据 ----
  const nearbyServices: NearbyService[] = [
    { id: '1', name: '北京市第一殡仪馆', type: '殡仪馆', distance: '2.3km', rating: 4.5, phone: '010-88888881', hours: '24小时' },
    { id: '2', name: '长安殡葬服务中心', type: '殡仪馆', distance: '5.6km', rating: 4.4, phone: '010-88888882', hours: '24小时' },
    { id: '3', name: '八达岭陵园', type: '公墓', distance: '45km', rating: 4.8, phone: '010-77777771', hours: '08:00-17:30' },
    { id: '4', name: '天寿陵园', type: '公墓', distance: '38km', rating: 4.6, phone: '010-77777772', hours: '07:30-18:00' },
    { id: '5', name: '裕龙殡葬用品店', type: '殡葬用品', distance: '1.1km', rating: 4.3, phone: '010-66666661', hours: '09:00-20:00' },
    { id: '6', name: '思念鲜花店', type: '花店', distance: '0.8km', rating: 4.7, phone: '010-55555551', hours: '08:00-21:00' },
  ]

  // ---- AR选墓数据 ----
  const cemeteryPlots: CemeteryPlot[] = [
    { id: '1', name: '安宁园 A-01', type: 'normal', price: 28800, area: '1.2m²', orientation: '坐北朝南', features: ['松柏环绕', '交通便利', '双穴位'], available: true, position: { x: 22, y: 38 } },
    { id: '2', name: '青松苑 B-07', type: 'eco', price: 15600, area: '0.5m²', orientation: '坐西朝东', features: ['生态绿葬', '松树旁', '政府认证'], available: true, position: { x: 62, y: 28 } },
    { id: '3', name: '翠柏园 C-12', type: 'art', price: 45000, area: '1.8m²', orientation: '坐北朝南', features: ['艺术雕刻', '私密空间', '景观一流'], available: true, position: { x: 78, y: 52 } },
    { id: '4', name: '宁远轩 D-03', type: 'normal', price: 32000, area: '1.4m²', orientation: '坐东朝西', features: ['宽敞通道', '风水宝地', '家族可扩'], available: false, position: { x: 38, y: 62 } },
    { id: '5', name: '碧海区 E-05', type: 'sea', price: 8800, area: '骨灰撒海', orientation: '—', features: ['环保低碳', '海葬仪式', '纪念证书'], available: true, position: { x: 52, y: 22 } },
    { id: '6', name: '桃源居 F-09', type: 'eco', price: 12000, area: '0.6m²', orientation: '坐南朝北', features: ['树葬形式', '绿色环保', '可定制碑文'], available: true, position: { x: 85, y: 42 } },
  ]

  const serviceGrid: ServiceItem[] = [
    { id: '1', title: '临终规划', icon: <Clock className="w-6 h-6" />, color: 'bg-blue-500' },
    { id: '2', title: '数字遗产', icon: <Image className="w-6 h-6" />, color: 'bg-purple-500' },
    { id: '3', title: '生命剧场', icon: <Video className="w-6 h-6" />, color: 'bg-pink-500' },
    { id: '4', title: '在线祭奠', icon: <Heart className="w-6 h-6" />, color: 'bg-green-500' },
    { id: '5', title: '周边服务', icon: <Navigation className="w-6 h-6" />, color: 'bg-teal-500' },
    { id: '6', title: '丧葬百科', icon: <BookOpen className="w-6 h-6" />, color: 'bg-indigo-500' },
  ]

  // 临终规划模块
  const planningModules = [
    { id: 'will', title: '遗嘱管理', icon: <FileText className="w-7 h-7" />, color: 'bg-blue-500', desc: '财产分配与法律文件', count: wills.length },
    { id: 'contacts', title: '紧急联系人', icon: <Phone className="w-7 h-7" />, color: 'bg-green-500', desc: '重要联系人设置', count: emergencyContacts.length },
    { id: 'medical', title: '医疗意愿', icon: <Stethoscope className="w-7 h-7" />, color: 'bg-red-500', desc: '临终医疗决策', count: 1 },
    { id: 'funeral', title: '丧葬偏好', icon: <Plane className="w-7 h-7" />, color: 'bg-purple-500', desc: '身后事安排', count: 1 },
  ]

  // 长按计时器
  const handleLongPressStart = () => {
    setIsLongPressing(true)
    setLongPressProgress(0)
    const interval = setInterval(() => {
      setLongPressProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setShowConfirmModal(true)
          return 100
        }
        return prev + 2
      })
    }, 50)
  }

  const handleLongPressEnd = () => {
    setIsLongPressing(false)
    if (longPressProgress < 100) {
      setLongPressProgress(0)
    }
  }

  const toggleService = (service: string) => {
    setAdditionalServices(prev =>
      prev.includes(service)
        ? prev.filter(s => s !== service)
        : [...prev, service]
    )
  }

  const handleAddToCart = (productId: string) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.productId === productId)
      if (existing) {
        return prev.map(i => i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i)
      }
      return [...prev, { productId, quantity: 1 }]
    })
  }

  const handleSoulMatch = () => {
    setMatchState('searching')
    setTimeout(() => setMatchState('matched'), 2200)
  }

  const handleSendBarrage = () => {
    if (barrageInput.trim()) {
      setBarrageMessages(prev => [...prev, barrageInput.trim()])
      setBarrageInput('')
    }
  }

  const handleWaterTree = () => {
    setTreePoints(prev => prev + 50)
    setWaterCooldown(true)
    setTimeout(() => setWaterCooldown(false), 5000)
  }

  const handleAiGenerate = () => {
    setAiGenerating(true)
    setTimeout(() => setAiGenerating(false), 2000)
  }

  const handleAddFamilyMember = () => {
    if (!newMemberName.trim()) return
    const gen = Number(newMemberRelation) || 3
    setFamilyMembers(prev => [...prev, {
      id: String(Date.now()),
      name: newMemberName.trim(),
      relation: '家庭成员',
      generation: gen,
    }])
    setNewMemberName('')
    setNewMemberRelation('')
    setShowAddMember(false)
  }

  const getTreeStage = (pts: number) => {
    if (pts < 100) return { emoji: '🌱', name: '萌芽期', next: 100, color: 'text-green-400' }
    if (pts < 300) return { emoji: '🌿', name: '生长期', next: 300, color: 'text-green-500' }
    if (pts < 600) return { emoji: '🌳', name: '茁壮期', next: 600, color: 'text-green-600' }
    if (pts < 1000) return { emoji: '🌲', name: '成熟期', next: 1000, color: 'text-emerald-600' }
    return { emoji: '🎋', name: '参天古树', next: null, color: 'text-teal-600' }
  }

  const filteredNearby = nearbyFilter === '全部'
    ? nearbyServices
    : nearbyServices.filter(s => s.type === nearbyFilter)

  // ---- 遗嘱 CRUD ----
  const today = new Date().toISOString().split('T')[0]

  const openWillAdd = () => {
    setWillEditingId(null)
    setWillForm({ title: '', content: '' })
    setWillFormOpen(true)
  }

  const openWillEdit = (will: Will) => {
    setWillEditingId(will.id)
    setWillForm({ title: will.title, content: will.content })
    setWillFormOpen(true)
  }

  const handleWillSave = () => {
    if (!willForm.title.trim() || !willForm.content.trim()) return
    if (willEditingId) {
      setWills(prev => prev.map(w =>
        w.id === willEditingId ? { ...w, title: willForm.title, content: willForm.content, updatedAt: today } : w
      ))
    } else {
      setWills(prev => [...prev, {
        id: String(Date.now()),
        title: willForm.title,
        content: willForm.content,
        createdAt: today,
        updatedAt: today,
        isActive: prev.length === 0,
      }])
    }
    setWillFormOpen(false)
    setWillEditingId(null)
    setWillForm({ title: '', content: '' })
  }

  const handleWillDelete = (id: string) => {
    setWills(prev => {
      const next = prev.filter(w => w.id !== id)
      // 若删掉的是生效中，则首条自动生效
      if (prev.find(w => w.id === id)?.isActive && next.length > 0) {
        next[0].isActive = true
      }
      return next
    })
    setWillDeleteId(null)
  }

  const handleWillToggleActive = (id: string) => {
    setWills(prev => prev.map(w => ({ ...w, isActive: w.id === id })))
  }
  const handleWillBlockchain = (id: string) => {
    setWillBlockchaining(id)
    setWills(prev => prev.map(w => w.id === id ? { ...w, blockchainStatus: 'pending' } : w))
    setTimeout(() => {
      const hash = '0x' + Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + '...'
      setWills(prev => prev.map(w => w.id === id ? { ...w, blockchainStatus: 'verified', blockchainTxHash: hash } : w))
      setWillBlockchaining(null)
    }, 2000)
  }
  const handleFuneralMusicAI = () => {
    setFuneralMusicGenerating(true)
    setFuneralMusicSuggestions([])
    setTimeout(() => {
      setFuneralMusicSuggestions(['《高山流水》古琴独奏', '《送别》李叔同词·弘一法师', '《梁祝》小提琴协奏曲'])
      setFuneralMusicGenerating(false)
    }, 1800)
  }

  // ---- 紧急联系人 CRUD ----
  const openContactAdd = () => {
    setContactEditingId(null)
    setContactForm({ name: '', relationship: '', phone: '', email: '', isPrimary: false })
    setContactFormOpen(true)
  }

  const openContactEdit = (c: EmergencyContact) => {
    setContactEditingId(c.id)
    setContactForm({ name: c.name, relationship: c.relationship, phone: c.phone, email: c.email, isPrimary: c.isPrimary })
    setContactFormOpen(true)
  }

  const handleContactSave = () => {
    if (!contactForm.name.trim() || !contactForm.phone.trim()) return
    if (contactEditingId) {
      setEmergencyContacts(prev => prev.map(c => {
        if (c.id === contactEditingId) return { ...c, ...contactForm }
        if (contactForm.isPrimary) return { ...c, isPrimary: false }
        return c
      }))
    } else {
      const newContact: EmergencyContact = {
        id: String(Date.now()),
        ...contactForm,
        notifyOrder: emergencyContacts.length + 1,
      }
      setEmergencyContacts(prev =>
        contactForm.isPrimary
          ? [...prev.map(c => ({ ...c, isPrimary: false })), newContact]
          : [...prev, newContact]
      )
    }
    setContactFormOpen(false)
    setContactEditingId(null)
    setContactForm({ name: '', relationship: '', phone: '', email: '', isPrimary: false })
  }

  const handleContactDelete = (id: string) => {
    setEmergencyContacts(prev =>
      prev.filter(c => c.id !== id).map((c, i) => ({ ...c, notifyOrder: i + 1 }))
    )
    setContactDeleteId(null)
  }

  const handleContactSetPrimary = (id: string) => {
    setEmergencyContacts(prev => prev.map(c => ({ ...c, isPrimary: c.id === id })))
  }

  const handleContactMoveUp = (id: string) => {
    setEmergencyContacts(prev => {
      const idx = prev.findIndex(c => c.id === id)
      if (idx <= 0) return prev
      const next = [...prev]
      ;[next[idx - 1], next[idx]] = [next[idx], next[idx - 1]]
      return next.map((c, i) => ({ ...c, notifyOrder: i + 1 }))
    })
  }

  // ---- 医疗/丧葬保存反馈 ----
  const handleMedicalSave = () => {
    setMedicalSaved(true)
    setTimeout(() => setMedicalSaved(false), 2000)
  }

  const handleFuneralSave = () => {
    setFuneralSaved(true)
    setTimeout(() => setFuneralSaved(false), 2000)
  }

  // ---- 数字遗产 CRUD ----
  const LEGACY_TYPES = ['社交账号', '金融账户', '游戏装备', '虚拟资产', '云存储', '其他']
  const LEGACY_METHODS = ['指定继承人', '家人继承', '赠与好友', '平台处理', '注销删除']
  const LEGACY_TYPE_META: Record<string, { emoji: string; color: string; bg: string }> = {
    '社交账号': { emoji: '💬', color: 'text-blue-500', bg: 'bg-blue-50' },
    '金融账户': { emoji: '💰', color: 'text-green-600', bg: 'bg-green-50' },
    '游戏装备': { emoji: '🎮', color: 'text-pink-500', bg: 'bg-pink-50' },
    '虚拟资产': { emoji: '💎', color: 'text-purple-500', bg: 'bg-purple-50' },
    '云存储':   { emoji: '☁️', color: 'text-sky-500', bg: 'bg-sky-50' },
    '其他':     { emoji: '📁', color: 'text-gray-500', bg: 'bg-gray-100' },
  }

  const openLegacyAdd = () => {
    setLegacyEditingId(null)
    setLegacyForm({ type: '社交账号', name: '', account: '', method: '指定继承人', notes: '', passwordHint: '', inheritTo: '' })
    setLegacyFormOpen(true)
  }

  const openLegacyEdit = (item: LegacyItem) => {
    setLegacyEditingId(item.id)
    setLegacyForm({ type: item.type, name: item.name, account: item.account, method: item.method, notes: item.notes ?? '', passwordHint: item.passwordHint ?? '', inheritTo: item.inheritTo ?? '' })
    setLegacyFormOpen(true)
  }

  const handleLegacySave = () => {
    if (!legacyForm.name.trim() || !legacyForm.account.trim()) return
    if (legacyEditingId) {
      setLegacyItems(prev => prev.map(i => i.id === legacyEditingId ? { ...i, ...legacyForm } : i))
    } else {
      setLegacyItems(prev => [...prev, { id: String(Date.now()), ...legacyForm }])
    }
    setLegacyFormOpen(false)
    setLegacyEditingId(null)
  }

  const handleLegacyDelete = (id: string) => {
    setLegacyItems(prev => prev.filter(i => i.id !== id))
    setLegacyDeleteId(null)
  }

  const filteredLegacy = legacyFilter === '全部'
    ? legacyItems
    : legacyItems.filter(i => i.type === legacyFilter)

  const handleServiceCardClick = (id: string) => {
    switch (id) {
      case '1': setCurrentPage('planning'); break
      case '2': setPrevPage(currentPage); setCurrentPage('legacy'); break
      case '3': setCurrentPage('theater'); break
      case '4': setCurrentPage('memorial-online'); break
      case '5': setCurrentPage('nearby-map'); break
      case '6': setCurrentPage('encyclopedia'); break
    }
  }

  const cartTotal = cartItems.reduce((sum, item) => {
    const product = shopProducts.find(p => p.id === item.productId)
    return sum + (product ? product.price * item.quantity : 0)
  }, 0)

  const filteredProducts = (() => {
    let list = shopCategory === '全部' ? shopProducts : shopProducts.filter(p => p.category === shopCategory)
    if (shopSearchQuery) list = list.filter(p => p.name.includes(shopSearchQuery))
    if (shopVoiceActive === 'done') list = shopProducts.filter(p => p.isEmergency)
    return list
  })()
  const handleShopVoiceSearch = () => {
    setShopVoiceActive('listening')
    setShopSearchQuery('')
    setTimeout(() => {
      setShopVoiceActive('done')
      setShopCategory('应急物资')
    }, 2000)
  }
  const handleShopARStart = (productId: string) => {
    setShopARProductId(productId)
    setShopARStage('init')
    setShopARMaterial('silk')
    setShopARReflect(60)
  }
  const handleShopARScan = () => {
    setShopARStage('scanning')
    setTimeout(() => setShopARStage('fitting'), 2200)
  }
  const getSceneProducts = () => {
    const age = parseInt(shopSceneAge) || 0
    if (age >= 70) {
      const garment = shopSceneGender === 'male' ? shopProducts.find(p => p.id === '4') : shopProducts.find(p => p.id === '5')
      return [garment, shopProducts.find(p => p.id === '1'), shopProducts.find(p => p.id === '8'), shopProducts.find(p => p.id === '12')].filter(Boolean) as ShopProduct[]
    } else if (age >= 40) {
      const garment = shopSceneGender === 'male' ? shopProducts.find(p => p.id === '6') : shopProducts.find(p => p.id === '7')
      return [garment, shopProducts.find(p => p.id === '3'), shopProducts.find(p => p.id === '9')].filter(Boolean) as ShopProduct[]
    } else {
      const garment = shopSceneGender === 'male' ? shopProducts.find(p => p.id === '6') : shopProducts.find(p => p.id === '7')
      return [garment, shopProducts.find(p => p.id === '10'), shopProducts.find(p => p.id === '13')].filter(Boolean) as ShopProduct[]
    }
  }

  const renderServiceCard = (item: ServiceItem) => (
    <div
      key={item.id}
      onClick={() => handleServiceCardClick(item.id)}
      className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform"
    >
      <div className={`${item.color} w-12 h-12 rounded-xl flex items-center justify-center text-white`}>
        {item.icon}
      </div>
      <span className="text-sm text-gray-700">{item.title}</span>
    </div>
  )

  // ========== 临终规划页面 ==========
  const renderPlanningPage = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('home')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">临终规划</h1>
        </div>
        <p className="text-white/70 text-sm mt-2">提前规划，从容面对生命的终点</p>
      </div>

      <div className="p-5 space-y-4">
        {planningModules.map(module => (
          <div
            key={module.id}
            onClick={() => setCurrentPage(module.id as PageType)}
            className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4 active:scale-98 transition-transform"
          >
            <div className={`${module.color} w-14 h-14 rounded-xl flex items-center justify-center text-white`}>
              {module.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">{module.title}</h3>
              <p className="text-sm text-gray-500">{module.desc}</p>
            </div>
            <div className="flex items-center gap-2">
              {module.count > 0 && (
                <span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full">已设置</span>
              )}
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 mt-4">
        <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-5 border border-blue-200">
          <h3 className="font-medium text-gray-800 mb-2">💡 规划建议</h3>
          <p className="text-sm text-gray-600">建议您定期更新临终规划，确保您的意愿能够被准确执行。建议至少每年检查一次。</p>
        </div>
      </div>
    </div>
  )

  // ========== 遗嘱管理页面 ==========
  const renderWillPage = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => { setWillFormOpen(false); setCurrentPage('planning') }} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-medium">遗嘱管理</h1>
          </div>
          <span className="text-white/60 text-sm">{wills.length} 份</span>
        </div>
      </div>

      <div className="p-5 space-y-4">

        {/* 新增/编辑表单 */}
        {willFormOpen && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-[#2E4E7E]">
            <h3 className="font-medium text-gray-800 mb-4">
              {willEditingId ? '编辑遗嘱' : '新增遗嘱'}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">遗嘱标题</label>
                <input
                  value={willForm.title}
                  onChange={e => setWillForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="例：主遗嘱、补充遗嘱…"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none border border-transparent focus:border-[#2E4E7E]"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">遗嘱内容</label>
                <textarea
                  value={willForm.content}
                  onChange={e => setWillForm(f => ({ ...f, content: e.target.value }))}
                  placeholder="请详细描述您的财产分配意愿及其他遗嘱内容…"
                  rows={5}
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm resize-none outline-none border border-transparent focus:border-[#2E4E7E]"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => { setWillFormOpen(false); setWillEditingId(null) }}
                  className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium"
                >
                  取消
                </button>
                <button
                  onClick={handleWillSave}
                  disabled={!willForm.title.trim() || !willForm.content.trim()}
                  className="flex-1 py-3 bg-[#2E4E7E] text-white rounded-xl text-sm font-medium disabled:opacity-40"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 遗嘱列表 */}
        {wills.map(will => (
          <div key={will.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {/* 删除确认 */}
            {willDeleteId === will.id ? (
              <div className="p-5">
                <p className="text-gray-700 text-sm mb-4 text-center">确认删除《{will.title}》？此操作不可恢复。</p>
                <div className="flex gap-3">
                  <button onClick={() => setWillDeleteId(null)} className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl text-sm">取消</button>
                  <button onClick={() => handleWillDelete(will.id)} className="flex-1 py-3 bg-red-500 text-white rounded-xl text-sm font-medium">确认删除</button>
                </div>
              </div>
            ) : (
              <>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-medium text-gray-800">{will.title}</h3>
                        {will.isActive
                          ? <span className="bg-green-100 text-green-600 text-xs px-2 py-0.5 rounded-full">生效中</span>
                          : <span className="bg-gray-100 text-gray-400 text-xs px-2 py-0.5 rounded-full">未生效</span>
                        }
                        {will.blockchainStatus === 'verified' && (
                          <span className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                            <span>⛓</span> 链上存证
                          </span>
                        )}
                        {will.blockchainStatus === 'pending' && (
                          <span className="bg-yellow-50 text-yellow-600 text-xs px-2 py-0.5 rounded-full">上链中…</span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        创建 {will.createdAt} · 更新 {will.updatedAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 ml-2">
                      <button onClick={() => openWillEdit(will)} className="text-[#2E4E7E]">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setWillDeleteId(will.id)} className="text-red-400">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p
                    className={`text-sm text-gray-600 leading-relaxed ${willExpandId === will.id ? '' : 'line-clamp-2'}`}
                    onClick={() => setWillExpandId(willExpandId === will.id ? null : will.id)}
                  >
                    {will.content}
                  </p>
                  {will.content.length > 60 && (
                    <button
                      onClick={() => setWillExpandId(willExpandId === will.id ? null : will.id)}
                      className="text-xs text-[#2E4E7E] mt-1"
                    >
                      {willExpandId === will.id ? '收起' : '展开全文'}
                    </button>
                  )}
                </div>

                {will.blockchainStatus === 'verified' && will.blockchainTxHash && (
                  <div className="px-5 pb-3 text-xs text-gray-400 font-mono break-all">
                    TX: {will.blockchainTxHash}
                  </div>
                )}

                <div className="border-t border-gray-100 flex">
                  {!will.isActive && (
                    <button
                      onClick={() => handleWillToggleActive(will.id)}
                      className="flex-1 py-3 text-sm text-[#2E4E7E] font-medium"
                    >
                      设为生效遗嘱
                    </button>
                  )}
                  {(!will.blockchainStatus || will.blockchainStatus === 'none') && (
                    <button
                      onClick={() => handleWillBlockchain(will.id)}
                      className={`flex-1 py-3 text-sm text-blue-600 font-medium ${!will.isActive ? 'border-l border-gray-100' : ''}`}
                    >
                      ⛓ 区块链存证
                    </button>
                  )}
                  {will.blockchainStatus === 'pending' && (
                    <div className="flex-1 py-3 text-sm text-yellow-500 text-center">上链中…</div>
                  )}
                  {will.blockchainStatus === 'verified' && (
                    <div className="flex-1 py-3 text-sm text-blue-500 text-center">✓ 已上链存证</div>
                  )}
                </div>
              </>
            )}
          </div>
        ))}

        {/* 新增按钮 */}
        {!willFormOpen && (
          <button
            onClick={openWillAdd}
            className="w-full py-4 border-2 border-dashed border-[#2E4E7E] text-[#2E4E7E] rounded-2xl font-medium flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加新遗嘱
          </button>
        )}

        <div className="bg-yellow-50 rounded-2xl p-4 border border-yellow-200">
          <h4 className="font-medium text-yellow-800 mb-1">⚠️ 重要提示</h4>
          <p className="text-sm text-yellow-700">遗嘱需经公证才具法律效力，建议咨询专业律师。</p>
        </div>
      </div>
    </div>
  )

  // ========== 紧急联系人页面 ==========
  const renderContactsPage = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => { setContactFormOpen(false); setCurrentPage('planning') }} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-medium">紧急联系人</h1>
          </div>
          <span className="text-white/60 text-sm">{emergencyContacts.length} 人</span>
        </div>
      </div>

      <div className="p-5 space-y-3">
        <p className="text-xs text-gray-400">系统将按通知顺序联系紧急联系人，可上移调整顺序</p>

        {/* 新增/编辑表单 */}
        {contactFormOpen && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-green-400">
            <h3 className="font-medium text-gray-800 mb-4">{contactEditingId ? '编辑联系人' : '新增联系人'}</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">姓名 *</label>
                  <input
                    value={contactForm.name}
                    onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="联系人姓名"
                    className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">关系</label>
                  <input
                    value={contactForm.relationship}
                    onChange={e => setContactForm(f => ({ ...f, relationship: e.target.value }))}
                    placeholder="配偶/子女/父母…"
                    className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">手机号 *</label>
                <input
                  value={contactForm.phone}
                  onChange={e => setContactForm(f => ({ ...f, phone: e.target.value }))}
                  placeholder="11位手机号"
                  type="tel"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">邮箱（选填）</label>
                <input
                  value={contactForm.email}
                  onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="email@example.com"
                  type="email"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                />
              </div>
              <button
                onClick={() => setContactForm(f => ({ ...f, isPrimary: !f.isPrimary }))}
                className={`w-full py-3 rounded-xl text-sm font-medium border-2 transition-all ${
                  contactForm.isPrimary ? 'border-red-400 bg-red-50 text-red-600' : 'border-gray-200 text-gray-500'
                }`}
              >
                {contactForm.isPrimary ? '✓ 已设为主要联系人' : '设为主要联系人'}
              </button>
              <div className="flex gap-3">
                <button
                  onClick={() => { setContactFormOpen(false); setContactEditingId(null) }}
                  className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium"
                >
                  取消
                </button>
                <button
                  onClick={handleContactSave}
                  disabled={!contactForm.name.trim() || !contactForm.phone.trim()}
                  className="flex-1 py-3 bg-green-500 text-white rounded-xl text-sm font-medium disabled:opacity-40"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 联系人列表 */}
        {emergencyContacts.map((contact, index) => (
          <div key={contact.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {contactDeleteId === contact.id ? (
              <div className="p-4">
                <p className="text-gray-700 text-sm text-center mb-3">确认删除联系人「{contact.name}」？</p>
                <div className="flex gap-3">
                  <button onClick={() => setContactDeleteId(null)} className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm">取消</button>
                  <button onClick={() => handleContactDelete(contact.id)} className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium">确认删除</button>
                </div>
              </div>
            ) : (
              <div className="p-4">
                <div className="flex items-start gap-3">
                  {/* 序号/主要标识 */}
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold flex-shrink-0 ${
                    contact.isPrimary ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {contact.isPrimary ? '主' : index + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-gray-800">{contact.name}</span>
                      {contact.isPrimary && (
                        <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">主要联系人</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5">{contact.relationship}</p>
                    <p className="text-sm text-gray-600 mt-1">📱 {contact.phone}</p>
                    {contact.email && <p className="text-xs text-gray-400 mt-0.5">✉️ {contact.email}</p>}
                  </div>

                  {/* 操作按钮 */}
                  <div className="flex flex-col gap-2 ml-1">
                    <button onClick={() => openContactEdit(contact)} className="text-[#2E4E7E]">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button onClick={() => setContactDeleteId(contact.id)} className="text-red-400">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 快捷操作行 */}
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-50">
                  {!contact.isPrimary && (
                    <button
                      onClick={() => handleContactSetPrimary(contact.id)}
                      className="flex-1 py-2 bg-red-50 text-red-500 rounded-xl text-xs font-medium"
                    >
                      设为主要
                    </button>
                  )}
                  {index > 0 && (
                    <button
                      onClick={() => handleContactMoveUp(contact.id)}
                      className="flex-1 py-2 bg-gray-100 text-gray-500 rounded-xl text-xs"
                    >
                      ↑ 上移顺序
                    </button>
                  )}
                  <button
                    onClick={() => openContactEdit(contact)}
                    className="flex-1 py-2 bg-[#2E4E7E]/10 text-[#2E4E7E] rounded-xl text-xs"
                  >
                    编辑
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* 新增按钮 */}
        {!contactFormOpen && (
          <button
            onClick={openContactAdd}
            className="w-full py-4 border-2 border-dashed border-green-400 text-green-600 rounded-2xl font-medium flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加紧急联系人
          </button>
        )}

        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
          <p className="text-sm text-blue-700">📋 建议至少设置 2-3 位联系人，并确保有一位直系亲属。</p>
        </div>
      </div>
    </div>
  )

  // ========== 医疗意愿页面 ==========
  const renderMedicalPage = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('planning')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-medium">医疗意愿</h1>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <p className="text-sm text-gray-500">当您无法表达意愿时，这些选择将作为您的医疗决策依据。</p>

        {/* 心肺复苏 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">❤️ 心肺复苏 (CPR)</h3>
          <div className="flex gap-2">
            {(['yes', 'no', 'unsure'] as const).map(option => (
              <button
                key={option}
                onClick={() => setMedicalWish({...medicalWish, cprWish: option})}
                className={`flex-1 py-2 rounded-xl text-sm transition-all ${
                  medicalWish.cprWish === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option === 'yes' ? '愿意' : option === 'no' ? '不愿意' : '不确定'}
              </button>
            ))}
          </div>
        </div>

        {/* 呼吸机 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">💨 呼吸机维持</h3>
          <div className="flex gap-2">
            {(['yes', 'no', 'unsure'] as const).map(option => (
              <button
                key={option}
                onClick={() => setMedicalWish({...medicalWish, ventilatorWish: option})}
                className={`flex-1 py-2 rounded-xl text-sm transition-all ${
                  medicalWish.ventilatorWish === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option === 'yes' ? '愿意' : option === 'no' ? '不愿意' : '不确定'}
              </button>
            ))}
          </div>
        </div>

        {/* 鼻饲 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">🍼 鼻饲管喂食</h3>
          <div className="flex gap-2">
            {(['yes', 'no', 'unsure'] as const).map(option => (
              <button
                key={option}
                onClick={() => setMedicalWish({...medicalWish, tubeFeedingWish: option})}
                className={`flex-1 py-2 rounded-xl text-sm transition-all ${
                  medicalWish.tubeFeedingWish === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option === 'yes' ? '愿意' : option === 'no' ? '不愿意' : '不确定'}
              </button>
            ))}
          </div>
        </div>

        {/* 透析 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">🩸 透析治疗</h3>
          <div className="flex gap-2">
            {(['yes', 'no', 'unsure'] as const).map(option => (
              <button
                key={option}
                onClick={() => setMedicalWish({...medicalWish, dialysisWish: option})}
                className={`flex-1 py-2 rounded-xl text-sm transition-all ${
                  medicalWish.dialysisWish === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option === 'yes' ? '愿意' : option === 'no' ? '不愿意' : '不确定'}
              </button>
            ))}
          </div>
        </div>

        {/* 器官捐赠 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">💚 器官捐赠</h3>
          <div className="flex gap-2">
            {(['yes', 'no', 'unsure'] as const).map(option => (
              <button
                key={option}
                onClick={() => setMedicalWish({...medicalWish, organDonor: option})}
                className={`flex-1 py-2 rounded-xl text-sm transition-all ${
                  medicalWish.organDonor === option 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option === 'yes' ? '愿意' : option === 'no' ? '不愿意' : '不确定'}
              </button>
            ))}
          </div>
        </div>

        {/* 镇痛管理 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">💊 镇痛管理</h3>
          <div className="flex gap-2">
            {(['comfort', 'extend', 'unsure'] as const).map(option => (
              <button
                key={option}
                onClick={() => setMedicalWish({...medicalWish, painManagement: option})}
                className={`flex-1 py-2 rounded-xl text-sm transition-all ${
                  medicalWish.painManagement === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option === 'comfort' ? '舒适优先' : option === 'extend' ? '延长生命' : '不确定'}
              </button>
            ))}
          </div>
        </div>

        {/* 附加说明 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">📝 附加说明</h3>
          <textarea
            value={medicalWish.additionalNotes}
            onChange={(e) => setMedicalWish({...medicalWish, additionalNotes: e.target.value})}
            placeholder="请输入您对医疗决策的其他说明..."
            className="w-full h-24 p-3 bg-gray-50 rounded-xl text-sm resize-none"
          />
        </div>

        <button
          onClick={handleMedicalSave}
          className={`w-full py-4 rounded-2xl font-medium flex items-center justify-center gap-2 transition-all ${
            medicalSaved ? 'bg-green-500 text-white' : 'bg-[#2E4E7E] text-white'
          }`}
        >
          {medicalSaved ? <><Check className="w-5 h-5" />已保存</> : <><Save className="w-5 h-5" />保存医疗意愿</>}
        </button>
      </div>
    </div>
  )

  // ========== 丧葬偏好页面 ==========
  const renderFuneralPage = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('planning')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-medium">丧葬偏好</h1>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* 遗体处理方式 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">处理方式</h3>
          <div className="grid grid-cols-3 gap-2">
            {['火化', '土葬', '生态葬'].map(option => (
              <button
                key={option}
                onClick={() => setFuneralPref({...funeralPref, bodyDisposal: option})}
                className={`py-2 rounded-xl text-sm transition-all ${
                  funeralPref.bodyDisposal === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* 仪式类型 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">仪式类型</h3>
          <div className="grid grid-cols-2 gap-2">
            {['告别仪式', '追思会', '宗教仪式', '一切从简'].map(option => (
              <button
                key={option}
                onClick={() => setFuneralPref({...funeralPref, ceremonyType: option})}
                className={`py-2 rounded-xl text-sm transition-all ${
                  funeralPref.ceremonyType === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* 宗教类型 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">宗教信仰</h3>
          <div className="grid grid-cols-4 gap-2">
            {['佛教', '道教', '基督教', '无'].map(option => (
              <button
                key={option}
                onClick={() => setFuneralPref({...funeralPref, religionType: option})}
                className={`py-2 rounded-xl text-sm transition-all ${
                  funeralPref.religionType === option 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* 下葬地点 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">安葬地点</h3>
          <input
            type="text"
            value={funeralPref.burialLocation}
            onChange={(e) => setFuneralPref({...funeralPref, burialLocation: e.target.value})}
            placeholder="请输入您希望安葬的地点"
            className="w-full p-3 bg-gray-50 rounded-xl text-sm"
          />
        </div>

        {/* 棺木类型 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">棺木选择</h3>
          <div className="grid grid-cols-3 gap-2">
            {['实木', '简易', '环保'].map(option => (
              <button
                key={option}
                onClick={() => setFuneralPref({...funeralPref, coffinType: option})}
                className={`py-2 rounded-xl text-sm transition-all ${
                  funeralPref.coffinType === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* 音乐偏好 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-gray-800">音乐偏好</h3>
            <button
              onClick={handleFuneralMusicAI}
              disabled={funeralMusicGenerating}
              className="flex items-center gap-1.5 bg-[#2E4E7E]/10 text-[#2E4E7E] text-xs px-3 py-1.5 rounded-full active:scale-95 transition-transform disabled:opacity-50"
            >
              {funeralMusicGenerating ? '生成中…' : '✨ AI推荐曲目'}
            </button>
          </div>
          <input
            type="text"
            value={funeralPref.musicPreferences}
            onChange={(e) => setFuneralPref({...funeralPref, musicPreferences: e.target.value})}
            placeholder="请输入您希望播放的音乐"
            className="w-full p-3 bg-gray-50 rounded-xl text-sm"
          />
          {funeralMusicSuggestions.length > 0 && (
            <div className="mt-3 space-y-2">
              <p className="text-xs text-gray-400">AI 推荐 · 点击采用</p>
              {funeralMusicSuggestions.map((song, i) => (
                <button
                  key={i}
                  onClick={() => setFuneralPref({...funeralPref, musicPreferences: song})}
                  className="w-full text-left p-3 bg-blue-50 border border-blue-100 rounded-xl text-sm text-[#2E4E7E] active:bg-blue-100"
                >
                  🎵 {song}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 花束偏好 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">花束选择</h3>
          <input
            type="text"
            value={funeralPref.flowerPreferences}
            onChange={(e) => setFuneralPref({...funeralPref, flowerPreferences: e.target.value})}
            placeholder="请输入您希望使用的花束"
            className="w-full p-3 bg-gray-50 rounded-xl text-sm"
          />
        </div>

        {/* 讣告文本 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">讣告内容</h3>
          <textarea
            value={funeralPref.obituaryText}
            onChange={(e) => setFuneralPref({...funeralPref, obituaryText: e.target.value})}
            placeholder="请输入您希望在讣告中显示的内容..."
            className="w-full h-24 p-3 bg-gray-50 rounded-xl text-sm resize-none"
          />
        </div>

        {/* 预算范围 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">预算范围</h3>
          <div className="grid grid-cols-3 gap-2">
            {['3万以下', '3-5万', '5-10万', '10-20万', '20万以上', '不限'].map(option => (
              <button
                key={option}
                onClick={() => setFuneralPref({...funeralPref, budgetRange: option})}
                className={`py-2 rounded-xl text-sm transition-all ${
                  funeralPref.budgetRange === option 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* 特殊说明 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">特殊说明</h3>
          <textarea
            value={funeralPref.specialInstructions}
            onChange={(e) => setFuneralPref({...funeralPref, specialInstructions: e.target.value})}
            placeholder="请输入任何其他特殊要求或说明..."
            className="w-full h-24 p-3 bg-gray-50 rounded-xl text-sm resize-none"
          />
        </div>

        <button
          onClick={handleFuneralSave}
          className={`w-full py-4 rounded-2xl font-medium flex items-center justify-center gap-2 transition-all ${
            funeralSaved ? 'bg-green-500 text-white' : 'bg-purple-500 text-white'
          }`}
        >
          {funeralSaved ? <><Check className="w-5 h-5" />已保存</> : <><Save className="w-5 h-5" />保存丧葬偏好</>}
        </button>
      </div>
    </div>
  )

  // ========== 首页 ==========
  const renderHomePage = () => (
    <div className="pb-20">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pb-4 pt-12 px-5 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">死了么</h1>
              <p className="text-white/70 text-xs">让告别成为生命的另一种开始</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
              <Search className="w-4 h-4 text-white" />
            </button>
            <button onClick={() => setCurrentPage('notifications')} className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center relative">
              <Bell className="w-4 h-4 text-white" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">3</span>
            </button>
          </div>
        </div>

        <div
          onClick={() => setCurrentPage('device')}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 cursor-pointer active:scale-98 transition-transform"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-white/90 text-sm font-medium">智能监护</span>
            <span className="text-green-400 text-xs flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              设备已连接
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">72</div>
                <div className="text-white/60 text-xs">心率</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">98%</div>
                <div className="text-white/60 text-xs">血氧</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">正常</div>
                <div className="text-white/60 text-xs">状态</div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Smartphone className="w-4 h-4 text-white/60" />
              <span className="text-white/50 text-xs">点击管理</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 -mt-6 relative z-10">
        <div 
          className={`bg-gradient-to-br from-[#9C2B2B] to-[#7A2020] rounded-full h-16 flex items-center justify-center relative overflow-hidden ${isLongPressing ? 'scale-95' : ''}`}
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
          <span className="text-white font-medium text-sm relative z-10">
            {isLongPressing ? `${Math.round(longPressProgress)}%` : '长按启动身后事'}
          </span>
        </div>
      </div>

      <div className="px-5 mt-6">
        <div className="grid grid-cols-3 gap-3">
          {serviceGrid.map(renderServiceCard)}
        </div>
      </div>

      <div className="px-5 mt-6">
        <div 
          className="bg-white rounded-2xl overflow-hidden shadow-sm"
          onClick={() => setExpandedSection(expandedSection === 'checklist' ? null : 'checklist')}
        >
          <div className="p-4 flex items-center justify-between bg-gradient-to-r from-[#2E4E7E] to-[#3D6A9E]">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-white" />
              <span className="text-white font-medium">生前清单</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white/80 text-sm">{checklistItems.filter(i => i.isCompleted).length}/{checklistItems.length}</span>
              {expandedSection === 'checklist' ? 
                <ChevronDown className="w-4 h-4 text-white" /> : 
                <ChevronRight className="w-4 h-4 text-white" />
              }
            </div>
          </div>
          
          {expandedSection === 'checklist' && (
            <div className="p-3 space-y-2">
              {checklistItems.map(item => (
                <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${item.isCompleted ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
                    {item.isCompleted && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <div className="flex-1">
                    <div className={`text-sm ${item.isCompleted ? 'text-gray-400 line-through' : 'text-gray-800'}`}>{item.title}</div>
                    <div className="text-xs text-gray-400">{item.dueDate}</div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    item.priority === 'high' ? 'bg-red-100 text-red-600' :
                    item.priority === 'normal' ? 'bg-blue-100 text-blue-600' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {item.priority === 'high' ? '紧急' : item.priority === 'normal' ? '普通' : '延期'}
                  </span>
                </div>
              ))}
              <button 
                onClick={(e) => { e.stopPropagation(); setCurrentPage('checklist'); }}
                className="w-full py-3 text-[#2E4E7E] text-sm font-medium"
              >
                查看全部清单
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="px-5 mt-6 pb-6">
        <div className="grid grid-cols-2 gap-3">
          <div 
            onClick={() => { setPrevPage(currentPage); setCurrentPage('legacy') }}
            className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-4 text-white"
          >
            <Image className="w-6 h-6 mb-2" />
            <div className="font-medium">数字遗产</div>
            <div className="text-xs text-white/80 mt-1">管理您的数字资产</div>
          </div>
          <div 
            onClick={() => setCurrentPage('memorial')}
            className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-4 text-white"
          >
            <Heart className="w-6 h-6 mb-2" />
            <div className="font-medium">纪念馆</div>
            <div className="text-xs text-white/80 mt-1">创建永恒纪念空间</div>
          </div>
        </div>
      </div>
    </div>
  )

  // ========== 服务定制页面 ==========
  const renderServiceCustomPage = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('home')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-medium">定制您的告别仪式</h1>
        </div>
      </div>

      <div className="p-5">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-4">遗体处理方式</h3>
          <div className="flex gap-3">
            {['火化', '土葬', '生态葬'].map(item => (
              <button
                key={item}
                onClick={() => setSelectedDisposal(item)}
                className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                  selectedDisposal === item 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-5 pt-0">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-4">增值服务</h3>
          <div className="space-y-3">
            <div
              onClick={() => { setArOriginTab(activeTab); setActiveTab('soul'); setCurrentPage('soul'); setArPurpose('select'); setShowARView(true); }}
              className="flex items-center justify-between p-4 rounded-xl border-2 border-gray-100 active:scale-95 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#2E4E7E]" />
                <div>
                  <div className="text-sm font-medium">AR选墓</div>
                  <div className="text-xs text-gray-400">扫描实景叠加虚拟墓碑，沉浸选墓</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
            <div
              onClick={() => toggleService('music')}
              className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                additionalServices.includes('music') ? 'border-[#2E4E7E] bg-blue-50' : 'border-gray-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Music className="w-5 h-5 text-[#2E4E7E]" />
                <div>
                  <div className="text-sm font-medium">哀乐选择</div>
                  <div className="text-xs text-gray-400">传统哀乐 / 定制音乐</div>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                additionalServices.includes('music') ? 'bg-[#2E4E7E] border-[#2E4E7E]' : 'border-gray-300'
              }`}>
                {additionalServices.includes('music') && <Check className="w-3 h-3 text-white" />}
              </div>
            </div>

            <div 
              onClick={() => toggleService('ritual')}
              className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                additionalServices.includes('ritual') ? 'border-[#2E4E7E] bg-blue-50' : 'border-gray-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-[#2E4E7E]" />
                <div>
                  <div className="text-sm font-medium">法事类型</div>
                  <div className="text-xs text-gray-400">佛教 / 道教 / 基督教</div>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                additionalServices.includes('ritual') ? 'bg-[#2E4E7E] border-[#2E4E7E]' : 'border-gray-300'
              }`}>
                {additionalServices.includes('ritual') && <Check className="w-3 h-3 text-white" />}
              </div>
            </div>

            <div 
              onClick={() => toggleService('scene')}
              className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                additionalServices.includes('scene') ? 'border-[#2E4E7E] bg-blue-50' : 'border-gray-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Image className="w-5 h-5 text-[#2E4E7E]" />
                <div>
                  <div className="text-sm font-medium">场景布置</div>
                  <div className="text-xs text-gray-400">3D预览 / 个性化定制</div>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                additionalServices.includes('scene') ? 'bg-[#2E4E7E] border-[#2E4E7E]' : 'border-gray-300'
              }`}>
                {additionalServices.includes('scene') && <Check className="w-3 h-3 text-white" />}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100">
        {/* 升天宝分期付款 */}
        <div className="px-5 pt-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-[#C9A962]">✨ 升天宝·分期付款</span>
            <span className="text-[10px] text-gray-400">最高 12 期免息</span>
          </div>
          <div className="flex gap-2">
            {([null, 3, 6, 12] as const).map(plan => (
              <button
                key={String(plan)}
                onClick={() => setInstallmentPlan(plan)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  installmentPlan === plan
                    ? 'bg-[#C9A962] border-[#C9A962] text-white'
                    : 'bg-gray-50 border-gray-200 text-gray-600'
                }`}
              >
                {plan === null ? '一次付清' : `${plan}期免息`}
              </button>
            ))}
          </div>
          {installmentPlan && (
            <p className="text-[10px] text-gray-400 mt-1">
              每期约 ¥{Math.round(9800 / installmentPlan).toLocaleString()} · 到期自动扣款
            </p>
          )}
        </div>
        <div className="p-5 pt-3">
          <button className="w-full py-4 bg-[#2E4E7E] text-white rounded-2xl font-medium">
            生成预算与协议
          </button>
        </div>
      </div>
    </div>
  )

  // ========== AR选墓处理 ==========
  const handleArStartScan = () => {
    setArScanning(true)
    setArScanDone(false)
    setArSelectedPlotId(null)
    setTimeout(() => {
      setArScanning(false)
      setArScanDone(true)
    }, 2200)
  }
  const handleArExit = () => {
    setShowARView(false)
    setActiveTab(arOriginTab)
    setCurrentPage(arOriginTab as PageType)
    setArScanDone(false)
    setArScanning(false)
    setArSelectedPlotId(null)
    setArViewMode('ar')
    setArActionMode('none')
    setArBookingDate('')
    setArBookingTime('')
    setArSweepMemorialId(null)
    setArSweepActions({ incense: 0, flower: 0, bow: 0 })
    setArSweepShowMsg(false)
    setArSweepFeedback('')
    setArSweepStage('ar-scan')
    setArSweepScanning(false)
    setArSweepOfferings([])
    setArSweepAiPrayer('')
    setArSweepAiPrayerLoading(false)
    setArSweepFamilyShared(false)
  }
  const handleArSweepAction = (type: 'incense' | 'flower' | 'bow') => {
    setArSweepActions(prev => ({ ...prev, [type]: prev[type] + 1 }))
    const msgs: Record<string, string> = { incense: '🕯️ 已上香', flower: '💐 已献花', bow: '🙏 已鞠躬' }
    setArSweepFeedback(msgs[type])
    setTimeout(() => setArSweepFeedback(''), 1500)
  }
  const handleArSweepAiPrayer = () => {
    const m = memorials.find(x => x.id === arSweepMemorialId)
    if (!m) return
    setArSweepAiPrayerLoading(true)
    setArSweepAiPrayer('')
    setTimeout(() => {
      const prayers = [
        `${m.name}，春风送暖，思念如故。愿您在天之灵得以安息，护佑家人平安幸福，岁岁安康。`,
        `${m.name}，您的音容笑貌始终萦绕心间。今日我们来看您，愿您在彼岸世界无忧无虑，一切安好。`,
        `${m.name}，虽已天人永隔，但您永远活在我们心中。清风明月寄相思，愿您魂归自在，福在天堂。`,
      ]
      setArSweepAiPrayer(prayers[Math.floor(Math.random() * prayers.length)])
      setArSweepAiPrayerLoading(false)
    }, 1800)
  }
  const getBookingDates = () => {
    const result = []
    const weekdays = ['日', '一', '二', '三', '四', '五', '六']
    for (let i = 1; i <= 5; i++) {
      const d = new Date()
      d.setDate(d.getDate() + i)
      result.push({
        value: `${d.getMonth() + 1}月${d.getDate()}日`,
        label: `${d.getMonth() + 1}/${d.getDate()}`,
        weekday: `周${weekdays[d.getDay()]}`,
      })
    }
    return result
  }
  const handleToggleFavoritePlot = (id: string) => {
    setFavoritePlotIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }
  const PLOT_TYPE_META = {
    normal: { label: '传统墓', color: 'text-blue-600 bg-blue-50', markerColor: '#3B82F6', emoji: '🪦' },
    eco:    { label: '生态葬', color: 'text-green-600 bg-green-50', markerColor: '#22C55E', emoji: '🌿' },
    art:    { label: '艺术墓', color: 'text-purple-600 bg-purple-50', markerColor: '#A855F7', emoji: '🎨' },
    sea:    { label: '海葬',   color: 'text-cyan-600 bg-cyan-50',   markerColor: '#06B6D4', emoji: '🌊' },
  }

  // ========== 灵魂世界页面 ==========
  const renderSoulPage = () => (
    <div className="bg-gradient-to-b from-gray-900 to-gray-800 min-h-screen pb-20">
      {showARView ? (
        <div className="fixed inset-0 z-50 bg-black flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 pt-12 pb-3 bg-black/80 backdrop-blur-sm flex-shrink-0">
            <button
              onClick={arPurpose === 'sweep' && arSweepMemorialId
                ? () => { setArSweepMemorialId(null); setArSweepStage('ar-scan'); setArSweepScanning(false); setArSweepOfferings([]); setArSweepAiPrayer('') }
                : handleArExit}
              className="text-white flex items-center gap-1"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
              <span className="text-sm">{arPurpose === 'sweep' && arSweepMemorialId ? '返回' : '退出'}</span>
            </button>
            <h1 className="text-white font-medium">
              {arPurpose === 'sweep'
                ? (arSweepMemorialId ? 'AR扫墓' : '选择纪念馆')
                : (arViewMode === 'ar' ? 'AR选墓' : '墓地列表')}
            </h1>
            {arPurpose === 'select' ? (
              <button
                onClick={() => { setArViewMode(arViewMode === 'ar' ? 'list' : 'ar'); setArSelectedPlotId(null) }}
                className="text-[#C9A962] text-sm"
              >
                {arViewMode === 'ar' ? '列表模式' : 'AR模式'}
              </button>
            ) : <div className="w-16" />}
          </div>

          {arPurpose === 'sweep' ? (
            /* ===== AR扫墓 ===== */
            arSweepMemorialId ? (() => {
              const m = memorials.find(x => x.id === arSweepMemorialId)
              if (!m) return null
              const totalActions = arSweepActions.incense + arSweepActions.flower + arSweepActions.bow
              return (
                <div className="flex-1 relative overflow-hidden">
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
                    style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(201,169,98,0.04) 3px, rgba(201,169,98,0.04) 4px)' }}
                  />
                  {/* Deceased info */}
                  <div className="absolute top-3 left-3 right-3 z-10">
                    <div className="bg-black/60 backdrop-blur-sm rounded-2xl p-3 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl flex-shrink-0">{m.avatar}</div>
                      <div className="flex-1">
                        <div className="text-white font-medium">{m.name}</div>
                        <div className="text-white/50 text-xs">{m.birthDate} — {m.deathDate}</div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-[#C9A962] text-sm">❤️ {m.visits + totalActions}</div>
                        <div className="text-white/30 text-xs">祭扫次数</div>
                      </div>
                    </div>
                  </div>
                  {/* Tombstone visual */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-8xl mb-3" style={{ filter: 'drop-shadow(0 0 24px rgba(201,169,98,0.5))' }}>🪦</div>
                    <div className="text-[#C9A962]/80 font-medium text-lg">{m.name}</div>
                    <div className="text-white/30 text-sm mt-1">{m.birthDate} — {m.deathDate}</div>
                    {arSweepFeedback ? (
                      <div className="mt-4 px-4 py-2 bg-white/10 rounded-full text-white font-medium">{arSweepFeedback}</div>
                    ) : totalActions > 0 ? (
                      <div className="mt-4 flex gap-3">
                        {arSweepActions.incense > 0 && <span className="text-white/50 text-sm">🕯️ ×{arSweepActions.incense}</span>}
                        {arSweepActions.flower > 0 && <span className="text-white/50 text-sm">💐 ×{arSweepActions.flower}</span>}
                        {arSweepActions.bow > 0 && <span className="text-white/50 text-sm">🙏 ×{arSweepActions.bow}</span>}
                      </div>
                    ) : <p className="text-white/30 text-sm mt-4">点击下方按钮进行祭扫</p>}
                  </div>
                  {/* Message input */}
                  {arSweepShowMsg && (
                    <div className="absolute bottom-24 left-4 right-4 z-10">
                      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 flex gap-2 items-center">
                        <input
                          value={arSweepMessage}
                          onChange={e => setArSweepMessage(e.target.value)}
                          placeholder="写下您想说的话..."
                          className="flex-1 bg-transparent text-white text-sm placeholder-white/40 outline-none"
                        />
                        <button
                          onClick={() => {
                            setArSweepShowMsg(false)
                            setArSweepMessage('')
                            setArSweepFeedback('✉️ 留言已送达')
                            setTimeout(() => setArSweepFeedback(''), 2000)
                          }}
                          className="text-[#C9A962] text-sm font-medium flex-shrink-0"
                        >发送</button>
                      </div>
                    </div>
                  )}
                  {/* Action bar */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-around bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                    <button onClick={() => handleArSweepAction('incense')} className="flex flex-col items-center gap-1">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl">🕯️</div>
                      <span className="text-xs text-white">上香</span>
                    </button>
                    <button onClick={() => handleArSweepAction('flower')} className="flex flex-col items-center gap-1">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl">💐</div>
                      <span className="text-xs text-white">献花</span>
                    </button>
                    <button onClick={() => handleArSweepAction('bow')} className="flex flex-col items-center gap-1">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl">🙏</div>
                      <span className="text-xs text-white">鞠躬</span>
                    </button>
                    <button onClick={() => setArSweepShowMsg(v => !v)} className="flex flex-col items-center gap-1">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${arSweepShowMsg ? 'bg-[#C9A962]/30' : 'bg-white/20'}`}>✉️</div>
                      <span className="text-xs text-white">留言</span>
                    </button>
                  </div>
                </div>
              )
            })() : (
              /* Memorial picker */
              <div className="flex-1 overflow-y-auto bg-gray-900 px-4 py-4">
                <p className="text-white/60 text-sm mb-4">选择要扫墓的纪念馆</p>
                {memorials.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="text-4xl mb-3">🪦</div>
                    <p className="text-white/40 text-sm">暂无纪念馆，请先添加</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {memorials.map(m => (
                      <div
                        key={m.id}
                        onClick={() => { setArSweepMemorialId(m.id); setArSweepActions({ incense: 0, flower: 0, bow: 0 }) }}
                        className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4 cursor-pointer active:scale-95 transition-transform border border-white/5"
                      >
                        <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl flex-shrink-0">{m.avatar}</div>
                        <div className="flex-1">
                          <div className="text-white font-medium">{m.name}</div>
                          <div className="text-white/50 text-xs mt-0.5">{m.birthDate} — {m.deathDate}</div>
                          <div className="text-[#C9A962]/70 text-xs mt-1">❤️ {m.visits} 次祭扫</div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-white/30 flex-shrink-0" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          ) : (
            /* ===== AR选墓 ===== */
            <>
              {arViewMode === 'ar' ? (
            /* AR Camera View */
            <div className="flex-1 relative overflow-hidden">
              {/* Simulated camera with scan-line texture */}
              <div
                className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
                style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,255,100,0.03) 3px, rgba(0,255,100,0.03) 4px)' }}
              />
              {/* Crosshair corners */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-green-400/50 pointer-events-none" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-green-400/50 pointer-events-none" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-green-400/50 pointer-events-none" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-green-400/50 pointer-events-none" />

              {/* Initial state */}
              {!arScanDone && !arScanning && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-28 h-28 rounded-full border-2 border-dashed border-[#C9A962]/60 flex items-center justify-center mb-6">
                    <MapPin className="w-12 h-12 text-[#C9A962]" />
                  </div>
                  <p className="text-white font-semibold text-xl mb-2">AR墓地选位</p>
                  <p className="text-white/50 text-sm mb-8 text-center px-8">将手机朝向周围，扫描附近可用墓地</p>
                  <button onClick={handleArStartScan} className="px-10 py-3 bg-[#C9A962] text-white rounded-full font-medium text-base">
                    开始扫描
                  </button>
                </div>
              )}

              {/* Scanning animation */}
              {arScanning && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-48 h-48 relative mb-6">
                    <div className="absolute inset-0 rounded-full border-2 border-green-400/20" />
                    <div className="absolute inset-4 rounded-full border-2 border-green-400/15" />
                    <div className="absolute inset-0 rounded-full border-t-2 border-green-400"
                      style={{ animation: 'spin 1s linear infinite' }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Search className="w-12 h-12 text-green-400" />
                    </div>
                  </div>
                  <p className="text-green-400 font-medium text-lg">正在扫描周边墓地...</p>
                  <p className="text-white/40 text-sm mt-2">已发现 {cemeteryPlots.filter(p => p.available).length} 处候选位置</p>
                </div>
              )}

              {/* Markers after scan */}
              {arScanDone && (
                <>
                  <div className="absolute top-3 left-3 right-3 z-10">
                    <div className="bg-black/60 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
                      <span className="text-green-400 text-xs">已识别 {cemeteryPlots.filter(p => p.available).length} 处墓地</span>
                      <span className="text-white/40 text-xs ml-auto">点击标记查看详情</span>
                    </div>
                  </div>
                  {cemeteryPlots.map(plot => {
                    const meta = PLOT_TYPE_META[plot.type]
                    const isSelected = arSelectedPlotId === plot.id
                    return (
                      <button
                        key={plot.id}
                        onClick={() => setArSelectedPlotId(isSelected ? null : plot.id)}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                        style={{ left: `${plot.position.x}%`, top: `${plot.position.y}%` }}
                      >
                        <div
                          className={`rounded-full flex items-center justify-center transition-all duration-200 ${isSelected ? 'w-11 h-11' : 'w-8 h-8'} ${!plot.available ? 'opacity-40' : ''}`}
                          style={{
                            backgroundColor: meta.markerColor,
                            boxShadow: isSelected ? `0 0 0 4px ${meta.markerColor}50` : 'none',
                          }}
                        >
                          <MapPin className={`text-white ${isSelected ? 'w-5 h-5' : 'w-4 h-4'}`} />
                        </div>
                        <div
                          className="mt-1 px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap"
                          style={{ backgroundColor: `${meta.markerColor}30`, color: meta.markerColor }}
                        >
                          {isSelected ? `¥${plot.price.toLocaleString()}` : plot.name.substring(0, 5)}
                        </div>
                        {!plot.available && (
                          <div className="text-gray-400 text-xs mt-0.5">已售</div>
                        )}
                      </button>
                    )
                  })}
                </>
              )}
            </div>
          ) : (
            /* List View */
            <div className="flex-1 overflow-y-auto bg-gray-50">
              <div className="flex gap-2 px-4 py-3 bg-white border-b border-gray-100 overflow-x-auto">
                {[
                  { key: 'all', label: '全部' },
                  { key: 'normal', label: '传统墓' },
                  { key: 'eco', label: '生态葬' },
                  { key: 'art', label: '艺术墓' },
                  { key: 'sea', label: '海葬' },
                ].map(f => (
                  <button
                    key={f.key}
                    onClick={() => setArPlotFilter(f.key)}
                    className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors flex-shrink-0 ${arPlotFilter === f.key ? 'bg-[#2E4E7E] text-white' : 'bg-gray-100 text-gray-600'}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="p-4 space-y-3 pb-48">
                {cemeteryPlots
                  .filter(p => arPlotFilter === 'all' || p.type === arPlotFilter)
                  .map(plot => {
                    const meta = PLOT_TYPE_META[plot.type]
                    const isSelected = arSelectedPlotId === plot.id
                    return (
                      <div
                        key={plot.id}
                        onClick={() => setArSelectedPlotId(isSelected ? null : plot.id)}
                        className={`bg-white rounded-2xl p-4 cursor-pointer transition-all ${isSelected ? 'ring-2 ring-[#2E4E7E]' : 'shadow-sm'} ${!plot.available ? 'opacity-60' : ''}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-medium text-gray-800">{plot.name}</h3>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${meta.color}`}>{meta.label}</span>
                            {!plot.available && <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-400">已售</span>}
                          </div>
                          <div className="text-right ml-3 flex-shrink-0">
                            <div className="text-[#C9A962] font-bold">¥{plot.price.toLocaleString()}</div>
                            <div className="text-gray-400 text-xs">起</div>
                          </div>
                        </div>
                        <p className="text-gray-400 text-xs mb-2">{plot.area} · {plot.orientation}</p>
                        <div className="flex gap-1 flex-wrap">
                          {plot.features.map((f, i) => (
                            <span key={i} className="text-xs px-2 py-0.5 bg-gray-50 text-gray-500 rounded">{f}</span>
                          ))}
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>
          )}

          {/* Plot Detail Drawer */}
          {(() => {
            if (!arSelectedPlotId) return null
            const plot = cemeteryPlots.find(p => p.id === arSelectedPlotId)
            if (!plot) return null
            const meta = PLOT_TYPE_META[plot.type]
            const isFav = favoritePlotIds.includes(plot.id)
            return (
              <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl px-5 pt-4 pb-8 z-10">
                <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-2xl">{meta.emoji}</div>
                    <div>
                      <h3 className="font-bold text-gray-800">{plot.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${meta.color}`}>{meta.label}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#C9A962] font-bold text-xl">¥{plot.price.toLocaleString()}</div>
                    <div className="text-gray-400 text-xs">参考价格</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <div className="text-gray-400 text-xs mb-0.5">面积</div>
                    <div className="font-medium text-gray-800 text-sm">{plot.area}</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <div className="text-gray-400 text-xs mb-0.5">朝向</div>
                    <div className="font-medium text-gray-800 text-sm">{plot.orientation}</div>
                  </div>
                </div>
                <div className="flex gap-1 flex-wrap mb-4">
                  {plot.features.map((f, i) => (
                    <span key={i} className="text-xs px-2 py-1 bg-[#2E4E7E]/10 text-[#2E4E7E] rounded-lg">{f}</span>
                  ))}
                </div>
                {plot.available ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleFavoritePlot(plot.id)}
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 ${isFav ? 'border-red-200 bg-red-50 text-red-500' : 'border-gray-200 text-gray-400'}`}
                    >
                      <Heart className="w-5 h-5" fill={isFav ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      onClick={() => { setArBookingDate(''); setArBookingTime(''); setArActionMode('booking') }}
                      className="flex-1 py-3 border border-[#2E4E7E] text-[#2E4E7E] rounded-xl text-sm font-medium"
                    >
                      预约参观
                    </button>
                    <button
                      onClick={() => setArActionMode('selecting')}
                      className="flex-1 py-3 bg-[#2E4E7E] text-white rounded-xl text-sm font-medium"
                    >
                      立即选定
                    </button>
                  </div>
                ) : (
                  <div className="py-3 bg-gray-100 text-gray-400 rounded-xl text-sm text-center">该墓位已售出</div>
                )}
              </div>
            )
          })()}

          {/* 预约参观弹窗 */}
          {arActionMode === 'booking' && (() => {
            const plot = cemeteryPlots.find(p => p.id === arSelectedPlotId)
            if (!plot) return null
            const meta = PLOT_TYPE_META[plot.type]
            const dates = getBookingDates()
            const times = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
            return (
              <div className="absolute inset-0 z-20 bg-black/60 flex items-end">
                <div className="w-full bg-white rounded-t-3xl px-5 pt-4 pb-8">
                  <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-gray-800 text-lg">预约参观</h2>
                    <button onClick={() => setArActionMode('none')} className="text-gray-400">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3 mb-4">
                    <span className="text-xl">{meta.emoji}</span>
                    <div>
                      <div className="font-medium text-gray-800 text-sm">{plot.name}</div>
                      <div className="text-gray-400 text-xs">{meta.label} · ¥{plot.price.toLocaleString()}</div>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm mb-2">选择参观日期</p>
                  <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
                    {dates.map(d => (
                      <button
                        key={d.value}
                        onClick={() => setArBookingDate(d.value)}
                        className={`flex flex-col items-center px-3 py-2 rounded-xl border flex-shrink-0 transition-colors ${arBookingDate === d.value ? 'bg-[#2E4E7E] border-[#2E4E7E] text-white' : 'border-gray-200 text-gray-600'}`}
                      >
                        <span className="text-xs">{d.weekday}</span>
                        <span className="font-medium text-sm">{d.label}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm mb-2">选择参观时间</p>
                  <div className="grid grid-cols-3 gap-2 mb-5">
                    {times.map(t => (
                      <button
                        key={t}
                        onClick={() => setArBookingTime(t)}
                        className={`py-2 rounded-xl border text-sm transition-colors ${arBookingTime === t ? 'bg-[#2E4E7E] border-[#2E4E7E] text-white' : 'border-gray-200 text-gray-600'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      if (arBookingDate && arBookingTime) {
                        setArDoneType('booking')
                        setArActionMode('done')
                      }
                    }}
                    className={`w-full py-3 rounded-xl text-white font-medium text-sm transition-colors ${arBookingDate && arBookingTime ? 'bg-[#2E4E7E]' : 'bg-gray-300'}`}
                  >
                    确认预约
                  </button>
                </div>
              </div>
            )
          })()}

          {/* 立即选定确认弹窗 */}
          {arActionMode === 'selecting' && (() => {
            const plot = cemeteryPlots.find(p => p.id === arSelectedPlotId)
            if (!plot) return null
            const meta = PLOT_TYPE_META[plot.type]
            return (
              <div className="absolute inset-0 z-20 bg-black/60 flex items-center justify-center px-5">
                <div className="w-full bg-white rounded-3xl px-5 pt-6 pb-6">
                  <div className="text-center mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-3xl mx-auto mb-3">{meta.emoji}</div>
                    <h2 className="font-bold text-gray-800 text-lg">确认选定</h2>
                    <p className="text-gray-400 text-sm mt-1">请确认您的选择</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4 mb-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">墓地名称</span>
                      <span className="text-gray-800 text-sm font-medium">{plot.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">墓地类型</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${meta.color}`}>{meta.label}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">参考价格</span>
                      <span className="text-[#C9A962] font-bold">¥{plot.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">面积 / 朝向</span>
                      <span className="text-gray-800 text-sm">{plot.area} · {plot.orientation}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-xs text-center mb-5">选定后将安排专属顾问与您联系，完成正式签约手续</p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setArActionMode('none')}
                      className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium"
                    >
                      取消
                    </button>
                    <button
                      onClick={() => { setArDoneType('selecting'); setArActionMode('done') }}
                      className="flex-1 py-3 bg-[#2E4E7E] text-white rounded-xl text-sm font-medium"
                    >
                      确认选定
                    </button>
                  </div>
                </div>
              </div>
            )
          })()}

          {/* 完成状态 */}
          {arActionMode === 'done' && (() => {
            const plot = cemeteryPlots.find(p => p.id === arSelectedPlotId)
            if (!plot) return null
            const isBooking = arDoneType === 'booking'
            return (
              <div className="absolute inset-0 z-20 bg-black/60 flex items-center justify-center px-5">
                <div className="w-full bg-white rounded-3xl px-5 pt-8 pb-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-500" />
                  </div>
                  <h2 className="font-bold text-gray-800 text-xl mb-2">
                    {isBooking ? '预约成功！' : '选定成功！'}
                  </h2>
                  <p className="text-gray-500 text-sm mb-1">{plot.name}</p>
                  {isBooking ? (
                    <p className="text-[#2E4E7E] font-medium text-sm mb-6">{arBookingDate} {arBookingTime}</p>
                  ) : (
                    <p className="text-gray-400 text-sm mb-6">专属顾问将在1个工作日内联系您</p>
                  )}
                  <button
                    onClick={() => { setArActionMode('none'); setArSelectedPlotId(null) }}
                    className="w-full py-3 bg-[#2E4E7E] text-white rounded-xl font-medium"
                  >
                    完成
                  </button>
                </div>
              </div>
            )
          })()}
            </>
          )}
        </div>
      ) : (
        <div className="pt-12 px-5 pb-4">
          <h1 className="text-white font-bold text-xl mb-1">灵魂世界</h1>
          <p className="text-white/50 text-sm">探索生命的另一种可能</p>
        </div>
      )}

      <div className="px-5">
        <h2 className="text-white/80 text-sm font-medium mb-3">灵魂社交</h2>
        <div className="grid grid-cols-2 gap-3">
          <div
            onClick={() => setCurrentPage('soul-match')}
            className="bg-gradient-to-br from-pink-500/30 to-purple-500/30 rounded-2xl p-4 border border-pink-500/20 cursor-pointer active:scale-95 transition-transform"
          >
            <Zap className="w-6 h-6 text-pink-400 mb-2" />
            <div className="text-white text-sm font-medium">灵魂匹配</div>
            <div className="text-white/50 text-xs mt-1">摇一摇连接相似人生</div>
          </div>
          <div
            onClick={() => setCurrentPage('vigil')}
            className="bg-gradient-to-br from-blue-500/30 to-cyan-500/30 rounded-2xl p-4 border border-blue-500/20 cursor-pointer active:scale-95 transition-transform"
          >
            <Tv className="w-6 h-6 text-blue-400 mb-2" />
            <div className="text-white text-sm font-medium">在线追思会</div>
            <div className="text-white/50 text-xs mt-1">直播缅怀，弹幕互动</div>
          </div>
          <div
            onClick={() => setCurrentPage('ar-graffiti')}
            className="bg-gradient-to-br from-violet-500/30 to-fuchsia-500/30 rounded-2xl p-4 border border-violet-500/20 cursor-pointer active:scale-95 transition-transform"
          >
            <Sparkles className="w-6 h-6 text-violet-400 mb-2" />
            <div className="text-white text-sm font-medium">AR涂鸦墓碑</div>
            <div className="text-white/50 text-xs mt-1">授权空域投射光影艺术</div>
          </div>
          <div
            onClick={() => setCurrentPage('reincarnation')}
            className="bg-gradient-to-br from-amber-500/30 to-orange-500/30 rounded-2xl p-4 border border-amber-500/20 cursor-pointer active:scale-95 transition-transform"
          >
            <GitBranch className="w-6 h-6 text-amber-400 mb-2" />
            <div className="text-white text-sm font-medium">转生模拟器</div>
            <div className="text-white/50 text-xs mt-1">AI预测你的下一世人生</div>
          </div>
        </div>

        <h2 className="text-white/80 text-sm font-medium mt-6 mb-3">灵魂游戏</h2>
        <div className="space-y-3 pb-6">
          <div
            onClick={() => setCurrentPage('eco-game')}
            className="bg-gradient-to-br from-green-600/30 to-emerald-500/30 rounded-2xl p-4 border border-green-500/20 cursor-pointer active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">🌱</span>
              <div>
                <div className="text-white text-sm font-medium">生态葬小游戏</div>
                <div className="text-white/50 text-xs mt-0.5">种树积分 · 兑换现实墓地维护服务</div>
              </div>
              <ChevronRight className="w-5 h-5 text-white/40 ml-auto" />
            </div>
          </div>
          <div
            onClick={() => setCurrentPage('life-countdown')}
            className="bg-gradient-to-br from-red-600/30 to-rose-500/30 rounded-2xl p-4 border border-red-500/20 cursor-pointer active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">⏳</span>
              <div>
                <div className="text-white text-sm font-medium">生命倒计时挑战</div>
                <div className="text-white/50 text-xs mt-0.5">完成人生任务延长寿命 · 积分兑墓地折扣</div>
              </div>
              <ChevronRight className="w-5 h-5 text-white/40 ml-auto" />
            </div>
          </div>
          <div
            onClick={() => setCurrentPage('life-script')}
            className="bg-gradient-to-br from-indigo-600/30 to-sky-500/30 rounded-2xl p-4 border border-indigo-500/20 cursor-pointer active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">📜</span>
              <div>
                <div className="text-white text-sm font-medium">人生剧本工坊</div>
                <div className="text-white/50 text-xs mt-0.5">创作第二人生 · AR地理坐标解密</div>
              </div>
              <ChevronRight className="w-5 h-5 text-white/40 ml-auto" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  // ========== 生命百科页面 ==========
  const renderEncyclopediaPage = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('home')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">丧葬百科</h1>
        </div>
        <p className="text-white/70 text-sm mt-2">了解生命文化，规划从容未来</p>
      </div>

      <div className="p-5 pt-0">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-4">文化指南</h3>
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: <MapPin className="w-5 h-5" />, title: '文化地图', page: 'culture-map' as PageType },
              { icon: <BookOpen className="w-5 h-5" />, title: '地域风俗', page: 'customs' as PageType },
              { icon: <Shield className="w-5 h-5" />, title: '政策解读', page: 'policy' as PageType },
              { icon: <Users className="w-5 h-5" />, title: '民俗专家', page: 'expert' as PageType },
            ].map((item, i) => (
              <div
                key={i}
                onClick={() => {
                  if (item.page === 'culture-map') { setCultureMapRegion(null); setCultureMapProvince(null) }
                  if (item.page) setCurrentPage(item.page)
                }}
                className={`flex flex-col items-center gap-2 ${item.page ? 'cursor-pointer active:scale-95 transition-transform' : ''}`}
              >
                <div className="w-12 h-12 bg-[#2E4E7E]/10 rounded-xl flex items-center justify-center text-[#2E4E7E]">
                  {item.icon}
                </div>
                <span className="text-xs text-gray-600">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 pt-0">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-4">生命驿站</h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: <Heart className="w-5 h-5" />, title: '心理援助', page: 'counsel' as PageType },
              { icon: <MapPin className="w-5 h-5" />, title: '周边服务', page: 'nearby' as PageType },
              { icon: <Smile className="w-5 h-5" />, title: '生命教育', page: 'life-edu' as PageType },
            ].map((item, i) => (
              <div
                key={i}
                onClick={() => item.page && setCurrentPage(item.page)}
                className={`flex flex-col items-center gap-2 ${item.page ? 'cursor-pointer active:scale-95 transition-transform' : ''}`}
              >
                <div className="w-12 h-12 bg-[#C9A962]/10 rounded-xl flex items-center justify-center text-[#C9A962]">
                  {item.icon}
                </div>
                <span className="text-xs text-gray-600">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 mt-5">
        <h3 className="font-medium text-gray-800 mb-3">热门推荐</h3>
        <div className="space-y-3">
          {[
            { title: '如何撰写一份有效的遗嘱', tag: '临终规划', views: '2.3k', content: '遗嘱是一个人对自己身后事的法律表达，是保护家人的最后礼物。\n\n一、遗嘱的法律形式\n\n根据《民法典》，遗嘱有五种法定形式：公证遗嘱、自书遗嘱、代书遗嘱、打印遗嘱、录音录像遗嘱。其中，公证遗嘱效力最高，自书遗嘱成本最低。\n\n二、撰写要点\n\n1. 明确列出所有财产：房产、存款、股票、保险、数字资产等；\n2. 指定每份财产的继承人及份额；\n3. 指定遗嘱执行人，负责实际执行；\n4. 注明日期和地点，亲笔签名。\n\n三、常见误区\n\n· 口头遗嘱除非在临终紧急情形，否则法律效力极弱；\n· 夫妻共同财产中，个人遗嘱只能处分自己的那一半；\n· 遗嘱未经公证不代表无效，但公证遗嘱最难被推翻。\n\n四、数字遗产补充\n\n建议在遗嘱附件中列明社交账号、加密货币钱包、云存储等数字资产的访问方式，并指定数字遗产执行人。' },
            { title: '各地丧葬习俗大盘点', tag: '文化指南', views: '1.8k', content: '中国幅员辽阔，各地丧葬习俗因地域、民族、宗教信仰不同而呈现出丰富多彩的面貌。\n\n【华北地区】\n北京、天津等地讲究"三七"与"五七"烧纸，丧期门口挂白布，出殡时有唢呐引路。近年火化已普及，但骨灰仍回乡安葬者甚多。\n\n【华南地区】\n潮汕地区保留精致的纸扎文化，纸扎品从豪宅、汽车到手机一应俱全；客家人重视"捡金"——数年后开棺将骨骸清洗装坛迁葬，视为对祖先的二次礼遇。\n\n【西南地区】\n四川道教氛围浓厚，"坐夜"守灵通宵达旦；云南部分少数民族有树葬、崖葬等特殊葬式。\n\n【藏区】\n天葬是藏传佛教的神圣仪式，将遗体献给神鹰，象征灵魂升天；地位崇高的活佛则行火葬，骨灰塑入佛塔供奉。\n\n随着城镇化加速，各地传统习俗正在与现代殡葬服务逐步融合。' },
            { title: '心理援助：面对失去挚爱', tag: '心理援助', views: '3.1k', content: '失去至亲是人生中最沉重的经历之一。哀伤是正常的，但在某些情况下需要专业支持。\n\n一、正常哀伤的表现\n\n哭泣、麻木、愤怒、内疚感、睡眠障碍、食欲下降——这些都是正常反应，通常在数周至数月内逐渐缓解。\n\n二、何时需要专业帮助\n\n· 哀伤持续超过6个月且无改善；\n· 出现伤害自己的念头；\n· 无法正常工作生活；\n· 用酒精或药物麻痹自己。\n\n三、自我照顾建议\n\n1. 允许自己悲伤，不要强迫"振作"；\n2. 维持基本生活规律（睡眠、饮食、运动）；\n3. 寻求家人或朋友的陪伴；\n4. 参加哀伤支持小组，与有类似经历的人交流；\n5. 必要时寻求心理咨询或药物辅助。\n\n四、关于孩子的哀伤\n\n孩子失去亲人的反应因年龄而异，不要回避或隐瞒，用简单诚实的语言解释死亡，维持日常规律给孩子安全感。' },
            { title: '数字遗产继承全攻略', tag: '数字遗产', views: '2.5k', content: '我们在数字世界积累了大量资产，这些"看不见的财富"同样需要传承规划。\n\n一、什么是数字遗产\n\n· 金融类：支付宝余额、理财账户、加密货币钱包；\n· 社交类：微信、微博、抖音账号及其粉丝资源；\n· 娱乐类：游戏账号、皮肤道具、会员权益；\n· 创作类：公众号、视频频道、版权内容；\n· 存储类：云盘、照片库、邮件归档。\n\n二、如何提前规划\n\n1. 建立数字资产清单，记录账号、密码提示、估值；\n2. 指定数字遗产执行人，最好是懂技术的家人或朋友；\n3. 在遗嘱中明确数字遗产的处置方式（继承、删除或捐赠）；\n4. 使用密码管理器，并将主密码安全托管。\n\n三、平台申请流程\n\n目前国内主流平台支持经公证的继承申请，需提供：死亡证明、亲属关系证明、公证书。处理周期约30-90个工作日。\n\n使用"死了么"APP的数字遗产功能，可一站式管理并提前授权执行人，大幅简化继承流程。' },
          ].map((article, i) => (
            <div
              key={i}
              onClick={() => { setSelectedArticle(article); setCurrentPage('article') }}
              className="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between cursor-pointer active:scale-98 transition-transform"
            >
              <div>
                <div className="text-sm font-medium text-gray-800">{article.title}</div>
                <div className="text-xs text-gray-400 mt-1">{article.tag} · {article.views} 阅读</div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // ========== 个人中心页面 ==========
  const renderProfilePage = () => {
    const planItems = [
      { label: '遗嘱', done: wills.length > 0 },
      { label: '紧急联系人', done: emergencyContacts.length > 0 },
      { label: '医疗意愿', done: medicalSaved },
      { label: '丧葬偏好', done: funeralSaved },
      { label: '数字遗产', done: legacyItems.length > 0 },
    ]
    const doneCount = planItems.filter(p => p.done).length
    const progress = Math.round((doneCount / planItems.length) * 100)

    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-10 px-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
              👤
            </div>
            <div className="flex-1">
              <h1 className="text-white font-bold text-lg">张建国</h1>
              <p className="text-white/70 text-sm">北京 · 佛教</p>
            </div>
            <div className="text-right space-y-1">
              <div>
                <div className="text-white/60 text-[10px]">规划完成度</div>
                <div className="text-white font-bold text-lg">{progress}%</div>
              </div>
              <button
                onClick={() => setCurrentPage('points')}
                className="flex items-center gap-1 bg-[#C9A962]/20 border border-[#C9A962]/40 rounded-full px-2 py-0.5"
              >
                <Award className="w-3 h-3 text-[#C9A962]" />
                <span className="text-[#C9A962] text-xs font-bold">{treePoints}</span>
                <span className="text-white/50 text-[10px]">积分</span>
              </button>
            </div>
          </div>
        </div>

        <div className="px-5 -mt-5">
          {/* 规划完成度进度卡 */}
          <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-700">临终规划进度</span>
              <span className="text-xs text-[#2E4E7E] font-medium">{doneCount}/{planItems.length} 已完成</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-3">
              <div
                className="h-full bg-gradient-to-r from-[#2E4E7E] to-[#C9A962] rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {planItems.map(p => (
                <span
                  key={p.label}
                  className={`text-xs px-2 py-1 rounded-full ${p.done ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}
                >
                  {p.done ? '✓ ' : ''}{p.label}
                </span>
              ))}
            </div>
          </div>

          {/* 我的服务 */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-4">
            <div className="px-4 pt-3 pb-1">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">我的服务</p>
            </div>
            <div
              onClick={() => setCurrentPage('orders')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">我的订单</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full">1 进行中</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div
              onClick={() => setCurrentPage('device')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">智能监护设备</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-green-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />已连接
                </span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div
              onClick={() => setCurrentPage('service-custom')}
              className="flex items-center justify-between p-4 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">身后事方案</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
          </div>

          {/* 规划管理 */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-4">
            <div className="px-4 pt-3 pb-1">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">规划管理</p>
            </div>
            <div
              onClick={() => setCurrentPage('checklist')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">生前清单</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">{checklistItems.filter(i => i.isCompleted).length}/{checklistItems.length}</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div
              onClick={() => setCurrentPage('planning')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">临终规划</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
            <div
              onClick={() => { setPrevPage(currentPage); setCurrentPage('legacy') }}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Image className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">数字遗产</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">{legacyItems.length} 项</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div
              onClick={() => setCurrentPage('memorial')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">纪念馆</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">{memorials.length} 个</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div
              onClick={() => setCurrentPage('family-tree')}
              className="flex items-center justify-between p-4 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <GitBranch className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">AI族谱</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
          </div>

          {/* 设置 */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-4">
            <div className="px-4 pt-3 pb-1">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">设置</p>
            </div>
            <div
              onClick={() => setCurrentPage('points')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#C9A962]" />
                <div>
                  <span className="text-gray-800">生命积分中心</span>
                  <p className="text-xs text-gray-400">互助赚积分，兑换殡葬服务优惠</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#C9A962]">{treePoints}</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div
              onClick={() => setCurrentPage('privacy')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#2E4E7E]" />
                <div>
                  <span className="text-gray-800">隐私保护</span>
                  <p className="text-xs text-gray-400">身后数据处理与账号注销</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
            <div
              onClick={() => setCurrentPage('nearby')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">周边服务</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
            {/* 哀伤保护模式 */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-pink-400" />
                <div>
                  <span className="text-gray-800">哀伤保护模式</span>
                  <p className="text-xs text-gray-400">开启后界面更温和，减少刺激性内容</p>
                </div>
              </div>
              <button
                onClick={() => setGriefMode(v => !v)}
                className={`w-12 h-6 rounded-full transition-colors relative ${griefMode ? 'bg-pink-400' : 'bg-gray-200'}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${griefMode ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ========== 生前清单页面 ==========
  const renderChecklistPage = () => (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('profile')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-medium">生前清单</h1>
        </div>
      </div>
      <div className="p-5 space-y-3">
        {checklistItems.map(item => (
          <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                item.isCompleted ? 'bg-green-500 border-green-500' : 'border-gray-300'
              }`}>
                {item.isCompleted && <Check className="w-3 h-3 text-white" />}
              </div>
              <div className="flex-1">
                <div className={`font-medium ${item.isCompleted ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                  {item.title}
                </div>
                <div className="text-sm text-gray-500 mt-1">{item.description}</div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-gray-400">截止: {item.dueDate}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    item.priority === 'high' ? 'bg-red-100 text-red-600' :
                    item.priority === 'normal' ? 'bg-blue-100 text-blue-600' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {item.priority === 'high' ? '紧急' : item.priority === 'normal' ? '普通' : '延期'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
        <button className="w-full py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-400 flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          添加新事项
        </button>
      </div>
    </div>
  )

  // ========== 数字遗产页面 ==========
  const renderLegacyPage = () => (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* 顶部 */}
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={() => { setLegacyFormOpen(false); setCurrentPage(prevPage) }} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">数字遗产</h1>
          </div>
          <span className="text-white/60 text-sm">{legacyItems.length} 项资产</span>
        </div>

        {/* 统计概览 */}
        <div className="grid grid-cols-3 gap-2">
          {['社交账号', '金融账户', '虚拟资产'].map(type => {
            const count = legacyItems.filter(i => i.type === type).length
            const meta = LEGACY_TYPE_META[type]
            return (
              <div key={type} className="bg-white/10 rounded-xl p-3 text-center">
                <div className="text-xl mb-0.5">{meta.emoji}</div>
                <div className="text-white font-bold text-lg leading-none">{count}</div>
                <div className="text-white/60 text-xs mt-0.5">{type}</div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="px-5 mt-4 space-y-4">
        {/* 分类筛选 */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {['全部', ...LEGACY_TYPES].map(cat => (
            <button
              key={cat}
              onClick={() => setLegacyFilter(cat)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs transition-all ${
                legacyFilter === cat ? 'bg-[#2E4E7E] text-white' : 'bg-white text-gray-600 shadow-sm'
              }`}
            >
              {cat === '全部' ? '全部' : `${LEGACY_TYPE_META[cat]?.emoji} ${cat}`}
            </button>
          ))}
        </div>

        {/* 新增/编辑表单 */}
        {legacyFormOpen && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-purple-400">
            <h3 className="font-medium text-gray-800 mb-4">
              {legacyEditingId ? '编辑数字资产' : '添加数字资产'}
            </h3>
            <div className="space-y-3">
              {/* 资产类型 */}
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">资产类型</label>
                <div className="flex flex-wrap gap-2">
                  {LEGACY_TYPES.map(t => (
                    <button
                      key={t}
                      onClick={() => setLegacyForm(f => ({ ...f, type: t }))}
                      className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                        legacyForm.type === t
                          ? 'bg-[#2E4E7E] text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {LEGACY_TYPE_META[t]?.emoji} {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* 名称 + 账户 */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">资产名称 *</label>
                  <input
                    value={legacyForm.name}
                    onChange={e => setLegacyForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="微信 / 支付宝…"
                    className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">账户信息 *</label>
                  <input
                    value={legacyForm.account}
                    onChange={e => setLegacyForm(f => ({ ...f, account: e.target.value }))}
                    placeholder="手机号 / ID / 邮箱"
                    className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                  />
                </div>
              </div>

              {/* 继承方式 */}
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">继承方式</label>
                <div className="flex flex-wrap gap-2">
                  {LEGACY_METHODS.map(m => (
                    <button
                      key={m}
                      onClick={() => setLegacyForm(f => ({ ...f, method: m }))}
                      className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                        legacyForm.method === m
                          ? 'bg-purple-500 text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* 继承人 */}
              <div>
                <label className="text-xs text-gray-500 mb-1 block">继承人姓名</label>
                <input
                  value={legacyForm.inheritTo}
                  onChange={e => setLegacyForm(f => ({ ...f, inheritTo: e.target.value }))}
                  placeholder="输入继承人或受赠人姓名"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                />
              </div>

              {/* 密码提示 */}
              <div>
                <label className="text-xs text-gray-500 mb-1 block">密码提示（选填，不要填明文密码）</label>
                <input
                  value={legacyForm.passwordHint}
                  onChange={e => setLegacyForm(f => ({ ...f, passwordHint: e.target.value }))}
                  placeholder="例：生日后四位、宠物名字…"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                />
              </div>

              {/* 备注 */}
              <div>
                <label className="text-xs text-gray-500 mb-1 block">备注（选填）</label>
                <textarea
                  value={legacyForm.notes}
                  onChange={e => setLegacyForm(f => ({ ...f, notes: e.target.value }))}
                  placeholder="其他需要交代的事项…"
                  rows={2}
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm resize-none outline-none"
                />
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  onClick={() => { setLegacyFormOpen(false); setLegacyEditingId(null) }}
                  className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium"
                >
                  取消
                </button>
                <button
                  onClick={handleLegacySave}
                  disabled={!legacyForm.name.trim() || !legacyForm.account.trim()}
                  className="flex-1 py-3 bg-purple-500 text-white rounded-xl text-sm font-medium disabled:opacity-40"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 资产列表 */}
        {filteredLegacy.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <div className="text-4xl mb-3">📭</div>
            <p className="text-sm">暂无{legacyFilter === '全部' ? '' : legacyFilter}资产</p>
          </div>
        )}

        {filteredLegacy.map(item => {
          const meta = LEGACY_TYPE_META[item.type] ?? LEGACY_TYPE_META['其他']
          return (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {/* 删除确认 */}
              {legacyDeleteId === item.id ? (
                <div className="p-4">
                  <p className="text-gray-700 text-sm text-center mb-3">
                    确认删除「{item.name}」？此操作不可恢复。
                  </p>
                  <div className="flex gap-3">
                    <button onClick={() => setLegacyDeleteId(null)} className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm">取消</button>
                    <button onClick={() => handleLegacyDelete(item.id)} className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium">确认删除</button>
                  </div>
                </div>
              ) : (
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    {/* 类型图标 */}
                    <div className={`w-12 h-12 ${meta.bg} rounded-xl flex items-center justify-center text-2xl flex-shrink-0`}>
                      {meta.emoji}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-gray-800">{item.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${meta.bg} ${meta.color}`}>{item.type}</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5 truncate">账户：{item.account}</p>
                      <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                        <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">{item.method}</span>
                        {item.inheritTo && (
                          <span className="text-xs text-gray-400">→ {item.inheritTo}</span>
                        )}
                      </div>
                      {item.passwordHint && (
                        <p className="text-xs text-amber-600 mt-1.5 flex items-center gap-1">
                          🔑 密码提示：{item.passwordHint}
                        </p>
                      )}
                      {item.notes && (
                        <p className="text-xs text-gray-400 mt-1">📝 {item.notes}</p>
                      )}
                    </div>

                    {/* 操作按钮 */}
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <button onClick={() => openLegacyEdit(item)} className="text-[#2E4E7E]">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setLegacyDeleteId(item.id)} className="text-red-400">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}

        {/* 新增按钮 */}
        {!legacyFormOpen && (
          <button
            onClick={openLegacyAdd}
            className="w-full py-4 border-2 border-dashed border-purple-400 text-purple-500 rounded-2xl font-medium flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加数字资产
          </button>
        )}

        {/* 安全提示 */}
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
          <h4 className="font-medium text-amber-800 mb-1 text-sm">🔒 安全说明</h4>
          <p className="text-xs text-amber-700">账户信息采用加密存储。请勿直接填写明文密码，建议使用密码提示。您可随时修改或删除资产记录。</p>
        </div>
      </div>
    </div>
  )

  // ========== 纪念馆页面 ==========
  const renderMemorialPage = () => (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('soul')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-medium">纪念馆</h1>
        </div>
      </div>
      <div className="p-5 space-y-4">
        {memorials.map(memorial => (
          <div key={memorial.id} className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl">
                {memorial.avatar}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 text-lg">{memorial.name}</h3>
                <p className="text-sm text-gray-500">{memorial.birthDate} - {memorial.deathDate}</p>
                <p className="text-sm text-gray-600 mt-2">{memorial.biography}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
              <span className="text-sm text-gray-500">访问量: {memorial.visits}</span>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-[#C9A962]/10 text-[#C9A962] rounded-xl text-sm">祭奠</button>
                <button className="px-4 py-2 bg-[#2E4E7E]/10 text-[#2E4E7E] rounded-xl text-sm">编辑</button>
              </div>
            </div>
          </div>
        ))}
        <button className="w-full py-4 border-2 border-dashed border-[#C9A962] text-[#C9A962] rounded-2xl font-medium flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          创建纪念馆
        </button>
      </div>
    </div>
  )

  // ========== 智能设备页面 ==========
  const renderDevicePage = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('home')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">智能设备管理</h1>
        </div>
        <p className="text-white/70 text-sm mt-2">绑定监测设备，守护生命安全</p>
      </div>

      <div className="p-5 space-y-4">
        {/* 已连接设备 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-4 flex items-center gap-2">
            <Wifi className="w-5 h-5 text-green-500" />
            已连接设备
          </h3>
          <div className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${deviceConnected ? 'border-green-200 bg-green-50' : 'border-gray-100 bg-gray-50'}`}>
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${deviceConnected ? 'bg-green-100' : 'bg-gray-100'}`}>
                <Smartphone className={`w-6 h-6 ${deviceConnected ? 'text-green-600' : 'text-gray-400'}`} />
              </div>
              <div>
                <div className="font-medium text-gray-800">Apple Watch Series 9</div>
                <div className="text-xs text-gray-400 mt-0.5">已绑定 · 32天</div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`text-xs px-2 py-1 rounded-full ${deviceConnected ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                {deviceConnected ? '在线' : '离线'}
              </span>
              <button
                onClick={() => setDeviceConnected(!deviceConnected)}
                className="text-xs text-red-400 mt-1"
              >
                {deviceConnected ? '断开' : '重连'}
              </button>
            </div>
          </div>

          <div className={`flex items-center justify-between p-4 rounded-xl border-2 mt-3 transition-all ${secondDevice ? 'border-green-200 bg-green-50' : 'border-dashed border-gray-200'}`}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                <Activity className="w-6 h-6 text-gray-400" />
              </div>
              <div>
                <div className="font-medium text-gray-500">小米手环 8 Pro</div>
                <div className="text-xs text-gray-400 mt-0.5">未绑定</div>
              </div>
            </div>
            <button
              onClick={() => setSecondDevice(!secondDevice)}
              className="text-xs px-3 py-1.5 bg-[#2E4E7E] text-white rounded-full"
            >
              {secondDevice ? '已绑定' : '绑定'}
            </button>
          </div>

          <button className="w-full mt-4 py-3 border-2 border-dashed border-[#2E4E7E] text-[#2E4E7E] rounded-xl text-sm flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" />
            添加其他设备
          </button>
        </div>

        {/* 实时健康数据 */}
        {deviceConnected && (
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h3 className="font-medium text-gray-800 mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-red-400" />
              实时健康数据
              <span className="text-xs text-gray-400 font-normal ml-auto">10秒前同步</span>
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: '心率', value: '72', unit: 'bpm', color: 'text-red-500', bg: 'bg-red-50' },
                { label: '血氧', value: '98', unit: '%', color: 'text-blue-500', bg: 'bg-blue-50' },
                { label: '步数', value: '6,842', unit: '步', color: 'text-green-500', bg: 'bg-green-50' },
              ].map(stat => (
                <div key={stat.label} className={`${stat.bg} rounded-xl p-3 text-center`}>
                  <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{stat.unit}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 死亡预警设置 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-1">死亡预警阈值</h3>
          <p className="text-xs text-gray-400 mb-4">连续无活动超过设定时长，系统将触发预警并通知紧急联系人</p>
          <div className="flex gap-2 flex-wrap">
            {[12, 24, 48, 72].map(h => (
              <button
                key={h}
                onClick={() => setAlertThreshold(h)}
                className={`px-4 py-2 rounded-xl text-sm transition-all ${alertThreshold === h ? 'bg-[#9C2B2B] text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                {h}小时
              </button>
            ))}
          </div>
          <div className="mt-4 bg-amber-50 rounded-xl p-3 border border-amber-200">
            <p className="text-xs text-amber-700">
              ⚠️ 当前设置：连续 <span className="font-bold">{alertThreshold}</span> 小时无生命体征将触发预警。触发后紧急联系人需在 <span className="font-bold">72小时内</span>确认，方可正式启动身后事流程。
            </p>
          </div>
        </div>

        {/* 紧急联系人预览 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-gray-800">通知顺序</h3>
            <button onClick={() => setCurrentPage('contacts')} className="text-xs text-[#2E4E7E]">管理</button>
          </div>
          <div className="space-y-2">
            {emergencyContacts.map((c, i) => (
              <div key={c.id} className="flex items-center gap-3 py-2">
                <div className="w-7 h-7 bg-[#2E4E7E]/10 rounded-full flex items-center justify-center text-[#2E4E7E] text-xs font-bold">{i + 1}</div>
                <span className="text-sm text-gray-700">{c.name}</span>
                <span className="text-xs text-gray-400">{c.relationship}</span>
                <span className="text-xs text-gray-400 ml-auto">{c.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  // ========== 白事商城页面 ==========
  const renderShopPage = () => {
    const arProduct = shopProducts.find(p => p.id === shopARProductId)
    const sceneProducts = shopSceneDone ? getSceneProducts() : []
    const sceneAge = parseInt(shopSceneAge) || 0
    const sceneDesc = sceneAge >= 70
      ? `为${sceneAge}岁${shopSceneGender === 'male' ? '男性' : '女性'}逝者推荐传统礼俗套餐，${shopSceneGender === 'male' ? '松鹤延年' : '牡丹凤凰'}纹样寓意吉祥`
      : sceneAge >= 40
      ? `为中年逝者推荐简约现代风格，庄重典雅`
      : `为逝者精选素雅简约款式`
    const materialMeta = {
      silk: { label: '丝绸', desc: '光泽柔和，高贵典雅', reflect: '高反光' },
      hemp: { label: '麻布', desc: '质朴天然，透气亲肤', reflect: '低反光' },
      lace: { label: '蕾丝', desc: '细腻精致，纹样丰富', reflect: '中等光泽' },
    }
    return (
      <>
        <div className="bg-gray-50 min-h-screen pb-32">
          {/* 顶部 */}
          <div className="bg-[#2E4E7E] pt-12 pb-3 px-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <button onClick={() => { setCurrentPage('home'); setShopVoiceActive('idle'); setShopSearchQuery('') }} className="text-white">
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
                <h1 className="text-white font-bold text-xl">白事商城</h1>
              </div>
              <button className="relative" onClick={() => setShopCheckoutOpen(true)}>
                <ShoppingCart className="w-6 h-6 text-white" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">
                    {cartItems.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
            {/* 搜索栏 */}
            <div className="flex items-center bg-white/15 rounded-xl px-3 py-2 gap-2">
              <Search className="w-4 h-4 text-white/60 flex-shrink-0" />
              <input
                value={shopVoiceActive === 'done' ? '急需接尸用品' : shopSearchQuery}
                onChange={e => { setShopSearchQuery(e.target.value); setShopVoiceActive('idle') }}
                placeholder="搜索商品..."
                className="flex-1 bg-transparent text-white text-sm placeholder-white/50 outline-none"
              />
              <button
                onClick={handleShopVoiceSearch}
                className={`flex-shrink-0 ${shopVoiceActive === 'listening' ? 'text-red-300' : 'text-white/60'}`}
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 语音识别提示 */}
          {shopVoiceActive === 'listening' && (
            <div className="mx-5 mt-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500" style={{ animation: 'pulse 1s ease-in-out infinite' }} />
              <span className="text-red-600 text-sm">正在聆听... 请说出您需要的物品</span>
            </div>
          )}
          {shopVoiceActive === 'done' && (
            <div className="mx-5 mt-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3 flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
              <span className="text-green-700 text-sm">已识别：<strong>急需接尸用品</strong> — 为您显示应急物资</span>
              <button onClick={() => { setShopVoiceActive('idle'); setShopSearchQuery(''); setShopCategory('全部') }} className="ml-auto text-gray-400">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* 三大专区入口 */}
          <div className="px-5 mt-4 grid grid-cols-3 gap-2">
            <button
              onClick={() => { setShopCategory('应急物资'); setShopVoiceActive('idle') }}
              className="bg-red-500 rounded-2xl p-3 flex flex-col items-center gap-1 active:scale-95 transition-transform"
            >
              <span className="text-xl">🚨</span>
              <span className="text-white text-xs font-medium">应急专区</span>
              <span className="text-red-200 text-[10px]">30分钟达</span>
            </button>
            <button
              onClick={() => { setShopSceneOpen(true); setShopSceneDone(false) }}
              className="bg-gradient-to-b from-[#C9A962] to-amber-500 rounded-2xl p-3 flex flex-col items-center gap-1 active:scale-95 transition-transform"
            >
              <span className="text-xl">🤖</span>
              <span className="text-white text-xs font-medium">AI推荐</span>
              <span className="text-white/70 text-[10px]">场景定制</span>
            </button>
            <button
              onClick={() => setShopCategory('非遗制品')}
              className="bg-gradient-to-b from-purple-600 to-purple-700 rounded-2xl p-3 flex flex-col items-center gap-1 active:scale-95 transition-transform"
            >
              <span className="text-xl">🏮</span>
              <span className="text-white text-xs font-medium">非遗匠人</span>
              <span className="text-purple-200 text-[10px]">手作认证</span>
            </button>
          </div>

          {/* 促销活动跑马灯 */}
          <div className="mt-4 overflow-hidden">
            {/* 标题行 */}
            <div className="px-5 flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs font-medium text-gray-500">限时优惠活动</span>
            </div>
            {/* 跑马灯容器：overflow-hidden 裁剪，内部无缝滚动 */}
            <div className="overflow-hidden">
              <div className="animate-marquee flex gap-3 w-max px-5">
                {/* 原始组 */}
                <div
                  onClick={() => setCurrentPage('service-custom')}
                  className="shrink-0 w-52 bg-gradient-to-br from-[#C9A962] to-amber-500 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">✨</span>
                    <span className="text-white font-bold text-sm">升天宝·分期付款</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">最高 12 期免息，每月仅需 ¥800 起</p>
                  <div className="mt-2 text-white/60 text-[10px]">3 / 6 / 12 期可选 →</div>
                </div>
                <div
                  onClick={() => setCurrentPage('insurance')}
                  className="shrink-0 w-52 bg-gradient-to-br from-[#9C2B2B] to-red-700 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">🔥</span>
                    <span className="text-white font-bold text-sm">火化险</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">不满意可申请重烧，¥299/年起</p>
                  <div className="mt-2 text-white/60 text-[10px]">查看保障详情 →</div>
                </div>
                <div className="shrink-0 w-52 bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl p-4 cursor-pointer">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">🪦</span>
                    <span className="text-white font-bold text-sm">第二碑半价</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">购墓碑后配偶/父母第二块享 5 折</p>
                  <div className="mt-2 text-white/60 text-[10px]">截至 2026-06-30 →</div>
                </div>
                <div
                  onClick={() => setCurrentPage('points')}
                  className="shrink-0 w-52 bg-gradient-to-br from-[#2E4E7E] to-blue-700 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">🏆</span>
                    <span className="text-white font-bold text-sm">积分兑好礼</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">互助赚积分，可抵殡葬服务费用</p>
                  <div className="mt-2 text-white/60 text-[10px]">当前 {treePoints} 积分 →</div>
                </div>
                <div
                  onClick={() => setCurrentPage('group-cremation')}
                  className="shrink-0 w-52 bg-gradient-to-br from-violet-600 to-purple-700 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">👥</span>
                    <span className="text-white font-bold text-sm">拼单火化</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">3人8折·5人7折·10人6折，人越多越省</p>
                  <div className="mt-2 text-white/60 text-[10px]">4 个团正在拼单 →</div>
                </div>
                {/* 无缝复制组（与原始组完全相同） */}
                <div
                  onClick={() => setCurrentPage('service-custom')}
                  className="shrink-0 w-52 bg-gradient-to-br from-[#C9A962] to-amber-500 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">✨</span>
                    <span className="text-white font-bold text-sm">升天宝·分期付款</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">最高 12 期免息，每月仅需 ¥800 起</p>
                  <div className="mt-2 text-white/60 text-[10px]">3 / 6 / 12 期可选 →</div>
                </div>
                <div
                  onClick={() => setCurrentPage('insurance')}
                  className="shrink-0 w-52 bg-gradient-to-br from-[#9C2B2B] to-red-700 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">🔥</span>
                    <span className="text-white font-bold text-sm">火化险</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">不满意可申请重烧，¥299/年起</p>
                  <div className="mt-2 text-white/60 text-[10px]">查看保障详情 →</div>
                </div>
                <div className="shrink-0 w-52 bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl p-4 cursor-pointer">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">🪦</span>
                    <span className="text-white font-bold text-sm">第二碑半价</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">购墓碑后配偶/父母第二块享 5 折</p>
                  <div className="mt-2 text-white/60 text-[10px]">截至 2026-06-30 →</div>
                </div>
                <div
                  onClick={() => setCurrentPage('points')}
                  className="shrink-0 w-52 bg-gradient-to-br from-[#2E4E7E] to-blue-700 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">🏆</span>
                    <span className="text-white font-bold text-sm">积分兑好礼</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">互助赚积分，可抵殡葬服务费用</p>
                  <div className="mt-2 text-white/60 text-[10px]">当前 {treePoints} 积分 →</div>
                </div>
                <div
                  onClick={() => setCurrentPage('group-cremation')}
                  className="shrink-0 w-52 bg-gradient-to-br from-violet-600 to-purple-700 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">👥</span>
                    <span className="text-white font-bold text-sm">拼单火化</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">3人8折·5人7折·10人6折，人越多越省</p>
                  <div className="mt-2 text-white/60 text-[10px]">4 个团正在拼单 →</div>
                </div>
              </div>
            </div>
          </div>

          {/* 应急专区 banner */}
          {shopCategory === '应急物资' && (
            <div className="mx-5 mt-4 bg-red-600 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">🚨</span>
                <span className="text-white font-bold">应急物资专区</span>
                <span className="ml-auto text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">30分钟达</span>
              </div>
              <p className="text-red-100 text-xs">覆盖北上广深等主要城市 · 24小时配送 · 专业殡仪级别</p>
            </div>
          )}

          {/* 非遗专区 banner */}
          {shopCategory === '非遗制品' && (
            <div className="mx-5 mt-4 bg-gradient-to-r from-purple-700 to-purple-600 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">🏮</span>
                <span className="text-white font-bold">非遗匠人专区</span>
                <span className="ml-auto text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">大师证书验证</span>
              </div>
              <p className="text-purple-100 text-xs">景泰蓝 · 苏绣 · 蜀锦 · 景德镇青花 — 传承千年工艺，致敬生命尊严</p>
            </div>
          )}

          {/* 分类 Tab */}
          <div className="px-5 mt-4 flex gap-2 overflow-x-auto pb-1">
            {['全部', '应急物资', '骨灰盒', '寿衣', '鲜花', '祭祀用品', '非遗制品'].map(cat => (
              <button
                key={cat}
                onClick={() => { setShopCategory(cat); setShopVoiceActive('idle'); setShopSearchQuery('') }}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-sm transition-all ${shopCategory === cat ? 'bg-[#2E4E7E] text-white' : 'bg-white text-gray-600 shadow-sm'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 商品网格 */}
          <div className="px-5 mt-4 grid grid-cols-2 gap-3 pb-4">
            {filteredProducts.map(product => {
              const inCart = cartItems.find(i => i.productId === product.id)
              return (
                <div
                  key={product.id}
                  className={`bg-white rounded-2xl p-3 shadow-sm relative overflow-hidden ${product.isEmergency ? 'border border-red-200' : ''} ${product.isHeritage ? 'border border-purple-200' : ''}`}
                >
                  {/* 角标 */}
                  {product.isEmergency && <span className="absolute top-2 left-2 bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full">急</span>}
                  {product.isHeritage && <span className="absolute top-2 left-2 bg-purple-600 text-white text-[9px] px-1.5 py-0.5 rounded-full">非遗</span>}
                  {product.isRecommended && !product.isEmergency && !product.isHeritage && (
                    <span className="absolute top-2 right-2 bg-[#C9A962] text-white text-[9px] px-1.5 py-0.5 rounded-full">推荐</span>
                  )}
                  {product.deliveryTime && (
                    <span className="absolute top-2 right-2 bg-orange-500 text-white text-[9px] px-1.5 py-0.5 rounded-full">{product.deliveryTime}</span>
                  )}
                  <div className="text-4xl mb-2 text-center mt-2">{product.emoji}</div>
                  <div className="font-medium text-gray-800 text-xs leading-tight">{product.name}</div>
                  {product.craftsmanName && (
                    <div className="text-purple-600 text-[10px] mt-0.5">✦ {product.craftsmanName} · {product.craftsmanCert}</div>
                  )}
                  {product.pattern && !product.isHeritage && (
                    <div className="text-[#C9A962] text-[10px] mt-0.5">纹样：{product.pattern}</div>
                  )}
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[#9C2B2B] font-bold text-sm">¥{product.price.toLocaleString()}</span>
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${inCart ? 'bg-[#2E4E7E] text-white' : 'bg-gray-100 text-gray-600'}`}
                    >
                      {inCart ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  {product.canARTryOn && (
                    <button
                      onClick={() => handleShopARStart(product.id)}
                      className="w-full mt-2 py-1.5 border border-[#2E4E7E] text-[#2E4E7E] rounded-lg text-xs font-medium"
                    >
                      👗 AR试穿
                    </button>
                  )}
                  {inCart && <div className="text-[10px] text-[#2E4E7E] mt-1 text-right">已加 ×{inCart.quantity}</div>}
                </div>
              )
            })}
          </div>

          {/* 购物车底部栏 */}
          {cartItems.length > 0 && (
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-5 py-3 flex items-center gap-4">
              <button className="relative" onClick={() => setShopCheckoutOpen(true)}>
                <ShoppingCart className="w-7 h-7 text-[#2E4E7E]" />
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">
                  {cartItems.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </button>
              <div>
                <div className="text-xs text-gray-400">合计</div>
                <div className="text-[#9C2B2B] font-bold">¥{cartTotal.toLocaleString()}</div>
              </div>
              <button onClick={() => setShopCheckoutOpen(true)} className="flex-1 py-3 bg-[#2E4E7E] text-white rounded-2xl font-medium">
                去结算
              </button>
            </div>
          )}
        </div>

        {/* ===== AR试穿浮层 ===== */}
        {shopARProductId && arProduct && (
          <div className="fixed inset-0 z-50 bg-black flex flex-col">
            <div className="flex items-center justify-between px-4 pt-12 pb-3 bg-black/80 flex-shrink-0">
              <button onClick={() => setShopARProductId(null)} className="text-white flex items-center gap-1">
                <ChevronRight className="w-5 h-5 rotate-180" />
                <span className="text-sm">退出</span>
              </button>
              <h1 className="text-white font-medium">AR试穿</h1>
              <div className="text-green-400 text-xs">误差 ≤2cm</div>
            </div>

            <div className="flex-1 relative overflow-hidden">
              <div
                className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
                style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,255,100,0.03) 3px, rgba(0,255,100,0.03) 4px)' }}
              />
              {/* 取景框 */}
              <div className="absolute top-4 left-6 w-8 h-8 border-t-2 border-l-2 border-green-400/50" />
              <div className="absolute top-4 right-6 w-8 h-8 border-t-2 border-r-2 border-green-400/50" />
              <div className="absolute bottom-32 left-6 w-8 h-8 border-b-2 border-l-2 border-green-400/50" />
              <div className="absolute bottom-32 right-6 w-8 h-8 border-b-2 border-r-2 border-green-400/50" />

              {shopARStage === 'init' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-8xl mb-4" style={{ filter: 'drop-shadow(0 0 20px rgba(201,169,98,0.4))' }}>🧍</div>
                  <p className="text-white font-medium text-lg mb-2">AR试穿</p>
                  <p className="text-white/50 text-sm mb-2 text-center px-8">{arProduct.name}</p>
                  {arProduct.pattern && <p className="text-[#C9A962] text-xs mb-8">纹样：{arProduct.pattern}</p>}
                  <button onClick={handleShopARScan} className="px-10 py-3 bg-[#C9A962] text-white rounded-full font-medium">
                    开始体型扫描
                  </button>
                </div>
              )}

              {shopARStage === 'scanning' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-44 h-44 relative mb-6">
                    <div className="absolute inset-0 rounded-full border-2 border-green-400/20" />
                    <div className="absolute inset-0 rounded-full border-t-2 border-green-400" style={{ animation: 'spin 1s linear infinite' }} />
                    <div className="absolute inset-0 flex items-center justify-center text-5xl">🧍</div>
                  </div>
                  <p className="text-green-400 font-medium">正在扫描体型数据...</p>
                  <p className="text-white/40 text-sm mt-2">精度 ≤2cm · 数据本地处理不上传</p>
                </div>
              )}

              {shopARStage === 'fitting' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div
                    className="text-9xl mb-2"
                    style={{
                      filter: shopARMaterial === 'silk'
                        ? `drop-shadow(0 0 ${shopARReflect * 0.3}px rgba(201,169,98,${shopARReflect / 100}))`
                        : shopARMaterial === 'lace'
                        ? `drop-shadow(0 0 ${shopARReflect * 0.2}px rgba(255,255,255,${shopARReflect / 150}))`
                        : 'none',
                      opacity: 0.95,
                    }}
                  >
                    {arProduct.emoji === '🧵' || arProduct.emoji === '🧶' ? '👘' : arProduct.emoji}
                  </div>
                  <p className="text-[#C9A962] font-medium text-base">{arProduct.name}</p>
                  {arProduct.pattern && <p className="text-white/50 text-xs mt-0.5">纹样：{arProduct.pattern}</p>}
                </div>
              )}
            </div>

            {shopARStage === 'fitting' && (
              <div className="bg-gray-900 px-5 pt-3 pb-8 flex-shrink-0">
                {/* 材质选择 */}
                <p className="text-white/60 text-xs mb-2">材质模拟</p>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {(['silk', 'hemp', 'lace'] as const).map(m => (
                    <button
                      key={m}
                      onClick={() => setShopARMaterial(m)}
                      className={`py-2 rounded-xl text-xs transition-colors ${shopARMaterial === m ? 'bg-[#C9A962] text-white' : 'bg-white/10 text-white/60'}`}
                    >
                      <div>{materialMeta[m].label}</div>
                      <div className="text-[10px] mt-0.5 opacity-70">{materialMeta[m].reflect}</div>
                    </button>
                  ))}
                </div>
                {/* 反光滑块 */}
                <p className="text-white/60 text-xs mb-1">反光强度 <span className="text-[#C9A962]">{shopARReflect}%</span></p>
                <input
                  type="range" min={0} max={100} value={shopARReflect}
                  onChange={e => setShopARReflect(Number(e.target.value))}
                  className="w-full accent-[#C9A962] mb-3"
                />
                <div className="text-white/40 text-xs mb-3">{materialMeta[shopARMaterial].desc}</div>
                <div className="flex gap-3">
                  <button onClick={() => setShopARProductId(null)} className="flex-1 py-3 border border-white/20 text-white/60 rounded-xl text-sm">取消</button>
                  <button
                    onClick={() => { handleAddToCart(arProduct.id); setShopARProductId(null) }}
                    className="flex-1 py-3 bg-[#C9A962] text-white rounded-xl text-sm font-medium"
                  >
                    加入购物车
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===== AI场景推荐浮层 ===== */}
        {shopSceneOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-end">
            <div className="w-full bg-white rounded-t-3xl px-5 pt-4 pb-8">
              <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-800 text-lg">🤖 AI智能推荐</h2>
                <button onClick={() => { setShopSceneOpen(false); setShopSceneDone(false) }} className="text-gray-400"><X className="w-5 h-5" /></button>
              </div>
              {!shopSceneDone ? (
                <>
                  <p className="text-gray-500 text-sm mb-4">填写逝者信息，AI为您生成专属套餐</p>
                  <p className="text-gray-700 text-sm mb-2 font-medium">性别</p>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {(['male', 'female'] as const).map(g => (
                      <button
                        key={g}
                        onClick={() => setShopSceneGender(g)}
                        className={`py-3 rounded-xl border text-sm font-medium transition-colors ${shopSceneGender === g ? 'bg-[#2E4E7E] border-[#2E4E7E] text-white' : 'border-gray-200 text-gray-600'}`}
                      >
                        {g === 'male' ? '👴 男性' : '👵 女性'}
                      </button>
                    ))}
                  </div>
                  <p className="text-gray-700 text-sm mb-2 font-medium">年龄</p>
                  <input
                    type="number"
                    value={shopSceneAge}
                    onChange={e => setShopSceneAge(e.target.value)}
                    placeholder="请输入逝者年龄"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none mb-5"
                  />
                  <button
                    onClick={() => shopSceneAge ? setShopSceneDone(true) : null}
                    className={`w-full py-3 rounded-xl font-medium text-sm ${shopSceneAge ? 'bg-[#C9A962] text-white' : 'bg-gray-100 text-gray-400'}`}
                  >
                    生成推荐方案
                  </button>
                </>
              ) : (
                <>
                  <div className="bg-amber-50 rounded-xl p-3 mb-4">
                    <p className="text-amber-700 text-xs font-medium">🤖 AI推荐说明</p>
                    <p className="text-amber-600 text-xs mt-1">{sceneDesc}</p>
                  </div>
                  <div className="space-y-2 mb-4">
                    {sceneProducts.map(p => (
                      <div key={p.id} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                        <span className="text-2xl">{p.emoji}</span>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-800">{p.name}</div>
                          {p.pattern && <div className="text-xs text-[#C9A962]">纹样：{p.pattern}</div>}
                        </div>
                        <span className="text-[#9C2B2B] font-bold text-sm">¥{p.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setShopSceneDone(false)} className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl text-sm">重新选择</button>
                    <button
                      onClick={() => { sceneProducts.forEach(p => handleAddToCart(p.id)); setShopSceneOpen(false); setShopSceneDone(false) }}
                      className="flex-1 py-3 bg-[#C9A962] text-white rounded-xl text-sm font-medium"
                    >
                      一键加入套餐
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ===== 结算浮层 ===== */}
        {shopCheckoutOpen && !shopOrderDone && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-end">
            <div className="w-full bg-white rounded-t-3xl px-5 pt-4 pb-8 max-h-[80vh] overflow-y-auto">
              <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-800 text-lg">购物车</h2>
                <button onClick={() => setShopCheckoutOpen(false)} className="text-gray-400"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-3 mb-4">
                {cartItems.map(item => {
                  const p = shopProducts.find(x => x.id === item.productId)
                  if (!p) return null
                  return (
                    <div key={item.productId} className="flex items-center gap-3">
                      <span className="text-2xl">{p.emoji}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-800">{p.name}</div>
                        <div className="text-xs text-gray-400">×{item.quantity}</div>
                      </div>
                      <span className="text-[#9C2B2B] font-bold text-sm">¥{(p.price * item.quantity).toLocaleString()}</span>
                    </div>
                  )
                })}
              </div>
              <div className="flex justify-between items-center py-3 border-t border-gray-100 mb-4">
                <span className="text-gray-600 font-medium">合计</span>
                <span className="text-[#9C2B2B] font-bold text-xl">¥{cartTotal.toLocaleString()}</span>
              </div>
              <button
                onClick={() => setShopOrderDone(true)}
                className="w-full py-3 bg-[#2E4E7E] text-white rounded-2xl font-medium"
              >
                确认下单
              </button>
            </div>
          </div>
        )}
        {shopOrderDone && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-5">
            <div className="w-full bg-white rounded-3xl px-5 pt-8 pb-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <h2 className="font-bold text-gray-800 text-xl mb-2">订单已提交</h2>
              <p className="text-gray-400 text-sm mb-1">专属顾问将在30分钟内联系您确认配送</p>
              <p className="text-[#2E4E7E] font-medium text-sm mb-6">¥{cartTotal.toLocaleString()}</p>
              <button
                onClick={() => { setShopOrderDone(false); setShopCheckoutOpen(false); setCartItems([]) }}
                className="w-full py-3 bg-[#2E4E7E] text-white rounded-xl font-medium"
              >
                完成
              </button>
            </div>
          </div>
        )}
      </>
    )
  }

  // ========== 灵魂匹配页面 ==========
  const renderSoulMatchPage = () => (
    <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 min-h-screen pb-20 flex flex-col">
      <div className="pt-12 px-5 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => { setCurrentPage('soul'); setMatchState('idle'); }} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">灵魂匹配</h1>
          <span className="ml-auto text-white/30 text-xs border border-white/20 px-2 py-0.5 rounded">模拟内容</span>
        </div>
        <p className="text-white/50 text-xs mt-1">匿名连接有相似人生经历的纪念空间 · 仅限18岁以上用户</p>
        {griefMode && (
          <div className="mt-2 bg-pink-500/10 border border-pink-400/20 rounded-xl px-3 py-2 text-pink-200 text-xs">
            🌸 哀伤保护模式已开启 · 慢慢来，不必着急连接
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-5 -mt-10">
        {matchState === 'idle' && (
          <>
            <div className="w-36 h-36 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8 relative">
              <div className="w-24 h-24 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                <Smartphone className="w-12 h-12 text-white/60" />
              </div>
              <div className="absolute inset-0 rounded-full border border-[#C9A962]/20 animate-ping" />
            </div>
            <h2 className="text-white text-xl font-medium mb-2">摇一摇</h2>
            <p className="text-white/50 text-sm text-center mb-8">寻找此刻同样在思念的灵魂<br />连接相似人生经历的纪念空间</p>
            <button
              onClick={handleSoulMatch}
              className="px-10 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-full font-medium text-lg active:scale-95 transition-transform"
            >
              开始匹配
            </button>
          </>
        )}

        {matchState === 'searching' && (
          <>
            <div className="w-36 h-36 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center mb-8 relative animate-pulse">
              <div className="w-24 h-24 rounded-full bg-pink-500/20 border border-pink-500/40 flex items-center justify-center">
                <Zap className="w-12 h-12 text-pink-400 animate-bounce" />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-pink-500/30 animate-ping" />
            </div>
            <h2 className="text-white text-xl font-medium mb-2">匹配中…</h2>
            <p className="text-white/50 text-sm">正在寻找有缘的灵魂</p>
            <div className="flex gap-1.5 mt-6">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </>
        )}

        {matchState === 'matched' && (
          <>
            <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-4xl mb-4 shadow-lg shadow-pink-500/30">
              👤
            </div>
            <div className="text-[#C9A962] text-sm mb-1">已找到匹配灵魂</div>
            <h2 className="text-white text-xl font-bold mb-1">匿名用户 · 2024年</h2>
            <div className="flex gap-2 mb-4">
              <span className="bg-white/10 text-white/70 text-xs px-3 py-1 rounded-full">同年失去挚爱</span>
              <span className="bg-white/10 text-white/70 text-xs px-3 py-1 rounded-full">相似经历</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mx-0 w-full mb-6">
              <p className="text-white/70 text-sm text-center leading-relaxed">
                "与您同样，在2024年冬天失去了挚爱。<br />Ta也珍藏着许多未说出口的话…"
              </p>
            </div>
            <div className="flex gap-3 w-full">
              <button
                onClick={() => setMatchState('idle')}
                className="flex-1 py-3 bg-white/10 text-white rounded-2xl text-sm"
              >
                换一个
              </button>
              <button className="flex-2 flex-grow-[2] py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-2xl text-sm font-medium">
                进入纪念空间
              </button>
            </div>
          </>
        )}
      </div>

      <div className="px-5 pb-4">
        <p className="text-white/20 text-xs text-center">匹配为匿名机制，不会泄露任何个人信息</p>
      </div>
    </div>
  )

  // ========== 在线追思会页面 ==========
  const renderVigilPage = () => (
    <div className="bg-gray-900 min-h-screen pb-20 flex flex-col">
      <div className="pt-12 px-5 pb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('soul')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold">在线追思会</h1>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-red-400 text-xs font-medium">直播中</span>
        </div>
      </div>

      {/* 直播画面 */}
      <div className="relative bg-black mx-0">
        <div className="aspect-video bg-gradient-to-b from-gray-800 to-gray-900 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 text-6xl">🕯️</div>
            <div className="absolute top-1/3 right-1/4 text-4xl">🌸</div>
            <div className="absolute bottom-1/3 left-1/3 text-5xl">💐</div>
          </div>
          <div className="text-6xl mb-3 relative z-10">👨</div>
          <div className="text-white font-bold text-lg relative z-10">张建国先生追思会</div>
          <div className="text-white/50 text-sm relative z-10">1950.03.15 — 2024.12.20</div>
          <div className="absolute top-3 right-3 bg-black/50 px-2 py-1 rounded-full text-white text-xs flex items-center gap-1">
            <Users className="w-3 h-3" />
            128人观看
          </div>
        </div>

        {/* 弹幕滚动区 */}
        <div className="absolute inset-x-0 bottom-0 top-0 pointer-events-none overflow-hidden">
          <div className="absolute bottom-12 left-0 right-0 space-y-1 px-3">
            {barrageMessages.slice(-4).map((msg, i) => (
              <div
                key={i}
                className="inline-block bg-black/40 text-white text-xs px-3 py-1 rounded-full"
                style={{ marginLeft: `${(i * 15) % 40}%` }}
              >
                {msg}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 互动区 */}
      <div className="px-5 py-4 flex items-center justify-around border-b border-white/10">
        <button
          onClick={() => setCandleCount(n => n + 1)}
          className="flex flex-col items-center gap-1 active:scale-90 transition-transform"
        >
          <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center">
            <Flame className="w-6 h-6 text-amber-400" />
          </div>
          <span className="text-white/60 text-xs">点蜡烛 {candleCount}</span>
        </button>
        <button
          onClick={() => setFlowerCount(n => n + 1)}
          className="flex flex-col items-center gap-1 active:scale-90 transition-transform"
        >
          <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center">
            <span className="text-2xl">💐</span>
          </div>
          <span className="text-white/60 text-xs">献花 {flowerCount}</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
            <span className="text-2xl">🙏</span>
          </div>
          <span className="text-white/60 text-xs">鞠躬致敬</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-purple-400" />
          </div>
          <span className="text-white/60 text-xs">留言板</span>
        </button>
      </div>

      {/* 弹幕列表 */}
      <div className="flex-1 px-5 py-3 overflow-y-auto">
        <h3 className="text-white/50 text-xs mb-3">弹幕记录</h3>
        <div className="space-y-2">
          {barrageMessages.map((msg, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center text-xs text-white/60 flex-shrink-0">
                {String.fromCharCode(65 + (i % 26))}
              </div>
              <span className="text-white/70 text-sm">{msg}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 发送弹幕输入框 */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900/95 border-t border-white/10 p-4 flex gap-3">
        <input
          value={barrageInput}
          onChange={e => setBarrageInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSendBarrage()}
          placeholder="发送弹幕，传递思念…"
          className="flex-1 bg-white/10 text-white placeholder-white/30 rounded-full px-4 py-2 text-sm outline-none"
        />
        <button
          onClick={handleSendBarrage}
          className="w-10 h-10 bg-[#2E4E7E] rounded-full flex items-center justify-center flex-shrink-0"
        >
          <Send className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  )

  // ========== 生态葬小游戏页面 ==========
  const renderEcoGamePage = () => {
    const stage = getTreeStage(treePoints)
    const progressPct = stage.next
      ? Math.round(((treePoints - (stage.next === 100 ? 0 : stage.next === 300 ? 100 : stage.next === 600 ? 300 : stage.next === 1000 ? 600 : 0)) /
          (stage.next - (stage.next === 100 ? 0 : stage.next === 300 ? 100 : stage.next === 600 ? 300 : stage.next === 1000 ? 600 : 0))) * 100)
      : 100
    return (
      <div className="bg-gradient-to-b from-green-900 via-green-800 to-gray-900 min-h-screen pb-20">
        <div className="pt-12 px-5 pb-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('soul')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">生态葬小游戏</h1>
          </div>
          <p className="text-white/50 text-xs mt-1">积累积分，兑换现实墓地维护服务</p>
        </div>

        {/* 大树展示 */}
        <div className="flex flex-col items-center py-8">
          <div className="text-[96px] mb-2 select-none" style={{ filter: 'drop-shadow(0 0 20px rgba(0,200,100,0.3))' }}>
            {stage.emoji}
          </div>
          <div className={`text-lg font-bold mb-1 ${stage.color}`}>{stage.name}</div>
          <div className="text-white/60 text-sm">当前积分：<span className="text-white font-bold">{treePoints}</span> 分</div>
        </div>

        {/* 成长进度条 */}
        {stage.next && (
          <div className="mx-5 mb-6">
            <div className="flex justify-between text-xs text-white/50 mb-2">
              <span>距离下一阶段</span>
              <span>{stage.next - treePoints} 分</span>
            </div>
            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* 操作按钮 */}
        <div className="px-5 grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={handleWaterTree}
            disabled={waterCooldown}
            className={`flex flex-col items-center gap-2 py-4 rounded-2xl transition-all ${
              waterCooldown ? 'bg-white/5 opacity-50' : 'bg-green-600/30 border border-green-500/30 active:scale-95'
            }`}
          >
            <span className="text-2xl">💧</span>
            <span className="text-white text-xs">{waterCooldown ? '冷却中…' : '浇水 +50'}</span>
          </button>
          <button
            onClick={() => setTreePoints(p => p + 20)}
            className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-amber-600/30 border border-amber-500/30 active:scale-95 transition-transform"
          >
            <span className="text-2xl">☀️</span>
            <span className="text-white text-xs">施肥 +20</span>
          </button>
          <button
            onClick={() => setTreePoints(p => p + 30)}
            className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-blue-600/30 border border-blue-500/30 active:scale-95 transition-transform"
          >
            <span className="text-2xl">🌿</span>
            <span className="text-white text-xs">修剪 +30</span>
          </button>
        </div>

        {/* 积分兑换说明 */}
        <div className="mx-5 bg-white/5 rounded-2xl p-5 border border-white/10 mb-4">
          <h3 className="text-white font-medium mb-3 flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C9A962]" />
            积分兑换
          </h3>
          <div className="space-y-3">
            {[
              { pts: 500, reward: '1个月 · 墓地基础维护', available: treePoints >= 500 },
              { pts: 1000, reward: '季度鲜花祭奠服务', available: treePoints >= 1000 },
              { pts: 2000, reward: '年度专属祭扫服务', available: treePoints >= 2000 },
            ].map(item => (
              <div key={item.pts} className="flex items-center justify-between">
                <div>
                  <span className="text-[#C9A962] font-bold text-sm">{item.pts}积分</span>
                  <span className="text-white/60 text-sm ml-2">{item.reward}</span>
                </div>
                <button
                  disabled={!item.available}
                  className={`text-xs px-3 py-1.5 rounded-full transition-all ${
                    item.available ? 'bg-[#C9A962] text-white' : 'bg-white/10 text-white/30'
                  }`}
                >
                  {item.available ? '兑换' : '不足'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 阶段成就 */}
        <div className="mx-5 bg-white/5 rounded-2xl p-5 border border-white/10">
          <h3 className="text-white font-medium mb-3">阶段成就</h3>
          <div className="flex gap-3">
            {['🌱', '🌿', '🌳', '🌲', '🎋'].map((emoji, i) => {
              const thresholds = [0, 100, 300, 600, 1000]
              const unlocked = treePoints >= thresholds[i]
              return (
                <div key={i} className={`flex-1 flex flex-col items-center gap-1 ${unlocked ? 'opacity-100' : 'opacity-30'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${unlocked ? 'bg-green-500/30' : 'bg-white/5'}`}>
                    {emoji}
                  </div>
                  <div className="text-white/50 text-[10px]">{thresholds[i]}分</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // ========== 心理咨询页面 ==========
  const renderCounselPage = () => (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* 顶部 */}
      <div className="bg-gradient-to-b from-[#9C2B2B] to-[#9C2B2B]/80 pt-12 pb-6 px-5">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => setCurrentPage('encyclopedia')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">心理援助</h1>
        </div>
        <p className="text-white/80 text-sm">专业悲伤疗愈，陪您走过至暗时刻</p>
      </div>

      {/* 情绪评估 */}
      <div className="mx-5 -mt-3 bg-white rounded-2xl shadow-sm p-4 mb-4">
        <p className="text-gray-700 font-medium text-sm mb-3">今天，您感觉怎么样？</p>
        <div className="flex justify-between">
          {emotionOptions.map(e => (
            <button
              key={e.label}
              onClick={() => setCounselEmotion(counselEmotion === e.label ? '' : e.label)}
              className={`flex flex-col items-center gap-1 px-2 py-1.5 rounded-xl transition-colors ${counselEmotion === e.label ? 'bg-[#9C2B2B]/10' : ''}`}
            >
              <span className="text-2xl">{e.emoji}</span>
              <span className={`text-xs ${counselEmotion === e.label ? 'text-[#9C2B2B] font-medium' : 'text-gray-400'}`}>{e.label}</span>
            </button>
          ))}
        </div>
        {counselEmotion && (() => {
          const matched = emotionOptions.find(e => e.label === counselEmotion)
          return matched ? (
            <div className="mt-3 bg-[#9C2B2B]/5 rounded-xl p-3">
              <p className="text-[#9C2B2B] text-xs leading-relaxed">{matched.tip}</p>
            </div>
          ) : null
        })()}
      </div>

      {/* 危机热线 */}
      <div className="mx-5 mb-4 bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
          <Phone className="w-5 h-5 text-red-500" />
        </div>
        <div className="flex-1">
          <div className="text-red-700 font-medium text-sm">24小时危机援助热线</div>
          <div className="text-red-500 font-bold text-lg">400-161-9995</div>
        </div>
        <button className="bg-red-500 text-white text-sm px-4 py-2 rounded-xl font-medium">拨打</button>
      </div>

      {/* Tabs */}
      <div className="flex mx-5 mb-4 bg-white rounded-2xl shadow-sm p-1 gap-1">
        {([
          { key: 'consult', label: '在线咨询' },
          { key: 'tools',   label: '自助工具' },
          { key: 'groups',  label: '支持小组' },
        ] as const).map(t => (
          <button
            key={t.key}
            onClick={() => setCounselActiveTab(t.key)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${counselActiveTab === t.key ? 'bg-[#9C2B2B] text-white' : 'text-gray-500'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 在线咨询 tab */}
      {counselActiveTab === 'consult' && (
        <div className="px-5 space-y-3">
          {counselors.map(c => (
            <div key={c.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-14 h-14 bg-rose-50 rounded-full flex items-center justify-center text-3xl flex-shrink-0">{c.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-gray-800">{c.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${c.isOnline ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                      {c.isOnline ? '● 在线' : '忙线'}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{c.specialty}</div>
                  <div className="flex items-center gap-1 mt-1.5">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className={`w-3 h-3 ${s <= Math.floor(c.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                    ))}
                    <span className="text-xs text-gray-500 ml-1">{c.rating} · 从业{c.experience} · {c.sessions}次</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => { setCounselingCounselorId(c.id); setCounselingMode('text'); setCounselingNote(''); setCounselingDone(false) }}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${c.isOnline ? 'bg-[#9C2B2B] text-white' : 'bg-gray-100 text-gray-400'}`}
                >
                  {c.isOnline ? '立即咨询' : '立即咨询'}
                </button>
                <button
                  onClick={() => { setCounselingCounselorId(c.id); setCounselingMode('text'); setCounselingNote(''); setCounselingDone(false) }}
                  className="flex-1 py-2 border border-[#9C2B2B] text-[#9C2B2B] rounded-xl text-sm font-medium"
                >
                  预约咨询
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 自助工具 tab */}
      {counselActiveTab === 'tools' && (
        <div className="px-5 space-y-3">
          {selfHelpTools.map((tool, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 ${tool.color.split(' ')[0]}`}>
                {tool.emoji}
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-800">{tool.title}</div>
                <div className="text-gray-400 text-xs mt-0.5 leading-relaxed">{tool.desc}</div>
                <div className={`text-xs mt-1 font-medium ${tool.color.split(' ')[1]}`}>⏱ {tool.duration}</div>
              </div>
              <button className="w-16 py-2 bg-gray-50 text-gray-600 rounded-xl text-xs font-medium flex-shrink-0">
                开始
              </button>
            </div>
          ))}
          {/* 推荐文章 */}
          <h3 className="font-medium text-gray-700 pt-2">疗愈文章</h3>
          {[
            { emoji: '💙', title: '如何走过丧亲之痛：悲伤的五个阶段', reads: '4.2k', tag: '悲伤疗愈' },
            { emoji: '🤝', title: '临终关怀：陪伴生命最后一段旅程', reads: '3.1k', tag: '临终关怀' },
            { emoji: '👶', title: '儿童如何理解死亡：给父母的指南', reads: '2.8k', tag: '生命教育' },
            { emoji: '🧘', title: '正念冥想：缓解丧亲后的焦虑与抑郁', reads: '2.3k', tag: '心理健康' },
          ].map((a, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{a.emoji}</div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-800 leading-tight">{a.title}</div>
                <div className="text-xs text-gray-400 mt-1">{a.tag} · {a.reads} 阅读</div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
            </div>
          ))}
        </div>
      )}

      {/* 支持小组 tab */}
      {counselActiveTab === 'groups' && (
        <div className="px-5 space-y-3">
          <p className="text-gray-400 text-xs">加入小组，与有相同经历的人互相支持</p>
          {supportGroups.map(g => (
            <div key={g.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-2xl flex-shrink-0">{g.emoji}</div>
                <div className="flex-1">
                  <div className="font-medium text-gray-800">{g.name}</div>
                  <div className="text-gray-400 text-xs mt-0.5 leading-relaxed">{g.desc}</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-3 text-xs text-gray-400">
                  <span>👥 {g.members} 人</span>
                  <span>🕐 {g.meetTime}</span>
                </div>
                <button className="px-4 py-1.5 bg-[#9C2B2B] text-white text-xs rounded-xl font-medium">加入小组</button>
              </div>
            </div>
          ))}
          <div className="bg-[#9C2B2B]/5 rounded-2xl p-4 mt-2">
            <p className="text-[#9C2B2B] text-sm font-medium mb-1">💬 一对一倾诉</p>
            <p className="text-gray-500 text-xs leading-relaxed">如果您更希望私下倾诉，可以切换到「在线咨询」与专业咨询师一对一交流。</p>
          </div>
        </div>
      )}

      {/* 咨询预约弹窗 */}
      {counselingCounselorId && !counselingDone && (() => {
        const c = counselors.find(x => x.id === counselingCounselorId)
        if (!c) return null
        return (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-end">
            <div className="w-full bg-white rounded-t-3xl px-5 pt-4 pb-8">
              <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-800 text-lg">发起咨询</h2>
                <button onClick={() => setCounselingCounselorId(null)} className="text-gray-400"><X className="w-5 h-5" /></button>
              </div>
              {/* 咨询师信息 */}
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 mb-4">
                <span className="text-2xl">{c.emoji}</span>
                <div>
                  <div className="font-medium text-gray-800 text-sm">{c.name}</div>
                  <div className="text-gray-400 text-xs">{c.specialty}</div>
                </div>
                <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${c.isOnline ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                  {c.isOnline ? '● 在线' : '忙线'}
                </span>
              </div>
              {/* 咨询方式 */}
              <p className="text-gray-500 text-sm mb-2">咨询方式</p>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {([
                  { key: 'text' as const, label: '图文咨询', emoji: '💬' },
                  { key: 'video' as const, label: '视频咨询', emoji: '📹' },
                  { key: 'phone' as const, label: '电话咨询', emoji: '📞' },
                ]).map(m => (
                  <button
                    key={m.key}
                    onClick={() => setCounselingMode(m.key)}
                    className={`py-3 rounded-xl border text-sm flex flex-col items-center gap-1 transition-colors ${counselingMode === m.key ? 'bg-[#9C2B2B] border-[#9C2B2B] text-white' : 'border-gray-200 text-gray-600'}`}
                  >
                    <span>{m.emoji}</span>
                    <span className="text-xs">{m.label}</span>
                  </button>
                ))}
              </div>
              {/* 简述 */}
              <p className="text-gray-500 text-sm mb-2">简要描述您的困扰（可选）</p>
              <textarea
                value={counselingNote}
                onChange={e => setCounselingNote(e.target.value)}
                placeholder="例如：最近失去了亲人，情绪很低落..."
                rows={3}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-800 placeholder-gray-300 outline-none resize-none mb-4"
              />
              <button
                onClick={() => setCounselingDone(true)}
                className="w-full py-3 bg-[#9C2B2B] text-white rounded-xl font-medium"
              >
                {c.isOnline ? '立即开始咨询' : '提交预约申请'}
              </button>
            </div>
          </div>
        )
      })()}

      {/* 咨询成功 */}
      {counselingDone && (() => {
        const c = counselors.find(x => x.id === counselingCounselorId)
        if (!c) return null
        const modeLabel = { text: '图文咨询', video: '视频咨询', phone: '电话咨询' }[counselingMode]
        return (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-5">
            <div className="w-full bg-white rounded-3xl px-5 pt-8 pb-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <h2 className="font-bold text-gray-800 text-xl mb-1">
                {c.isOnline ? '咨询已连接' : '预约成功'}
              </h2>
              <p className="text-gray-500 text-sm mb-1">{c.name} · {modeLabel}</p>
              {!c.isOnline && <p className="text-gray-400 text-xs mb-6">咨询师将在24小时内与您联系确认时间</p>}
              {c.isOnline && <p className="text-gray-400 text-xs mb-6">咨询师已收到请求，请稍候片刻</p>}
              <button
                onClick={() => { setCounselingDone(false); setCounselingCounselorId(null) }}
                className="w-full py-3 bg-[#9C2B2B] text-white rounded-xl font-medium"
              >
                完成
              </button>
            </div>
          </div>
        )
      })()}
    </div>
  )

  // ========== 周边服务页面 ==========
  const renderNearbyPage = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('encyclopedia')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">周边服务</h1>
        </div>
        <p className="text-white/70 text-sm mt-1">附近殡葬服务机构一览</p>
      </div>

      {/* 地图占位 */}
      <div className="mx-5 mt-4 bg-white rounded-2xl shadow-sm overflow-hidden h-44 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
          {/* 简易地图网格 */}
          <svg width="100%" height="100%" className="opacity-20">
            {[0,1,2,3,4,5,6,7].map(i => (
              <line key={`h${i}`} x1="0" y1={`${i*14}%`} x2="100%" y2={`${i*14}%`} stroke="#666" strokeWidth="0.5" />
            ))}
            {[0,1,2,3,4,5,6,7,8,9,10].map(i => (
              <line key={`v${i}`} x1={`${i*10}%`} y1="0" x2={`${i*10}%`} y2="100%" stroke="#666" strokeWidth="0.5" />
            ))}
          </svg>
          <div className="absolute flex flex-col items-center gap-1">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-blue-500 rounded-full absolute top-8 left-12" />
            <div className="w-2 h-2 bg-blue-500 rounded-full absolute top-4 right-10" />
            <div className="w-2 h-2 bg-green-500 rounded-full absolute bottom-4 left-6" />
            <MapPin className="w-5 h-5 text-red-500" />
            <span className="text-xs text-gray-500 bg-white/80 px-2 py-0.5 rounded-full">您的位置</span>
          </div>
        </div>
        <div className="absolute top-3 right-3 bg-white rounded-xl px-3 py-1.5 shadow text-xs text-gray-500 flex items-center gap-1">
          <Navigation className="w-3 h-3" />
          北京市朝阳区
        </div>
      </div>

      {/* 分类筛选 */}
      <div className="px-5 mt-4 flex gap-2 overflow-x-auto pb-1">
        {['全部', '殡仪馆', '公墓', '殡葬用品', '花店'].map(cat => (
          <button
            key={cat}
            onClick={() => setNearbyFilter(cat)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all ${nearbyFilter === cat ? 'bg-[#2E4E7E] text-white' : 'bg-white text-gray-600 shadow-sm'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 服务列表 */}
      <div className="px-5 mt-4 space-y-3">
        {filteredNearby.map(svc => (
          <div key={svc.id} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${
                svc.type === '殡仪馆' ? 'bg-blue-50' :
                svc.type === '公墓' ? 'bg-green-50' :
                svc.type === '花店' ? 'bg-pink-50' : 'bg-orange-50'
              }`}>
                {svc.type === '殡仪馆' ? '🏛️' : svc.type === '公墓' ? '⛪' : svc.type === '花店' ? '💐' : '🧧'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-800 truncate">{svc.name}</span>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full flex-shrink-0">{svc.type}</span>
                </div>
                <div className="flex items-center gap-3 mt-1.5">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span className="text-xs text-gray-500">{svc.rating}</span>
                  </div>
                  <span className="text-xs text-gray-400">📍 {svc.distance}</span>
                  <span className="text-xs text-gray-400">🕐 {svc.hours}</span>
                </div>
                <div className="text-xs text-gray-400 mt-1">📞 {svc.phone}</div>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button className="flex-1 py-2 bg-[#2E4E7E]/10 text-[#2E4E7E] rounded-xl text-sm">导航前往</button>
              <button className="flex-1 py-2 bg-gray-100 text-gray-600 rounded-xl text-sm">拨打电话</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  // ========== 民俗专家页面 ==========
  const renderExpertPage = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('encyclopedia')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">民俗专家</h1>
        </div>
        <p className="text-white/70 text-sm mt-1">专业白事顾问，解答各地丧葬习俗</p>
      </div>

      {/* 今日统计 */}
      <div className="mx-5 mt-4 bg-gradient-to-r from-[#C9A962]/20 to-amber-100 rounded-2xl p-4 flex items-center gap-4">
        <div className="text-3xl">📚</div>
        <div>
          <div className="text-gray-700 font-medium text-sm">今日已解答</div>
          <div className="text-2xl font-bold text-[#2E4E7E]">342 <span className="text-sm font-normal text-gray-500">个问题</span></div>
        </div>
      </div>

      {/* 专家列表 */}
      <div className="px-5 mt-5 space-y-4">
        {experts.map(expert => (
          <div key={expert.id} className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0">
                {expert.emoji}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-800">{expert.name}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-sm text-gray-600">{expert.rating}</span>
                  </div>
                </div>
                <div className="text-xs text-[#2E4E7E] bg-[#2E4E7E]/10 px-2 py-0.5 rounded-full inline-block mt-1">
                  {expert.region}
                </div>
                <div className="text-sm text-gray-600 mt-2 leading-relaxed">{expert.specialty}</div>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs text-gray-400">已解答 {expert.answeredCount.toLocaleString()} 个问题</span>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-xs text-gray-400">咨询方式：</span>
                  {expert.methods.map(m => (
                    <span key={m} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{m}</span>
                  ))}
                </div>
              </div>
            </div>
            <button className="w-full mt-4 py-3 bg-[#2E4E7E] text-white rounded-xl font-medium text-sm">
              立即咨询
            </button>
          </div>
        ))}
      </div>
    </div>
  )

  // ========== AI族谱生成页面 ==========
  const renderFamilyTreePage = () => {
    const generations = [1, 2, 3, 4]
    const genLabels: Record<number, string> = { 1: '祖父母辈', 2: '父母辈', 3: '本人', 4: '子女辈' }
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => setCurrentPage('profile')} className="text-white">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <h1 className="text-white font-bold text-xl">AI族谱</h1>
            </div>
            <button
              onClick={handleAiGenerate}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-all ${
                aiGenerating ? 'bg-white/20 text-white/60' : 'bg-white/20 text-white active:scale-95'
              }`}
            >
              {aiGenerating ? (
                <>
                  <div className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  生成中…
                </>
              ) : (
                <>🤖 AI生成</>
              )}
            </button>
          </div>
          <p className="text-white/70 text-sm mt-2">记录家族传承，留存生命印记</p>
        </div>

        {/* 族谱可视化树形图 */}
        <div className="px-5 mt-5">
          <div className="bg-white rounded-2xl p-5 shadow-sm overflow-x-auto">
            <div className="min-w-[280px]">
              {generations.map(gen => {
                const members = familyMembers.filter(m => m.generation === gen)
                if (members.length === 0) return null
                return (
                  <div key={gen}>
                    <div className="text-xs text-gray-400 text-center mb-2">{genLabels[gen]}</div>
                    <div className="flex justify-center gap-3 mb-1">
                      {members.map(member => (
                        <div
                          key={member.id}
                          className={`flex flex-col items-center px-3 py-2 rounded-xl min-w-[64px] ${
                            member.isUser
                              ? 'bg-[#2E4E7E] text-white'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          <span className="text-xl">{member.isUser ? '👤' : gen <= 2 ? '👴' : '🧒'}</span>
                          <span className="text-xs font-medium mt-1 text-center leading-tight">{member.name}</span>
                          <span className={`text-[10px] mt-0.5 ${member.isUser ? 'text-white/70' : 'text-gray-400'}`}>
                            {member.relation}
                          </span>
                        </div>
                      ))}
                    </div>
                    {/* 连接线 */}
                    {gen < 4 && (
                      <div className="flex justify-center mb-2">
                        <div className="w-px h-5 bg-gray-300" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* 成员列表 */}
        <div className="px-5 mt-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-gray-800">家族成员 ({familyMembers.length}人)</h3>
            <button
              onClick={() => setShowAddMember(!showAddMember)}
              className="flex items-center gap-1 text-[#2E4E7E] text-sm"
            >
              <Plus className="w-4 h-4" />
              添加成员
            </button>
          </div>

          {showAddMember && (
            <div className="bg-white rounded-2xl p-4 shadow-sm mb-3 space-y-3">
              <input
                value={newMemberName}
                onChange={e => setNewMemberName(e.target.value)}
                placeholder="姓名"
                className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
              />
              <div className="flex gap-2">
                {['祖父母辈(1)', '父母辈(2)', '兄弟姐妹(3)', '子女辈(4)'].map((label, i) => (
                  <button
                    key={i}
                    onClick={() => setNewMemberRelation(String(i + 1))}
                    className={`flex-1 py-2 rounded-xl text-xs transition-all ${
                      newMemberRelation === String(i + 1) ? 'bg-[#2E4E7E] text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                onClick={handleAddFamilyMember}
                className="w-full py-3 bg-[#2E4E7E] text-white rounded-xl text-sm font-medium"
              >
                确认添加
              </button>
            </div>
          )}

          <div className="space-y-2">
            {familyMembers.map(member => (
              <div key={member.id} className="bg-white rounded-xl px-4 py-3 shadow-sm flex items-center gap-3">
                <span className="text-xl">{member.isUser ? '👤' : member.generation <= 2 ? '👴' : '🧒'}</span>
                <div className="flex-1">
                  <span className="font-medium text-gray-800 text-sm">{member.name}</span>
                  <span className="text-gray-400 text-xs ml-2">{member.relation}</span>
                </div>
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">
                  第{member.generation}代
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 导出按钮 */}
        <div className="px-5 mt-5">
          <button className="w-full py-4 bg-gradient-to-r from-[#C9A962] to-amber-500 text-white rounded-2xl font-medium flex items-center justify-center gap-2">
            <Save className="w-5 h-5" />
            导出族谱
          </button>
        </div>
      </div>
    )
  }

  // ========== 我的订单页面 ==========
  const renderOrdersPage = () => {
    const orders = [
      { id: 'ORD20260401', service: '殡仪服务预约', status: '进行中', date: '2026-04-01', amount: '¥8,800', statusColor: 'text-blue-600 bg-blue-50', detail: '专属顾问已联系，等待确认服务时间' },
      { id: 'ORD20260320', service: '墓地认购 — 八达岭陵园', status: '已完成', date: '2026-03-20', amount: '¥32,000', statusColor: 'text-green-600 bg-green-50', detail: '墓地已确认，证书已寄出' },
      { id: 'ORD20260310', service: '白事商品 × 3件', status: '已完成', date: '2026-03-10', amount: '¥1,260', statusColor: 'text-green-600 bg-green-50', detail: '寿衣、白菊花束、佛珠已发货' },
    ]
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('profile')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-medium">我的订单</h1>
          </div>
        </div>
        <div className="p-5 space-y-3">
          {orders.map(order => (
            <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-800">{order.service}</span>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${order.statusColor}`}>{order.status}</span>
              </div>
              <p className="text-xs text-gray-400 mb-2">{order.detail}</p>
              <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                <span className="text-xs text-gray-400">{order.date} · {order.id}</span>
                <span className="text-sm font-bold text-[#2E4E7E]">{order.amount}</span>
              </div>
            </div>
          ))}
          {orders.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>暂无订单</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  // ========== 隐私保护页面 ==========
  const renderPrivacyPage = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('profile')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-medium">隐私保护</h1>
        </div>
      </div>
      <div className="p-5 space-y-4">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
          <Shield className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
          <p className="text-xs text-amber-700">您的隐私保护设置将在系统确认您离世后自动执行，确保个人信息不被滥用。</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">身后数据处理</p>
          </div>
          <div className="flex items-center justify-between p-4 border-b border-gray-50">
            <div>
              <div className="text-sm font-medium text-gray-800">自动清除手机数据</div>
              <div className="text-xs text-gray-400 mt-0.5">聊天记录、照片、隐私文件将被安全删除</div>
            </div>
            <button
              onClick={() => setPrivacySettings(s => ({ ...s, autoErase: !s.autoErase }))}
              className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${privacySettings.autoErase ? 'bg-[#9C2B2B]' : 'bg-gray-200'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${privacySettings.autoErase ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
          <div className="flex items-center justify-between p-4 border-b border-gray-50">
            <div>
              <div className="text-sm font-medium text-gray-800">设备锁定保护</div>
              <div className="text-xs text-gray-400 mt-0.5">离世后设备自动锁定，防止他人访问</div>
            </div>
            <button
              onClick={() => setPrivacySettings(s => ({ ...s, lockDevice: !s.lockDevice }))}
              className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${privacySettings.lockDevice ? 'bg-[#2E4E7E]' : 'bg-gray-200'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${privacySettings.lockDevice ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
          <div className="flex items-center justify-between p-4">
            <div>
              <div className="text-sm font-medium text-gray-800">通知紧急联系人</div>
              <div className="text-xs text-gray-400 mt-0.5">自动向联系人发送数字遗产移交通知</div>
            </div>
            <button
              onClick={() => setPrivacySettings(s => ({ ...s, notifyContacts: !s.notifyContacts }))}
              className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${privacySettings.notifyContacts ? 'bg-[#2E4E7E]' : 'bg-gray-200'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${privacySettings.notifyContacts ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">数字遗产执行人</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#2E4E7E]/10 rounded-full flex items-center justify-center text-[#2E4E7E] font-bold text-sm">
              {privacySettings.dataExecutorName.slice(0, 1)}
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-800">{privacySettings.dataExecutorName}</div>
              <div className="text-xs text-gray-400">负责执行数字资产移交与数据清理</div>
            </div>
            <button
              onClick={() => setCurrentPage('contacts')}
              className="text-xs text-[#2E4E7E] font-medium"
            >
              更换
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">账号注销计划</p>
          <div className="space-y-2">
            {['微信', '支付宝', '微博', '抖音'].map(app => (
              <div key={app} className="flex items-center justify-between py-1">
                <span className="text-sm text-gray-700">{app}</span>
                <span className="text-xs px-2 py-1 bg-green-50 text-green-600 rounded-full">已设置注销</span>
              </div>
            ))}
            <button className="mt-2 w-full py-2 border border-dashed border-gray-300 rounded-xl text-sm text-gray-400 flex items-center justify-center gap-1">
              <Plus className="w-4 h-4" />
              添加账号
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  // ========== 地域风俗页面 ==========
  const renderCustomsPage = () => {
    const regions = [
      { name: '北京', custom: '讲究"三七"烧纸、头七守灵，土葬向火化过渡，注重告别仪式排场。', color: 'bg-red-50 text-red-700 border-red-100' },
      { name: '广东', custom: '潮汕地区保留传统纸扎祭品文化，客家人重视"捡金"迁葬习俗，粤语地区流行海葬。', color: 'bg-orange-50 text-orange-700 border-orange-100' },
      { name: '四川', custom: '川西坝子盛行"坐夜"守灵，道教影响深，纸钱焚烧量大，出殡队伍讲究仪仗规模。', color: 'bg-blue-50 text-blue-700 border-blue-100' },
      { name: '山东', custom: '儒家文化影响下重孝道，丧期穿麻衣戴孝，三年忌期有多项祭祀节点。', color: 'bg-green-50 text-green-700 border-green-100' },
      { name: '西藏', custom: '天葬为藏传佛教传统，视为灵魂升天之路；水葬和火葬因身份地位而异。', color: 'bg-purple-50 text-purple-700 border-purple-100' },
      { name: '新疆', custom: '穆斯林聚居区遵循伊斯兰土葬礼仪，亡者三日内下葬，禁止焚烧纸钱。', color: 'bg-teal-50 text-teal-700 border-teal-100' },
    ]
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setCurrentPage('encyclopedia')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">地域风俗</h1>
          </div>
          <p className="text-white/70 text-sm">中国各地殡葬文化与民间习俗</p>
        </div>
        <div className="p-5 space-y-3">
          {regions.map(r => (
            <div key={r.name} className={`rounded-2xl p-4 border ${r.color}`}>
              <div className="font-medium text-base mb-1">{r.name}</div>
              <p className="text-sm leading-relaxed opacity-90">{r.custom}</p>
            </div>
          ))}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-medium text-gray-800 mb-2">通用禁忌</h3>
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
              <li>忌在丧期举办喜事</li>
              <li>白事期间忌穿红色</li>
              <li>守灵期间不可熄灯</li>
              <li>头七前避免过多迁动遗体</li>
            </ul>
          </div>
        </div>
      </div>
    )
  }

  // ========== 政策解读页面 ==========
  const renderPolicyPage = () => {
    const policies = [
      { title: '殡葬管理条例（2012修订版）', summary: '明确火化区范围、骨灰处理方式及殡仪机构资质要求，禁止乱建坟墓。', tag: '国家法规', year: '2012' },
      { title: '节地生态安葬奖补政策', summary: '各省市对海葬、树葬、草坪葬等生态葬式给予500-5000元不等补贴，鼓励节约土地资源。', tag: '惠民政策', year: '2016' },
      { title: '民政部殡葬服务价格改革通知', summary: '推进殡仪馆基本服务政府定价，公墓价格备案制，打击价格垄断。', tag: '价格监管', year: '2020' },
      { title: '数字遗产继承暂行办法（征求意见稿）', summary: '明确社交账号、数字资产、虚拟财产的继承权归属，平台须在60日内配合移交。', tag: '数字权益', year: '2024' },
      { title: '器官捐献与移植条例', summary: '规范器官捐献登记、摘取、移植全流程，保障捐献者及家属权益。', tag: '器官捐献', year: '2023' },
    ]
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setCurrentPage('encyclopedia')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">政策解读</h1>
          </div>
          <p className="text-white/70 text-sm">殡葬相关法规与惠民政策</p>
        </div>
        <div className="p-5 space-y-3">
          {policies.map((p, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs px-2 py-0.5 bg-[#2E4E7E]/10 text-[#2E4E7E] rounded-full">{p.tag}</span>
                <span className="text-xs text-gray-400">{p.year}年</span>
              </div>
              <h3 className="text-sm font-medium text-gray-800 mb-1">{p.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{p.summary}</p>
            </div>
          ))}
          <div className="bg-[#C9A962]/10 rounded-2xl p-4 border border-[#C9A962]/30">
            <p className="text-xs text-[#8B6914]">💡 以上为参考信息，具体执行请以当地民政部门公告为准。</p>
          </div>
        </div>
      </div>
    )
  }

  // ========== 生命教育页面 ==========
  const renderLifeEduPage = () => {
    const topics = [
      { icon: '🌱', title: '什么是死亡？', desc: '从生物学、哲学、宗教三个维度理解生命的终结', tag: '基础认知' },
      { icon: '💬', title: '如何与孩子谈论死亡', desc: '不同年龄段儿童的死亡认知特点及沟通技巧', tag: '家庭教育' },
      { icon: '🧠', title: '哀伤的五个阶段', desc: '库伯勒-罗斯模型：否认、愤怒、协商、抑郁、接受', tag: '心理健康' },
      { icon: '📝', title: '生前预嘱的意义', desc: '为什么应该在清醒时写下医疗意愿，如何保障自主决定权', tag: '临终规划' },
      { icon: '♻️', title: '生态葬与可持续告别', desc: '海葬、树葬、草坪葬的环境影响与实践指南', tag: '环保理念' },
      { icon: '🌏', title: '世界各地的告别仪式', desc: '从墨西哥亡灵节到日本盂兰盆节，感受多元的死亡文化', tag: '文化多样' },
    ]
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setCurrentPage('encyclopedia')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">生命教育</h1>
          </div>
          <p className="text-white/70 text-sm">理解死亡，更好地活着</p>
        </div>
        <div className="p-5 space-y-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
            <div className="text-3xl mb-2">🕯️</div>
            <p className="text-sm text-gray-600 leading-relaxed">
              "死亡不是生命的对立面，而是生命的一部分。"
            </p>
            <p className="text-xs text-gray-400 mt-1">— 村上春树《挪威的森林》</p>
          </div>
          {topics.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 shadow-sm flex items-start gap-3">
              <div className="text-2xl">{t.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-gray-800">{t.title}</span>
                  <span className="text-xs px-1.5 py-0.5 bg-[#C9A962]/15 text-[#8B6914] rounded">{t.tag}</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // ========== 生命剧场页面 ==========
  const renderTheaterPage = () => {
    const memories = memorials.length > 0 ? memorials : [
      { id: 'demo', name: '张建国', birthDate: '1950-03-12', deathDate: '2024-11-05', avatar: '👴', biography: '' }
    ]
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-pink-700 to-pink-600 pt-12 pb-6 px-5">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setCurrentPage('home')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">生命剧场</h1>
          </div>
          <p className="text-white/80 text-sm">AI 将照片与记忆编织成永恒的故事</p>
        </div>
        <div className="p-5 space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-medium text-gray-800 mb-3">选择主角</h3>
            <div className="flex gap-3 overflow-x-auto pb-1">
              {memories.map(m => (
                <div key={m.id} className="flex flex-col items-center gap-1 shrink-0">
                  <div className="w-14 h-14 bg-pink-100 rounded-full flex items-center justify-center text-2xl border-2 border-pink-300">
                    {m.avatar}
                  </div>
                  <span className="text-xs text-gray-600 whitespace-nowrap">{m.name}</span>
                </div>
              ))}
              <div
                onClick={() => setCurrentPage('memorial')}
                className="flex flex-col items-center gap-1 shrink-0 cursor-pointer"
              >
                <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center border-2 border-dashed border-gray-300">
                  <Plus className="w-5 h-5 text-gray-400" />
                </div>
                <span className="text-xs text-gray-400">添加</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-medium text-gray-800 mb-3">选择风格</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { style: '温情纪录片', desc: 'AI 自动剪辑家庭照片，配乐讲述', icon: '🎬', color: 'bg-amber-50 border-amber-200' },
                { style: '弹幕互动回忆', desc: '亲友实时发送弹幕悼念留言', icon: '💬', color: 'bg-blue-50 border-blue-200' },
                { style: 'AI 数字分身', desc: '生成数字分身用于告别仪式', icon: '🤖', color: 'bg-purple-50 border-purple-200' },
                { style: '生命时间线', desc: '重要节点可视化人生地图', icon: '🗺️', color: 'bg-green-50 border-green-200' },
              ].map((s, i) => (
                <div key={i} className={`rounded-xl p-3 border ${s.color} cursor-pointer active:scale-95 transition-transform`}>
                  <div className="text-xl mb-1">{s.icon}</div>
                  <div className="text-sm font-medium text-gray-800">{s.style}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-5 text-white">
            <div className="text-lg font-bold mb-1">AI 生成预览</div>
            <p className="text-sm text-white/80 mb-4">上传照片后，AI 将在 5 分钟内生成专属生命故事短片</p>
            <div className="flex gap-3">
              <button className="flex-1 py-2.5 bg-white/20 rounded-xl text-sm font-medium">
                上传照片
              </button>
              <button
                onClick={() => setCurrentPage('vigil')}
                className="flex-1 py-2.5 bg-white rounded-xl text-sm font-medium text-pink-600"
              >
                查看范例
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ========== 文章详情页面 ==========
  const renderArticlePage = () => {
    if (!selectedArticle) return null
    return (
      <div className="bg-white min-h-screen pb-20">
        <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => { setSelectedArticle(null); setCurrentPage('encyclopedia') }} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <span className="text-white/80 text-sm">{selectedArticle.tag}</span>
          </div>
        </div>
        <div className="p-5">
          <h1 className="text-xl font-bold text-gray-900 mb-4 leading-snug">{selectedArticle.title}</h1>
          <div className="text-sm text-gray-600 leading-7 whitespace-pre-line">{selectedArticle.content}</div>
        </div>
      </div>
    )
  }

  // ========== 积分中心页面 ==========
  const renderPointsPage = () => {
    const earnTasks = [
      { id: 'daily-checkin', icon: '📅', title: '每日签到', desc: '每天打开 App 签到', pts: 5, type: '每日' },
      { id: 'counsel-other', icon: '💬', title: '心理援助他人', desc: '在社区回复一位求助用户', pts: 30, type: '社区互助' },
      { id: 'fill-will', icon: '📝', title: '完善遗嘱', desc: '填写并保存遗嘱内容', pts: 50, type: '规划' },
      { id: 'fill-medical', icon: '🏥', title: '填写医疗意愿', desc: '完成医疗意愿表', pts: 50, type: '规划' },
      { id: 'vigil-candle', icon: '🕯️', title: '参与网络公祭', desc: '为他人点燃一根蜡烛', pts: 15, type: '社区互助' },
      { id: 'eco-plant', icon: '🌱', title: '生态葬浇水', desc: '在生态游戏中浇水', pts: 10, type: '每日' },
      { id: 'invite-family', icon: '👨‍👩‍👧', title: '邀请家人加入', desc: '成功邀请一位家人注册', pts: 100, type: '推广' },
      { id: 'share-article', icon: '📖', title: '分享生命百科', desc: '分享一篇文章给好友', pts: 20, type: '传播' },
    ]
    const redeemItems = [
      { pts: 100, title: '白事商城 ¥10 优惠券', icon: '🎫', color: 'bg-orange-50 border-orange-200', textColor: 'text-orange-700' },
      { pts: 300, title: '殡葬服务 9 折券', icon: '🎟️', color: 'bg-blue-50 border-blue-200', textColor: 'text-blue-700' },
      { pts: 500, title: '墓地维护一个月', icon: '🪦', color: 'bg-green-50 border-green-200', textColor: 'text-green-700' },
      { pts: 800, title: '升天宝免首期', icon: '✨', color: 'bg-purple-50 border-purple-200', textColor: 'text-purple-700' },
      { pts: 1000, title: '季度鲜花祭奠服务', icon: '💐', color: 'bg-pink-50 border-pink-200', textColor: 'text-pink-700' },
      { pts: 2000, title: '年度专属祭扫服务', icon: '🏆', color: 'bg-amber-50 border-amber-200', textColor: 'text-amber-700' },
    ]
    const categoryColors: Record<string, string> = {
      '每日': 'bg-green-100 text-green-700',
      '社区互助': 'bg-blue-100 text-blue-700',
      '规划': 'bg-purple-100 text-purple-700',
      '推广': 'bg-orange-100 text-orange-700',
      '传播': 'bg-pink-100 text-pink-700',
    }
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        {/* 顶部积分卡 */}
        <div className="bg-gradient-to-br from-[#2E4E7E] to-[#1a3358] pt-12 pb-8 px-5">
          <div className="flex items-center gap-3 mb-5">
            <button onClick={() => setCurrentPage('profile')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">生命积分</h1>
          </div>
          <div className="bg-white/10 rounded-2xl p-5 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">当前积分</p>
                <div className="text-4xl font-bold text-[#C9A962] mt-1">{treePoints}</div>
                <p className="text-white/50 text-xs mt-1">积分越高，身后服务越优质</p>
              </div>
              <div className="text-right">
                <div className="text-white/60 text-xs mb-2">本月已获</div>
                <div className="text-xl font-bold text-white">+{completedTasks.length * 25}</div>
                <button
                  onClick={() => setCurrentPage('eco-game')}
                  className="mt-2 text-xs px-3 py-1 bg-[#C9A962] text-white rounded-full"
                >
                  去种树 →
                </button>
              </div>
            </div>
            {/* 积分进度 */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-white/50 mb-1">
                <span>距下一等级</span>
                <span>{Math.max(0, 500 - treePoints)} 分</span>
              </div>
              <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#C9A962] rounded-full"
                  style={{ width: `${Math.min(100, (treePoints / 500) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-4">
          {/* 兑换区 */}
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">积分兑换</h2>
            <div className="grid grid-cols-2 gap-3">
              {redeemItems.map((item, i) => {
                const canRedeem = treePoints >= item.pts
                return (
                  <div key={i} className={`rounded-2xl p-3 border ${item.color} relative overflow-hidden`}>
                    {!canRedeem && <div className="absolute inset-0 bg-white/60" />}
                    <div className="text-xl mb-1">{item.icon}</div>
                    <div className={`text-xs font-medium ${item.textColor} leading-tight`}>{item.title}</div>
                    <div className={`text-xs mt-1.5 font-bold ${canRedeem ? item.textColor : 'text-gray-400'}`}>{item.pts} 积分</div>
                    {canRedeem && (
                      <button
                        onClick={() => setTreePoints(p => p - item.pts)}
                        className={`mt-2 w-full py-1 text-xs font-medium rounded-lg bg-white/60 ${item.textColor}`}
                      >
                        立即兑换
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* 赚取任务 */}
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">获取积分</h2>
            <div className="space-y-2">
              {earnTasks.map(task => {
                const done = completedTasks.includes(task.id)
                return (
                  <div key={task.id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
                    <div className="text-2xl">{task.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-800">{task.title}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded ${categoryColors[task.type] || 'bg-gray-100 text-gray-500'}`}>{task.type}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5 truncate">{task.desc}</p>
                    </div>
                    <div className="text-right shrink-0">
                      {done ? (
                        <span className="text-xs text-green-500 flex items-center gap-1"><Check className="w-3 h-3" />已完成</span>
                      ) : (
                        <button
                          onClick={() => {
                            setCompletedTasks(prev => [...prev, task.id])
                            setTreePoints(p => p + task.pts)
                          }}
                          className="text-xs px-3 py-1.5 bg-[#2E4E7E] text-white rounded-full"
                        >
                          +{task.pts}分
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 积分说明 */}
          <div className="bg-[#2E4E7E]/5 rounded-2xl p-4 border border-[#2E4E7E]/10">
            <h3 className="text-xs font-semibold text-[#2E4E7E] mb-2">积分制度说明</h3>
            <ul className="text-xs text-gray-500 space-y-1">
              <li>• 积分永久有效，不设清零规则</li>
              <li>• 社区互助类任务积分是普通任务的 2 倍</li>
              <li>• 帮助 10 位以上用户可解锁「守护者」称号，享受全年 9 折</li>
              <li>• 积分可与「升天宝」分期优惠叠加使用</li>
            </ul>
          </div>
        </div>
      </div>
    )
  }

  // ========== 火化险页面 ==========
  const renderInsurancePage = () => {
    const plans = [
      {
        name: '火化基础险',
        price: '¥299/年',
        tag: '最受欢迎',
        tagColor: 'bg-orange-500',
        features: ['不满意可申请重烧一次', '服务质量保障金 ¥5,000', '24小时投诉通道', '指定火化师服务'],
        color: 'border-orange-300 bg-orange-50',
      },
      {
        name: '全程殡葬险',
        price: '¥699/年',
        tag: '推荐',
        tagColor: 'bg-[#2E4E7E]',
        features: ['火化险全部权益', '殡仪服务延误赔付', '墓地纠纷法律援助', '家属心理援助 3 次', '意外身故极速理赔'],
        color: 'border-[#2E4E7E] bg-blue-50',
      },
      {
        name: '数字遗产险',
        price: '¥199/年',
        tag: '',
        tagColor: '',
        features: ['数字账号被盗保障', '遗产继承法律费用赔付', '平台拒绝配合时介入协调', '区块链遗嘱公证费减免'],
        color: 'border-gray-200 bg-white',
      },
    ]
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#9C2B2B] to-[#7A2020] pt-12 pb-6 px-5">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setCurrentPage('shop')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">殡葬保障险</h1>
          </div>
          <p className="text-white/80 text-sm">不满意可申请重烧 · 全程质量护航</p>
        </div>

        <div className="p-5 space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm flex items-start gap-3">
            <div className="text-2xl">🔥</div>
            <div>
              <p className="text-sm font-medium text-gray-800">火化险核心保障</p>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                若您或家属对火化服务流程、操作规范、骨灰质量不满意，可在 7 日内申请<strong>免费重烧一次</strong>，并由平台专员全程监督。
              </p>
            </div>
          </div>

          {plans.map((plan, i) => (
            <div key={i} className={`rounded-2xl p-5 border-2 ${plan.color} relative`}>
              {plan.tag && (
                <span className={`absolute top-4 right-4 text-[10px] text-white px-2 py-0.5 rounded-full ${plan.tagColor}`}>{plan.tag}</span>
              )}
              <div className="flex items-end gap-2 mb-3">
                <span className="text-lg font-bold text-gray-900">{plan.name}</span>
                <span className="text-base font-bold text-[#9C2B2B] ml-auto">{plan.price}</span>
              </div>
              <ul className="space-y-1.5">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-xs text-gray-600">
                    <Check className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`mt-4 w-full py-2.5 rounded-xl text-sm font-medium ${i === 1 ? 'bg-[#2E4E7E] text-white' : 'bg-gray-900/10 text-gray-700'}`}>
                立即投保
              </button>
            </div>
          ))}

          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 text-xs text-amber-700 space-y-1">
            <p className="font-medium">理赔须知</p>
            <p>• 投保后 30 天内生效，重烧申请需提交现场照片或证明材料</p>
            <p>• 积分用户享受保费 9.5 折优惠（需 300 积分以上）</p>
            <p>• 与「升天宝」分期用户可组合购买，首年免保费</p>
          </div>
        </div>
      </div>
    )
  }

  // ========== 拼单火化页面 ==========
  const renderGroupCremationPage = () => {
    const groups = [
      { id: 'g1', title: '北京八宝山·3人拼单', current: 2, target: 3, discount: '8折', deadline: '剩 2 天', price: 3200, originalPrice: 4000, tags: ['火化+骨灰盒', '家属陪同'], hot: true },
      { id: 'g2', title: '上海龙华·5人拼单', current: 3, target: 5, discount: '7折', deadline: '剩 4 天', price: 2800, originalPrice: 4000, tags: ['标准火化', '证书快办'], hot: false },
      { id: 'g3', title: '广州·10人超级拼单', current: 6, target: 10, discount: '6折', deadline: '剩 7 天', price: 2400, originalPrice: 4000, tags: ['大批量优先排班', '家属休息室', '专车接送'], hot: false },
      { id: 'g4', title: '成都·3人拼单（生态葬）', current: 1, target: 3, discount: '8折', deadline: '剩 3 天', price: 1600, originalPrice: 2000, tags: ['树葬', '环保证书', '积分 ×2'], hot: false },
    ]
    const tiers = [
      { people: 3, discount: '8折', saving: '省约 ¥800' },
      { people: 5, discount: '7折', saving: '省约 ¥1,200' },
      { people: 10, discount: '6折', saving: '省约 ¥1,600' },
    ]
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        {/* 头部 */}
        <div className="bg-gradient-to-br from-violet-700 to-purple-800 pt-12 pb-6 px-5">
          <div className="flex items-center gap-3 mb-3">
            <button onClick={() => setCurrentPage('shop')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">拼单火化</h1>
            <span className="ml-auto text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">人越多越省钱</span>
          </div>
          <p className="text-white/70 text-sm">联合多位家庭集中预约，共享档期折扣</p>

          {/* 折扣梯度展示 */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {tiers.map(t => (
              <div key={t.people} className="bg-white/10 rounded-xl p-2.5 text-center border border-white/20">
                <div className="text-white font-bold text-lg">{t.discount}</div>
                <div className="text-white/60 text-[10px] mt-0.5">{t.people}人成团</div>
                <div className="text-[#C9A962] text-[10px] mt-0.5">{t.saving}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 space-y-4">
          {/* 说明 */}
          <div className="bg-violet-50 border border-violet-200 rounded-2xl p-4 text-xs text-violet-700 space-y-1">
            <p className="font-medium">📋 参团说明</p>
            <p>• 拼单成功后，所有成员在同一档期（同一天）完成火化</p>
            <p>• 家属全程在不同等候室，隐私独立，互不干扰</p>
            <p>• 若拼单未成功，全额退款，不扣任何手续费</p>
            <p>• 积分会员额外享受优先排班权益</p>
          </div>

          {/* 拼团列表 */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-gray-700">进行中的拼单</h2>
              <button className="text-xs text-violet-600 font-medium">发起新拼单 +</button>
            </div>
            <div className="space-y-3">
              {groups.map(g => {
                const isJoined = joinedGroupId === g.id
                const pct = Math.round((g.current / g.target) * 100)
                return (
                  <div key={g.id} className={`bg-white rounded-2xl p-4 shadow-sm border-2 transition-all ${isJoined ? 'border-violet-400' : 'border-transparent'}`}>
                    {/* 标题行 */}
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium text-gray-800">{g.title}</span>
                        {g.hot && <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded-full">🔥 热拼</span>}
                        {isJoined && <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded-full">已参团</span>}
                      </div>
                      <span className="text-xs text-gray-400 shrink-0 ml-2">{g.deadline}</span>
                    </div>

                    {/* 标签 */}
                    <div className="flex gap-1.5 flex-wrap mb-3">
                      {g.tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{tag}</span>
                      ))}
                    </div>

                    {/* 进度条 */}
                    <div className="mb-2">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>已拼 {g.current} 人</span>
                        <span>目标 {g.target} 人 · {g.discount}</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-gray-400 mt-1">还差 {g.target - g.current} 人成团</div>
                    </div>

                    {/* 价格 + 按钮 */}
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                      <div>
                        <span className="text-lg font-bold text-violet-700">¥{g.price.toLocaleString()}</span>
                        <span className="text-xs text-gray-400 line-through ml-1.5">¥{g.originalPrice.toLocaleString()}</span>
                      </div>
                      {isJoined ? (
                        <button
                          onClick={() => { setJoinedGroupId(null); setGroupJoinDone(false) }}
                          className="text-xs px-4 py-2 bg-gray-100 text-gray-500 rounded-xl"
                        >
                          退出拼单
                        </button>
                      ) : (
                        <button
                          onClick={() => { setJoinedGroupId(g.id); setGroupJoinDone(false) }}
                          className="text-xs px-4 py-2 bg-violet-600 text-white rounded-xl font-medium"
                        >
                          参与拼单
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 已成团 */}
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">近期已成团</h2>
            <div className="space-y-2">
              {[
                { title: '北京·5人团', date: '2026-04-01', saving: '省 ¥1,200', members: 5 },
                { title: '深圳·3人团', date: '2026-03-28', saving: '省 ¥800', members: 3 },
              ].map((r, i) => (
                <div key={i} className="bg-white rounded-xl px-4 py-3 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-sm text-gray-700">{r.title}</span>
                    <div className="text-xs text-gray-400 mt-0.5">{r.date} · {r.members}人成功拼单</div>
                  </div>
                  <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">{r.saving}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 参团成功弹窗 */}
        {joinedGroupId && !groupJoinDone && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5">
            <div className="bg-white rounded-3xl p-6 w-full max-w-sm text-center">
              <div className="text-4xl mb-3">🎉</div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">参团成功！</h3>
              <p className="text-gray-500 text-sm mb-4">拼单成功后系统将通知您确认档期，全额预付后锁定折扣价</p>
              <button
                onClick={() => setGroupJoinDone(true)}
                className="w-full py-3 bg-violet-600 text-white rounded-2xl font-medium"
              >
                好的，等待成团通知
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ========== 周边服务地图页面 ==========
  const renderNearbyMapPage = () => {
    const locations = [
      { id: '1', name: '北京市第一殡仪馆', type: '殡仪馆', address: '朝阳区东坝北里1号', phone: '010-88888881', hours: '24小时', distance: '2.3km', rating: 4.5, lat: 38, lng: 62 },
      { id: '2', name: '长安殡葬服务中心', type: '殡仪馆', address: '海淀区清河中街68号', phone: '010-88888882', hours: '24小时', distance: '5.6km', rating: 4.4, lat: 28, lng: 30 },
      { id: '3', name: '八达岭陵园', type: '公墓', address: '延庆区八达岭镇延岭路', phone: '010-77777771', hours: '08:00-17:30', distance: '45km', rating: 4.8, lat: 15, lng: 20 },
      { id: '4', name: '天寿陵园', type: '公墓', address: '昌平区南口镇天寿路', phone: '010-77777772', hours: '07:30-18:00', distance: '38km', rating: 4.6, lat: 20, lng: 45 },
      { id: '5', name: '裕龙殡葬用品店', type: '殡葬用品', address: '丰台区马家堡东路9号', phone: '010-66666661', hours: '09:00-20:00', distance: '1.1km', rating: 4.3, lat: 72, lng: 50 },
      { id: '6', name: '思念鲜花店', type: '花店', address: '西城区长椿街42号', phone: '010-55555551', hours: '08:00-21:00', distance: '0.8km', rating: 4.7, lat: 60, lng: 40 },
      { id: '7', name: '北京八宝山殡仪馆', type: '殡仪馆', address: '石景山区鲁谷路甲1号', phone: '010-88888883', hours: '24小时', distance: '8.2km', rating: 4.9, lat: 50, lng: 22 },
      { id: '8', name: '永安公墓', type: '公墓', address: '通州区潞城镇永顺路', phone: '010-77777773', hours: '08:00-18:00', distance: '22km', rating: 4.5, lat: 42, lng: 78 },
    ]
    const categories = ['全部', '殡仪馆', '公墓', '殡葬用品', '花店']
    const typeColors: Record<string, string> = {
      '殡仪馆': 'bg-blue-100 text-blue-700',
      '公墓': 'bg-green-100 text-green-700',
      '殡葬用品': 'bg-purple-100 text-purple-700',
      '花店': 'bg-pink-100 text-pink-700',
    }
    const typePinColors: Record<string, string> = {
      '殡仪馆': 'bg-blue-500',
      '公墓': 'bg-green-600',
      '殡葬用品': 'bg-purple-500',
      '花店': 'bg-pink-500',
    }
    const filtered = nearbyMapCategory === '全部' ? locations : locations.filter(l => l.type === nearbyMapCategory)
    const selected = locations.find(l => l.id === nearbyMapSelected)

    // 评价详情弹窗
    if (nearbyMapSelected && selected) {
      const reviews = nearbyReviews[nearbyMapSelected] || []
      return (
        <div className="bg-gray-50 min-h-screen pb-20">
          <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
            <div className="flex items-center gap-3">
              <button onClick={() => setNearbyMapSelected(null)} className="text-white">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <h1 className="text-white font-medium text-lg">{selected.name}</h1>
            </div>
          </div>
          <div className="p-5 space-y-4">
            {/* 基本信息 */}
            <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[selected.type]}`}>{selected.type}</span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(selected.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                  ))}
                  <span className="text-sm font-bold text-gray-700 ml-1">{selected.rating}</span>
                </div>
              </div>
              <div className="flex items-start gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                <span>{selected.address}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                <span>{selected.hours}</span>
                <span className="text-gray-300">·</span>
                <span className="text-[#2E4E7E]">{selected.distance}</span>
              </div>
              <a href={`tel:${selected.phone}`} className="flex items-center gap-2 text-sm text-white bg-[#2E4E7E] rounded-xl px-4 py-2.5 w-full justify-center">
                <Phone className="w-4 h-4" />
                {selected.phone}
              </a>
            </div>

            {/* 用户评价 */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-gray-800">用户评价</h3>
                <span className="text-xs text-gray-400">{reviews.length} 条</span>
              </div>
              <div className="space-y-3">
                {reviews.map((r, i) => (
                  <div key={i} className="pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{r.user}</span>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star key={j} className={`w-3 h-3 ${j < r.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">{r.text}</p>
                    <p className="text-[10px] text-gray-300 mt-1">{r.date}</p>
                  </div>
                ))}
              </div>

              {/* 写评价 */}
              <div className="mt-4 pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-400 mb-2">写下你的评价</p>
                <textarea
                  value={nearbyReviewInput}
                  onChange={e => setNearbyReviewInput(e.target.value)}
                  placeholder="分享你的使用体验..."
                  className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl p-3 outline-none resize-none focus:border-[#2E4E7E]"
                  rows={3}
                />
                <button
                  onClick={() => {
                    if (!nearbyReviewInput.trim()) return
                    setNearbyReviews(prev => ({
                      ...prev,
                      [nearbyMapSelected]: [
                        { user: '我', rating: 5, text: nearbyReviewInput, date: new Date().toISOString().slice(0, 10) },
                        ...(prev[nearbyMapSelected] || [])
                      ]
                    }))
                    setNearbyReviewInput('')
                  }}
                  className="mt-2 w-full py-2.5 bg-[#2E4E7E] text-white text-sm rounded-xl font-medium"
                >
                  发布评价
                </button>
              </div>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        {/* 顶部 */}
        <div className="bg-[#2E4E7E] pt-12 pb-3 px-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <button onClick={() => setCurrentPage('home')} className="text-white">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <h1 className="text-white font-bold text-xl">周边服务</h1>
            </div>
            {/* 地图/列表切换 */}
            <div className="flex bg-white/15 rounded-lg p-0.5">
              <button
                onClick={() => setNearbyMapView('map')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${nearbyMapView === 'map' ? 'bg-white text-[#2E4E7E]' : 'text-white/70'}`}
              >
                地图
              </button>
              <button
                onClick={() => setNearbyMapView('list')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${nearbyMapView === 'list' ? 'bg-white text-[#2E4E7E]' : 'text-white/70'}`}
              >
                列表
              </button>
            </div>
          </div>
          {/* 分类过滤 */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setNearbyMapCategory(c)}
                className={`shrink-0 px-3 py-1 rounded-full text-xs transition-all ${nearbyMapCategory === c ? 'bg-white text-[#2E4E7E] font-medium' : 'bg-white/20 text-white'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* 地图视图 */}
        {nearbyMapView === 'map' && (
          <div className="relative mx-4 mt-4 bg-[#E8F0E8] rounded-2xl overflow-hidden border border-gray-200" style={{ height: 260 }}>
            {/* 网格背景模拟路网 */}
            <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2E4E7E" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              {/* 模拟道路 */}
              <line x1="0" y1="100" x2="100%" y2="100" stroke="#fff" strokeWidth="5" opacity="0.6"/>
              <line x1="0" y1="180" x2="100%" y2="180" stroke="#fff" strokeWidth="3" opacity="0.5"/>
              <line x1="120" y1="0" x2="120" y2="100%" stroke="#fff" strokeWidth="5" opacity="0.6"/>
              <line x1="260" y1="0" x2="260" y2="100%" stroke="#fff" strokeWidth="3" opacity="0.5"/>
            </svg>
            {/* 当前位置 */}
            <div className="absolute" style={{ left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }}>
              <div className="w-5 h-5 bg-blue-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] text-blue-600 whitespace-nowrap font-medium">我的位置</div>
            </div>
            {/* 位置标注 */}
            {filtered.map(loc => (
              <button
                key={loc.id}
                onClick={() => setNearbyMapSelected(loc.id)}
                style={{ position: 'absolute', left: `${loc.lng}%`, top: `${loc.lat}%`, transform: 'translate(-50%,-100%)' }}
                className="flex flex-col items-center group"
              >
                <div className={`w-7 h-7 ${typePinColors[loc.type]} rounded-full flex items-center justify-center shadow-md border-2 border-white group-active:scale-110 transition-transform`}>
                  <MapPin className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="mt-0.5 bg-white rounded px-1 py-0.5 text-[9px] text-gray-700 shadow whitespace-nowrap font-medium">
                  {loc.name.length > 8 ? loc.name.slice(0, 8) + '…' : loc.name}
                </div>
              </button>
            ))}
            {/* 图例 */}
            <div className="absolute bottom-2 left-2 bg-white/90 rounded-xl px-2 py-1.5 flex flex-col gap-1">
              {Object.entries(typePinColors).map(([type, color]) => (
                <div key={type} className="flex items-center gap-1.5">
                  <div className={`w-2.5 h-2.5 ${color} rounded-full`} />
                  <span className="text-[9px] text-gray-600">{type}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 位置卡片列表 */}
        <div className={`px-4 space-y-3 ${nearbyMapView === 'map' ? 'mt-3' : 'mt-4'}`}>
          {filtered.map(loc => {
            const reviews = nearbyReviews[loc.id] || []
            return (
              <div
                key={loc.id}
                onClick={() => setNearbyMapSelected(loc.id)}
                className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer active:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-sm font-medium text-gray-800">{loc.name}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${typeColors[loc.type]}`}>{loc.type}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-400 mb-1">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{loc.address}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span>{loc.hours}</span>
                      <span className="text-[#2E4E7E] font-medium">{loc.distance}</span>
                    </div>
                  </div>
                  <div className="text-right ml-3 shrink-0">
                    <div className="flex items-center gap-1 justify-end mb-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span className="text-sm font-bold text-gray-700">{loc.rating}</span>
                    </div>
                    <span className="text-[10px] text-gray-400">{reviews.length} 条评价</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Phone className="w-3 h-3" />{loc.phone}
                  </span>
                  <span className="text-xs text-[#2E4E7E] font-medium">查看评价 →</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // ========== 文化地图页面 ==========
  const renderCultureMapPage = () => {
    const regionsData = [
      {
        id: 'northeast', name: '东北', emoji: '🧊', color: 'bg-blue-500', textColor: 'text-blue-700', bg: 'bg-blue-50',
        desc: '满族萨满·朝鲜族礼仪',
        mapPos: { left: '68%', top: '6%' },
        provinces: [
          { name: '黑龙江', custom: '赫哲族有"鱼皮葬"传统，以鱼皮包裹遗体入土；满族萨满举行"跳神"送魂仪式，鼓声彻夜不停。' },
          { name: '吉林', custom: '朝鲜族保留传统五跪三叩首礼，亡者着传统白色寿衣，男女分开守灵。' },
          { name: '辽宁', custom: '沈阳汉族盛行唢呐开路出殡，锦州地区"摔老盆"习俗至今保留。' },
        ],
      },
      {
        id: 'north', name: '华北', emoji: '🏯', color: 'bg-teal-600', textColor: 'text-teal-700', bg: 'bg-teal-50',
        desc: '儒家礼制核心·京津冀',
        mapPos: { left: '55%', top: '20%' },
        provinces: [
          { name: '北京', custom: '八宝山是全国最具代表性的火葬场，火化后骨灰葬入公墓是主流；老北京讲究"出大殡"，仪仗队伍绵延数十米。' },
          { name: '天津', custom: '卫派文化影响下，丧事热闹不亚于喜事，出殡时锣鼓喧天；天后宫周边有专职"白事帮"承接服务。' },
          { name: '河北', custom: '冀南地区保留土葬习俗，讲究"停尸三日"；白洋淀渔民有"水路出殡"传统。' },
          { name: '山西', custom: '晋南运城等地讲究"大焰口"超度法事，请和尚道士连做三天三夜；晋中商帮文化影响下，丧葬排场极大。' },
          { name: '内蒙古', custom: '蒙古族传统为"野葬"——将遗体置于荒野任由飞禽走兽分食，视为魂归天地；王公贵族则行土葬秘墓，不立碑不封土。', locked: true, lockId: 'inner-mongolia-wild', requiredPts: 100 },
        ],
      },
      {
        id: 'northwest', name: '西北', emoji: '🏜️', color: 'bg-amber-600', textColor: 'text-amber-700', bg: 'bg-amber-50',
        desc: '丝路文化·伊斯兰葬俗',
        mapPos: { left: '10%', top: '12%' },
        provinces: [
          { name: '新疆', custom: '维吾尔族严格遵循伊斯兰教义，三日内必须下葬，禁止焚烧纸钱；哈萨克族传统为草原土葬，墓上建穹顶石屋。' },
          { name: '甘肃', custom: '临夏回族自治州是中国穆斯林人口最密集地区，葬礼全程阿訇诵经，亲友齐聚送别；敦煌地区有古老的岩洞壁画记录汉代葬俗。' },
          { name: '青海', custom: '藏族聚居区以天葬为主，塔葬仅限高僧活佛；土族有"扭达"头饰作为陪葬的传统。' },
          { name: '宁夏', custom: '回族自治区，穆斯林葬仪为主流：净身（水洗）→缠白布（克凡）→土葬（头朝麦加方向）；禁止任何纸钱祭祀。' },
          { name: '陕西', custom: '关中"打碗碗"习俗：出殡时长子在路口摔碎瓦碗，象征断绝与阴间联系；秦腔"哭丧调"悲壮凄美，由专业哭丧女演唱。' },
        ],
      },
      {
        id: 'east', name: '华东', emoji: '🌊', color: 'bg-sky-500', textColor: 'text-sky-700', bg: 'bg-sky-50',
        desc: '吴越文化·江南水乡',
        mapPos: { left: '72%', top: '42%' },
        provinces: [
          { name: '上海', custom: '城市化程度最高，火葬+骨灰盒+公墓是绝对主流；福寿园等高端生命纪念公园引领现代殡葬美学。' },
          { name: '江苏', custom: '苏北徐州仍有土葬习俗；苏南吴文化区"做七"仪式每七天一次，共做七轮；昆曲文化影响下有专业"丧曲"演唱团体。' },
          { name: '浙江', custom: '温州"做功德"道教超度仪式隆重，持续三至七天；宁波有将骨灰撒入东海的海葬传统；金华义乌商人重视"风水地"，不惜重金选穴。' },
          { name: '安徽', custom: '徽州古村落祠堂祭祀是核心，每逢清明族人聚集；皖北地区"推锅儿"习俗：出殡前用陶锅盛饭，摔碎以断阴阳界。' },
          { name: '山东', custom: '儒家文化影响最深，三年守孝在农村仍有保留；孔孟之乡曲阜的丧葬礼仪被列为非遗，完整呈现《礼记》所载仪制。' },
          { name: '福建', custom: '闽南"做功德"法事三至七天；客家人"捡金"（开棺洗骨再葬）是对祖先最高礼遇；妈祖信仰区渔民有"海葬"传统。' },
        ],
      },
      {
        id: 'central', name: '华中', emoji: '🏞️', color: 'bg-green-600', textColor: 'text-green-700', bg: 'bg-green-50',
        desc: '含湘西神秘赶尸文化',
        mapPos: { left: '52%', top: '50%' },
        provinces: [
          { name: '河南', custom: '中原是汉族丧葬礼仪发源地；豫东"吹鼓手"班子是核心，唢呐曲目从悲泣到欢快依时序演奏；郑州周边"纸马集"专营祭祀纸扎品。' },
          { name: '湖北', custom: '武汉有"丧鼓"打丧歌习俗，通宵达旦；土家族"撒尔嗬"是围棺起舞的丧葬歌舞，以欢庆形式送别长者。' },
          {
            name: '湖南', custom: '湖南丧葬融合汉、苗、土家多民族风俗，哭嫁与哭丧并重；长沙等地殡葬业发达，是中国殡仪车辆产业中心。',
            special: { id: 'xiangxi-corpse', name: '湘西赶尸秘术', requiredPts: 200,
              content: '赶尸（又称"行尸走路"）是湘西苗族巫文化的传奇习俗。\n\n据民间记载，赶尸人（又称"赶尸匠"或"移魂师"）可在夜间驱使死者遗体行走数百里，将客死他乡的游子送回故土安葬。\n\n【核心仪式】\n赶尸启程前，赶尸匠需在死者额头贴符咒，燃点特制香烛，口念苗族咒语。行路时死者戴宽檐斗笠遮面，双手伸前，赶尸匠在前方持铃铛引路，只走夜路、山路，遇人必绕道。\n\n【现代研究】\n多数学者认为赶尸是一种"借尸还乡"的商业服务：由挑夫秘密运输遗体，对外以"赶尸"说法保持神秘以避免盘查。湘西地形崎岖，此法比棺材运输更为灵活。\n\n【现状】\n真正意义上的赶尸仪式已消失，但湘西凤凰古城仍有民俗表演保留这一文化记忆。' }
          },
        ],
      },
      {
        id: 'southwest', name: '西南', emoji: '🏔️', color: 'bg-purple-600', textColor: 'text-purple-700', bg: 'bg-purple-50',
        desc: '多民族神秘葬俗集中地',
        mapPos: { left: '22%', top: '55%' },
        provinces: [
          { name: '四川', custom: '道教重镇，"坐夜"守灵通宵；川西坝子出殡时唢呐锣鼓震天，亲友自发跟随送行；都江堰青城山有道教葬仪传统。' },
          { name: '重庆', custom: '土家族"撒尔嗬"丧舞是国家级非遗，亲友围棺跳舞歌唱，以欢乐送别有德望的老人；渝东南苗族有"放蛊"等巫文化禁忌。' },
          { name: '贵州', custom: '苗族"牯藏节"每13年一次的大型祭祖仪式，宰杀水牛数十头；侗族有"停柩候葬"习俗，等待吉日才下葬，最长可停放数年。' },
          { name: '云南', custom: '纳西族东巴经文超度仪式由东巴（祭司）主持；傣族有佛教火葬与水葬并存；彝族"毕摩"祭司持特制经书念诵，引领亡灵归祖。' },
          {
            name: '西藏', custom: '藏传佛教认为人死后灵魂转世，遗体只是空壳；天葬、水葬、火葬、土葬、塔葬五种葬式依身份地位而定。',
            special: { id: 'tibet-sky-burial', name: '西藏天葬全程纪录', requiredPts: 300,
              content: '天葬（藏语：བྱ་གཏོར་，意为"喂鸟"）是藏传佛教最神圣的葬式，被视为肉身最后一次布施。\n\n【仪式流程】\n凌晨，家属将遗体以特定姿势捆绑，由天葬师（本觉）引领至天葬台。僧侣诵经超度，燃烧桑烟引来秃鹫（藏人称"达雅"，意为天使）。天葬师将遗体依序分解，确保遗体被完全带走——秃鹫带走越干净，象征亡者业障越轻，转世越顺。\n\n【禁忌】\n· 严禁外人拍照或围观\n· 非佛教徒及家属不得进入天葬台\n· 遗体必须在吉日（由喇嘛择定）后方可处理\n\n【现状与保护】\n天葬台通常位于高山僻静处，西藏自治区政府已立法保护这一传统，禁止商业化和旅游参观。目前仍有约60%的藏族人选择天葬。' }
          },
        ],
      },
      {
        id: 'south', name: '华南', emoji: '🌺', color: 'bg-rose-500', textColor: 'text-rose-700', bg: 'bg-rose-50',
        desc: '粤港澳殡葬文化圈',
        mapPos: { left: '58%', top: '72%' },
        provinces: [
          { name: '广东', custom: '潮汕纸扎文化全国之最，纸扎品从豪宅汽车到iPhone应有尽有；客家"捡金"（数年后开棺洗骨装坛迁葬）是对祖先二次礼遇；粤港澳华人圈盛行豪华殡仪服务。' },
          { name: '广西', custom: '壮族"二次葬"传统：初葬数年后开棺，将骨骸洗净装入陶坛（金坛）改葬；桂北瑶族有"砍牛祭祖"大型仪式，宰杀十数头水牛。' },
          { name: '海南', custom: '黎族"船形屋"文化影响葬仪，有"屋内葬"传统；三亚地区受佛教影响深，火化率较高；疍家渔民有将骨灰撒入南海的习俗。' },
        ],
      },
    ]

    const selectedRegionData = regionsData.find(r => r.id === cultureMapRegion)
    const selectedProvinceData = selectedRegionData?.provinces.find(p => p.name === cultureMapProvince)

    // ── 省份详情层 ──────────────────────────────────────────
    if (cultureMapProvince && selectedProvinceData) {
      const hasSpecial = 'special' in selectedProvinceData && selectedProvinceData.special
      const isUnlocked = hasSpecial && cultureUnlocked.includes((selectedProvinceData as typeof selectedProvinceData & { special?: { id: string } }).special!.id)
      const sp = hasSpecial ? (selectedProvinceData as typeof selectedProvinceData & { special: { id: string; name: string; requiredPts: number; content: string } }).special : null

      return (
        <div className="bg-gray-50 min-h-screen pb-20">
          <div className={`${selectedRegionData!.color} pt-12 pb-5 px-5`}>
            <div className="flex items-center gap-3 mb-1">
              <button onClick={() => setCultureMapProvince(null)} className="text-white">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <span className="text-white/70 text-sm">{selectedRegionData!.name}</span>
              <span className="text-white/40 text-sm">/</span>
              <h1 className="text-white font-bold text-lg">{cultureMapProvince}</h1>
            </div>
          </div>
          <div className="p-5 space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#2E4E7E]" />
                主要习俗
              </h3>
              <p className="text-sm text-gray-600 leading-7">{selectedProvinceData.custom}</p>
            </div>

            {sp && (
              <div className={`rounded-2xl overflow-hidden border-2 ${isUnlocked ? 'border-amber-300' : 'border-dashed border-gray-300'}`}>
                {isUnlocked ? (
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg">🔓</span>
                      <h3 className="font-bold text-amber-700">{sp.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-7 whitespace-pre-line">{sp.content}</p>
                  </div>
                ) : (
                  <div className="bg-gray-900/5 p-5 text-center">
                    <div className="text-3xl mb-2">🔒</div>
                    <h3 className="font-bold text-gray-700 mb-1">{sp.name}</h3>
                    <p className="text-xs text-gray-400 mb-4">此内容涉及敏感民俗文化，需消耗积分解锁</p>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-3 ${treePoints >= sp.requiredPts ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-400'}`}>
                      <Award className="w-4 h-4" />
                      需要 {sp.requiredPts} 积分（当前 {treePoints} 分）
                    </div>
                    <button
                      disabled={treePoints < sp.requiredPts}
                      onClick={() => {
                        setTreePoints(p => p - sp.requiredPts)
                        setCultureUnlocked(prev => [...prev, sp.id])
                      }}
                      className={`w-full py-3 rounded-xl font-medium text-sm ${treePoints >= sp.requiredPts ? 'bg-amber-500 text-white active:scale-95 transition-transform' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                    >
                      {treePoints >= sp.requiredPts ? '消耗积分·立即解锁' : '积分不足，去赚取'}
                    </button>
                    {treePoints < sp.requiredPts && (
                      <button onClick={() => setCurrentPage('points')} className="mt-2 text-xs text-[#2E4E7E] underline">
                        前往积分中心
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {'locked' in selectedProvinceData && selectedProvinceData.locked && (
              <div className="bg-gray-100 rounded-2xl p-5 text-center">
                <div className="text-3xl mb-2">🔒</div>
                <p className="text-sm text-gray-500">此地区内容需要 {(selectedProvinceData as typeof selectedProvinceData & { requiredPts: number }).requiredPts} 积分解锁</p>
              </div>
            )}
          </div>
        </div>
      )
    }

    // ── 大区层 ──────────────────────────────────────────────
    if (cultureMapRegion && selectedRegionData) {
      return (
        <div className="bg-gray-50 min-h-screen pb-20">
          <div className={`${selectedRegionData.color} pt-12 pb-5 px-5`}>
            <div className="flex items-center gap-3 mb-1">
              <button onClick={() => setCultureMapRegion(null)} className="text-white">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <span className="text-2xl">{selectedRegionData.emoji}</span>
              <h1 className="text-white font-bold text-xl">{selectedRegionData.name}</h1>
            </div>
            <p className="text-white/70 text-sm">{selectedRegionData.desc}</p>
          </div>
          <div className="p-5 space-y-3">
            {selectedRegionData.provinces.map(prov => {
              const hasSpecial = 'special' in prov
              const isLocked = 'locked' in prov && prov.locked
              return (
                <div
                  key={prov.name}
                  onClick={() => !isLocked && setCultureMapProvince(prov.name)}
                  className={`bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3 ${!isLocked ? 'cursor-pointer active:bg-gray-50' : 'opacity-60'}`}
                >
                  <div className={`w-10 h-10 rounded-xl ${selectedRegionData.bg} flex items-center justify-center`}>
                    <span className={`text-sm font-bold ${selectedRegionData.textColor}`}>{prov.name[0]}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-800">{prov.name}</span>
                      {hasSpecial && (
                        <span className="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                          🔒 神秘习俗
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{prov.custom}</p>
                  </div>
                  {!isLocked && <ChevronRight className="w-4 h-4 text-gray-300 shrink-0" />}
                  {isLocked && <Shield className="w-4 h-4 text-gray-300 shrink-0" />}
                </div>
              )
            })}
          </div>
        </div>
      )
    }

    // ── 全国地图层 ───────────────────────────────────────────
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-5 px-5">
          <div className="flex items-center gap-3 mb-1">
            <button onClick={() => { setCultureMapRegion(null); setCultureMapProvince(null); setCurrentPage('encyclopedia') }} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">文化地图</h1>
          </div>
          <p className="text-white/70 text-sm">点击大区深入探索 · 部分内容需积分解锁</p>
        </div>

        {/* 伪地图区域 */}
        <div className="relative mx-5 mt-4 bg-[#EAF2FF] rounded-2xl overflow-hidden border border-[#2E4E7E]/10" style={{ height: 280 }}>
          {/* 背景网格 */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle, #2E4E7E 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }} />
          <div className="relative w-full h-full">
            {/* 海洋背景提示 */}
            <span className="absolute bottom-3 right-3 text-[10px] text-[#2E4E7E]/30 font-medium">太平洋</span>
            <span className="absolute bottom-12 left-3 text-[10px] text-[#2E4E7E]/30 font-medium">印度洋</span>
            {regionsData.map(r => (
              <button
                key={r.id}
                onClick={() => setCultureMapRegion(r.id)}
                style={{ position: 'absolute', left: r.mapPos.left, top: r.mapPos.top }}
                className={`${r.color} rounded-xl px-2.5 py-1.5 shadow-md active:scale-95 transition-transform`}
              >
                <div className="flex items-center gap-1">
                  <span className="text-sm">{r.emoji}</span>
                  <span className="text-white text-xs font-bold whitespace-nowrap">{r.name}</span>
                </div>
                <div className="text-white/60 text-[9px] mt-0.5">{r.provinces.length} 省市</div>
              </button>
            ))}
          </div>
        </div>

        {/* 大区卡片列表 */}
        <div className="px-5 mt-4 space-y-2">
          <p className="text-xs text-gray-400 mb-2">全部大区 — 点击任意区域开始探索</p>
          <div className="grid grid-cols-2 gap-2">
            {regionsData.map(r => {
              const lockedCount = r.provinces.filter(p => 'special' in p).length
              return (
                <div
                  key={r.id}
                  onClick={() => setCultureMapRegion(r.id)}
                  className={`${r.bg} border border-current/10 rounded-2xl p-3 cursor-pointer active:scale-95 transition-transform`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">{r.emoji}</span>
                    <span className={`font-bold text-sm ${r.textColor}`}>{r.name}</span>
                  </div>
                  <p className={`text-xs ${r.textColor} opacity-70 leading-tight`}>{r.desc}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] text-gray-400">{r.provinces.length} 省市</span>
                    {lockedCount > 0 && (
                      <span className="text-[10px] bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full">
                        🔒 {lockedCount} 神秘内容
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // ========== 通知消息页面 ==========
  const renderNotificationsPage = () => {
    const systemNotifs = [
      { id: 's1', icon: '📋', title: '遗嘱已安全保存', body: '您的遗嘱文件已加密存储，版本号 v3', time: '10分钟前', read: false },
      { id: 's2', icon: '🛡️', title: '数字遗产同步完成', body: '已同步 5 项数字资产至安全保险库', time: '2小时前', read: false },
      { id: 's3', icon: '📦', title: '服务订单状态更新', body: '您的临终规划服务已进入审核阶段', time: '昨天 14:30', read: true },
      { id: 's4', icon: '🎁', title: '积分到账通知', body: '完成每日签到，获得 +10 积分', time: '昨天 09:00', read: true },
      { id: 's5', icon: '🔔', title: '清单待办提醒', body: '您有 2 项人生清单即将到期，请及时处理', time: '3天前', read: true },
    ]
    const socialNotifs = [
      { id: 'c1', avatar: '🌸', name: '灵魂匹配', title: '发现新的灵魂伴侣', body: '「林晓晨」与您的人生轨迹匹配度达 87%，快去打个招呼吧', time: '5分钟前', read: false },
      { id: 'c2', avatar: '🕯️', name: '在线追思会', title: '追思会即将开始', body: '「明月追思专场」将于今晚 20:00 开播，已有 42 人预约', time: '30分钟前', read: false },
      { id: 'c3', avatar: '✨', name: 'AR涂鸦墓碑', title: '有人为您留言', body: '「王浩然」在人民公园的虚拟墓碑上留下了语音祝福', time: '1小时前', read: true },
      { id: 'c4', avatar: '🐱', name: '转生模拟器', title: '转生报告已更新', body: '您的最新投胎报告已生成，命运指数发生变化', time: '昨天 18:22', read: true },
      { id: 'c5', avatar: '📜', name: '人生剧本工坊', title: '剧本获得新解密', body: '您的「唐代行者」剧本在西安坐标被解密 +1 次', time: '2天前', read: true },
    ]
    const list = notifTab === 'system' ? systemNotifs : socialNotifs
    const unreadSystem = systemNotifs.filter(n => !n.read).length
    const unreadSocial = socialNotifs.filter(n => !n.read).length

    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('home')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl flex-1">消息通知</h1>
            <button className="text-white/60 text-xs">全部已读</button>
          </div>
          {/* Tab 切换 */}
          <div className="flex gap-2 mt-4">
            {([['system', '系统通知', unreadSystem], ['social', '灵魂社交', unreadSocial]] as const).map(([key, label, count]) => (
              <button
                key={key}
                onClick={() => setNotifTab(key)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${notifTab === key ? 'bg-white text-[#2E4E7E]' : 'bg-white/20 text-white/70'}`}
              >
                {label}
                {count > 0 && (
                  <span className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center ${notifTab === key ? 'bg-red-500 text-white' : 'bg-white/30 text-white'}`}>{count}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {list.map(n => (
            <div key={n.id} className={`flex items-start gap-4 px-5 py-4 ${!n.read ? 'bg-white' : 'bg-gray-50'}`}>
              <div className="w-11 h-11 rounded-2xl bg-[#2E4E7E]/10 flex items-center justify-center text-xl flex-shrink-0">
                {'avatar' in n ? n.avatar : n.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium text-gray-800">{n.title}</span>
                    {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />}
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0">{n.time}</span>
                </div>
                {'name' in n && <div className="text-xs text-[#2E4E7E] mt-0.5">{n.name}</div>}
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{n.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // ========== AR涂鸦墓碑页面 ==========
  const renderArGraffitiPage = () => (
    <div className="bg-gradient-to-b from-gray-900 to-gray-800 min-h-screen pb-20">
      <div className="pt-12 pb-6 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('soul')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">AR涂鸦墓碑</h1>
        </div>
        <p className="text-white/50 text-sm mt-2">授权空域 · 光影艺术装置</p>
      </div>

      {/* 授权空域地图 */}
      <div className="mx-5 bg-white/10 rounded-2xl overflow-hidden border border-white/10">
        <div className="relative bg-gradient-to-br from-violet-900/60 to-gray-900" style={{ height: 200 }}>
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 20px,rgba(167,139,250,0.3) 20px,rgba(167,139,250,0.3) 21px),repeating-linear-gradient(90deg,transparent,transparent 20px,rgba(167,139,250,0.3) 20px,rgba(167,139,250,0.3) 21px)' }} />
          {[{ x: '30%', y: '35%', name: '人民公园' }, { x: '60%', y: '55%', name: '文化广场' }, { x: '45%', y: '70%', name: '滨江绿道' }].map((p, i) => (
            <div key={i} className="absolute flex flex-col items-center" style={{ left: p.x, top: p.y, transform: 'translate(-50%,-50%)' }}>
              <div className="w-3 h-3 rounded-full bg-violet-400 shadow-lg shadow-violet-400/50" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
              <span className="text-[10px] text-violet-300 mt-1 whitespace-nowrap">{p.name}</span>
            </div>
          ))}
          <div className="absolute bottom-3 left-3 bg-black/60 rounded-lg px-2 py-1 text-xs text-white/60">● 已授权空域</div>
        </div>
        <div className="p-4">
          <p className="text-white/70 text-sm">在授权公共空域（公园、广场）投射虚拟墓碑，任何人扫码即可留下语音祝福</p>
        </div>
      </div>

      {/* 流程说明 */}
      <div className="mx-5 mt-4 space-y-3">
        {[
          { step: '01', icon: '📍', title: '选择授权空域', desc: '在地图上选择已授权的公共场所' },
          { step: '02', icon: '🪦', title: '投射虚拟墓碑', desc: '手机朝向空间，AR墓碑即时呈现' },
          { step: '03', icon: '🎙️', title: '扫码留语音祝福', desc: '路人扫码后可录制15秒语音留言' },
          { step: '04', icon: '✨', title: 'AI生成光影装置', desc: '内容经AI审核后转化为动态光影艺术' },
        ].map(s => (
          <div key={s.step} className="bg-white/10 rounded-xl p-4 flex items-center gap-4 border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center text-xl flex-shrink-0">{s.icon}</div>
            <div className="flex-1">
              <div className="text-white text-sm font-medium">{s.title}</div>
              <div className="text-white/50 text-xs mt-0.5">{s.desc}</div>
            </div>
            <span className="text-violet-400/50 text-xs font-mono">{s.step}</span>
          </div>
        ))}
      </div>

      <div className="mx-5 mt-5">
        <button className="w-full py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-2xl font-medium active:scale-95 transition-transform">
          开启AR涂鸦模式
        </button>
      </div>
    </div>
  )

  // ========== 转生模拟器页面 ==========
  const renderReincarnationPage = () => {
    const report = { animal: '挪威森林猫', prob: 73, country: '🇳🇴 挪威', era: '现代', trait: '独立、慵懒、擅长伪装深沉', lifespan: '15年', highlight: '将在奥斯陆某咖啡馆度过大半生，偶尔被游客拍照上传社媒' }
    return (
      <div className="bg-gradient-to-b from-gray-900 to-amber-950 min-h-screen pb-20">
        <div className="pt-12 pb-6 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('soul')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">转生模拟器</h1>
          </div>
          <p className="text-white/50 text-sm mt-2">基于社交数据的AI投胎报告</p>
        </div>

        {/* 投胎报告卡 */}
        <div className="mx-5 bg-gradient-to-br from-amber-900/60 to-gray-900 rounded-3xl p-6 border border-amber-500/20">
          <div className="text-center mb-5">
            <div className="text-7xl mb-3">🐱</div>
            <div className="text-2xl font-bold text-amber-300">下一世：{report.animal}</div>
            <div className="mt-2 inline-flex items-center gap-2 bg-amber-500/20 rounded-full px-4 py-1.5">
              <div className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-amber-300 text-sm font-medium">概率 {report.prob}%</span>
            </div>
          </div>
          <div className="space-y-2">
            {[
              { label: '转生地点', value: report.country },
              { label: '所处年代', value: report.era },
              { label: '核心性格', value: report.trait },
              { label: '预期寿命', value: report.lifespan },
            ].map(row => (
              <div key={row.label} className="flex justify-between py-2 border-b border-white/5">
                <span className="text-white/40 text-sm">{row.label}</span>
                <span className="text-white/80 text-sm">{row.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-black/30 rounded-xl p-3">
            <p className="text-white/60 text-xs leading-relaxed">💫 {report.highlight}</p>
          </div>
        </div>

        {/* 影响因素 */}
        <div className="mx-5 mt-4 bg-white/10 rounded-2xl p-4 border border-white/10">
          <div className="text-white/70 text-sm font-medium mb-3">影响转生结果的因素</div>
          <div className="space-y-2">
            {[
              { label: '社交活跃度', value: 82, color: 'bg-pink-500' },
              { label: '利他行为指数', value: 65, color: 'bg-blue-500' },
              { label: '创造力', value: 91, color: 'bg-purple-500' },
              { label: '执念指数', value: 44, color: 'bg-amber-500' },
            ].map(f => (
              <div key={f.label}>
                <div className="flex justify-between text-xs text-white/50 mb-1">
                  <span>{f.label}</span><span>{f.value}%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full ${f.color} rounded-full`} style={{ width: `${f.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-5 mt-5">
          <button className="w-full py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-2xl font-medium active:scale-95 transition-transform">
            重新测算转生命运
          </button>
        </div>
      </div>
    )
  }

  // ========== 生命倒计时挑战页面 ==========
  const renderLifeCountdownPage = () => {
    const tasks = [
      { id: 'parents', emoji: '👴', title: '赡养父母', desc: '每月探望至少2次', pts: 500, done: true },
      { id: 'career', emoji: '🏆', title: '职业成就', desc: '晋升或创业成功', pts: 800, done: false },
      { id: 'travel', emoji: '✈️', title: '环游世界', desc: '到访5个国家', pts: 300, done: false },
      { id: 'legacy', emoji: '📝', title: '留下遗产', desc: '完成遗嘱与数字遗产', pts: 400, done: true },
      { id: 'friendship', emoji: '🤝', title: '深度友谊', desc: '与挚友保持20年联系', pts: 200, done: false },
    ]
    const yearsLeft = 50
    const completedPts = tasks.filter(t => t.done).reduce((s, t) => s + t.pts, 0)
    return (
      <div className="bg-gradient-to-b from-gray-900 to-red-950 min-h-screen pb-20">
        <div className="pt-12 pb-6 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('soul')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">生命倒计时挑战</h1>
          </div>
          <p className="text-white/50 text-sm mt-2">完成任务延长寿命 · 积分兑墓地折扣券</p>
        </div>

        {/* 倒计时表盘 */}
        <div className="mx-5 bg-white/10 rounded-3xl p-6 border border-red-500/20 text-center">
          <div className="text-6xl font-bold text-red-400 tabular-nums">{yearsLeft}</div>
          <div className="text-white/50 text-sm mt-1">虚拟剩余寿命（年）</div>
          <div className="mt-4 flex justify-center gap-6 text-sm">
            <div className="text-center">
              <div className="text-green-400 font-bold">{completedPts}</div>
              <div className="text-white/40 text-xs">已积分</div>
            </div>
            <div className="text-center">
              <div className="text-amber-400 font-bold">{tasks.filter(t => t.done).length}/{tasks.length}</div>
              <div className="text-white/40 text-xs">任务完成</div>
            </div>
            <div className="text-center">
              <div className="text-blue-400 font-bold">+3年</div>
              <div className="text-white/40 text-xs">已延寿</div>
            </div>
          </div>
        </div>

        {/* 任务列表 */}
        <div className="mx-5 mt-4 space-y-3">
          <div className="text-white/70 text-sm font-medium">人生任务清单</div>
          {tasks.map(t => (
            <div key={t.id} className={`rounded-2xl p-4 flex items-center gap-4 border ${t.done ? 'bg-green-900/20 border-green-500/20' : 'bg-white/10 border-white/5'}`}>
              <span className="text-2xl">{t.emoji}</span>
              <div className="flex-1">
                <div className="text-white text-sm font-medium">{t.title}</div>
                <div className="text-white/40 text-xs mt-0.5">{t.desc}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className={`text-xs font-medium ${t.done ? 'text-green-400' : 'text-white/40'}`}>+{t.pts}分</div>
                {t.done && <div className="text-green-400 text-xs mt-0.5">✓ 完成</div>}
              </div>
            </div>
          ))}
        </div>

        <div className="mx-5 mt-5 bg-amber-900/30 rounded-2xl p-4 border border-amber-500/20">
          <div className="flex items-center gap-2 mb-1">
            <Award className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-sm font-medium">积分兑换</span>
          </div>
          <p className="text-white/50 text-xs">累计满1000分可兑换实体墓地折扣券（最高立减¥3,000）</p>
        </div>
      </div>
    )
  }

  // ========== 人生剧本工坊页面 ==========
  const renderLifeScriptPage = () => {
    const scripts = [
      { id: '1', author: '李明远', title: '唐朝诗人李白转世', era: '唐朝', coord: '陕西·西安', unlocks: 234, preview: '身为诗仙转世，游历山河，醉卧长安…' },
      { id: '2', author: '张晓雨', title: '宋代女词人', era: '宋朝', coord: '浙江·杭州', unlocks: 187, preview: '临安烟雨，执笔绘下那片江南…' },
      { id: '3', author: '王浩然', title: '明代航海家郑和随行', era: '明朝', coord: '福建·泉州', unlocks: 312, preview: '七下西洋，见过比大明更大的世界…' },
    ]
    return (
      <div className="bg-gradient-to-b from-gray-900 to-indigo-950 min-h-screen pb-20">
        <div className="pt-12 pb-6 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('soul')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">人生剧本工坊</h1>
          </div>
          <p className="text-white/50 text-sm mt-2">创作第二人生 · AR地理坐标解密</p>
        </div>

        <div className="mx-5">
          <button className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-sky-600 text-white rounded-2xl font-medium text-sm active:scale-95 transition-transform flex items-center justify-center gap-2 mb-5">
            <Edit3 className="w-4 h-4" /> 创作我的第二人生
          </button>

          <div className="text-white/70 text-sm font-medium mb-3">热门剧本</div>
          <div className="space-y-3">
            {scripts.map(s => (
              <div key={s.id} className="bg-white/10 rounded-2xl p-4 border border-white/5 cursor-pointer active:scale-95 transition-transform">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="text-white font-medium text-sm">{s.title}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] bg-indigo-500/30 text-indigo-300 px-2 py-0.5 rounded-full">{s.era}</span>
                      <span className="text-[10px] text-white/40 flex items-center gap-0.5"><MapPin className="w-3 h-3" />{s.coord}</span>
                    </div>
                    <p className="text-white/50 text-xs mt-2 line-clamp-2">{s.preview}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                  <span className="text-white/30 text-xs">by {s.author}</span>
                  <div className="flex items-center gap-1 text-sky-400 text-xs">
                    <Smartphone className="w-3 h-3" />
                    <span>{s.unlocks} 次AR解密</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // ========== 在线祭奠页面 ==========
  const renderMemorialOnlinePage = () => {
    const offerings = ['鲜花', '香烛', '水果', '酒水', '纸钱', '点心']
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('home')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">在线祭奠</h1>
          </div>
          <p className="text-white/70 text-sm mt-2">跨越距离，守护思念</p>
        </div>

        {/* AR扫墓系统 */}
        <div className="mx-5 mt-5">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-[#1a3a5c] to-[#2E4E7E] p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-white font-medium">AR扫墓系统</div>
                <div className="text-white/70 text-xs">虚实融合·沉浸祭扫</div>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-[#2E4E7E]" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-800">虚实融合导航</div>
                  <div className="text-xs text-gray-500 mt-0.5">接入百度/高德地图，扫描墓区实景即可叠加显示虚拟墓碑，精准定位墓位</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Video className="w-4 h-4 text-purple-500" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-800">3D全息影像</div>
                  <div className="text-xs text-gray-500 mt-0.5">点击虚拟墓碑即可查看逝者生平故事，观看AI生成的3D全息纪念影像</div>
                </div>
              </div>
              <button
                onClick={() => { setArOriginTab(activeTab); setActiveTab('soul'); setCurrentPage('soul'); setArPurpose('sweep'); setShowARView(true); }}
                className="w-full py-3 bg-[#2E4E7E] text-white rounded-xl font-medium text-sm active:scale-95 transition-transform flex items-center justify-center gap-2"
              >
                <Smartphone className="w-4 h-4" /> 开启AR扫墓
              </button>
            </div>
          </div>
        </div>

        {/* 远程祭扫协议 */}
        <div className="mx-5 mt-4">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-[#7a4a1a] to-[#C9A962] p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <HeartHandshake className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-white font-medium">远程祭扫协议</div>
                <div className="text-white/70 text-xs">代执行实体祭扫服务</div>
              </div>
              <span className="ml-auto text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full">300+ 公墓合作</span>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Package className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-800">购买虚拟贡品</div>
                  <div className="text-xs text-gray-500 mt-0.5">合作方工作人员代执行实体祭扫，包含摆放鲜花、擦拭墓碑等标准服务</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Wifi className="w-4 h-4 text-green-500" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-800">LBS打卡 + 视频直播</div>
                  <div className="text-xs text-gray-500 mt-0.5">服务完成后通过位置打卡与实时视频直播向您确认，全程可追溯</div>
                </div>
              </div>

              {/* 贡品选择 */}
              <div className="pt-1">
                <div className="text-sm font-medium text-gray-700 mb-2">选择贡品</div>
                <div className="grid grid-cols-3 gap-2">
                  {offerings.map(o => (
                    <div key={o} className="flex flex-col items-center gap-1 p-2 bg-amber-50 rounded-xl active:scale-95 transition-transform cursor-pointer">
                      <span className="text-2xl">{o === '鲜花' ? '🌸' : o === '香烛' ? '🕯️' : o === '水果' ? '🍎' : o === '酒水' ? '🍶' : o === '纸钱' ? '📜' : '🍰'}</span>
                      <span className="text-xs text-gray-600">{o}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full py-3 bg-[#C9A962] text-white rounded-xl font-medium text-sm active:scale-95 transition-transform flex items-center justify-center gap-2">
                <HeartHandshake className="w-4 h-4" /> 预约代祭服务
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // 渲染当前页面
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'planning':
        return renderPlanningPage()
      case 'will':
        return renderWillPage()
      case 'contacts':
        return renderContactsPage()
      case 'medical':
        return renderMedicalPage()
      case 'funeral':
        return renderFuneralPage()
      case 'service':
      case 'service-custom':
        return renderServiceCustomPage()
      case 'soul':
        return renderSoulPage()
      case 'memorial':
        return renderMemorialPage()
      case 'encyclopedia':
        return renderEncyclopediaPage()
      case 'profile':
        return renderProfilePage()
      case 'checklist':
        return renderChecklistPage()
      case 'legacy':
        return renderLegacyPage()
      case 'device':
        return renderDevicePage()
      case 'shop':
        return renderShopPage()
      case 'soul-match':
        return renderSoulMatchPage()
      case 'vigil':
        return renderVigilPage()
      case 'eco-game':
        return renderEcoGamePage()
      case 'counsel':
        return renderCounselPage()
      case 'nearby':
        return renderNearbyPage()
      case 'expert':
        return renderExpertPage()
      case 'family-tree':
        return renderFamilyTreePage()
      case 'orders':
        return renderOrdersPage()
      case 'privacy':
        return renderPrivacyPage()
      case 'customs':
        return renderCustomsPage()
      case 'policy':
        return renderPolicyPage()
      case 'life-edu':
        return renderLifeEduPage()
      case 'theater':
        return renderTheaterPage()
      case 'article':
        return renderArticlePage()
      case 'points':
        return renderPointsPage()
      case 'insurance':
        return renderInsurancePage()
      case 'group-cremation':
        return renderGroupCremationPage()
      case 'culture-map':
        return renderCultureMapPage()
      case 'nearby-map':
        return renderNearbyMapPage()
      case 'memorial-online':
        return renderMemorialOnlinePage()
      case 'notifications':
        return renderNotificationsPage()
      case 'ar-graffiti':
        return renderArGraffitiPage()
      case 'reincarnation':
        return renderReincarnationPage()
      case 'life-countdown':
        return renderLifeCountdownPage()
      case 'life-script':
        return renderLifeScriptPage()
      default:
        return renderHomePage()
    }
  }

  // 如果是子页面，不显示底部导航
  const showBottomNav = !['service-custom', 'memorial', 'checklist', 'legacy', 'planning', 'will', 'contacts', 'medical', 'funeral', 'device', 'soul-match', 'vigil', 'eco-game', 'nearby', 'expert', 'family-tree', 'orders', 'privacy', 'customs', 'policy', 'life-edu', 'theater', 'article', 'points', 'insurance', 'group-cremation', 'culture-map', 'nearby-map', 'memorial-online', 'ar-graffiti', 'reincarnation', 'life-countdown', 'life-script', 'notifications'].includes(currentPage)

  return (
    <div className="min-h-screen bg-gray-50">
      {renderCurrentPage()}

      {showBottomNav && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe">
          <div className="flex items-center justify-around py-2">
            <button
              onClick={() => { setActiveTab('home'); setCurrentPage('home'); }}
              className={`flex flex-col items-center gap-1 py-2 px-3 ${activeTab === 'home' ? 'text-[#2E4E7E]' : 'text-gray-400'}`}
            >
              <Home className="w-5 h-5" />
              <span className="text-xs">生命服务</span>
            </button>
            <button
              onClick={() => { setActiveTab('soul'); setCurrentPage('soul'); }}
              className={`flex flex-col items-center gap-1 py-2 px-3 ${activeTab === 'soul' ? 'text-[#2E4E7E]' : 'text-gray-400'}`}
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-xs">灵魂广场</span>
            </button>
            <button
              onClick={() => { setActiveTab('shop'); setCurrentPage('shop'); }}
              className={`flex flex-col items-center gap-1 py-2 px-3 ${activeTab === 'shop' ? 'text-[#2E4E7E]' : 'text-gray-400'}`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="text-xs">白事商城</span>
            </button>
            <button
              onClick={() => { setActiveTab('profile'); setCurrentPage('profile'); }}
              className={`flex flex-col items-center gap-1 py-2 px-3 ${activeTab === 'profile' ? 'text-[#2E4E7E]' : 'text-gray-400'}`}
            >
              <User className="w-5 h-5" />
              <span className="text-xs">我的</span>
            </button>
          </div>
        </div>
      )}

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
                    setMemorialInviteDone(prev => [...prev, memorialInviteId!])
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
                  onClick={() => { setShowConfirmModal(false); setCurrentPage('service-custom'); }}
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

export default App
