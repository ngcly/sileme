import { useState } from 'react'
import { useNavigation } from '@/contexts'
import { ChevronRight, Shuffle, Check, Sparkles, ShoppingCart, PartyPopper } from 'lucide-react'

// ── 定制数据 ────────────────────────────────────────────────────────────────

const DRIVER_OPTIONS = [
  { id: 'standard', label: '标准专业司机', desc: '持证上岗，稳重本分', price: 0, emoji: '🤵' },
  { id: 'handsome', label: '帅哥精英司机', desc: '颜值爆表，会漂移会甩尾，到达率100%', price: 888, emoji: '😎', hot: true },
  { id: 'veteran', label: '佛系老师傅', desc: '跑灵车40年，路熟到闭眼开', price: 0, emoji: '👴' },
  { id: 'autopilot', label: '全自动无人驾驶', desc: '特斯拉灵车，自动驾驶，算法护送', price: 1888, emoji: '🤖' },
]

const HEARSE_OPTIONS = [
  { id: 'standard', label: '标准灵车', desc: '低调大方', price: 0, emoji: '🚐' },
  { id: 'carriage', label: '古风马车', desc: '八匹白马，汉代礼制复原版', price: 3888, emoji: '🐴', hot: true },
  { id: 'cyberpunk', label: '赛博朋克飞艇', desc: '蒸汽朋克引擎，低空贴地飞行', price: 6666, emoji: '🛸', hot: true },
  { id: 'supercar', label: '豪车护送队列', desc: '12辆劳斯莱斯开道，气派拉满', price: 9999, emoji: '🏎️' },
  { id: 'delivery', label: '外卖风格接运', desc: '小黄车+后备箱，30分钟必达', price: 0, emoji: '🛵' },
]

const MUSIC_OPTIONS = [
  { id: 'good_day', label: '今天是个好日子', desc: '喜庆出发，积极离场', price: 0, emoji: '🎵' },
  { id: 'better', label: '明天会更好', desc: '鼓励下一站也要努力', price: 0, emoji: '🎶' },
  { id: 'sail', label: '今晚就远航', desc: '浪漫主义，诗意告别', price: 0, emoji: '⛵' },
  { id: 'popular', label: '最炫民族风', desc: '走时也要嗨翻天', price: 0, emoji: '🪘' },
  { id: 'cool', label: '凉凉', desc: '经典送别，含泪打call', price: 0, emoji: '🌙' },
  { id: 'camel', label: '沙漠骆驼', desc: '去往另一片沙漠', price: 0, emoji: '🐪' },
  { id: 'custom_dj', label: 'AI DJ混音定制', desc: '把你最爱的歌混成送葬神曲', price: 666, emoji: '🎛️', hot: true },
]

const TEAM_OPTIONS = [
  { id: 'standard', label: '标准礼仪队', desc: '西装笔挺，专业有序', price: 0, emoji: '👔' },
  { id: 'black', label: '黑哥抬棺舞蹈团', desc: '加纳专业8人组，整齐划一，配乐起舞', price: 2888, emoji: '🕺', hot: true },
  { id: 'lama', label: '喇嘛诵经团', desc: '藏传佛教高僧，颂钵转经，超度八方', price: 1888, emoji: '🔔' },
  { id: 'monk', label: '少林武僧超度队', desc: '武僧诵经+武术表演，震慑邪祟', price: 2288, emoji: '⛩️' },
  { id: 'cry', label: '专业哭喊队', desc: '按分贝计费，哭声越响越显孝心', price: 1999, emoji: '😭', hot: true },
  { id: 'dance', label: '钢管舞祭台表演', desc: '告别仪式也可以很热闹（成人场次）', price: 3888, emoji: '💃' },
]

const COSTUME_OPTIONS = [
  { id: 'white', label: '传统白服', desc: '中式经典，端庄肃穆', price: 0, emoji: '👘' },
  { id: 'floral', label: '大花袄（东北限定）', desc: '色彩斑斓，走得喜庆', price: 188, emoji: '🌸', hot: true },
  { id: 'hanfu', label: '汉服霓裳', desc: '穿越回盛唐，仙气飘飘', price: 888, emoji: '🏯' },
  { id: 'bikini', label: '比基尼（限量版）', desc: '人生最后一次放肆，活得明白', price: 1888, emoji: '🩱', hot: true },
  { id: 'tuxedo', label: '黑色豪华西装', desc: '永远衣冠楚楚，优雅离场', price: 388, emoji: '🤵' },
  { id: 'cosplay', label: '孙悟空战袍', desc: '大闹阴曹地府，阎王见了也让路', price: 668, emoji: '🐒' },
]

