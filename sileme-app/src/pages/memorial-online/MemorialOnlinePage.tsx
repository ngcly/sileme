import { useState } from 'react'
import { useAppContext } from '@/hooks/useAppContext'
import { ChevronRight, Search, Send, MessageCircle, Sparkles, X, Users, Clock, Film, Heart } from 'lucide-react'

const OFFERINGS = [
  { key: 'incense', emoji: '🕯️', label: '上香' },
  { key: 'flowers', emoji: '💐', label: '献花' },
  { key: 'candles', emoji: '🪔', label: '点灯' },
]

const PUBLIC_MEMORIALS = [
  {
    id: 'p1',
    name: '李秀珍',
    birthDate: '1945-06-18',
    deathDate: '2023-03-02',
    avatar: 'https://api.dicebear.com/7.x/adventurer/png?seed=lixiuzhen&size=400&backgroundColor=1a1a2e',
    biography: '慈祥的母亲与奶奶，一生为家人操劳，笑容温暖了所有人。晚年喜欢侍弄花草，院子里四季有花。',
    visits: 342,
    hasAvatar: true,
  },
  {
    id: 'p2',
    name: '王志远',
    birthDate: '1938-11-03',
    deathDate: '2022-07-15',
    avatar: 'https://api.dicebear.com/7.x/adventurer/png?seed=wangzhiyuan&size=400&backgroundColor=0d1b2a',
    biography: '退休教师，执教四十年，桃李满天下，学生遍布全国各地。',
    visits: 198,
    hasAvatar: false,
  },
  {
    id: 'p3',
    name: '陈美华',
    birthDate: '1952-04-22',
    deathDate: '2024-01-08',
    avatar: 'https://api.dicebear.com/7.x/adventurer/png?seed=chenmeihua&size=400&backgroundColor=1c0a00',
    biography: '热爱生活的厨师，做了一辈子好菜，暖了无数人的胃。笑声爽朗，邻里口碑极好。',
    visits: 87,
    hasAvatar: true,
  },
]

const PUBLIC_TIMELINES: Record<string, { year: string; event: string }[]> = {
  p1: [
    { year: '1945', event: '出生于浙江绍兴，家中幺女' },
    { year: '1963', event: '与丈夫李建民结婚' },
    { year: '1965', event: '长子李明出生' },
    { year: '1969', event: '次女李华出生' },
    { year: '1985', event: '随子女迁居上海' },
    { year: '2005', event: '长孙出生，升级成为奶奶' },
    { year: '2020', event: '四世同堂，阖家团圆' },
    { year: '2023', event: '辞世，享年77岁' },
  ],
  p2: [
    { year: '1938', event: '出生于湖南长沙' },
    { year: '1960', event: '毕业于湖南师范大学，开始执教生涯' },
    { year: '1965', event: '与王淑华结婚' },
    { year: '1978', event: '恢复高考，所带班级升学率全县第一' },
    { year: '1998', event: '荣获省级优秀教师称号' },
    { year: '2000', event: '退休，继续义务辅导贫困学生' },
    { year: '2022', event: '辞世，享年83岁' },
  ],
  p3: [
    { year: '1952', event: '出生于广东顺德，厨师世家' },
    { year: '1970', event: '进入国营饭店学厨，师从名厨' },
    { year: '1980', event: '开设自家小馆，生意兴隆' },
    { year: '1992', event: '餐馆扩建，成为街坊聚集地' },
    { year: '2010', event: '退休，仍坚持为家人做饭' },
    { year: '2024', event: '辞世，享年71岁' },
  ],
}

