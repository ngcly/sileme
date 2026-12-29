import { useEffect, useRef, useState } from 'react'
import {
  BookOpen, Camera, ChevronLeft, ChevronRight, Clock3, Flower2, History, Mail, MoreHorizontal,
  PersonStanding, ScrollText, Settings, X, Archive, Lamp, Users, Check, Share2,
} from 'lucide-react'
import { useNavigation, useSoul } from '@/contexts'
import { day, hallZone, hour, hourOfDay, type Flower, type HallAction, type HallEvent, type HallScene, type Visibility } from '@/lib/hall'
import type { LivingPortraitAsset } from '@/services/portraitService'
import type { Memorial } from '@/types'
import { describe, panels, flowerNames, ritualLabels, type Panel } from '@/pages/theater/data'
import LivingPortraitStage from '@/pages/theater/LivingPortraitStage'
import MemoryBook, { type Memories } from '@/pages/theater/MemoryBook'

interface Props {
  panel: Panel
  open: (panel: Panel) => void
  close: () => void
  events: readonly HallEvent[]
  scene: HallScene
  now: number
  original: string
  photo: string
  person: Memorial
  portrait?: LivingPortraitAsset
  memories: Memories
  perform: (action: HallAction) => void
  busy: boolean
  preview: (time: number) => void
  updatePortrait: (asset: LivingPortraitAsset) => void
  additions: string[]
  addPhotos: (files: File[]) => void
}

const links = [
  ['people', Users], ['more', Lamp], ['life', BookOpen], ['album', Camera], ['letters', Mail],
  ['keepsake', Archive], ['archive', History], ['tags', Flower2], ['incense', ScrollText],
  ['portrait', PersonStanding], ['preview', Clock3], ['clear', MoreHorizontal], ['share', Share2],
] as const
const visibility = { private: '仅自己', family: '家人', visitors: '来访亲友' }
const timeFormat = new Intl.DateTimeFormat('zh-CN', {
  month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: hallZone,
})

function HistoryList({ events, scene, panel, now, open, perform }: Props) {
  const items = events.filter(e => panel === 'tags' ? e.kind === 'flowers' : panel !== 'incense' || e.kind === 'incense')
  const active = new Set(Object.values(scene.active).flat().map(item => item.event.id))
  return <>
    <div className="hall-log">
      {items.map(e => <div key={e.id}>
        <small>{timeFormat.format(e.createdAt)}</small>
        <h3>{e.visitorName} · {describe(e)}</h3>
        {e.kind === 'flowers' && e.message && <p>{e.message}</p>}
        {e.expiresAt && <p>{active.has(e.id)
          ? timeFormat.format(e.expiresAt) + (e.kind === 'incense' ? ' 燃尽' : ' 到期')
          : e.expiresAt > now ? '已整理' : e.kind === 'incense' ? '已燃尽' : '已到期'}</p>}
      </div>)}
      {!items.length && <p>暂无记录</p>}
    </div>
    {panel === 'tags' && <button className="hall-submit" onClick={() => open('flowers')}>献花</button>}
    {panel === 'incense' && <button className="hall-submit" onClick={() => perform({ kind: 'incense' })}>上香</button>}
  </>
}

function TimePreview({ now, preview }: Props) {
  const choices: [string, number][] = [['45 分钟', hour * .75], ['6 小时', 6 * hour], ['1 天', day], ['5 天', 5 * day], ['7 天', 7 * day]]
  const light: [string, number][] = [['清晨', 7], ['日间', 12], ['黄昏', 18], ['夜晚', 22]]
  return <>
    <p className="hall-note">按北京时间预览。预览期间仅供观看，退出后回到真实时间。</p>
    <h3>再过多久</h3>
    <div className="hall-options">{choices.map(([name, time]) =>
      <button key={time} onClick={() => preview(now + time)}>{name}</button>)}</div>
    <h3>昼夜光影</h3>
    <div className="hall-options">{light.map(([name, h]) =>
      <button key={h} onClick={() => preview(now + ((h - hourOfDay(now) + 24) % 24) * hour)}>{name}</button>)}</div>
  </>
}

function SharePanel({ id }: { id: string }) {
  const [status, setStatus] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const link = new URL(window.location.pathname, window.location.origin)
  link.searchParams.set('hall', id)
  link.searchParams.set('mode', 'serious')
  return <>
    <p className="hall-note">此链接可打开同一位亲人的示例灵堂。上传的照片、信件和供品只保留在本机，不会随链接发送。</p>
    <input ref={input} aria-label="灵堂链接" readOnly value={link.href} onFocus={e => e.currentTarget.select()} />
    <button className="hall-submit" onClick={async () => {
      try {
        await navigator.clipboard.writeText(link.href)
        setStatus('链接已复制')
      } catch {
        input.current?.select()
        setStatus('请选中上方链接手动复制')
      }
    }}>复制链接</button>
    <p role="status">{status}</p>
  </>
}

