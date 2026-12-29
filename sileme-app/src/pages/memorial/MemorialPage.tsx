import { useState, useRef } from 'react'
import { useNavigation, useSoul } from '@/contexts'
import { PageHeader } from '@/components/layout/PageHeader'
import { ChevronRight, Plus, Bell, ChevronDown, ChevronUp, Clock, Bot, Upload, X, MessageCircle, Sparkles, Edit3 } from 'lucide-react'

// ── Reminder helpers ──────────────────────────────────────────────────────────

const NOTIFY_OPTIONS = [
  { label: '当天', value: 0 },
  { label: '提前1天', value: 1 },
  { label: '提前3天', value: 3 },
  { label: '提前7天', value: 7 },
]

const SUGGESTIONS = {
  death: ['前往墓地扫墓', '为 TA 制作生命故事短片', '发起家族线上悼念', '点一盏思念烛灯'],
  birth: ['在纪念馆留下生日祝福', '为 TA 制作生命故事短片', '召集家人共同追忆', '种一棵纪念树'],
}

function daysUntil(dateStr: string): number {
  const today = new Date()
  const [, m, d] = dateStr.split('-').map(Number)
  const thisYear = new Date(today.getFullYear(), m - 1, d)
  const diff = Math.ceil((thisYear.getTime() - today.getTime()) / 86400000)
  if (diff < 0) {
    const nextYear = new Date(today.getFullYear() + 1, m - 1, d)
    return Math.ceil((nextYear.getTime() - today.getTime()) / 86400000)
  }
  return diff
}

function formatMMDD(dateStr: string): string {
  const [, m, d] = dateStr.split('-')
  return `每年 ${Number(m)} 月 ${Number(d)} 日`
}

// ── Timeline helpers ──────────────────────────────────────────────────────────

interface TimelineEntry { id: string; year: string; event: string }

function buildDefaultTimeline(birthDate: string, deathDate: string): TimelineEntry[] {
  return [
    { id: 'birth', year: birthDate.slice(0, 4), event: '出生' },
    { id: 'death', year: deathDate.slice(0, 4), event: '辞世' },
  ]
}

// ── Avatar helpers ────────────────────────────────────────────────────────────

const AVATAR_STAGES = [
  '正在识别人脸特征…',
  '正在重建三维面部模型…',
  '正在融合声音与表情数据…',
  '虚拟形象即将就绪…',
]

type AvatarStatus = 'none' | 'generating' | 'ready'
interface AvatarState { status: AvatarStatus; stage: number }

// ── Types ─────────────────────────────────────────────────────────────────────

interface ReminderState { deathOn: boolean; deathDays: number; birthOn: boolean; birthDays: number }
type SectionKey = 'timeline' | 'avatar' | 'reminder'

// ── Component ─────────────────────────────────────────────────────────────────