const PUBLIC_MESSAGES: Record<string, { name: string; text: string; time: string; emoji: string }[]> = {
  p1: [
    { name: '李明', text: '妈妈，儿子想你了。院子里的月季又开了，你最喜欢的那株。', time: '2小时前', emoji: '👨' },
    { name: '小孙女李婷', text: '奶奶，今天考了100分，您最爱看我这样了 🌸', time: '昨天', emoji: '👧' },
    { name: '邻居张阿姨', text: '秀珍，你走了之后我才发现，你笑起来的样子一直在我脑子里。', time: '3天前', emoji: '👩' },
  ],
  p2: [
    { name: '学生赵磊', text: '王老师，您当年说的"学问要扎根"，我一直记得。谢谢您。', time: '1天前', emoji: '👦' },
    { name: '同事刘老师', text: '志远兄，想你了。咱们那时一起改卷子到深夜的日子真好。', time: '4天前', emoji: '👨' },
    { name: '女儿王芳', text: '爸，女儿来看您了。您说过只要肯努力就没有过不去的坎，我记住了。', time: '1周前', emoji: '👩' },
  ],
  p3: [
    { name: '儿子陈强', text: '妈，今天我按您的方子做了红烧肉，味道差远了。还是您做的好吃。', time: '5小时前', emoji: '👦' },
    { name: '老顾客刘先生', text: '陈姐，您那碗鱼头豆腐汤是我这辈子吃过最好喝的。', time: '2天前', emoji: '👨' },
    { name: '街坊王婶', text: '美华啊，院子里安静多了，大家都挺想你的。', time: '5天前', emoji: '👩' },
  ],
}

const INITIAL_BARRAGE: Record<string, { id: string; text: string; top: number; delay: number; duration: number }[]> = {
  p1: [
    { id: 'b1', text: '妈妈，我们永远爱你 🕯️', top: 15, delay: 0, duration: 20 },
    { id: 'b2', text: '奶奶的笑容永远在心里 💐', top: 45, delay: 7, duration: 22 },
    { id: 'b3', text: '秀珍姐，一路走好', top: 68, delay: 14, duration: 18 },
  ],
  p2: [
    { id: 'b1', text: '王老师，您永远是我们的榜样', top: 20, delay: 0, duration: 22 },
    { id: 'b2', text: '先生一路走好，学生们都很想您', top: 50, delay: 8, duration: 20 },
  ],
  p3: [
    { id: 'b1', text: '陈姐，您做的菜我永远忘不了 🍜', top: 25, delay: 0, duration: 21 },
    { id: 'b2', text: '美华，一路走好，天堂也要多笑笑', top: 55, delay: 9, duration: 19 },
  ],
}

const isImgUrl = (s: string) => /^https?:\/\//.test(s) || s.startsWith('/')

function AvatarImg({ src, size = 'w-full h-full', rounded = 'rounded-full' }: { src: string; size?: string; rounded?: string }) {
  return isImgUrl(src)
    ? <img src={src} alt="" className={`${size} ${rounded} object-cover`} />
    : <span className="leading-none">{src}</span>
}

