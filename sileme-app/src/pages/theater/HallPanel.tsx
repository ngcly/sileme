import type { Notebook } from '@/pages/theater/notebook'
import type { Family, Level } from '@/lib/care'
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
  notebook:Notebook
  shared?:Family
  role?:Level
  manage:()=>void
  issue?:string
  cozy?:boolean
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

function HistoryList({ role, events, scene, panel, now, open, perform }: Props) {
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
    {panel === 'tags' && role!=='reader' && <button className="hall-submit" onClick={() => open('flowers')}>献花</button>}
    {panel === 'incense' && role!=='reader' && <button className="hall-submit" onClick={() => perform({ kind: 'incense' })}>上香</button>}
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
    <p className="hall-note">此链接可打开这位亲人的示例回忆小屋。上传的照片、信件和供品只保留在本机，不会随链接发送。</p>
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
  const { setCurrentPage } = useNavigation()
  const [message, setMessage] = useState('')
  const {draft,change,record,stories,error,canLeave}=props.notebook
  const [saving,wait]=useState(false)
  const [flower, setFlower] = useState<Flower>('chrysanthemum')
  const shared=props.shared
  const reader=props.role==='reader'
  if(shared && (panel==='share'||panel==='people'||panel==='portrait'))return <>
    <p>局域网家庭小屋 · {person.name}。家庭成员通过管理员的单次邀请加入。</p>
    <button className="hall-submit" onClick={props.manage}>返回家庭纪念馆</button>
  </>
  if(shared && panel==='keepsake')return <>
    {!shared.stories.length&&<p>家人还没有收录故事。</p>}
    {shared.stories.map(s=><article key={s.id} className="hall-paper">
      {s.image && <img src={s.image} alt={s.title}/>}<h3>{s.title}</h3>
      {s.parts.map((part,i)=><p key={i}>{part.name} · {part.text}</p>)}
    </article>)}
    <button className="hall-submit" onClick={props.manage}>回家看完整故事</button>
  </>
  if(reader && (panel==='flowers'||panel==='more'))return <p>供奉需要共建权限。</p>
  switch (panel) {
    case 'story': return reader?<p>只读成员可以在留言簿里写一封私信。共建成员可在这里记录故事。</p>:<>
      <p className="hall-note">{shared?'保存后，全馆家人都可以阅读和续写。请只填模拟资料。':'保留在当前标签页的旧物与故事里，不会上传。'}</p>
      <input aria-label="故事标题" placeholder="起个标题（可选）" maxLength={30} value={draft.title} onChange={e=>change({title:e.target.value})}/>
      <textarea aria-label="开心事内容" rows={6} maxLength={600} placeholder="今天想起的一件小事…" value={draft.story} onChange={e=>change({story:e.target.value})}/>
      {error&&<p role="alert">{error}</p>}
      <button className="hall-submit" disabled={!draft.story.trim()||saving||busy} onClick={async()=>{
        wait(true)
        const saved=await record()
        wait(false)
        if(saved)open('keepsake')
      }}>{shared?'收进家庭故事':'保存这件小事'}</button>
      <p className="hall-note">未发内容在本次访问中暂存。</p>
    </>
    case 'menu': return <>
      <div className="hall-rows">
        {links.filter(([id])=>!shared||id!=="portrait" && (id!=="clear"||props.role==="owner") && (!reader||id!=="more")).map(([id, Icon]) => <button key={id} onClick={() => open(id)}>
          <Icon />{panels[id]}{id === 'people' && <small>{person.name}</small>}<ChevronRight />
        </button>)}
        <button onClick={() => {if(shared)props.manage();else setCurrentPage('memorial')}}><Settings />管理纪念馆<ChevronRight /></button>
      </div>
      <p className="hall-note">轻触白烛可以点灯，轻触供桌上的物件可以翻阅往事。{shared?"局域网共建，祭拜与花签对家人可见。":"此处使用模拟资料，记录仅保存在此设备。"}</p>
    </>
    case 'people': return <div className="hall-rows">
      {memorials.map(m => <button key={m.id} onClick={() => { if(person.id!==m.id&&!canLeave())return;setSelectedMemorialId(m.id); close() }}>
        {m.name}<small>{m.birthDate.slice(0, 4)} — {m.deathDate.slice(0, 4)}</small>
        {person.id === m.id ? <Check /> : <ChevronRight />}</button>)}
    </div>
    case 'share': return <SharePanel id={person.id} />
    case 'portrait': return <LivingPortraitStage {...props} />
    case 'archive': case 'incense': case 'tags': return <HistoryList {...props} />
    case 'album': case 'life': case 'keepsake': case 'letters':
      return <>{panel==='keepsake'&&stories.map((s,i)=><article className="hall-paper" key={i}><small>本机 · 本标签页</small><h3>{s.title}</h3><p>{s.text}</p></article>)}
      <MemoryBook {...props} panel={panel} memories={memories} letters={events.filter(e => e.kind === 'letter')} write={() => open('write')} /></>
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
      <textarea value={draft.letter} maxLength={1000} onChange={e => change({letter:e.target.value})}
        rows={6} aria-label="信件内容" placeholder={'写给' + person.name + '…'} />
      <div className="hall-options">{(Object.keys(visibility) as Visibility[]).filter(k=>!shared||k==="private"||!reader && k==="family").map(k =>
        <button key={k} aria-pressed={k === draft.scope} onClick={() => change({scope:k})}>{visibility[k]}</button>)}</div>
      <p className="hall-note">{shared?"默认仅自己可读。选择家人后，全馆成员可以阅读。":"可见范围为模拟设置，信件只保存在此浏览器。"}</p>
      <button className="hall-submit" disabled={busy || !draft.letter.trim()} onClick={() => perform({ kind: 'letter', message: draft.letter.trim(), visibility: draft.scope })}>放入留言簿</button>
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
  const dialog = useRef<HTMLElement>(null)
  const { panel, close, open } = props
  const {depth,goBack}=useNavigation()
  useEffect(() => {
    const exit=(event:KeyboardEvent)=>{if(event.key==='Escape')close()}
    document.addEventListener('keydown',exit)
    return ()=>document.removeEventListener('keydown',exit)
  }, [close])
  useEffect(() => {
    const el = dialog.current!
    el.scrollTop = 0
    el.querySelector('h2')?.focus()
  }, [panel])
  return <section ref={dialog} className="hall-panel hall-leaf" aria-labelledby="hall-title">
    <div className="hall-content">
      <header>
        {panel !== 'menu' && <button aria-label={depth>1?'返回上一级':props.cozy?'返回小屋':'灵堂菜单'} onClick={depth>1?goBack:props.cozy?close:()=>open('menu')}><ChevronLeft /></button>}
        <h2 tabIndex={-1} id="hall-title">{props.cozy && panel==='people'?'选择家人':props.cozy && panel==='share'?'分享小屋':panels[panel]}</h2>
        <button aria-label="关闭" onClick={close}><X /></button>
      </header>
      {props.issue && <p role="alert">{props.issue}</p>}<Contents key={panel} {...props} />
    </div>
  </section>
}
