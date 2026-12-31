import type { Family } from '@/lib/care'
import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, Plus } from 'lucide-react'
import type { Memorial } from '@/types'
import type { HallRepository } from '@/services/hallRepository'
import type { HallEvent } from '@/lib/hall'

export type Memories = ReturnType<HallRepository['memories']>

export default function MemoryBook({ shared, panel, memories, person, letters, write, additions, addPhotos }: {
  shared?:Family
  panel: 'life' | 'album' | 'letters' | 'keepsake'
  memories: Memories
  person: Memorial
  letters: HallEvent[]
  write: () => void
  additions: string[]
  addPhotos: (files: File[]) => void
}) {
  const [page, setPage] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState('')
  const start = useRef(0)
  const photos = [...(shared?.stories.flatMap(s=>s.image?[[s.image,s.title,s.parts[0].text]]:[])??[]),...(shared?[]:memories.album).map(([key, title, text]) => ['/hall/' + key + '.webp', title, text]),
    ...additions.map(url => [url, '家中旧照', '本次访问添加'])]
  const length = panel === 'life' ? memories.life.length : panel === 'album' ? photos.length : panel === 'letters' ? letters.length : 1
  const index = Math.min(page, Math.max(0, length - 1))
  const turn = (delta: number) => {
    setPlaying(false)
    setPage(Math.min(Math.max(0, length - 1), Math.max(0, index + delta)))
  }
  useEffect(() => {
    if (!playing) return
    const handle = window.setInterval(() => {if(!document.hidden)setPage(p => (p + 1) % length)}, 3500)
    return () => clearInterval(handle)
  }, [playing, length])
  const letter = letters[index]
  const [image, title, body] = panel === 'keepsake' ? memories.keepsake : photos[index] ?? []
  return <>
    <article className="hall-paper" key={panel + index} onTouchStart={e => { start.current = e.touches[0].clientX }}
      onTouchEnd={e => {
        const dx = start.current - e.changedTouches[0].clientX
        if (Math.abs(dx) > 50) turn(Math.sign(dx))
      }}>
      {panel === 'life' && <>
        <h3>{person.name}</h3>{shared?<small>本馆家人共建 · {shared.version===1?'示例人物，生平待家人补充':'家人填写'}</small>:<small>{person.birthDate} — {person.deathDate} · 本机示例</small>}
        {index === 0 && (!shared||shared.version>1) && <p>{person.biography}</p>}
        {memories.life[index] && <><h4>{memories.life[index][0]} 年</h4><p>{memories.life[index][1]}</p></>}
      </>}
      {(panel === 'album' || panel === 'keepsake') && (image ? <>
        <img src={panel === 'keepsake' ? '/hall/' + image + '.webp' : image} alt={title} />
        <h3>{title}</h3><p>{body}</p>
      </> : <p>还没有收录旧物或照片。</p>)}
      {panel === 'letters' && (letter?.kind === 'letter' ? <>
        <h3>致 {person.name}</h3><p>{letter.message}</p>
        <footer>{letter.visitorName} · {new Date(letter.createdAt).toLocaleDateString('zh-CN')}<br />
          {{ private: '仅自己', family: '家人', visitors: '来访亲友' }[letter.visibility]}可见{shared?" · 局域网":"（模拟）"}</footer>
      </> : <p>这一页还空着，写下想说的话吧。</p>)}
    </article>
    {length > 1 && <div className="hall-pagination">
      <button aria-label="上一页" disabled={!index} onClick={() => turn(-1)}><ChevronLeft /></button>
      {index + 1} / {length}
      <button aria-label="下一页" disabled={index === length - 1} onClick={() => turn(1)}><ChevronRight /></button>
    </div>}
    {panel === 'letters' && <button className="hall-submit" onClick={write}>写一封信</button>}
    {panel === 'album' && <div className="hall-options">
      {length > 1 && <button onClick={() => setPlaying(v => !v)}>{playing ? <Pause /> : <Play />}{playing ? '暂停' : '播放影集'}</button>}
      {!shared && <label className="hall-file"><Plus />添加照片<input type="file" multiple accept="image/*" aria-label="添加照片"
        onChange={async e => {
          const files = Array.from(e.target.files ?? [])
          e.target.value = ''
          if (!files.length) return
          try {
            await Promise.all(files.map(async f => (await createImageBitmap(f)).close()))
            setError('')
            setPlaying(false)
            addPhotos(files)
            setPage(length)
          } catch { setError('请使用可读取的图片文件。') }
        }} /></label>}
    </div>}
    {panel === 'album' && <p className="hall-note">{shared?'在纪念馆收录旧物照片，按成员授权查看。':error || '添加的照片仅在本次访问中可见。'}</p>}
  </>
}
