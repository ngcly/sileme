import { useState, useRef } from 'react'
import { useAppContext } from '@/hooks/useAppContext'
import { ChevronRight, Settings, Send, Play, Clock, Film, Upload, Plus, X, Sparkles, Share2, Download, MessageCircle, Copy, Check } from 'lucide-react'

const OFFERINGS = [
  { key: 'incense' as const, emoji: '🕯️', label: '上香' },
  { key: 'flowers' as const, emoji: '💐', label: '献花' },
  { key: 'candles' as const, emoji: '🪔', label: '点灯' },
]

const SAMPLE_VISITORS = [
  { name: '张小明', action: '上了一炷香', time: '10分钟前', emoji: '👦' },
  { name: '张晓燕', action: '献了一束菊花', time: '1小时前', emoji: '👩' },
  { name: '老邻居王叔', action: '留了一段话', time: '昨天', emoji: '👨' },
  { name: '孙女张薇', action: '点了一盏灯', time: '2天前', emoji: '👧' },
]

const INITIAL_BARRAGE = [
  { id: 'b1', text: '爷爷，我们永远想你 🕯️', top: 12, delay: 0, duration: 20 },
  { id: 'b2', text: '建国叔，一路走好，天堂安好', top: 30, delay: 5, duration: 24 },
  { id: 'b3', text: '爸，您的笑容我永远记得 💐', top: 52, delay: 10, duration: 22 },
  { id: 'b4', text: '张大爷待人真诚，街坊都念着您', top: 70, delay: 15, duration: 18 },
]

const VIDEO_STAGES = [
  '正在分析照片中的人脸特征…',
  '正在识别时间线与场景…',
  '正在生成专属配乐…',
  'AI 正在剪辑生命故事短片…',
  '即将完成，请稍候…',
]

const AVATAR_STAGES = [
  '正在识别人脸特征…',
  '正在重建三维面部模型…',
  '正在融合声音与表情数据…',
  '数字分身即将就绪…',
]

const DEMO_TIMELINE = [
  { year: '1950', event: '出生于山东济南，家中长子' },
  { year: '1968', event: '下乡插队，在黑龙江农场务农三年' },
  { year: '1972', event: '返城，进入济南第一机械厂工作' },
  { year: '1976', event: '与李秀芬结婚，组建家庭' },
  { year: '1978', event: '长子张明出生' },
  { year: '1982', event: '次女张丽出生' },
  { year: '1990', event: '晋升为车间主任，获厂级劳动模范称号' },
  { year: '2002', event: '退休，开始热爱书法与养花' },
  { year: '2010', event: '长孙张宇出生，四世同堂' },
  { year: '2024', event: '辞世，享年74岁' },
]

const DEMO_MESSAGES = [
  { name: '张小明', text: '爷爷，我们永远想你，您的笑容一直在我心里 🕯️', time: '10分钟前', emoji: '👦' },
  { name: '张晓燕', text: '建国叔，一路走好，天堂安好。您对我们的好我永远记得。', time: '1小时前', emoji: '👩' },
  { name: '老邻居王叔', text: '老张，走了这么久，我还是常常想起咱们下棋的日子。', time: '昨天', emoji: '👨' },
  { name: '孙女张薇', text: '爸，您的笑容我永远记得 💐 明天我去看您。', time: '2天前', emoji: '👧' },
  { name: '张丽', text: '爸，女儿想您了。您最爱的月季花今年又开了。', time: '3天前', emoji: '👩' },
]

type OfferingKey = 'incense' | 'flowers' | 'candles'
type AvatarStatus = 'none' | 'generating' | 'ready'

const isImgUrl = (s: string) => /^https?:\/\//.test(s) || s.startsWith('/')

/** 统一渲染头像：图片 URL 用 <img>，emoji 字符串直接展示 */
function AvatarImg({ src, size = 'w-full h-full', rounded = 'rounded-full' }: { src: string; size?: string; rounded?: string }) {
  return isImgUrl(src)
    ? <img src={src} alt="" className={`${size} ${rounded} object-cover`} />
    : <span className="leading-none">{src}</span>
}