function Contents(props: Props) {
  const { panel, open, person, memories, events, perform, busy, close } = props
  const { memorials, setSelectedMemorialId } = useSoul()
  const { setPrevPage, setCurrentPage } = useNavigation()
  const [message, setMessage] = useState('')
  const [scope, setScope] = useState<Visibility>('private')
  const [flower, setFlower] = useState<Flower>('chrysanthemum')
  switch (panel) {
    case 'menu': return <>
      <div className="hall-rows">
        {links.map(([id, Icon]) => <button key={id} onClick={() => open(id)}>
          <Icon />{panels[id]}{id === 'people' && <small>{person.name}</small>}<ChevronRight />
        </button>)}
        <button onClick={() => { setPrevPage('theater'); setCurrentPage('memorial') }}><Settings />管理纪念馆<ChevronRight /></button>
      </div>
      <p className="hall-note">轻触白烛可以点灯，轻触供桌上的物件可以翻阅往事。此处使用模拟资料，记录仅保存在此设备。</p>
    </>
    case 'people': return <div className="hall-rows">
      {memorials.map(m => <button key={m.id} onClick={() => { setSelectedMemorialId(m.id); close() }}>
        {m.name}<small>{m.birthDate.slice(0, 4)} — {m.deathDate.slice(0, 4)}</small>
        {person.id === m.id ? <Check /> : <ChevronRight />}</button>)}
    </div>
    case 'share': return <SharePanel id={person.id} />
    case 'portrait': return <LivingPortraitStage {...props} />
    case 'archive': case 'incense': case 'tags': return <HistoryList {...props} />
    case 'album': case 'life': case 'keepsake': case 'letters':
      return <MemoryBook {...props} panel={panel} memories={memories} letters={events.filter(e => e.kind === 'letter')} write={() => open('write')} />
    case 'preview': return <TimePreview {...props} />
    case 'more': return <>
      <h3>行礼</h3>
      <div className="hall-options">{(['kneel','kowtow','triple','silence'] as const).map(kind =>
        <button key={kind} onClick={() => perform({ kind })}>{ritualLabels[kind]}</button>)}</div>
      <h3>供奉</h3>
      <div className="hall-gifts">{([['candles','一对白烛','candle','6 小时'],['lamp','长明灯','lamp','24 小时'],['fruit','鲜果','fruit','3 天'],['tea','敬茶','cup','12 小时'],['wine','敬酒','wine','24 小时']] as const).map(([kind,label,img,time]) =>
        <button key={kind} onClick={() => perform({ kind })}><img alt="" src={'/hall/' + img + '.webp'} />{label}<small>{time}</small></button>)}
      </div>
    </>
    case 'clear': return <>
      <p>撤下{person.name}灵前的所有供品，熄灭香烛。花签、留言和祭拜记录会保留。</p>
      <button disabled={busy} className="hall-submit" onClick={() => perform({ kind: 'clear' })}>确认整理</button>
      <button className="hall-link" onClick={close}>取消</button>
    </>
    case 'write': return <>
      <textarea value={message} maxLength={1000} onChange={e => setMessage(e.target.value)}
        rows={6} aria-label="信件内容" placeholder={'写给' + person.name + '…'} />
      <div className="hall-options">{(Object.keys(visibility) as Visibility[]).map(k =>
        <button key={k} aria-pressed={k === scope} onClick={() => setScope(k)}>{visibility[k]}</button>)}</div>
      <p className="hall-note">可见范围为模拟设置，信件只保存在此浏览器。</p>
      <button className="hall-submit" disabled={busy || !message.trim()} onClick={() => perform({ kind: 'letter', message: message.trim(), visibility: scope })}>放入留言簿</button>
    </>
    case 'flowers': return <>
      <div className="hall-gifts">{(Object.keys(flowerNames) as Flower[]).map(k =>
        <button key={k} onClick={() => setFlower(k)} aria-pressed={flower === k}>
          <img alt="" src={'/hall/' + k + '.webp'} />{flowerNames[k]}</button>)}</div>
      <textarea aria-label="花签寄语" placeholder="写一句思念，留在花签上（选填）" rows={3}
        maxLength={160} value={message} onChange={e => setMessage(e.target.value)} />
      <p className="hall-note">鲜花将摆放七天，花签会一直留在灵堂。</p>
      <button className="hall-submit" disabled={busy} onClick={() => perform({ kind: 'flowers', flower, message: message.trim() })}>献上{flowerNames[flower]}</button>
    </>
  }
}

export default function HallPanel(props: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { panel, close, open } = props
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => {
    const el = dialog.current!
    el.scrollTop = 0
    el.querySelector('h2')?.focus()
  }, [panel])
  return <dialog ref={dialog} className="hall-panel" aria-labelledby="hall-title" onCancel={close}
    onClick={e => { if (e.target === dialog.current) close() }}>
    <div className="hall-content">
      <header>
        {panel !== 'menu' && <button aria-label="灵堂菜单" onClick={() => open(panel === 'write' ? 'letters' : 'menu')}><ChevronLeft /></button>}
        <h2 tabIndex={-1} id="hall-title">{panels[panel]}</h2>
        <button aria-label="关闭" onClick={close}><X /></button>
      </header>
      <Contents key={panel} {...props} />
    </div>
  </dialog>
}
