export const PACKAGES = [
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
] as const

export const SERVICE_CATEGORIES = ['全部', '遗体接运', '火化', '葬礼策划', '墓地选购', '法事超度', '丧葬用品'] as const

export const PROXY_SUPPLY_ITEMS = [
  { id: '鲜花', label: '鲜花', emoji: '🌸', price: 28 },
  { id: '香烛', label: '香烛', emoji: '🕯️', price: 15 },
  { id: '水果', label: '水果拼盘', emoji: '🍎', price: 38 },
  { id: '酒水', label: '酒水', emoji: '🍶', price: 25 },
  { id: '纸钱', label: '纸钱', emoji: '📜', price: 12 },
  { id: '点心', label: '点心', emoji: '🍰', price: 22 },
] as const

export const PROXY_ADDON_ITEMS = [
  { id: 'livestream', label: '实时直播', emoji: '📱', price: 99, desc: '家人可远程同步观看' },
  { id: 'photos', label: '照片记录', emoji: '📷', price: 49, desc: '全程拍摄，生成精美相册' },
  { id: 'prayer', label: '代诵祭文', emoji: '📖', price: 39, desc: '代祭师现场朗诵您的留言' },
  { id: 'ritual', label: '法事超度', emoji: '🙏', price: 199, desc: '道士或僧侣诵经超度' },
] as const

export const PROXY_BASE_PRICE = 98

export const DEMO_MEMORIALS = ['张建国（父亲）', '李秀英（母亲）', '王大明（祖父）'] as const

export const SERVICES = [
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
] as const

export const CONSULTANTS = [
  { id: 'c1', name: '王丽华', title: '高级殡葬顾问', exp: '12年经验', rating: 4.9, emoji: '👩' },
  { id: 'c2', name: '张建明', title: '殡葬礼仪师', exp: '8年经验', rating: 4.8, emoji: '👨' },
  { id: 'c3', name: '李晓兰', title: '丧事策划师', exp: '15年经验', rating: 5.0, emoji: '👩' },
] as const

export const HEARSE_STYLES = [
  { id: 'classic', name: '传统黑色灵车', emoji: '🚗' },
  { id: 'vintage', name: '古风马车', emoji: '🐎' },
  { id: 'cyber', name: '赛博朋克飞艇', emoji: '🚀' },
  { id: 'floral', name: '鲜花装饰灵车', emoji: '🌸' },
] as const

export const CEMETERY_STYLES = [
  { id: 'traditional', name: '传统陵园', emoji: '⛪' },
  { id: 'eco', name: '生态花园葬', emoji: '🌿' },
  { id: 'metaverse', name: '元宇宙陵园', emoji: '🌐' },
  { id: 'ocean', name: '星辰大海', emoji: '🌊' },
] as const

export const CEREMONY_TEMPLATES = [
  { id: 'traditional', name: '传统仪式', emoji: '🕯️' },
  { id: 'modern', name: '现代简约', emoji: '⚪' },
  { id: 'ai_video', name: 'AI 生命回顾', emoji: '🎬' },
  { id: 'theme', name: '主题定制', emoji: '✨' },
] as const

export const MOCK_ORDER = {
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

export const BILLING_ITEMS = [
  { name: '传统型套餐基础费', amount: 15800, paid: true },
  { name: '鲜花布置（菊花+百合）', amount: 1200, paid: true },
  { name: '遗像制作', amount: 800, paid: false },
  { name: '悼词代写', amount: 600, paid: false },
  { name: '殡仪馆使用费（4小时）', amount: 400, paid: false },
] as const
