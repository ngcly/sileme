import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ChevronLeft, MoreHorizontal, Volume2, VolumeX } from 'lucide-react'
import { useNavigation, useSoul } from '@/contexts'
import { hallRepository as repository, type HallSnapshot } from '@/services/hallRepository'
import { portraitService, type LivingPortraitAsset } from '@/services/portraitService'
import { hallZone, projectHall, type HallAction } from '@/lib/hall'
import type { Memorial } from '@/types'
import { playback, describe, type Playing, type Panel } from '@/pages/theater/data'
import { playRitualTone } from '@/pages/theater/ritualAudio'
import ShrineAltar from '@/pages/theater/ShrineAltar'
import HallPanel from '@/pages/theater/HallPanel'
import RitualNav from '@/pages/theater/RitualNav'
import '@/pages/theater/hall.css'
import '@/pages/theater/scene.css'
import '@/pages/theater/rituals.css'

export default function TheaterPage() {
  const { memorials, selectedMemorialId } = useSoul()
  const person = memorials.find(m => m.id === selectedMemorialId) ?? memorials[0]
  const [sound, setSound] = useState(false)
  if (!person) return <p className="p-6">尚未建立纪念馆。</p>
  return <Visit key={person.id} person={person} sound={sound} toggleSound={() => {
    if (!sound) playRitualTone('incense')
    setSound(!sound)
  }} />
}

function Visit({ person, sound, toggleSound }: { person: Memorial; sound: boolean; toggleSound: () => void }) {
  const { prevPage, setCurrentPage } = useNavigation()
  const [portrait, setPortrait] = useState<LivingPortraitAsset | undefined>(
    () => portraitService.loadSavedPortraits()[person.id],
  )
  const urls = useRef<string[]>([])
  const [additions, setAdditions] = useState<string[]>([])
  useEffect(() => {
    const files = urls.current
    return () => files.forEach(url => URL.revokeObjectURL(url))
  }, [])
  const [broken, setBroken] = useState(false)
  const memories = repository.memories(person.id)
  const fallback = /^(https?:|\/|data:image)/.test(person.avatar) ? person.avatar : memories.portrait
  const original = broken ? '' : portrait?.imageUrl || fallback
  const photo = portrait?.tablet ? '' : original
  const [snapshot, setSnapshot] = useState<HallSnapshot>({ events: [], temporary: false })
  const [now, setNow] = useState(repository.now)
  const [preview, setPreview] = useState<number | null>(null)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [playing, setPlaying] = useState<Playing | null>(null)
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => repository.subscribe(person.id, snapshot => {
    setSnapshot(snapshot)
    setNow(repository.now())
  }), [person.id])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const preload = window.setTimeout(() => {
      for (const name of ['wide', 'bow', 'release', 'hold']) {
        const image = new Image()
        image.fetchPriority = 'low'
        image.src = '/hall/' + name + '.webp'
      }
    }, 350)
    return () => window.clearTimeout(preload)
  }, [])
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
    setBusy(true)
    try {
      const event = await repository.append(person.id, action)
      setNow(repository.now())
      if (action.kind === 'letter' || action.kind === 'clear') {
        setPanel(action.kind === 'letter' ? 'letters' : 'archive')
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
  return <main className="hall font-editorial" style={{ '--runtime': playing ? playback[playing.kind] + 'ms' : '0ms' } as CSSProperties}>
    <section aria-label={person.name + '的灵堂'} className={'hall-viewport' + (playing ? ' hall-playing' : preview ? ' hall-preview' : '')}>
      <div ref={el => { if (el) el.inert = frozen || !!panel || busy }}>
        <ShrineAltar person={person} photo={photo} tone={portrait?.tone ?? 'mono'} scene={scene} playing={playing}
          onBrokenPhoto={() => setBroken(true)} open={setPanel} light={() => perform({ kind: 'candles' })} />
        <header className="hall-header">
          <button aria-label="返回" onClick={() => setCurrentPage(prevPage === 'soul' ? 'soul' : 'home')}><ChevronLeft size={27} /></button>
          <h1>云上灵堂</h1>
          <button aria-label={sound ? '关闭祭拜磬声' : '开启祭拜磬声'} onClick={toggleSound}>
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
          <button aria-label="更多" onClick={() => setPanel('menu')}><MoreHorizontal /></button>
        </header>
        <RitualNav onIncense={() => perform({ kind: 'incense' })} onFlower={() => setPanel('flowers')} onBow={() => perform({ kind: 'kowtow' })} />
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
      {panel && <HallPanel {...{ panel, person, portrait, photo, memories, now, scene, perform, busy }}
        original={original} additions={additions} addPhotos={files => {
          urls.current.push(...files.map(file => URL.createObjectURL(file)))
          setAdditions([...urls.current])
        }}
        events={snapshot.events} close={() => setPanel(null)} open={setPanel}
        updatePortrait={asset => { setPortrait(asset); setBroken(false) }}
        preview={time => { setPanel(null); setPreview(time) }} />}
    </section>
  </main>
}
