import { useEffect, useState } from 'react'
import { programs } from '@/mock/programs'
import { results,markRead,booked } from '@/services/tickets'
import { useNavigation } from '@/contexts'
import Poster from '@/pages/points/Poster'

export default function StageHistory(){
  const {openRoom,setCurrentPage}=useNavigation()
  const [rows,set]=useState(results)
  const [error,fail]=useState(false)
  const [open,toggle]=useState<Set<string>>(()=>new Set())
  const [stars,filter]=useState(false)
  const [query,search]=useState('')
  useEffect(()=>{
    const sync=()=>set(results())
    window.addEventListener('storage',sync)
    return ()=>window.removeEventListener('storage',sync)
  },[])
  const reserved=programs.filter(p=>booked(p.id))
  const matching=rows.filter(r=>(!stars||r.starred)&&[r.program,r.title,r.day,r.option,r.joined].join(' ').includes(query.trim()))
  return <>
    <h2>专场判词 · 本浏览器</h2>
    <small>最近 60 场，收藏另保留最多 120 条。只记本场结果、预设接梗与自己的贡献。预约保留 7 天，不占联机席位。</small>
    {reserved.map(p=><button className="light" key={p.id} onClick={()=>openRoom(p.id)}>已预约 · 去单人场「{p.title}」</button>)}
    {!rows.length?<button className="light" onClick={()=>setCurrentPage('soul')}>还没有判词 · 去看一场</button>:<>
      <input className="album-query" type="search" placeholder="搜剧名、判词、接梗或日期" value={query} onChange={e=>search(e.target.value)}/>
      <div className="opt"><button aria-pressed={!stars} onClick={()=>filter(false)}>全部判词 · {rows.length}</button>
        <button aria-pressed={stars} onClick={()=>filter(true)}>只看收藏 · {rows.filter(r=>r.starred).length}</button></div>
      {!matching.length&&<p>{stars&&!query?'在宣判页或展开判词后点星标收藏。':'没有匹配的判词。'}</p>}
    </>}
    {error&&<p role="alert">无法标为已读</p>}
    {matching.map(r=>{
      const p=programs.find(p=>p.id===r.id)!
      return <details className="sheet verdict-entry" key={r.round} onToggle={e=>{
        const expanded=e.currentTarget.open
        toggle(prev=>{const next=new Set(prev);if(expanded)next.add(r.round);else next.delete(r.round);return next})
      }}>
        <summary onClick={()=>{
          if(r.read)return
          const ok=markRead(r.round)
          fail(!ok)
          if(ok)set(results())
        }}>{r.starred?'★ ':''}{r.read?'':'未读 · '}{r.title}</summary>
        <small>{r.day} · {r.network?'受邀联机':'单人模拟'} · {r.program??p.title} · v{r.script??1}</small>
        {r.line&&<p className="archive-line">{r.line}</p>}
        {r.joined&&<p>全场合写 · {r.joined}</p>}
        <p>我的选择 · {r.option??p.options[r.choice??-1]??'未投票'}，互动 {r.count} 次</p>
        {r.prop&&<small>拿手道具 · {r.prop}</small>}
        {open.has(r.round)&&<Poster round={r.round} changed={()=>set(results())}/>}
        <button className="light" onClick={()=>openRoom(r.id)}>回到「{p.title}」单人场</button>
      </details>
    })}
  </>
}
