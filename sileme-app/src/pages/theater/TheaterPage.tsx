import {useNotebook} from '@/pages/theater/notebook'
import FamilyPicker from '@/pages/care/Family'
import { pilot,useCare, type Connected, sectionUrl } from '@/services/care'
import { Waiting } from '@/pages/care/Access'
import type { Family } from '@/lib/care'
import SummerRoom from '@/pages/theater/SummerRoom'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ChevronLeft, MoreHorizontal, Volume2, VolumeX } from 'lucide-react'
import { useNavigation, useSoul } from '@/contexts'
import { hallRepository as repository, type HallSnapshot } from '@/services/hallRepository'
import { portraitService, type LivingPortraitAsset } from '@/services/portraitService'
import { hallZone, projectHall, type HallAction } from '@/lib/hall'
import type { Memorial } from '@/types'
import { panels, playback, describe, type Playing, type Panel } from '@/pages/theater/data'
import { playRitualTone } from '@/pages/theater/ritualAudio'
import ShrineAltar from '@/pages/theater/ShrineAltar'
import HallPanel from '@/pages/theater/HallPanel'
import RitualNav from '@/pages/theater/RitualNav'
import '@/pages/theater/hall.css'
import '@/pages/theater/scene.css'
import '@/pages/theater/rituals.css'

export default function TheaterPage() {
  const { memorials, selectedMemorialId } = useSoul()
  const person = memorials.find(m => m.id === selectedMemorialId)
  const [sound, setSound] = useState(false)
  const {item,replaceItem} = useNavigation()
  const formal=item==='altar'
  const setFormal=(value:boolean)=>replaceItem(value?'altar':'cottage')
  if (!person) return <p className="p-6">尚未建立纪念馆。</p>
  const query=new URLSearchParams(location.search)
  const id=query.get('circle')
  if(pilot&&!id&&!query.has('hall')&&query.get('sample')!=='1')return <FamilyPicker/>
  const controls={formal,setFormal,person,sound,toggleSound:() => {
    if (!sound) playRitualTone('incense')
    setSound(!sound)
  }}
  return id!==null?<ConnectedHall key={id} id={id} {...controls}/>:<Visit key={person.id} {...controls}/>
}

interface Controls {formal:boolean; setFormal:(value:boolean)=>void; person:Memorial; sound:boolean; toggleSound:()=>void}
interface Shared {f:Family;c:Connected}
function ConnectedHall({id,...controls}:Controls & {id:string}){
  const client=useCare('family')
  if(!client.v)return <Waiting c={client} title="家庭回忆小屋"/>
  const f=client.v.families.find(x=>x.id===id && x.memorial===controls.person.id)
  if(!f)return <main className="world"><h2>未获得这间小屋的访问权限</h2><a href={sectionUrl('memorial')}>返回家庭纪念馆</a></main>
  return <Visit key={client.v.me+':'+f.id+':'+f.members.find(m=>m.id===client.v?.me)?.level} {...controls} person={{...controls.person,biography:f.about,avatar:''}} shared={{f,c:{...client,v:client.v}}}/>
}

