import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import type { Memorial } from '@/types'
import { portraitService, PORTRAIT_GENERATION_STAGES, type LivingPortraitAsset, type PortraitMotionPreset } from '@/services/portraitService'

interface Props {
  person: Memorial
  portrait?: LivingPortraitAsset
  original: string
  photo: string
  updatePortrait: (asset: LivingPortraitAsset) => void
}

export default function LivingPortraitStage({ person, portrait, original, photo, updatePortrait }: Props) {
  const [authorized, setAuthorized] = useState(false)
  const [stage, setStage] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [chat, setChat] = useState(false)
  const [lines, setLines] = useState<string[]>([])
  const [text, setText] = useState('')
  const target = useRef<HTMLDivElement>(null)
  const mounted = useRef(true)
  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])
  const preset = portrait?.motionPreset ?? 'still'

  function change(patch: Partial<Pick<LivingPortraitAsset, 'tone' | 'motionPreset' | 'tablet'>>) {
    const next: LivingPortraitAsset = {
      memorialId: person.id, imageUrl: original, createdAt: portrait?.createdAt ?? new Date().toISOString(),
      motionPreset: preset, tone: portrait?.tone ?? 'mono', ...patch,
    }
    const saved = portraitService.savePortrait(next)
    updatePortrait(next)
    setError(saved ? '' : '存储空间不足，更改仅本次有效。')
  }

  async function upload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!authorized || !file) return
    setError('')
    setStage(0)
    try {
      const asset = await portraitService.generateLivingPortrait(person.id, file, preset, s => setStage(s.index))
      if (!mounted.current) return
      const saved = portraitService.savePortrait(asset)
      updatePortrait(asset)
      setAuthorized(false)
      if (!saved) setError('照片仅在本次访问显示，设备未能保存。')
    } catch {
      setError('照片无法读取，请选择其他图片。')
    } finally {
      setStage(null)
    }
  }

  return <div className="hall-portrait-tools">
    <div className="hall-person">
      {photo && <div ref={target} className={'hall-closeup ' + (portrait?.tone ?? 'mono') + (chat ? ' ' + preset : '')}
        onPointerMove={e => {
          if (!chat || matchMedia('(prefers-reduced-motion: reduce)').matches) return
          const r = e.currentTarget.getBoundingClientRect()
          e.currentTarget.style.transform = 'perspective(600px) rotateY(' + ((e.clientX - r.left) / r.width * 16 - 8) + 'deg) rotateX(' + (6 - (e.clientY - r.top) / r.height * 12) + 'deg)'
        }} onPointerLeave={() => { if (target.current) target.current.style.transform = '' }}>
        <img src={photo} alt={person.name} />
      </div>}
      <h3>{person.name}</h3><p>{person.birthDate} — {person.deathDate}</p>
    </div>
    {chat ? <>
      <p className="hall-note">追忆对话为本地模拟，回复来自预设文案。关闭后不保存对话。</p>
      <div className="hall-lines">
        {lines.map((line, index) => <p key={index}>{line}</p>)}
      </div>
      <form onSubmit={e => {
        e.preventDefault()
        if (!text.trim()) return
        setLines([...lines, '我　' + text.trim(), '模拟回应　' + portraitService.reply(lines.length / 2)])
        setText('')
      }}>
        <input aria-label="想说的话" placeholder="想和您说说话…" value={text} onChange={e => setText(e.target.value)} maxLength={300} />
        <button className="hall-submit" disabled={!text.trim()}>发送</button>
      </form>
      <button className="hall-link" onClick={() => { setChat(false); setLines([]); setText('') }}>结束对话</button>
    </> : <fieldset disabled={stage !== null}>
      {photo && <>
        <div className="hall-options">{([['mono','黑白'],['color','原色'],['sepia','怀旧']] as const).map(([key, label]) =>
          <button key={key} aria-pressed={(portrait?.tone ?? 'mono') === key} onClick={() => change({ tone: key })}>{label}</button>)}</div>
        <label className="hall-select">追忆时的效果
          <select value={preset} onChange={e => change({ motionPreset: e.target.value as PortraitMotionPreset })}>
            <option value="still">静态相框</option><option value="gentle">轻微呼吸</option><option value="warm-glow">烛光暖晕</option>
          </select>
        </label>
        <button className="hall-submit" onClick={() => setChat(true)}>进入追忆对话 · 模拟</button>
        <button className="hall-link" onClick={() => change({ tablet: true })}>改用木质牌位</button>
      </>}
      {original && !photo && <button className="hall-link" onClick={() => change({ tablet: false })}>恢复纪念像</button>}
      <label className="hall-check"><input type="checkbox" checked={authorized} onChange={e => setAuthorized(e.target.checked)} />我已取得家属授权，照片仅保存在此设备</label>
      <label className="hall-submit hall-file">
        {stage === null ? (photo ? '更换照片' : '上传纪念照片') : PORTRAIT_GENERATION_STAGES[stage]}
        <input type="file" accept="image/*" aria-label="上传纪念照片" disabled={!authorized || stage !== null} onChange={upload} />
      </label>
      {error && <p role="alert">{error}</p>}
    </fieldset>}
  </div>
}