const MORTICIAN_OPTIONS = [
  { id: 'standard', label: '专业入殓师', desc: '持证从业，技术精湛', price: 0, emoji: '👩‍⚕️' },
  { id: 'beauty', label: '颜值美女入殓师', desc: '最后一眼，值得美好', price: 1888, emoji: '💄', hot: true },
  { id: 'sexy', label: '性感美女入殓师', desc: '"走时开心"系列，含最后微笑整容', price: 3888, emoji: '🔥', hot: true },
  { id: 'muscle', label: '肌肉帅哥入殓师', desc: '"硬核送行"系列，力量与美学并存', price: 2888, emoji: '💪' },
  { id: 'celeb', label: 'AI明星脸入殓师', desc: '定制AI面模，换脸成你喜欢的明星来服务', price: 4888, emoji: '⭐' },
]

const CREMATION_OPTIONS = [
  { id: 'standard', label: '标准温度', desc: '850-1000℃，专业规范', price: 0, emoji: '🔥' },
  { id: 'golden', label: '两面金黄', desc: '受热均匀，色泽漂亮（寿司师傅监督）', price: 666, emoji: '🍳', hot: true },
  { id: 'charcoal', label: '炭火慢烤', desc: '香飘十里，邻里皆知，传统工艺', price: 888, emoji: '♨️', hot: true },
  { id: 'turbo', label: '极速高温（5分钟极速）', desc: '1500℃闪蒸，高效环保，节能减排', price: 1666, emoji: '⚡' },
  { id: 'eco', label: '绿色低温水解', desc: '碱性水解技术，化作春水一抔', price: 999, emoji: '🌿' },
]

const CEMETERY_OPTIONS = [
  { id: 'public', label: '普通公墓', desc: '传统安息，庄重平和', price: 0, emoji: '⛏️' },
  { id: 'bigdata', label: '大数据推荐墓地', desc: '算法精选，旁边可能是你认识的人', price: 4999, emoji: '📊', hot: true },
  { id: 'ar', label: 'AR元宇宙陵园', desc: '永久在线，家人随时VR探望，还能交互', price: 9999, emoji: '🥽', hot: true },
  { id: 'sea', label: '海葬（太平洋套餐）', desc: '自由随风，天涯海角皆为墓地', price: 3888, emoji: '🌊' },
  { id: 'tree', label: '树葬（化作春泥）', desc: '成为一棵树，继续见证四季', price: 2888, emoji: '🌳' },
  { id: 'space', label: '太空陵园（卫星轨道）', desc: '绕地球飞行，每天看日出90次', price: 99999, emoji: '🚀', hot: true },
]

const BURIAL_ITEMS = [
  { id: 'money', label: '冥界豪华纸钱', desc: '百亿冥币，先囤着', price: 99, emoji: '💰' },
  { id: 'mansion', label: '阴宅大豪宅', desc: '三层别墅附带地下车库', price: 888, emoji: '🏠' },
  { id: 'car', label: '纸扎豪车车队', desc: '劳斯莱斯+法拉利组合', price: 666, emoji: '🚗' },
  { id: 'lady', label: '纸扎性感美女×8', desc: '"冥界生活助理"套装', price: 1888, emoji: '💃', hot: true },
  { id: 'hunk', label: '纸扎肌肉帅哥×8', desc: '"冥界贴身保镖"套装', price: 1888, emoji: '💪' },
  { id: 'phone', label: '冥界 iPhone 999 Pro', desc: '带5G+WiFi，能打电话回来', price: 488, emoji: '📱', hot: true },
  { id: 'dog', label: '冥界导盲犬', desc: '陪你熟悉地府地形', price: 288, emoji: '🐕' },
  { id: 'mahjong', label: '麻将桌全套', desc: '三缺一永不再发生', price: 388, emoji: '🀄' },
]

