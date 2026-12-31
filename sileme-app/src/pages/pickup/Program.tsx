import { useEffect, useState } from 'react'
import { CopyText } from '@/components/World'
import { useNavigation } from '@/contexts'
import { allowed, catalog, cast, countVotes, jobs, played, propAt, statusOf, total, type Show, type Action } from '@/lib/rehearsal'

export type Production = {s:Show;who:number;send:(a:Action)=>void}
export function Invitations({s,send,expired}:Production & {expired:boolean}){
  const {tryInvite}=useNavigation()
  const [copy,preview]=useState(-1)
  if(expired)return <p className="receipt">邀请已截止。本人仍能补位、审片和谢幕。</p>
  return <details className="sheet" open={s.phase==='plan'}>
    <summary>模拟邀请 · {s.tickets.filter(Boolean).length} / 4</summary>
    <small>{new Date(s.expires).toLocaleString('zh-CN')} 前有效，仅同一浏览器。{s.phase==='plan'||s.phase==='review'?'撤销会清空该好友的提案和留言。':'撤销只收回观看权。'}</small>
    {cast.map((name,i)=>{
      const token=s.tickets[i]
      return <div className="cast-row" key={name}>
        {token?<button onClick={()=>tryInvite(token)}>扮演{name}</button>:<span>{name}</span>}
        {token?<><button onClick={()=>preview(copy===i?-1:i)}>看邀请</button>
          <button onClick={()=>{preview(-1);send({type:'revoke',index:i})}}>撤销</button>
          {copy===i && <CopyText text={'生前彩排 · 虚构 / 本机模拟邀请，勿外传\n'+location.origin+location.pathname+'?page=pickup-custom&invite='+encodeURIComponent(token)}/>}</>
        :s.phase==='plan'?<button onClick={()=>send({type:'invite',index:i})}>邀请{name}</button>:<small>未受邀</small>}
      </div>
    })}
  </details>
}

function Props({s,i,select}:{s:Show;i:number;select:(prop:string)=>void}){
  const [section,set]=useState('')
  const sections=[...new Set(catalog[i].map(p=>p.section||''))]
  return <>
    <div className="opt">{sections.map(item=><button key={item} aria-pressed={section===item} onClick={()=>set(item)}>{item||'拿手戏'}</button>)}</div>
    {catalog[i].filter(p=>(p.section||'')===section && allowed(s,i,p.id)).map(p=>
      <button className="pick" key={p.id} aria-pressed={p.id===s.slots[i].prop} onClick={()=>select(p.id)}>
        <span><strong>{p.label}</strong><small>{p.desc}</small></span><b>{p.price} 枚</b>
      </button>)}
  </>
}

export function Program({s,who,send}:Production){
  const [edit,set]=useState(-1)
  const host=who===-1
  const free=host||!s.slots.some(p=>p.guest===who)
  const canEdit=edit>=0&&s.phase==='plan'&&(s.slots[edit]?.guest===who||free&&s.slots[edit]?.guest===null)
  // A competing guest can take this job before our choice. Releasing it must not reopen the old editor.
  useEffect(()=>{if(edit>=0&&!canEdit)set(-1)},[edit,canEdit])
  const cost=total(s)
  return <section className="sheet">
    <div className="between mb-3"><strong>节目单</strong><small>虚拟纸币 / 票数</small></div>
    {s.phase==='plan' && <p className="receipt">{host?'本人可给空岗选戏。好友抢岗后可改稿，空岗自动补位。':'点选节目即确认抢岗。每人一岗一票，可改投其他好友，改稿会清票。'}</p>}
    {jobs.map((name,i)=>{
      const slot=s.slots[i], item=propAt(s,i)
      const mine=slot.guest===who
      return <div key={name} className="slot">
        <div className="between"><span className="byline">0{i+1} · {name} / {statusOf(s,i)}</span><small>{played(s,i)?item.price:0} 枚 · {countVotes(s,i)} 票</small></div>
        <div className="between"><strong className={played(s,i)?'':'line-through'}>{item.label}</strong>
          {s.phase==='review' && host && !slot.cut && <button onClick={()=>send({type:'cut',index:i})}>否决这项</button>}
          {s.phase==='plan' && <>
            {(mine||free && slot.guest===null) && <button aria-expanded={edit===i} onClick={()=>set(edit===i?-1:i)}>{edit===i?'收起':host?'本人选戏':mine?'改稿':'抢'+name+'岗'}</button>}
            {(mine||host && slot.guest!==null) && <button onClick={()=>{set(-1);send({type:'release',index:i})}}>{host?'请他让岗':'让岗'}</button>}
            {!host && !mine && slot.guest!==null && !slot.cut && <button aria-pressed={s.votes[who]===i} onClick={()=>send({type:'vote',index:i})}>{s.votes[who]===i?'已投 · 撤回':'投一票'}</button>}
          </>}
        </div>
        {edit===i && canEdit && <Props s={s} i={i} select={prop=>{set(-1);send({type:'choose',index:i,prop})}}/>}
      </div>
    })}
    <div className="between rule"><strong>虚拟账单</strong><b>{cost} / {s.budget} 枚</b></div>
    <small>{cost>s.budget?'超了 '+(cost-s.budget)+' 枚。财务已把算盘拨出了火星。':'结余 '+(s.budget-cost)+' 枚，已折成纸飞机。'} 不扣款。</small>
  </section>
}
export function Reviews({s,who,send}:Production){
  const [text,edit]=useState(s.comments[who]||'')
  return <div className="sheet"><strong>好友评语 · 仅本局</strong>
    {s.comments.map((c,i)=>c && <p key={i}>{cast[i]} · {c}</p>)}
    {!s.comments.some(Boolean) && <small>台下鸦雀无声。</small>}
    {who>=0 && s.phase==='plan' && <form onSubmit={e=>{e.preventDefault();send({type:'comment',text})}}>
      <textarea aria-label="我的评语" className="w-full mt-3" value={text} onChange={e=>edit(e.target.value)} maxLength={60} placeholder="留句台词，别留个人信息"/>
      <button className="light" disabled={text.trim()===s.comments[who]}>{!text.trim() && s.comments[who]?'撤回评语':'保存评语'}</button>
    </form>}
  </div>
}