export default function TheaterPage() {
  const { setCurrentPage, setPrevPage, memorials } = useAppContext()

  const demoMemorials = memorials.length > 0 ? memorials : [
    { id: 'demo', name: '张建国', birthDate: '1950-03-12', deathDate: '2024-11-05', avatar: 'https://api.dicebear.com/7.x/adventurer/png?seed=zhangjiangguo&size=400&backgroundColor=0d1b2a', biography: '一生勤劳朴实，深爱家人。', visits: 128 }
  ]

  const [selectedId, setSelectedId] = useState(demoMemorials[0]?.id ?? '')
  const memorial = demoMemorials.find(m => m.id === selectedId) ?? demoMemorials[0]

  // Offerings
  const [offerings, setOfferings] = useState<Record<string, Record<OfferingKey, number>>>(
    Object.fromEntries(demoMemorials.map(m => [m.id, { incense: 12, flowers: 8, candles: 5 }]))
  )
  const [animKey, setAnimKey] = useState<OfferingKey | null>(null)
  const [avatarReacting, setAvatarReacting] = useState(false)

  const addOffering = (key: OfferingKey) => {
    setOfferings(prev => ({
      ...prev,
      [selectedId]: { ...prev[selectedId], [key]: (prev[selectedId]?.[key] ?? 0) + 1 }
    }))
    setAnimKey(key)
    setTimeout(() => setAnimKey(null), 600)
    // avatar reacts to offerings
    setAvatarReacting(true)
    setTimeout(() => setAvatarReacting(false), 800)
  }

  // Barrage
  const [showBarrage, setShowBarrage] = useState(true)
  const [msgInput, setMsgInput] = useState('')
  const [extraBarrage, setExtraBarrage] = useState<typeof INITIAL_BARRAGE>([])

  const sendMessage = () => {
    if (!msgInput.trim()) return
    const dur = 15 + Math.random() * 8
    const msg = { id: Date.now().toString(), text: msgInput, top: 20 + Math.random() * 55, delay: 0, duration: dur }
    setExtraBarrage(prev => [...prev, msg])
    setMsgInput('')
    setTimeout(() => setExtraBarrage(prev => prev.filter(m => m.id !== msg.id)), (dur + 1) * 1000)
    // avatar reacts to received message
    if (currentAvatarStatus === 'ready') {
      setAvatarReacting(true)
      setTimeout(() => setAvatarReacting(false), 800)
    }
  }

  // Digital avatar state per memorial — demo defaults to ready
  const [avatarStatus, setAvatarStatus] = useState<Record<string, AvatarStatus>>(
    Object.fromEntries(demoMemorials.map(m => [m.id, m.id === 'demo' ? 'ready' : 'none']))
  )
  const [avatarStage, setAvatarStage] = useState(0)
  const [showChat, setShowChat] = useState(false)
  const avatarFileRef = useRef<HTMLInputElement>(null)

  const currentAvatarStatus = avatarStatus[selectedId] ?? 'none'

  const handleAvatarUpload = async () => {
    setAvatarStatus(prev => ({ ...prev, [selectedId]: 'generating' }))
    setAvatarStage(0)
    for (let i = 1; i < AVATAR_STAGES.length; i++) {
      await new Promise(r => setTimeout(r, 1300))
      setAvatarStage(i)
    }
    await new Promise(r => setTimeout(r, 800))
    setAvatarStatus(prev => ({ ...prev, [selectedId]: 'ready' }))
  }

  // Video generation sheet
  const [showVideoSheet, setShowVideoSheet] = useState(false)
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([])
  const [generating, setGenerating] = useState(false)
  const [generateStage, setGenerateStage] = useState(0)
  const [generated, setGenerated] = useState(false)
  const videoFileRef = useRef<HTMLInputElement>(null)

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setUploadedPhotos(prev => [...prev, ...files.map(f => URL.createObjectURL(f))])
    e.target.value = ''
  }

  const handleGenerate = async () => {
    setGenerating(true)
    setGenerateStage(0)
    for (let i = 1; i < VIDEO_STAGES.length; i++) {
      await new Promise(r => setTimeout(r, 1200))
      setGenerateStage(i)
    }
    await new Promise(r => setTimeout(r, 800))
    setGenerating(false)
    setGenerated(true)
  }

  const resetVideo = () => { setGenerated(false); setUploadedPhotos([]); setGenerateStage(0) }

  const handleGoToMemorial = () => { setPrevPage('theater'); setCurrentPage('memorial') }

  // Tabs
  const [shrineTab, setShrineTab] = useState<'tribute' | 'life' | 'memory'>('tribute')

  // Share sheet
  const [showShare, setShowShare] = useState(false)
  const [copied, setCopied] = useState(false)
  const mockLink = `https://sileme.app/memorial/${selectedId}`
  const handleCopy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const currentOfferings = offerings[selectedId] ?? { incense: 0, flowers: 0, candles: 0 }
  const allBarrage = [...INITIAL_BARRAGE, ...extraBarrage]

  // Empty state
  if (demoMemorials.length === 0) {
    return (
      <div className="bg-gray-900 min-h-screen flex flex-col items-center justify-center px-8 pb-20">
        <button onClick={() => setCurrentPage('home')} className="absolute top-12 left-5 text-white/60">
          <ChevronRight className="w-5 h-5 rotate-180" />
        </button>
        <div className="text-6xl mb-6">🏮</div>
        <h1 className="text-white font-bold text-2xl mb-2">云上灵堂</h1>
        <p className="text-white/50 text-sm text-center mb-8 leading-relaxed">
          为逝去的亲人建立专属纪念空间<br />随时祭拜，永久保存思念
        </p>
        <button onClick={handleGoToMemorial} className="px-8 py-3 bg-[#C9A962] text-white rounded-2xl font-medium text-sm">
          创建第一个灵位
        </button>
      </div>
    )
  }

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
        @keyframes scanLine {
          0%   { top: 0%; }
          100% { top: 100%; }
        }
        @keyframes avatarFloat {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-5px); }
        }
        @keyframes avatarReact {
          0%   { transform: scale(1); }
          30%  { transform: scale(1.12); }
          60%  { transform: scale(0.96); }
          100% { transform: scale(1); }
        }
      `}</style>

      <div className="bg-gray-900 min-h-screen pb-20">

        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-12 pb-4">
          <button onClick={() => setCurrentPage('home')} className="text-white/60">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-lg">云上灵堂</h1>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowShare(true)} className="text-white/60">
              <Share2 className="w-5 h-5" />
            </button>
            <button onClick={handleGoToMemorial} className="text-white/60">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Person switcher */}
        {demoMemorials.length > 1 && (
          <div className="flex gap-2 px-5 mb-2 overflow-x-auto pb-1">
            {demoMemorials.map(m => (
              <button
                key={m.id}
                onClick={() => setSelectedId(m.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-all flex-shrink-0
                  ${selectedId === m.id ? 'bg-[#C9A962] text-white' : 'bg-white/10 text-white/60'}`}
              >
                <span className="w-5 h-5 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0">
                  <AvatarImg src={m.avatar} size="w-5 h-5" />
                </span>
                <span>{m.name}</span>
              </button>
            ))}
          </div>
        )}

        {/* ── Tab bar ── */}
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
                shrineTab === t.key
                  ? 'bg-white/15 text-white'
                  : 'text-white/40'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ── 祭奠 tab ── */}
        {shrineTab === 'tribute' && (
          <>
            {/* 灵位 + Barrage */}
            <div className="relative mx-5 rounded-3xl overflow-hidden bg-gradient-to-b from-gray-800 to-gray-950 border border-white/10" style={{ minHeight: 300 }}>
              {showBarrage && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
                  {allBarrage.map(msg => (
                    <span
                      key={msg.id}
                      className="absolute whitespace-nowrap text-sm text-white/65 font-medium px-1"
                      style={{ top: `${msg.top}%`, animation: `barrageFly ${msg.duration}s linear ${msg.delay}s infinite` }}
                    >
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
                    {currentAvatarStatus === 'none' && (
                      <div className="relative w-28 overflow-hidden rounded-2xl border-2 border-[#C9A962]/50 bg-gray-800"
                        style={{ height: 148, animation: 'shrineGlow 3s ease-in-out infinite' }}>
                        <AvatarImg src={memorial?.avatar ?? ''} size="w-full h-full" rounded="rounded-none" />
                        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-gray-900/60 to-transparent" />
                      </div>
                    )}
                    {currentAvatarStatus === 'generating' && (
                      <>
                        <div className="relative w-28 overflow-hidden rounded-2xl border-2 border-purple-500/60 bg-gray-800"
                          style={{ height: 148, animation: 'digitalGlow 2s ease-in-out infinite' }}>
                          <AvatarImg src={memorial?.avatar ?? ''} size="w-full h-full" rounded="rounded-none" />
                          <div className="absolute left-0 right-0 h-8 bg-gradient-to-b from-purple-500/0 via-purple-400/35 to-purple-500/0"
                            style={{ animation: 'scanLine 1.5s linear infinite' }} />
                          <div className="absolute inset-0 border-2 border-purple-400/40 rounded-2xl" />
                        </div>
                        <span className="text-xs text-purple-400">数字分身生成中…</span>
                      </>
                    )}
                    {currentAvatarStatus === 'ready' && (
                      <button
                        onClick={() => { setShowChat(true); setAvatarReacting(true); setTimeout(() => setAvatarReacting(false), 800) }}
                        className="relative w-28 overflow-hidden rounded-2xl border-2 border-purple-400/80 bg-gray-800"
                        style={{ height: 148, animation: avatarReacting ? 'avatarReact 0.8s ease-out, digitalGlow 3s ease-in-out infinite' : 'avatarFloat 4s ease-in-out infinite, digitalGlow 3s ease-in-out infinite' }}
                      >
                        <AvatarImg src={memorial?.avatar ?? ''} size="w-full h-full" rounded="rounded-none" />
                        <div className="absolute inset-0 rounded-2xl"
                          style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 7px, rgba(168,85,247,0.07) 7px, rgba(168,85,247,0.07) 8px), repeating-linear-gradient(90deg, transparent, transparent 7px, rgba(168,85,247,0.07) 7px, rgba(168,85,247,0.07) 8px)', pointerEvents: 'none' }} />
                        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-purple-950/80 to-transparent flex items-end justify-center pb-1.5">
                          <span className="text-purple-300 text-xs flex items-center gap-1"><MessageCircle className="w-3 h-3" />点击对话</span>
                        </div>
                        <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                          <Sparkles className="w-3 h-3 text-white" />
                        </div>
                      </button>
                    )}
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <span className="text-2xl" style={{ animation: 'candleFlicker 2.2s ease-in-out infinite 0.6s' }}>🕯️</span>
                    <div className="w-1.5 h-10 bg-gradient-to-b from-amber-100/80 to-transparent rounded-sm" />
                  </div>
                </div>

                <h2 className="text-white font-bold text-2xl tracking-widest mb-1">{memorial?.name}</h2>
                <p className="text-[#C9A962]/70 text-xs tracking-wide">{memorial?.birthDate} — {memorial?.deathDate}</p>
                <button onClick={() => setShowBarrage(v => !v)} className="mt-5 text-xs text-white/25 border border-white/10 px-3 py-1 rounded-full">
                  {showBarrage ? '关闭弹幕' : '开启弹幕'}
                </button>
              </div>
            </div>

            <input ref={avatarFileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleAvatarUpload} />

            {/* Offerings */}
            <div className="mx-5 mt-3 bg-white/5 rounded-2xl p-4 border border-white/5">
              <div className="flex justify-around">
                {OFFERINGS.map(o => {
                  const count = currentOfferings[o.key]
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

            {/* Send message */}
            <div className="mx-5 mt-3 flex gap-2">
              <input
                type="text"
                value={msgInput}
                onChange={e => setMsgInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="留下一段思念…"
                className="flex-1 bg-white/8 text-white text-sm rounded-xl px-4 py-2.5 outline-none placeholder:text-white/25 border border-white/10 focus:border-[#C9A962]/50"
              />
              <button onClick={sendMessage} className="w-10 h-10 bg-[#C9A962] rounded-xl flex items-center justify-center flex-shrink-0 active:opacity-80">
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </>
        )}

        {/* ── 生平 tab ── */}
        {shrineTab === 'life' && (
          <div className="px-5 space-y-4">
            {/* 简介卡 */}
            <div className="bg-white/5 border border-white/8 rounded-2xl p-5 flex gap-4">
              <div className="w-20 rounded-2xl overflow-hidden flex-shrink-0" style={{ height: 106 }}>
                <AvatarImg src={memorial?.avatar ?? ''} size="w-full h-full" rounded="rounded-2xl" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-xl tracking-wide mb-1">{memorial?.name}</h3>
                <p className="text-[#C9A962]/70 text-xs mb-2">{memorial?.birthDate} — {memorial?.deathDate}</p>
                <p className="text-white/55 text-sm leading-relaxed">{memorial?.biography ?? '暂无简介'}</p>
              </div>
            </div>

            {/* 生命时间线 */}
            <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-amber-400" />
                <span className="text-white/80 font-medium text-sm">生命时间线</span>
                <span className="text-white/30 text-xs ml-auto">{DEMO_TIMELINE.length} 个节点</span>
              </div>
              <div className="relative pl-4 space-y-0">
                {DEMO_TIMELINE.map((entry, i) => (
                  <div key={i} className="flex gap-3 relative">
                    {i < DEMO_TIMELINE.length - 1 && <div className="absolute left-0 top-3 bottom-0 w-px bg-white/10" />}
                    <div className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 flex-shrink-0 relative z-10" />
                    <div className="flex-1 pb-3">
                      <span className="text-xs text-amber-500 font-medium">{entry.year} 年</span>
                      <p className="text-white/65 text-sm">{entry.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI 纪录片入口 */}
            <button
              onClick={() => setShowVideoSheet(true)}
              className="w-full flex items-center gap-3 bg-white/5 border border-white/8 rounded-2xl p-4 active:bg-white/10"
            >
              <div className="w-10 h-10 bg-pink-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Film className="w-5 h-5 text-pink-400" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-white/80 text-sm font-medium">AI 生命纪录片</p>
                <p className="text-white/35 text-xs mt-0.5">上传照片，生成专属生命故事短片</p>
              </div>
              <ChevronRight className="w-4 h-4 text-white/25" />
            </button>
          </div>
        )}

        {/* ── 留念 tab ── */}
        {shrineTab === 'memory' && (
          <div className="px-5 space-y-4">
            {/* 留言列表 */}
            <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
              <p className="text-white/40 text-xs mb-4">留言 · {DEMO_MESSAGES.length} 条</p>
              <div className="space-y-4">
                {DEMO_MESSAGES.map((msg, i) => (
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

            {/* 祭拜动态 */}
            <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
              <p className="text-white/40 text-xs mb-4">近期祭拜</p>
              <div className="space-y-3">
                {SAMPLE_VISITORS.map((v, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <span className="text-base">{v.emoji}</span>
                    <span className="text-white/65 text-sm flex-1">{v.name} <span className="text-white/35">{v.action}</span></span>
                    <span className="text-white/25 text-xs">{v.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 留言输入 */}
            <div className="flex gap-2">
              <input
                type="text"
                value={msgInput}
                onChange={e => setMsgInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="留下一段思念…"
                className="flex-1 bg-white/8 text-white text-sm rounded-xl px-4 py-2.5 outline-none placeholder:text-white/25 border border-white/10 focus:border-[#C9A962]/50"
              />
              <button onClick={sendMessage} className="w-10 h-10 bg-[#C9A962] rounded-xl flex items-center justify-center flex-shrink-0 active:opacity-80">
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* AI 对话 — 全屏沉浸式 */}
      {showChat && (
        <div className="fixed inset-0 z-50 flex flex-col bg-gray-950">

          {/* 上半：数字分身大图 */}
          <div className="relative flex-shrink-0" style={{ height: '52%' }}>
            {/* 背景模糊 */}
            {isImgUrl(memorial?.avatar ?? '') && (
              <img src={memorial?.avatar} alt="" className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-30" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950/20 via-transparent to-gray-950" />

            {/* 关闭按钮 */}
            <button onClick={() => setShowChat(false)} className="absolute top-12 right-5 w-8 h-8 bg-black/40 rounded-full flex items-center justify-center z-10">
              <X className="w-4 h-4 text-white/70" />
            </button>

            {/* 数字分身立体形象居中 */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="relative overflow-hidden rounded-2xl border-2 border-purple-400/70"
                style={{ width: 140, height: 186, animation: 'avatarFloat 4s ease-in-out infinite, digitalGlow 3s ease-in-out infinite' }}
              >
                <AvatarImg src={memorial?.avatar ?? ''} size="w-full h-full" rounded="rounded-none" />
                <div className="absolute inset-0 rounded-2xl"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 8px, rgba(168,85,247,0.07) 8px, rgba(168,85,247,0.07) 9px), repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(168,85,247,0.07) 8px, rgba(168,85,247,0.07) 9px)',
                    pointerEvents: 'none'
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-gray-950/70 to-transparent" />
              </div>
            </div>

            {/* 姓名 + 状态（底部渐出区） */}
            <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center gap-1">
              <p className="text-white font-bold text-lg tracking-widest">{memorial?.name}</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse" />
                <span className="text-purple-400/80 text-xs">数字分身在线 · AI 模拟，仅供寄托思念</span>
              </div>
            </div>
          </div>

          {/* 下半：对话区 */}
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              <div className="flex gap-2 items-end">
                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-purple-500/30">
                  <AvatarImg src={memorial?.avatar ?? ''} />
                </div>
                <div className="bg-white/10 rounded-2xl rounded-bl-sm px-3 py-2 max-w-xs">
                  <p className="text-white/85 text-sm">孩子，你来看我了……最近还好吗？</p>
                  <p className="text-white/25 text-xs mt-1">刚刚</p>
                </div>
              </div>
            </div>

            <div className="flex gap-2 px-4 pb-8 pt-2 border-t border-white/5">
              <input
                type="text"
                placeholder="说点什么…"
                className="flex-1 bg-white/8 text-white text-sm rounded-xl px-4 py-2.5 outline-none placeholder:text-white/25 border border-white/10 focus:border-purple-500/50"
              />
              <button className="px-4 py-2.5 bg-purple-500 text-white rounded-xl text-sm active:bg-purple-600">
                发送
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 分享底部弹层 */}
      {showShare && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end" onClick={() => setShowShare(false)}>
          <div className="bg-gray-900 border-t border-white/10 rounded-t-3xl w-full p-5 pb-8" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <p className="text-white font-medium">分享灵堂</p>
              <button onClick={() => setShowShare(false)}><X className="w-5 h-5 text-white/40" /></button>
            </div>

            {/* Mock QR */}
            <div className="flex flex-col items-center mb-5">
              <div className="w-36 h-36 bg-white rounded-2xl flex items-center justify-center mb-2">
                <div className="grid grid-cols-5 gap-0.5 p-2">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div key={i} className={`w-4 h-4 rounded-sm ${[0,1,2,3,4,5,9,10,14,15,19,20,21,22,23,24,7,12,17].includes(i) ? 'bg-gray-900' : 'bg-white'}`} />
                  ))}
                </div>
              </div>
              <p className="text-white/40 text-xs">扫码直达 {memorial?.name} 的灵堂</p>
            </div>

            {/* 链接复制 */}
            <div className="flex items-center gap-2 bg-white/8 rounded-xl px-4 py-3 mb-4">
              <p className="flex-1 text-white/50 text-xs truncate">{mockLink}</p>
              <button
                onClick={handleCopy}
                className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg transition-colors flex-shrink-0 ${copied ? 'bg-green-500/20 text-green-400' : 'bg-[#C9A962]/20 text-[#C9A962]'}`}
              >
                {copied ? <><Check className="w-3 h-3" />已复制</> : <><Copy className="w-3 h-3" />复制链接</>}
              </button>
            </div>

            <p className="text-white/25 text-xs text-center">分享给家人，一起祭奠思念</p>
          </div>
        </div>
      )}

      {/* AI 生命纪录片 bottom sheet */}
      {showVideoSheet && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-end" onClick={() => setShowVideoSheet(false)}>
          <div className="bg-gray-900 border-t border-white/10 rounded-t-3xl w-full p-5 pb-8 max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                <AvatarImg src={memorial?.avatar ?? ''} />
              </div>
                <div>
                  <p className="text-white font-medium text-sm">{memorial?.name} · AI 生命纪录片</p>
                  <p className="text-white/40 text-xs">上传照片，5 分钟内生成专属短片</p>
                </div>
              </div>
              <button onClick={() => setShowVideoSheet(false)}><X className="w-5 h-5 text-white/40" /></button>
            </div>

            <input ref={videoFileRef} type="file" accept="image/*" multiple className="hidden" onChange={handlePhotoUpload} />

            {!generated ? (
              <>
                {uploadedPhotos.length === 0 ? (
                  <button onClick={() => videoFileRef.current?.click()}
                    className="w-full border-2 border-dashed border-white/15 rounded-2xl py-10 flex flex-col items-center gap-2 text-white/35 active:border-[#C9A962]/40 transition-colors mb-4">
                    <Upload className="w-8 h-8" />
                    <span className="text-sm">点击上传照片</span>
                    <span className="text-xs text-white/20">建议 5～20 张</span>
                  </button>
                ) : (
                  <div className="mb-4">
                    <div className="grid grid-cols-4 gap-2 mb-2">
                      {uploadedPhotos.map((url, i) => (
                        <div key={i} className="relative aspect-square">
                          <img src={url} className="w-full h-full object-cover rounded-xl" />
                          <button onClick={() => setUploadedPhotos(prev => prev.filter((_, idx) => idx !== i))}
                            className="absolute -top-1 -right-1 w-4 h-4 bg-gray-700 text-white rounded-full flex items-center justify-center">
                            <X className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      ))}
                      <button onClick={() => videoFileRef.current?.click()} className="aspect-square border-2 border-dashed border-white/15 rounded-xl flex items-center justify-center">
                        <Plus className="w-5 h-5 text-white/20" />
                      </button>
                    </div>
                    <p className="text-white/30 text-xs text-center">已上传 {uploadedPhotos.length} 张</p>
                  </div>
                )}

                {generating ? (
                  <div className="bg-white/8 rounded-2xl p-5 text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-[#C9A962] rounded-full animate-spin" />
                      <span className="text-white/80 text-sm font-medium">生成中…</span>
                    </div>
                    <p className="text-white/40 text-xs mb-3">{VIDEO_STAGES[generateStage]}</p>
                    <div className="bg-white/10 rounded-full h-1.5">
                      <div className="bg-[#C9A962] rounded-full h-1.5 transition-all duration-700"
                        style={{ width: `${((generateStage + 1) / VIDEO_STAGES.length) * 100}%` }} />
                    </div>
                  </div>
                ) : (
                  <button onClick={() => uploadedPhotos.length > 0 && handleGenerate()}
                    className={`w-full py-3 rounded-2xl text-sm font-medium flex items-center justify-center gap-2 transition-opacity
                      ${uploadedPhotos.length > 0 ? 'bg-[#C9A962] text-white' : 'bg-white/10 text-white/30'}`}>
                    <Sparkles className="w-4 h-4" />开始生成纪录片
                  </button>
                )}
              </>
            ) : (
              <div>
                <div className="bg-black/40 rounded-2xl aspect-video flex flex-col items-center justify-center gap-2 mb-4 cursor-pointer">
                  <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center">
                    <Play className="w-7 h-7 text-white ml-1" />
                  </div>
                  <span className="text-white/50 text-xs">{memorial?.name} · 温情纪录片</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[#C9A962]/20 text-[#C9A962] rounded-xl text-sm font-medium">
                    <Share2 className="w-4 h-4" />分享
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-white/10 text-white/70 rounded-xl text-sm font-medium">
                    <Download className="w-4 h-4" />保存
                  </button>
                  <button onClick={resetVideo} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-white/10 text-white/70 rounded-xl text-sm font-medium">
                    重新制作
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