const CEREMONY_OPTIONS = [
  { id: 'shaman', label: '跳大神超度', desc: '东北萨满，腰铃作响，驱鬼辟邪', price: 1888, emoji: '🪄', hot: true },
  { id: 'ritual', label: '道场法事三天', desc: '全套道法，超度亡魂，断绝因果', price: 3888, emoji: '☯️' },
  { id: 'comedy', label: '相声专场追思会', desc: '笑中带泪，德云社特别定制', price: 6666, emoji: '🎭', hot: true },
  { id: 'ktv', label: 'KTV式追思会', desc: '包厢通宵，点歌送别，嗨翻最后一趟', price: 2888, emoji: '🎤' },
  { id: 'esports', label: '电竞告别式', desc: '屏幕亮起，队友全服告别，开黑送行', price: 1999, emoji: '🎮' },
  { id: 'mahjong_party', label: '麻将告别宴', desc: '先打三圈，再送别，赢了的留下祭奠', price: 1688, emoji: '🀄' },
  { id: 'fengshui', label: '风水大师全程勘察', desc: '墓地选址+八字测算+阴宅装修设计', price: 4888, emoji: '🧿' },
]

type SelectionKey = 'driver' | 'hearse' | 'music' | 'team' | 'costume' | 'mortician' | 'cremation' | 'cemetery'
type MultiKey = 'burial' | 'ceremony'

interface Selections {
  driver: string
  hearse: string
  music: string
  team: string
  costume: string
  mortician: string
  cremation: string
  cemetery: string
  burial: string[]
  ceremony: string[]
}

const DEFAULT_SELECTIONS: Selections = {
  driver: 'standard', hearse: 'standard', music: 'good_day',
  team: 'standard', costume: 'white', mortician: 'standard',
  cremation: 'standard', cemetery: 'public', burial: [], ceremony: [],
}

function totalPrice(sel: Selections): number {
  const find = (arr: { id: string; price: number }[], id: string) => arr.find(x => x.id === id)?.price ?? 0
  return (
    find(DRIVER_OPTIONS, sel.driver) +
    find(HEARSE_OPTIONS, sel.hearse) +
    find(MUSIC_OPTIONS, sel.music) +
    find(TEAM_OPTIONS, sel.team) +
    find(COSTUME_OPTIONS, sel.costume) +
    find(MORTICIAN_OPTIONS, sel.mortician) +
    find(CREMATION_OPTIONS, sel.cremation) +
    find(CEMETERY_OPTIONS, sel.cemetery) +
    sel.burial.reduce((s, id) => s + (find(BURIAL_ITEMS, id)), 0) +
    sel.ceremony.reduce((s, id) => s + (find(CEREMONY_OPTIONS, id)), 0)
  )
}

// ── 选项卡组件 ─────────────────────────────────────────────────────────────

