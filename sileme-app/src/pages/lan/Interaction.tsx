import { format,isProgram } from '@/mock/programs'
import type { Excerpt } from '@/pages/lan/SaveLetter'
import { useState } from 'react'
import type { View } from '@/lib/pilot'
import type { Send } from '@/services/pilot'

export function Interaction({v,send,item,keep}:{v:View;send:Send;item?:Excerpt;keep:(x?:Excerpt)=>void}){
  const [text,write]=useState('')
  const [reason,edit]=useState('')
  const [target,report]=useState('')
  const [status,say]=useState('')
  const [hide,toggle]=useState(false)
  const me=v.people.find(p=>p.id===v.me)!
  const host=v.owner===me.id
  const virtual=isProgram(v.kind)
  const posting=virtual&&v.elapsed<format.stages[4]&&v.state==='running'
  const name=(id:string)=>v.people.find(p=>p.id===id)?.alias||'已离场'
  return <>
    <section className="sheet">
      <div className="between"><b>留言板</b><button onClick={()=>toggle(!hide)}>{hide?'显示互动':'隐藏互动'}</button></div>
      {host && <div className="opt"><button aria-pressed={v.interactive} onClick={()=>void send({op:'interactive'})}>{v.interactive?'关闭互动':'开启互动'}</button>
        {!v.bill&&<button aria-pressed={v.floating} onClick={()=>void send({op:'floating'})}>{v.floating?'关闭飘屏':'允许飘屏'}</button>}</div>}
      {!hide && <>
        <small>{host?'访客留言审核后可见。':'留言由主持人审核后公开。'}请勿发送个人资料。</small>
        {[...v.messages].reverse().map(msg=><div key={msg.id} className="pending">
          <small>{name(msg.from)} {msg.review?'· 彩排评语':msg.petition?'· 投稿':''} {msg.rejected?'· 未通过，仅自己可见':msg.pending?(msg.petition&&v.elapsed>=format.stages[3]?'· 审核截止':'· 待审核'):msg.petition?'· 已通过':''}</small>
          <p>{msg.text}</p>
          {v.kind==='family' && msg.from===v.me && !msg.pending && v.family && <button
            onClick={()=>keep(item?.id===msg.id?undefined:{id:msg.id,author:v.me,circle:v.circle,memorial:v.family!,text:msg.text})}>
            {item?.id===msg.id?'取消摘录':'摘录我的留言，散场后再选是否收录'}</button>}
          {msg.petition&&!msg.pending&&!msg.rejected&&<button aria-pressed={msg.liked} disabled={!posting||v.elapsed>=format.stages[3]||me.muted||!v.interactive}
            onClick={()=>void send({op:'applaud',target:msg.id})}>{msg.liked?'已赞':'点赞'} · {msg.likes}</button>}
          {host && msg.pending&&(!msg.petition||v.elapsed<format.stages[3])?<div className="mod">
            <button onClick={()=>void send({op:'approve',target:msg.id})}>通过</button>
            <button onClick={()=>void send({op:'reject',target:msg.id})}>拒绝</button>
          </div>:(host||msg.from===v.me)&&<button onClick={()=>void send({op:'recall',target:msg.id})}>撤回</button>}
        </div>)}
        {virtual&&!posting?<small>本阶段暂停投稿与留言。</small>:me.muted || !v.interactive&&!host?<p role="status">{me.muted?'你已被禁言':'主持人已关闭互动'}</p>:
        <form className="chat" onSubmit={e=>{e.preventDefault();void send({op:'chat',text}).then(ok=>ok&&write(''))}}>
          <input maxLength={60} aria-label="写留言" placeholder="说点什么…" value={text} onChange={e=>write(e.target.value)}/>
          <button disabled={!text.trim()}>发送</button>
        </form>}
      </>}
    </section>
    <details className="sheet" open={host}>
      <summary>{host?'管理成员':'成员、屏蔽与举报'} · {v.count} 人在线</summary>
      {v.people.filter(p=>p.id!==v.me).map(p=><div key={p.id} className="pending">
        <strong>{p.alias}</strong> · {p.online?'在线':'离线'} {p.muted?'· 禁言':''}
        <div className="mod">
          {host && <>
            <button onClick={()=>void send({op:'mute',target:p.id})}>{p.muted?'解除禁言':'禁言'}</button>
            {v.kind==='family' && p.online && <button onClick={()=>void send(v.handoff===p.id?{op:'cancelPass'}:{op:'pass',target:p.id})}>{v.handoff===p.id?'取消移交':'邀请接任主持'}</button>}
            <button onClick={()=>{if(confirm('移出后立即停止收看，旧链接失效。确认移出？'))void send({op:'remove',target:p.id})}}>移出</button>
          </>}
          <button onClick={()=>void send({op:'block',target:p.id})}>{v.blocked.includes(p.id)?'解除屏蔽':'屏蔽发言'}</button>
          <button onClick={()=>report(p.id)}>举报</button>
        </div>
      </div>)}
      {target && <form onSubmit={e=>{e.preventDefault();void send({op:'report',target,text:reason}).then(ok=>{if(ok){report('');edit('');say('已提交本机场务。')}})}}>
        <label>举报 {name(target)}</label><input aria-label="举报原因" required maxLength={60} value={reason} onChange={e=>edit(e.target.value)}/>
        <button className="light">提交举报</button>
      </form>}
      <p role="status">{status}</p>
    </details>
  </>
}