export default function MemorialOnlinePage() {
  const { setCurrentPage } = useAppContext()

  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [shrineTab, setShrineTab] = useState<'tribute' | 'life' | 'memory'>('tribute')
  const [followed, setFollowed] = useState<Set<string>>(new Set())

  const [offeringCounts, setOfferingCounts] = useState<Record<string, Record<string, number>>>(
    Object.fromEntries(PUBLIC_MEMORIALS.map(m => [m.id, { incense: 0, flowers: 0, candles: 0 }]))
  )
  const [animKey, setAnimKey] = useState<string | null>(null)
  const [msgInput, setMsgInput] = useState('')
  const [extraBarrage, setExtraBarrage] = useState<{ id: string; text: string; top: number; delay: number; duration: number }[]>([])
  const [showBarrage, setShowBarrage] = useState(true)
  const [showChat, setShowChat] = useState(false)

  const filtered = PUBLIC_MEMORIALS.filter(m =>
    !search || m.name.includes(search) || m.biography.includes(search)
  )

  const selected = PUBLIC_MEMORIALS.find(m => m.id === selectedId)

  const addOffering = (key: string) => {
    if (!selectedId) return
    setOfferingCounts(prev => ({
      ...prev,
      [selectedId]: { ...prev[selectedId], [key]: (prev[selectedId]?.[key] ?? 0) + 1 }
    }))
    setAnimKey(key)
    setTimeout(() => setAnimKey(null), 600)
  }

  const sendMessage = () => {
    if (!msgInput.trim()) return
    const dur = 15 + Math.random() * 8
    const msg = { id: Date.now().toString(), text: msgInput, top: 20 + Math.random() * 55, delay: 0, duration: dur }
    setExtraBarrage(prev => [...prev, msg])
    setMsgInput('')
    setTimeout(() => setExtraBarrage(prev => prev.filter(m => m.id !== msg.id)), (dur + 1) * 1000)
  }

  const openDetail = (id: string) => {
    setSelectedId(id)
    setShrineTab('tribute')
    setExtraBarrage([])
    setShowChat(false)
    setMsgInput('')
  }

  const toggleFollow = (id: string) => {
    setFollowed(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  // ── Detail view ─────────────────────────────────────────────────────────────
  if (selectedId && selected) {
    const counts = offeringCounts[selectedId] ?? { incense: 0, flowers: 0, candles: 0 }
    const timeline = PUBLIC_TIMELINES[selectedId] ?? []
    const messages = PUBLIC_MESSAGES[selectedId] ?? []
    const baseBarrage = INITIAL_BARRAGE[selectedId] ?? []
    const allBarrage = [...baseBarrage, ...extraBarrage]
    const isFollowed = followed.has(selectedId)

    return (
      <>
        <style>{`
          @keyframes barrageFly {
            0%   { transform: translateX(110vw); opacity: 0; }
            5%   { opacity: 0.75; }
            90%  { opacity: 0.75; }
            100% { transform: translateX(-110%); opacity: 0; }
          }
          @keyframes shrineGlow {
            0%, 100% { box-shadow: 0 0 24px 10px rgba(201,169,98,0.25); }
            50%       { box-shadow: 0 0 40px 20px rgba(201,169,98,0.45); }
          }
          @keyframes digitalGlow {
            0%, 100% { box-shadow: 0 0 28px 12px rgba(168,85,247,0.3); }
            50%       { box-shadow: 0 0 48px 24px rgba(168,85,247,0.55); }
          }
          @keyframes candleFlicker {
            0%, 100% { opacity: 1; }
            50%       { opacity: 0.65; }
          }
          @keyframes avatarFloat {
            0%, 100% { transform: translateY(0px); }
            50%       { transform: translateY(-5px); }
          }
        `}</style>

        <div className="bg-gray-900 min-h-screen pb-20">
          {/* Header */}
          <div className="flex items-center justify-between px-5 pt-12 pb-3">
            <button onClick={() => setSelectedId(null)} className="text-white/60">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-lg">{selected.name} · 灵堂</h1>
            <button
              onClick={() => toggleFollow(selectedId)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                isFollowed
                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  : 'bg-white/10 text-white/50 border border-white/10'
              }`}
            >
              <Heart className={`w-3 h-3 ${isFollowed ? 'fill-rose-400' : ''}`} />
              {isFollowed ? '已关注' : '关注'}
            </button>
          </div>

          {/* 访问量 */}
          <div className="flex items-center gap-1 px-5 mb-3 text-white/25 text-xs">
            <Users className="w-3 h-3" />
            <span>{selected.visits + Object.values(counts).reduce((a, b) => a + b, 0)} 人祭拜过</span>
          </div>

          {/* Tab bar */}
          <div className="flex mx-5 mb-4 bg-white/8 rounded-2xl p-1 border border-white/8">
            {([
              { key: 'tribute', label: '祭奠' },
              { key: 'life',    label: '生平' },
              { key: 'memory',  label: '留念' },
            ] as const).map(t => (
              <button
                key={t.key}
                onClick={() => setShrineTab(t.key)}
                className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                  shrineTab === t.key ? 'bg-white/15 text-white' : 'text-white/40'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* ── 祭奠 tab ── */}
          {shrineTab === 'tribute' && (
            <>
              <div className="relative mx-5 rounded-3xl overflow-hidden bg-gradient-to-b from-gray-800 to-gray-950 border border-white/10" style={{ minHeight: 300 }}>
                {showBarrage && (
                  <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
                    {allBarrage.map(msg => (
                      <span key={msg.id} className="absolute whitespace-nowrap text-sm text-white/65 font-medium px-1"
                        style={{ top: `${msg.top}%`, animation: `barrageFly ${msg.duration}s linear ${msg.delay}s infinite` }}>
                        {msg.text}
                      </span>
                    ))}
                  </div>
                )}
                <div className="relative z-20 flex flex-col items-center py-8 px-4">
                  <div className="flex items-end justify-center gap-10 mb-5">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-2xl" style={{ animation: 'candleFlicker 1.8s ease-in-out infinite' }}>🕯️</span>
                      <div className="w-1.5 h-10 bg-gradient-to-b from-amber-100/80 to-transparent rounded-sm" />
                    </div>

                    <div className="flex flex-col items-center gap-2">
                      {selected.hasAvatar ? (
                        <button onClick={() => setShowChat(true)}
                          className="relative w-28 overflow-hidden rounded-2xl border-2 border-purple-400/80 bg-gray-800"
                          style={{ height: 148, animation: 'avatarFloat 4s ease-in-out infinite, digitalGlow 3s ease-in-out infinite' }}>
                          <AvatarImg src={selected.avatar} size="w-full h-full" rounded="rounded-none" />
                          <div className="absolute inset-0 rounded-2xl"
                            style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 7px, rgba(168,85,247,0.07) 7px, rgba(168,85,247,0.07) 8px), repeating-linear-gradient(90deg, transparent, transparent 7px, rgba(168,85,247,0.07) 7px, rgba(168,85,247,0.07) 8px)', pointerEvents: 'none' }} />
                          <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-purple-950/80 to-transparent flex items-end justify-center pb-1.5">
                            <span className="text-purple-300 text-xs flex items-center gap-1"><MessageCircle className="w-3 h-3" />点击对话</span>
                          </div>
                          <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                            <Sparkles className="w-3 h-3 text-white" />
                          </div>
                        </button>
                      ) : (
                        <div className="relative w-28 overflow-hidden rounded-2xl border-2 border-[#C9A962]/50 bg-gray-800"
                          style={{ height: 148, animation: 'shrineGlow 3s ease-in-out infinite' }}>
                          <AvatarImg src={selected.avatar} size="w-full h-full" rounded="rounded-none" />
                          <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-gray-900/60 to-transparent" />
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-center gap-1">
                      <span className="text-2xl" style={{ animation: 'candleFlicker 2.2s ease-in-out infinite 0.6s' }}>🕯️</span>
                      <div className="w-1.5 h-10 bg-gradient-to-b from-amber-100/80 to-transparent rounded-sm" />
                    </div>
                  </div>

                  <h2 className="text-white font-bold text-2xl tracking-widest mb-1">{selected.name}</h2>
                  <p className="text-[#C9A962]/70 text-xs tracking-wide">{selected.birthDate} — {selected.deathDate}</p>
                  <button onClick={() => setShowBarrage(v => !v)} className="mt-5 text-xs text-white/25 border border-white/10 px-3 py-1 rounded-full">
                    {showBarrage ? '关闭弹幕' : '开启弹幕'}
                  </button>
                </div>
              </div>

              <div className="mx-5 mt-3 bg-white/5 rounded-2xl p-4 border border-white/5">
                <div className="flex justify-around">
                  {OFFERINGS.map(o => {
                    const count = counts[o.key as keyof typeof counts] ?? 0
                    const isAnim = animKey === o.key
                    return (
                      <button key={o.key} onClick={() => addOffering(o.key)} className="flex flex-col items-center gap-1 active:scale-90 transition-transform relative">
                        <span className={`text-3xl transition-transform duration-150 ${isAnim ? 'scale-125' : ''}`}>{o.emoji}</span>
                        <span className="text-white/60 text-xs">{o.label}</span>
                        <span className="text-[#C9A962] text-xs font-medium">{count}</span>
                        {isAnim && <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[#C9A962] text-xs font-bold">+1</span>}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mx-5 mt-3 flex gap-2">
                <input type="text" value={msgInput} onChange={e => setMsgInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="留下一段思念…"
                  className="flex-1 bg-white/8 text-white text-sm rounded-xl px-4 py-2.5 outline-none placeholder:text-white/25 border border-white/10 focus:border-[#C9A962]/50" />
                <button onClick={sendMessage} className="w-10 h-10 bg-[#C9A962] rounded-xl flex items-center justify-center flex-shrink-0 active:opacity-80">
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </>
          )}

          {/* ── 生平 tab ── */}
          {shrineTab === 'life' && (
            <div className="px-5 space-y-4">
              <div className="bg-white/5 border border-white/8 rounded-2xl p-5 flex gap-4">
                <div className="w-20 rounded-2xl overflow-hidden flex-shrink-0" style={{ height: 106 }}>
                  <AvatarImg src={selected.avatar} size="w-full h-full" rounded="rounded-2xl" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-xl tracking-wide mb-1">{selected.name}</h3>
                  <p className="text-[#C9A962]/70 text-xs mb-2">{selected.birthDate} — {selected.deathDate}</p>
                  <p className="text-white/55 text-sm leading-relaxed">{selected.biography}</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span className="text-white/80 font-medium text-sm">生命时间线</span>
                  <span className="text-white/30 text-xs ml-auto">{timeline.length} 个节点</span>
                </div>
                <div className="relative pl-4 space-y-0">
                  {timeline.map((entry, i) => (
                    <div key={i} className="flex gap-3 relative">
                      {i < timeline.length - 1 && <div className="absolute left-0 top-3 bottom-0 w-px bg-white/10" />}
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 flex-shrink-0 relative z-10" />
                      <div className="flex-1 pb-3">
                        <span className="text-xs text-amber-500 font-medium">{entry.year} 年</span>
                        <p className="text-white/65 text-sm">{entry.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 border border-white/8 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-pink-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Film className="w-5 h-5 text-pink-400" />
                </div>
                <div className="flex-1">
                  <p className="text-white/80 text-sm font-medium">AI 生命纪录片</p>
                  <p className="text-white/35 text-xs mt-0.5">家属制作中，敬请期待</p>
                </div>
              </div>
            </div>
          )}

          {/* ── 留念 tab ── */}
          {shrineTab === 'memory' && (
            <div className="px-5 space-y-4">
              <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
                <p className="text-white/40 text-xs mb-4">留言 · {messages.length} 条</p>
                <div className="space-y-4">
                  {messages.map((msg, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-sm flex-shrink-0">{msg.emoji}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-white/70 text-xs font-medium">{msg.name}</span>
                          <span className="text-white/25 text-xs">{msg.time}</span>
                        </div>
                        <p className="text-white/55 text-sm leading-relaxed">{msg.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <input type="text" value={msgInput} onChange={e => setMsgInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="留下一段思念…"
                  className="flex-1 bg-white/8 text-white text-sm rounded-xl px-4 py-2.5 outline-none placeholder:text-white/25 border border-white/10 focus:border-[#C9A962]/50" />
                <button onClick={sendMessage} className="w-10 h-10 bg-[#C9A962] rounded-xl flex items-center justify-center flex-shrink-0 active:opacity-80">
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* AI 对话 */}
        {showChat && (
          <div className="fixed inset-0 z-50 flex flex-col bg-gray-950">
            <div className="relative flex-shrink-0" style={{ height: '52%' }}>
              {isImgUrl(selected.avatar) && (
                <img src={selected.avatar} alt="" className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-30" />
              )}
              <div className="absolute inset-0 bg-gradient-to-b from-gray-950/20 via-transparent to-gray-950" />
              <button onClick={() => setShowChat(false)} className="absolute top-12 right-5 w-8 h-8 bg-black/40 rounded-full flex items-center justify-center z-10">
                <X className="w-4 h-4 text-white/70" />
              </button>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative overflow-hidden rounded-2xl border-2 border-purple-400/70"
                  style={{ width: 140, height: 186, animation: 'avatarFloat 4s ease-in-out infinite, digitalGlow 3s ease-in-out infinite' }}>
                  <AvatarImg src={selected.avatar} size="w-full h-full" rounded="rounded-none" />
                  <div className="absolute inset-0 rounded-2xl"
                    style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 8px, rgba(168,85,247,0.07) 8px, rgba(168,85,247,0.07) 9px)', pointerEvents: 'none' }} />
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-gray-950/70 to-transparent" />
                </div>
              </div>
              <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center gap-1">
                <p className="text-white font-bold text-lg tracking-widest">{selected.name}</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse" />
                  <span className="text-purple-400/80 text-xs">数字分身在线 · AI 模拟，仅供寄托思念</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col flex-1 overflow-hidden">
              <div className="flex-1 overflow-y-auto px-4 py-3">
                <div className="flex gap-2 items-end">
                  <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-purple-500/30">
                    <AvatarImg src={selected.avatar} />
                  </div>
                  <div className="bg-white/10 rounded-2xl rounded-bl-sm px-3 py-2 max-w-xs">
                    <p className="text-white/85 text-sm">你来了……谢谢你记得我。</p>
                    <p className="text-white/25 text-xs mt-1">刚刚</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 px-4 pb-8 pt-2 border-t border-white/5">
                <input type="text" placeholder="说点什么…"
                  className="flex-1 bg-white/8 text-white text-sm rounded-xl px-4 py-2.5 outline-none placeholder:text-white/25 border border-white/10 focus:border-purple-500/50" />
                <button className="px-4 py-2.5 bg-purple-500 text-white rounded-xl text-sm active:bg-purple-600">发送</button>
              </div>
            </div>
          </div>
        )}
      </>
    )
  }

  // ── List view ────────────────────────────────────────────────────────────────
  const followedMemorials = PUBLIC_MEMORIALS.filter(m => followed.has(m.id))

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-5 px-5">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => setCurrentPage('home')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">公祭广场</h1>
        </div>
        <p className="text-white/70 text-sm mb-4">跨越距离，守护思念</p>
        <div className="flex items-center gap-2 bg-white/15 rounded-xl px-3 py-2.5">
          <Search className="w-4 h-4 text-white/50 flex-shrink-0" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="搜索逝者姓名…"
            className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-white/40" />
          {search && <button onClick={() => setSearch('')}><X className="w-4 h-4 text-white/40" /></button>}
        </div>
      </div>

      <div className="mx-5 mt-5 space-y-5">

        {/* 已关注的灵堂 */}
        {followedMemorials.length > 0 && (
          <div>
            <p className="text-xs text-gray-400 mb-3 px-1">我关注的 · {followedMemorials.length} 位</p>
            <div className="flex gap-3 overflow-x-auto pb-1">
              {followedMemorials.map(m => (
                <button key={m.id} onClick={() => openDetail(m.id)}
                  className="flex-shrink-0 flex flex-col items-center gap-1.5 active:scale-95 transition-transform">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-rose-400/50">
                    <AvatarImg src={m.avatar} size="w-full h-full" rounded="rounded-2xl" />
                  </div>
                  <span className="text-xs text-gray-600 max-w-14 truncate">{m.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 公开灵堂列表 */}
        <div>
          <p className="text-xs text-gray-400 mb-3 px-1">公开灵堂 · {filtered.length} 位</p>
          <div className="space-y-3">
            {filtered.map(m => (
              <div key={m.id} onClick={() => openDetail(m.id)}
                className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-3 cursor-pointer active:scale-98 transition-transform">
                <div className="w-14 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100" style={{ height: 72 }}>
                  <AvatarImg src={m.avatar} size="w-full h-full" rounded="rounded-xl" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-bold text-gray-800">{m.name}</span>
                    {m.hasAvatar && (
                      <span className="text-xs bg-purple-50 text-purple-500 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                        <Sparkles className="w-2.5 h-2.5" />数字分身
                      </span>
                    )}
                    {followed.has(m.id) && (
                      <span className="text-xs bg-rose-50 text-rose-400 px-1.5 py-0.5 rounded-full">已关注</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mb-1">{m.birthDate} — {m.deathDate}</p>
                  <p className="text-xs text-gray-500 truncate">{m.biography}</p>
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <span className="text-xs text-gray-400">{m.visits} 人访问</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-10 text-gray-400 text-sm">未找到相关灵堂</div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