function OptionChip({
  emoji, label, desc, price, selected, hot, onClick
}: {
  emoji: string; label: string; desc: string; price: number; selected: boolean; hot?: boolean; onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 rounded-2xl border transition-all active:scale-98 touch-pan-y ${
        selected
          ? 'bg-[#9C2B2B]/15 border-[#9C2B2B]/50 shadow-sm'
          : 'bg-white border-gray-100 active:bg-gray-50'
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0 mt-0.5">{emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`text-sm font-medium ${selected ? 'text-[#9C2B2B]' : 'text-gray-800'}`}>{label}</span>
            {hot && <span className="text-xs bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded-full">热门</span>}
          </div>
          <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{desc}</p>
        </div>
        <div className="flex-shrink-0 flex flex-col items-end gap-1">
          <span className={`text-xs font-medium ${price > 0 ? 'text-[#9C2B2B]' : 'text-gray-400'}`}>
            {price > 0 ? `+¥${price.toLocaleString()}` : '免费'}
          </span>
          {selected && (
            <div className="w-5 h-5 bg-[#9C2B2B] rounded-full flex items-center justify-center">
              <Check className="w-3 h-3 text-white" />
            </div>
          )}
        </div>
      </div>
    </button>
  )
}

function MultiChip({
  emoji, label, desc, price, selected, hot, onClick
}: {
  emoji: string; label: string; desc: string; price: number; selected: boolean; hot?: boolean; onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 rounded-2xl border transition-all active:scale-98 touch-pan-y ${
        selected
          ? 'bg-[#2E4E7E]/10 border-[#2E4E7E]/40'
          : 'bg-white border-gray-100 active:bg-gray-50'
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0 mt-0.5">{emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`text-sm font-medium ${selected ? 'text-[#2E4E7E]' : 'text-gray-800'}`}>{label}</span>
            {hot && <span className="text-xs bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded-full">热门</span>}
          </div>
          <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{desc}</p>
        </div>
        <div className="flex-shrink-0 flex flex-col items-end gap-1">
          <span className="text-xs font-medium text-[#2E4E7E]">+¥{price.toLocaleString()}</span>
          {selected && (
            <div className="w-5 h-5 bg-[#2E4E7E] rounded-full flex items-center justify-center">
              <Check className="w-3 h-3 text-white" />
            </div>
          )}
        </div>
      </div>
    </button>
  )
}

function Section({ title, subtitle, emoji, children }: { title: string; subtitle: string; emoji: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3 px-1">
        <span className="text-xl">{emoji}</span>
        <div>
          <h3 className="text-sm font-bold text-gray-800">{title}</h3>
          <p className="text-xs text-gray-400">{subtitle}</p>
        </div>
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  )
}

// ── 主组件 ─────────────────────────────────────────────────────────────────

export default function PickupCustomPage() {
  const { setCurrentPage } = useNavigation()

  const [mode, setMode] = useState<'default' | 'diy'>('default')
  const [sel, setSel] = useState<Selections>(DEFAULT_SELECTIONS)
  const [submitted, setSubmitted] = useState(false)

  const pick = (key: SelectionKey, id: string) => setSel(prev => ({ ...prev, [key]: id }))

  const toggle = (key: MultiKey, id: string) =>
    setSel(prev => {
      const arr = prev[key]
      return { ...prev, [key]: arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id] }
    })

  const randomize = () => {
    const rand = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)]
    setSel({
      driver: rand(DRIVER_OPTIONS).id,
      hearse: rand(HEARSE_OPTIONS).id,
      music: rand(MUSIC_OPTIONS).id,
      team: rand(TEAM_OPTIONS).id,
      costume: rand(COSTUME_OPTIONS).id,
      mortician: rand(MORTICIAN_OPTIONS).id,
      cremation: rand(CREMATION_OPTIONS).id,
      cemetery: rand(CEMETERY_OPTIONS).id,
      burial: BURIAL_ITEMS.filter(() => Math.random() > 0.6).map(x => x.id),
      ceremony: CEREMONY_OPTIONS.filter(() => Math.random() > 0.65).map(x => x.id),
    })
  }

  const price = mode === 'diy' ? totalPrice(sel) : 15800

  // ── 提交成功 ──────────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="fixed inset-0 overflow-y-scroll bg-gray-50 flex flex-col items-center justify-center px-8 pb-20 text-center">
        <div className="text-6xl mb-5 animate-bounce">🎉</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">订单已提交！</h1>
        <p className="text-gray-500 text-sm mb-1">专属顾问将在 <span className="text-[#9C2B2B] font-medium">15 分钟内</span> 联系您的紧急联系人</p>
        <p className="text-gray-400 text-xs mb-8">总金额 ¥{price.toLocaleString()}（含增值服务）</p>

        <div className="w-full bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-6 text-left space-y-3">
          <p className="text-xs text-gray-400 font-medium mb-1">您的定制清单</p>
          {[
            { label: '灵车司机', val: DRIVER_OPTIONS.find(x => x.id === sel.driver) },
            { label: '灵车款式', val: HEARSE_OPTIONS.find(x => x.id === sel.hearse) },
            { label: '出行配乐', val: MUSIC_OPTIONS.find(x => x.id === sel.music) },
            { label: '服务团队', val: TEAM_OPTIONS.find(x => x.id === sel.team) },
            { label: '殓服', val: COSTUME_OPTIONS.find(x => x.id === sel.costume) },
            { label: '入殓师', val: MORTICIAN_OPTIONS.find(x => x.id === sel.mortician) },
            { label: '火化方案', val: CREMATION_OPTIONS.find(x => x.id === sel.cremation) },
            { label: '安息之所', val: CEMETERY_OPTIONS.find(x => x.id === sel.cemetery) },
          ].map(item => item.val && (
            <div key={item.label} className="flex items-center gap-2">
              <span className="text-lg">{item.val.emoji}</span>
              <div className="flex-1">
                <span className="text-xs text-gray-400">{item.label}：</span>
                <span className="text-xs text-gray-700 font-medium">{item.val.label}</span>
              </div>
            </div>
          ))}
          {sel.burial.length > 0 && (
            <div className="flex items-start gap-2">
              <span className="text-lg">🎁</span>
              <div>
                <span className="text-xs text-gray-400">随葬品：</span>
                <span className="text-xs text-gray-700">{sel.burial.map(id => BURIAL_ITEMS.find(x => x.id === id)?.label).join('、')}</span>
              </div>
            </div>
          )}
          {sel.ceremony.length > 0 && (
            <div className="flex items-start gap-2">
              <span className="text-lg">🎪</span>
              <div>
                <span className="text-xs text-gray-400">葬礼策划：</span>
                <span className="text-xs text-gray-700">{sel.ceremony.map(id => CEREMONY_OPTIONS.find(x => x.id === id)?.label).join('、')}</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
          <PartyPopper className="w-3.5 h-3.5" />
          <span>祝您在另一个世界也玩得开心</span>
        </div>

        <button onClick={() => setCurrentPage('home')} className="px-8 py-3 bg-[#2E4E7E] text-white rounded-2xl font-medium text-sm">
          返回首页
        </button>
      </div>
    )
  }

  // ── 主页面 ────────────────────────────────────────────────────────────────
  return (
    <div className="h-screen overflow-y-auto bg-gray-50 pb-32" style={{ WebkitOverflowScrolling: 'touch' }}>

      {/* Header */}
      <div className="bg-gradient-to-b from-[#9C2B2B] to-[#7a1f1f] pt-12 pb-5 px-5">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => setCurrentPage('home')} className="text-white/70">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <div className="flex-1">
            <h1 className="text-white font-bold text-xl">💀 一键收尸</h1>
            <p className="text-white/60 text-xs mt-0.5">您的最后一次体验，理应由您说了算</p>
          </div>
          {mode === 'diy' && (
            <button onClick={randomize} className="flex items-center gap-1 bg-white/15 text-white text-xs px-3 py-1.5 rounded-full active:bg-white/25">
              <Shuffle className="w-3.5 h-3.5" />
              随机
            </button>
          )}
        </div>

        {/* 模式切换 */}
        <div className="flex bg-white/15 rounded-2xl p-1 gap-1">
          <button
            onClick={() => setMode('default')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
              mode === 'default' ? 'bg-white text-[#9C2B2B]' : 'text-white/70'
            }`}
          >
            ⚡ 默认方案
          </button>
          <button
            onClick={() => setMode('diy')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
              mode === 'diy' ? 'bg-white text-[#9C2B2B]' : 'text-white/70'
            }`}
          >
            🎨 DIY 定制
          </button>
        </div>
      </div>

      {/* 内容区 */}
      <div className="px-5 mt-4">

        {/* ── 默认方案 ── */}
        {mode === 'default' && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-[#2E4E7E] to-[#1a3a5c] px-5 py-4">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-[#C9A962]" />
                  <span className="text-white font-bold text-base">智选方案</span>
                  <span className="text-xs bg-[#C9A962]/20 text-[#C9A962] px-2 py-0.5 rounded-full">AI 推荐</span>
                </div>
                <p className="text-white/60 text-xs">根据您的档案与偏好，为您智能规划</p>
              </div>
              <div className="p-5 space-y-3">
                {[
                  { emoji: '🚐', label: '遗体接运', val: '专业灵车 · 30分钟响应' },
                  { emoji: '🎵', label: '告别音乐', val: '《今天是个好日子》' },
                  { emoji: '👔', label: '服务团队', val: '八人标准礼仪队' },
                  { emoji: '👘', label: '殓服', val: '传统白服（含整理）' },
                  { emoji: '🔥', label: '处理方式', val: '环保型火化' },
                  { emoji: '⛏️', label: '安息之所', val: '当地公墓（据档案推荐）' },
                  { emoji: '🙏', label: '法事', val: '基础诵经超度（30分钟）' },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="text-xl">{item.emoji}</span>
                    <div className="flex-1">
                      <span className="text-xs text-gray-400">{item.label}</span>
                      <p className="text-sm text-gray-700">{item.val}</p>
                    </div>
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                  </div>
                ))}
              </div>
              <div className="mx-5 mb-4 bg-gray-50 rounded-xl p-3 flex items-center justify-between">
                <span className="text-sm text-gray-500">方案总价</span>
                <span className="text-lg font-bold text-[#9C2B2B]">¥15,800</span>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
              <span className="text-xl flex-shrink-0">💡</span>
              <p className="text-amber-700 text-xs leading-relaxed">嫌默认太无聊？切换到 <strong>DIY 定制</strong> 模式，帅哥司机/飞艇灵车/跳大神超度……随你搭配，走得与众不同。</p>
            </div>
          </div>
        )}

        {/* ── DIY 定制 ── */}
        {mode === 'diy' && (
          <div>
            <Section emoji="🚐" title="灵车接运方案" subtitle="司机风格决定你最后的速度与激情">
              {DRIVER_OPTIONS.map(o => (
                <OptionChip key={o.id} {...o} selected={sel.driver === o.id} onClick={() => pick('driver', o.id)} />
              ))}
            </Section>

            <Section emoji="🛸" title="灵车款式" subtitle="排面，最后一次，绝不将就">
              {HEARSE_OPTIONS.map(o => (
                <OptionChip key={o.id} {...o} selected={sel.hearse === o.id} onClick={() => pick('hearse', o.id)} />
              ))}
            </Section>

            <Section emoji="🎵" title="出行配乐" subtitle="一首歌，奠定整趟旅程的基调">
              {MUSIC_OPTIONS.map(o => (
                <OptionChip key={o.id} {...o} selected={sel.music === o.id} onClick={() => pick('music', o.id)} />
              ))}
            </Section>

            <Section emoji="👥" title="服务团队" subtitle="谁来送你，决定这场告别的格调">
              {TEAM_OPTIONS.map(o => (
                <OptionChip key={o.id} {...o} selected={sel.team === o.id} onClick={() => pick('team', o.id)} />
              ))}
            </Section>

            <Section emoji="👗" title="殓服定制" subtitle="最后一套行头，穿出自己的风格">
              {COSTUME_OPTIONS.map(o => (
                <OptionChip key={o.id} {...o} selected={sel.costume === o.id} onClick={() => pick('costume', o.id)} />
              ))}
            </Section>

            <Section emoji="💅" title="入殓师" subtitle="谁来打理你的最后仪容">
              {MORTICIAN_OPTIONS.map(o => (
                <OptionChip key={o.id} {...o} selected={sel.mortician === o.id} onClick={() => pick('mortician', o.id)} />
              ))}
            </Section>

            <Section emoji="🔥" title="火化温度" subtitle="精准把控，走得均匀">
              {CREMATION_OPTIONS.map(o => (
                <OptionChip key={o.id} {...o} selected={sel.cremation === o.id} onClick={() => pick('cremation', o.id)} />
              ))}
            </Section>

            <Section emoji="⛏️" title="安息之所" subtitle="最后的坐标，选个满意的">
              {CEMETERY_OPTIONS.map(o => (
                <OptionChip key={o.id} {...o} selected={sel.cemetery === o.id} onClick={() => pick('cemetery', o.id)} />
              ))}
            </Section>

            <Section emoji="🎁" title="随葬品（可多选）" subtitle="带走最爱的，冥界不亏">
              {BURIAL_ITEMS.map(o => (
                <MultiChip key={o.id} {...o} selected={sel.burial.includes(o.id)} onClick={() => toggle('burial', o.id)} />
              ))}
            </Section>

            <Section emoji="🎪" title="葬礼特别策划（可多选）" subtitle="这场告别仪式，你来定主题">
              {CEREMONY_OPTIONS.map(o => (
                <MultiChip key={o.id} {...o} selected={sel.ceremony.includes(o.id)} onClick={() => toggle('ceremony', o.id)} />
              ))}
            </Section>
          </div>
        )}
      </div>

      {/* ── 底部价格栏 + 提交 ── */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-5 pt-3 pb-8 shadow-lg z-10">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-gray-400">
              {mode === 'default' ? '智选方案' : `已选 ${sel.burial.length + sel.ceremony.length + 8} 项服务`}
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-[#9C2B2B]">¥{price.toLocaleString()}</span>
              {mode === 'diy' && price > 15800 && (
                <span className="text-xs text-[#C9A962]">比默认多花 ¥{(price - 15800).toLocaleString()}</span>
              )}
            </div>
          </div>
          <button
            onClick={() => setSubmitted(true)}
            className="flex items-center gap-2 px-6 py-3 bg-[#9C2B2B] text-white rounded-2xl font-medium text-sm active:bg-[#7a1f1f] shadow-md"
          >
            <ShoppingCart className="w-4 h-4" />
            确认下单
          </button>
        </div>
        <p className="text-center text-gray-300 text-xs">⚠️ 本功能为娱乐性质，实际服务另行沟通</p>
      </div>
    </div>
  )
}