function Visit({ person, sound, toggleSound, formal, setFormal, shared }:Controls & {shared?:Shared}) {
  const notebook=useNotebook(person.id,shared)
  const remote=!!shared
  const role=shared?.f.members.find(m=>m.id===shared.c.v.me)?.level
  const manage=()=>location.assign(sectionUrl('memorial')+'&circle='+shared?.f.id)
  const { goBack,leaf,showLeaf,closeLeaves } = useNavigation()
  const {milestones}=useSoul()
  const [portrait, setPortrait] = useState<LivingPortraitAsset | undefined>(
    () => remote?undefined:portraitService.loadSavedPortraits()[person.id],
  )
  const urls = useRef<string[]>([])
  const [additions, setAdditions] = useState<string[]>([])
  useEffect(() => {
    const files = urls.current
    return () => files.forEach(url => URL.revokeObjectURL(url))
  }, [])
  const [broken, setBroken] = useState(false)
  const originalBook=remote?{portrait:'',album:[],keepsake:[],life:[]}:repository.memories(person.id)
  const entries=remote?[]:milestones[person.id]??[]
  const memories={...originalBook,life:[...originalBook.life,...entries.map(x=>[x.year,x.event])].sort((a,b)=>Number(a[0])-Number(b[0]))}
  const fallback = /^(https?:|\/|data:image)/.test(person.avatar) ? person.avatar : memories.portrait
  const original = broken ? '' : portrait?.imageUrl || fallback
  const photo = portrait?.tablet ? '' : original
  const [local, setSnapshot] = useState<HallSnapshot>({ events: [], temporary: false })
  const [clock, setNow] = useState(repository.now)
  const snapshot=shared?{events:shared.f.events,temporary:false}:local
  const now=shared?.c.v.now??clock
  const [preview, setPreview] = useState<number | null>(null)
  const panel=Object.prototype.hasOwnProperty.call(panels,leaf)?leaf as Panel:null
  const setPanel=(next:Panel|null)=>next?showLeaf(next):closeLeaves()
  const [playing, setPlaying] = useState<Playing | null>(null)
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => remote?undefined:repository.subscribe(person.id, snapshot => {
    setSnapshot(snapshot)
    setNow(repository.now())
  }), [person.id,remote])
  useEffect(() => {
    if (!formal || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const preload = window.setTimeout(() => {
      for (const name of ['wide', 'bow', 'release', 'hold']) {
        const image = new Image()
        image.fetchPriority = 'low'
        image.src = '/hall/' + name + '.webp'
      }
    }, 350)
    return () => window.clearTimeout(preload)
  }, [formal])
  useEffect(() => {
    const update = () => setNow(repository.now())
    const clock = window.setInterval(update, 15_000)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(clock)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    const finish = () => setPlaying(null)
    const ms = playing.reduced ? 950 : playback[playing.kind]
    const timer = playing.kind === 'silence' ? undefined : window.setTimeout(finish, ms)
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') finish() }
    document.addEventListener('keydown', escape)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', escape)
    }
  }, [playing])
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 2600)
    return () => clearTimeout(timer)
  }, [notice])

  async function perform(action: HallAction) {
    if (busy || playing || preview !== null) return
    if(role==='reader' && action.kind!=='letter'){setNotice('只读成员可写私信，供奉需共建权限');return}
    setBusy(true)
    try {
      const result=shared?await shared.c.run({type:'event',id:shared.f.id,action}):undefined
      const event=shared?result?.view?.families.find(x=>x.id===shared.f.id)?.events.find(x=>x.id===result.id):await repository.append(person.id,action)
      if(!event)throw Error()
      setNow(repository.now())
      if (action.kind === 'letter' || action.kind === 'clear') {
        if(action.kind==='letter')notebook.change({letter:'',scope:'private'})
        showLeaf(action.kind === 'letter' ? 'letters' : 'archive',true)
        return
      }
      setPanel(null)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      setPlaying({ kind: action.kind, label: describe(event), reduced, eventId: event.id })
      if (reduced) setNotice(describe(event))
      if (sound && action.kind !== 'silence') {
        const k = action.kind
        playRitualTone(k === 'kneel' || k === 'kowtow' || k === 'flowers' || k === 'incense' ? k : k === 'triple' ? 'kowtow' : 'candles')
      }
    } catch {
      setNotice('未能保存，请重试')
    } finally {
      setBusy(false)
    }
  }

  const scene = projectHall(snapshot.events, preview ?? now)
  const frozen = !!playing || preview !== null
  return <main className={'hall font-editorial'+(formal?'':' cozy')} style={{ '--runtime': playing ? playback[playing.kind] + 'ms' : '0ms' } as CSSProperties}>
    <section aria-label={person.name + '的灵堂'} className={'hall-viewport' + (playing ? ' hall-playing' : preview ? ' hall-preview' : '')}>
      <div ref={el => { if (el) el.inert = frozen || !!panel || busy }}>
        {!formal ? <SummerRoom person={person} shared={shared?.f} back={remote?manage:goBack} hasStory={notebook.stories.length>0} formal={()=>setFormal(true)} open={setPanel}/> : <>
        <ShrineAltar person={person} photo={photo} tone={portrait?.tone ?? 'mono'} scene={scene} playing={playing}
          onBrokenPhoto={() => setBroken(true)} open={setPanel} light={() => perform({ kind: 'candles' })} />
        <header className="hall-header">
          <button className="back-cozy" onClick={() => setFormal(false)}><ChevronLeft size={22}/>回到小屋</button>
          <h1>云上灵堂</h1>
          <button aria-label={sound ? '关闭祭拜磬声' : '开启祭拜磬声'} onClick={toggleSound}>
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
          <button aria-label="更多" onClick={() => setPanel('menu')}><MoreHorizontal /></button>
        </header>
        {role!=='reader' && <RitualNav onIncense={() => perform({ kind: 'incense' })} onFlower={() => setPanel('flowers')} onBow={() => perform({ kind: 'kowtow' })} />}</>}
      </div>
      {playing && <button className="hall-end" onClick={() => setPlaying(null)} autoFocus>
        {playing.kind === 'silence' ? '结束默哀' : '跳过动画'}
      </button>}
      {preview !== null && <button className="hall-end" onClick={() => { setPreview(null); setNow(repository.now()) }}>
        {new Date(preview).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: hallZone })} · 退出预览
      </button>}
      <div role="status" className="hall-status">
        {notice || (snapshot.temporary ? '存储空间不足，记录仅本次有效' : '')}
        {playing && !notice && <span className="sr-only">{playing.label}</span>}
      </div>
      {panel && <HallPanel notebook={notebook} role={role} shared={shared?.f} manage={manage} issue={shared?.c.error} cozy={!formal} {...{ panel, person, portrait, photo, memories, now, scene, perform, busy }}
        original={original} additions={additions} addPhotos={files => {
          urls.current.push(...files.map(file => URL.createObjectURL(file)))
          setAdditions([...urls.current])
        }}
        events={snapshot.events} close={() => setPanel(null)} open={next => { if(next==='keepsake'&&panel==='story'){showLeaf(next,true);return} if (next==='menu' && !formal) closeLeaves(); else showLeaf(next,!!panel && next==='menu') }}
        updatePortrait={asset => { setPortrait(asset); setBroken(false) }}
        preview={time => { setPanel(null); setPreview(time) }} />}
    </section>
  </main>
}