export default function MemorialPage() {
  const { setCurrentPage, prevPage, setPrevPage } = useNavigation()
  const { memorials, setSelectedMemorialId } = useSoul()

  const demoMemorials = memorials.length > 0 ? memorials : [
    { id: 'demo', name: '张建国', birthDate: '1950-03-12', deathDate: '2024-11-05', avatar: '👴', biography: '一生勤劳朴实，深爱家人。', visits: 128 }
  ]

  // Per-memorial section expansion
  const [openSection, setOpenSection] = useState<Record<string, SectionKey | null>>({})
  const toggleSection = (id: string, section: SectionKey) =>
    setOpenSection(prev => ({ ...prev, [id]: prev[id] === section ? null : section }))

  // Reminders
  const [reminders, setReminders] = useState<Record<string, ReminderState>>(
    Object.fromEntries(demoMemorials.map(m => [m.id, { deathOn: true, deathDays: 3, birthOn: false, birthDays: 1 }]))
  )
  const setR = (id: string, patch: Partial<ReminderState>) =>
    setReminders(prev => ({ ...prev, [id]: { ...prev[id], ...patch } }))

  // Timelines
  const [timelines, setTimelines] = useState<Record<string, TimelineEntry[]>>(
    Object.fromEntries(demoMemorials.map(m => [m.id, buildDefaultTimeline(m.birthDate, m.deathDate)]))
  )
  const [addingEntry, setAddingEntry] = useState<Record<string, boolean>>({})
  const [newEntry, setNewEntry] = useState<Record<string, { year: string; event: string }>>({})

  const addEntry = (id: string) => {
    const e = newEntry[id]
    if (!e?.year || !e?.event) return
    setTimelines(prev => ({ ...prev, [id]: [...prev[id], { id: Date.now().toString(), year: e.year, event: e.event }].sort((a, b) => Number(a.year) - Number(b.year)) }))
    setAddingEntry(prev => ({ ...prev, [id]: false }))
    setNewEntry(prev => ({ ...prev, [id]: { year: '', event: '' } }))
  }

  // Avatars
  const [avatars, setAvatars] = useState<Record<string, AvatarState>>(
    Object.fromEntries(demoMemorials.map(m => [m.id, { status: 'none', stage: 0 }]))
  )
  const [showChat, setShowChat] = useState<string | null>(null)
  const avatarFileRef = useRef<HTMLInputElement>(null)
  const [pendingAvatarId, setPendingAvatarId] = useState<string | null>(null)

  // Inline editing
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<Record<string, { name: string; birthDate: string; deathDate: string; biography: string }>>({})

  const openEdit = (m: typeof demoMemorials[0]) => {
    setEditForm(prev => ({ ...prev, [m.id]: { name: m.name, birthDate: m.birthDate, deathDate: m.deathDate, biography: m.biography ?? '' } }))
    setEditingId(m.id)
  }

  const handleAvatarUpload = async (id: string) => {
    setAvatars(prev => ({ ...prev, [id]: { status: 'generating', stage: 0 } }))
    for (let i = 1; i < AVATAR_STAGES.length; i++) {
      await new Promise(r => setTimeout(r, 1300))
      setAvatars(prev => ({ ...prev, [id]: { ...prev[id], stage: i } }))
    }
    await new Promise(r => setTimeout(r, 800))
    setAvatars(prev => ({ ...prev, [id]: { status: 'ready', stage: 0 } }))
  }

  return (
    <div className="bg-surface min-h-screen pb-20">
      <PageHeader title="纪念馆管理" onBack={() => setCurrentPage(prevPage || 'profile')} />

      <div className="p-5 space-y-4">
        {demoMemorials.map(memorial => {
          const r = reminders[memorial.id] ?? { deathOn: false, deathDays: 3, birthOn: false, birthDays: 1 }
          const tl = timelines[memorial.id] ?? []
          const av = avatars[memorial.id] ?? { status: 'none', stage: 0 }
          const deathDays = daysUntil(memorial.deathDate)
          const birthDays = daysUntil(memorial.birthDate)
          const section = openSection[memorial.id] ?? null

          return (
            <div key={memorial.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {/* Basic info */}
              <div className="p-5">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl flex-shrink-0">
                    {memorial.avatar}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg">{memorial.name}</h3>
                    <p className="text-sm text-gray-500">{memorial.birthDate} — {memorial.deathDate}</p>
                    {memorial.biography ? <p className="text-sm text-gray-600 mt-1">{memorial.biography}</p> : null}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <span className="text-sm text-gray-400">访问量: {memorial.visits ?? 0}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setPrevPage('home')
                        setSelectedMemorialId(memorial.id)
                        setCurrentPage('theater')
                      }}
                      className="px-4 py-2 bg-accent/15 text-accent-deep rounded-xl text-sm font-medium"
                    >
                      去祭奠
                    </button>
                    <button
                      onClick={() => editingId === memorial.id ? setEditingId(null) : openEdit(memorial)}
                      className={`px-4 py-2 rounded-xl text-sm flex items-center gap-1.5 ${editingId === memorial.id ? 'bg-brand text-white' : 'bg-brand/10 text-brand'}`}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      {editingId === memorial.id ? '完成' : '编辑'}
                    </button>
                  </div>
                </div>

                {/* ── Inline edit panel ── */}
                {editingId === memorial.id && (
                  <div className="mt-4 space-y-3">
                    <div className="space-y-2">
                      <label className="text-xs text-gray-500">姓名</label>
                      <input
                        value={editForm[memorial.id]?.name ?? ''}
                        onChange={e => setEditForm(prev => ({ ...prev, [memorial.id]: { ...prev[memorial.id], name: e.target.value } }))}
                        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-brand"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-xs text-gray-500">出生日期</label>
                        <input
                          type="date"
                          value={editForm[memorial.id]?.birthDate ?? ''}
                          onChange={e => setEditForm(prev => ({ ...prev, [memorial.id]: { ...prev[memorial.id], birthDate: e.target.value } }))}
                          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-brand"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs text-gray-500">辞世日期</label>
                        <input
                          type="date"
                          value={editForm[memorial.id]?.deathDate ?? ''}
                          onChange={e => setEditForm(prev => ({ ...prev, [memorial.id]: { ...prev[memorial.id], deathDate: e.target.value } }))}
                          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-brand"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500">生平简介</label>
                      <textarea
                        rows={2}
                        value={editForm[memorial.id]?.biography ?? ''}
                        onChange={e => setEditForm(prev => ({ ...prev, [memorial.id]: { ...prev[memorial.id], biography: e.target.value } }))}
                        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-brand resize-none"
                      />
                    </div>

                    {/* 数字分身入口 */}
                    <div
                      onClick={() => { setEditingId(null); toggleSection(memorial.id, 'avatar') }}
                      className="flex items-center justify-between p-3 bg-purple-50 border border-purple-100 rounded-xl cursor-pointer active:bg-purple-100"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Bot className="w-4 h-4 text-purple-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-800">AI 数字分身</p>
                          <p className="text-xs text-gray-400">
                            {av.status === 'ready' ? '分身已就绪，点击管理' : av.status === 'generating' ? '正在生成虚拟形象…' : '上传照片，生成专属虚拟形象'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${av.status === 'ready' ? 'bg-purple-100 text-purple-600' : av.status === 'generating' ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-400'}`}>
                          {av.status === 'ready' ? '已就绪' : av.status === 'generating' ? '生成中' : '未创建'}
                        </span>
                        <ChevronRight className="w-4 h-4 text-gray-300" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* ── 生命时间线 ── */}
              <div className="border-t border-gray-100">
                <button
                  onClick={() => toggleSection(memorial.id, 'timeline')}
                  className="w-full flex items-center justify-between px-5 py-3"
                >
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-medium text-gray-700">生命时间线</span>
                    <span className="text-xs text-gray-400">{tl.length} 个节点</span>
                  </div>
                  {section === 'timeline' ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>

                {section === 'timeline' && (
                  <div className="px-5 pb-4">
                    <div className="relative pl-4 space-y-0">
                      {tl.map((entry, i) => (
                        <div key={entry.id} className="flex gap-3 relative">
                          {/* vertical line */}
                          {i < tl.length - 1 && <div className="absolute left-0 top-3 bottom-0 w-px bg-gray-200" />}
                          <div className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 flex-shrink-0 relative z-10" />
                          <div className="flex-1 pb-3">
                            <span className="text-xs text-amber-600 font-medium">{entry.year} 年</span>
                            <p className="text-sm text-gray-700">{entry.event}</p>
                          </div>
                          {entry.id !== 'birth' && entry.id !== 'death' && (
                            <button
                              onClick={() => setTimelines(prev => ({ ...prev, [memorial.id]: prev[memorial.id].filter(e => e.id !== entry.id) }))}
                              className="self-start mt-0.5"
                            >
                              <X className="w-3.5 h-3.5 text-gray-300" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    {addingEntry[memorial.id] ? (
                      <div className="flex gap-2 mt-2">
                        <input
                          type="number"
                          placeholder="年份"
                          value={newEntry[memorial.id]?.year ?? ''}
                          onChange={e => setNewEntry(prev => ({ ...prev, [memorial.id]: { ...prev[memorial.id], year: e.target.value } }))}
                          className="w-20 border border-gray-200 rounded-lg px-2 py-1.5 text-sm outline-none focus:border-amber-400 text-center"
                        />
                        <input
                          type="text"
                          placeholder="事件描述"
                          value={newEntry[memorial.id]?.event ?? ''}
                          onChange={e => setNewEntry(prev => ({ ...prev, [memorial.id]: { ...prev[memorial.id], event: e.target.value } }))}
                          className="flex-1 border border-gray-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-amber-400"
                        />
                        <button onClick={() => addEntry(memorial.id)} className="px-3 py-1.5 bg-amber-500 text-white rounded-lg text-sm">确定</button>
                        <button onClick={() => setAddingEntry(prev => ({ ...prev, [memorial.id]: false }))} className="px-3 py-1.5 bg-gray-100 text-gray-500 rounded-lg text-sm">取消</button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setAddingEntry(prev => ({ ...prev, [memorial.id]: true }))}
                        className="mt-2 flex items-center gap-1 text-xs text-amber-500"
                      >
                        <Plus className="w-3.5 h-3.5" />添加里程碑
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* ── AI 数字分身 ── */}
              <div className="border-t border-gray-100">
                <button
                  onClick={() => toggleSection(memorial.id, 'avatar')}
                  className="w-full flex items-center justify-between px-5 py-3"
                >
                  <div className="flex items-center gap-2">
                    <Bot className="w-4 h-4 text-purple-500" />
                    <span className="text-sm font-medium text-gray-700">AI 数字分身</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full
                      ${av.status === 'ready' ? 'bg-purple-50 text-purple-500' : av.status === 'generating' ? 'bg-amber-50 text-amber-500' : 'bg-gray-100 text-gray-400'}`}>
                      {av.status === 'ready' ? '已就绪' : av.status === 'generating' ? '生成中' : '未创建'}
                    </span>
                  </div>
                  {section === 'avatar' ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>

                {section === 'avatar' && (
                  <div className="px-5 pb-4">
                    {av.status === 'none' && (
                      <div className="border-2 border-dashed border-purple-200 rounded-xl p-5 text-center">
                        <div className="text-3xl mb-2">🤖</div>
                        <p className="text-sm text-gray-600 mb-1">上传逝者照片，AI 将生成专属虚拟形象</p>
                        <p className="text-xs text-gray-400 mb-4">建议上传正面清晰照片，可多张</p>
                        <input
                          ref={avatarFileRef}
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={() => handleAvatarUpload(memorial.id)}
                        />
                        <button
                          onClick={() => { setPendingAvatarId(memorial.id); avatarFileRef.current?.click() }}
                          className="flex items-center gap-2 mx-auto px-4 py-2 bg-purple-500 text-white rounded-xl text-sm"
                        >
                          <Upload className="w-4 h-4" />上传照片创建
                        </button>
                      </div>
                    )}

                    {av.status === 'generating' && (
                      <div className="bg-purple-50 rounded-xl p-4 text-center">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <div className="w-4 h-4 border-2 border-purple-200 border-t-purple-500 rounded-full animate-spin" />
                          <span className="text-sm font-medium text-purple-700">虚拟形象生成中…</span>
                        </div>
                        <p className="text-xs text-purple-500 mb-3">{AVATAR_STAGES[av.stage]}</p>
                        <div className="bg-purple-100 rounded-full h-1.5">
                          <div
                            className="bg-purple-500 rounded-full h-1.5 transition-all duration-700"
                            style={{ width: `${((av.stage + 1) / AVATAR_STAGES.length) * 100}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {av.status === 'ready' && (
                      <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 rounded-xl p-4">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-purple-200 to-purple-300 rounded-full flex items-center justify-center text-3xl">
                            {memorial.avatar}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                              <span className="text-sm font-medium text-gray-800">{memorial.name} · 数字分身</span>
                            </div>
                            <p className="text-xs text-gray-500">虚拟形象已就绪，可随时对话</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setShowChat(memorial.id)}
                          className="w-full flex items-center justify-center gap-2 py-2.5 bg-purple-500 text-white rounded-xl text-sm font-medium active:bg-purple-600"
                        >
                          <MessageCircle className="w-4 h-4" />与 TA 对话
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* ── 纪念日提醒 ── */}
              <div className="border-t border-gray-100">
                <button
                  onClick={() => toggleSection(memorial.id, 'reminder')}
                  className="w-full flex items-center justify-between px-5 py-3"
                >
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-brand" />
                    <span className="text-sm font-medium text-gray-700">纪念日提醒</span>
                    {(r.deathOn || r.birthOn) && (
                      <span className="text-xs bg-brand/10 text-brand px-2 py-0.5 rounded-full">
                        {[r.deathOn && '忌日', r.birthOn && '生日'].filter(Boolean).join(' · ')}
                      </span>
                    )}
                  </div>
                  {section === 'reminder' ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>

                {section === 'reminder' && (
                  <div className="px-5 pb-4 space-y-3">
                    {/* 忌日 */}
                    <div className={`rounded-xl border p-4 ${r.deathOn ? 'border-brand/30 bg-brand/5' : 'border-gray-100 bg-gray-50'}`}>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-800">忌日提醒</span>
                            {deathDays <= 30 && <span className="text-xs bg-rose-50 text-rose-500 px-1.5 py-0.5 rounded-full">{deathDays === 0 ? '今天' : `${deathDays} 天后`}</span>}
                          </div>
                          <p className="text-xs text-gray-400 mt-0.5">{formatMMDD(memorial.deathDate)}</p>
                        </div>
                        <button onClick={() => setR(memorial.id, { deathOn: !r.deathOn })} className={`w-11 h-6 rounded-full transition-colors relative ${r.deathOn ? 'bg-brand' : 'bg-gray-200'}`}>
                          <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${r.deathOn ? 'left-5' : 'left-0.5'}`} />
                        </button>
                      </div>
                      {r.deathOn && (
                        <>
                          <div className="flex gap-1.5 flex-wrap mb-3">
                            {NOTIFY_OPTIONS.map(o => (
                              <button key={o.value} onClick={() => setR(memorial.id, { deathDays: o.value })}
                                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${r.deathDays === o.value ? 'bg-brand text-white border-brand' : 'bg-white text-gray-500 border-gray-200'}`}>
                                {o.label}
                              </button>
                            ))}
                          </div>
                          {deathDays <= 30 && (
                            <div className="flex flex-wrap gap-1.5">
                              {SUGGESTIONS.death.map((s, i) => (
                                <span key={i} className="text-xs bg-white border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full cursor-pointer active:bg-gray-50">{s}</span>
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    {/* 生日 */}
                    <div className={`rounded-xl border p-4 ${r.birthOn ? 'border-amber-300 bg-amber-50/50' : 'border-gray-100 bg-gray-50'}`}>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-800">生日提醒</span>
                            {birthDays <= 30 && <span className="text-xs bg-amber-50 text-amber-500 px-1.5 py-0.5 rounded-full">{birthDays === 0 ? '今天' : `${birthDays} 天后`}</span>}
                          </div>
                          <p className="text-xs text-gray-400 mt-0.5">{formatMMDD(memorial.birthDate)}</p>
                        </div>
                        <button onClick={() => setR(memorial.id, { birthOn: !r.birthOn })} className={`w-11 h-6 rounded-full transition-colors relative ${r.birthOn ? 'bg-amber-500' : 'bg-gray-200'}`}>
                          <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${r.birthOn ? 'left-5' : 'left-0.5'}`} />
                        </button>
                      </div>
                      {r.birthOn && (
                        <>
                          <div className="flex gap-1.5 flex-wrap mb-3">
                            {NOTIFY_OPTIONS.map(o => (
                              <button key={o.value} onClick={() => setR(memorial.id, { birthDays: o.value })}
                                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${r.birthDays === o.value ? 'bg-amber-500 text-white border-amber-500' : 'bg-white text-gray-500 border-gray-200'}`}>
                                {o.label}
                              </button>
                            ))}
                          </div>
                          {birthDays <= 30 && (
                            <div className="flex flex-wrap gap-1.5">
                              {SUGGESTIONS.birth.map((s, i) => (
                                <span key={i} className="text-xs bg-white border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full cursor-pointer active:bg-gray-50">{s}</span>
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        })}

        <button className="w-full py-4 border-2 border-dashed border-accent text-accent rounded-2xl font-medium flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          创建纪念馆
        </button>
      </div>

      {/* AI 对话 modal */}
      {showChat && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end" onClick={() => setShowChat(null)}>
          <div className="bg-white rounded-t-3xl w-full p-5 pb-8" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-lg">
                  {demoMemorials.find(m => m.id === showChat)?.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{demoMemorials.find(m => m.id === showChat)?.name} · 数字分身</p>
                  <p className="text-xs text-purple-500">AI 模拟，仅供寄托思念</p>
                </div>
              </div>
              <button onClick={() => setShowChat(null)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="bg-gray-50 rounded-2xl p-4 mb-4 min-h-32">
              <div className="flex gap-2 mb-3">
                <div className="w-7 h-7 bg-purple-100 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                  {demoMemorials.find(m => m.id === showChat)?.avatar}
                </div>
                <div className="bg-white rounded-2xl rounded-tl-sm px-3 py-2 shadow-sm max-w-xs">
                  <p className="text-sm text-gray-700">孩子，你来看我了……最近还好吗？</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="说点什么…"
                className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-purple-400"
              />
              <button className="px-4 py-2.5 bg-purple-500 text-white rounded-xl text-sm">发送</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
