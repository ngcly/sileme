import { useState } from 'react'
import { useNavigation } from '@/contexts'
import { checkedTasks } from '@/services/guide'
import { guide } from '@/lib/business'
import { path, submit, titles, type Client, type Group } from '@/services/business'
import { Issue } from '@/pages/orders/Invitations'

export function Create({c}:{c:Client}){
  const [name,set]=useState('')
  return <section className="sheet">
    <h2>家人共同准备</h2>
    <p>邀请家人一起核对北京办事材料。只有你能代表本清单询价和确认交付。</p>
    <label>我的测试称呼<input value={name} maxLength={18} onChange={e=>set(e.target.value)} placeholder="例如，小满"/></label>
    <button className="solid" disabled={!name.trim()} onClick={async()=>{
      const r=await submit(c,{op:'createTeam',name})
      if(r)location.assign(path(r.id,'','tasks'))
    }}>创建家庭办事清单</button>
    <small>只用虚构称呼。无需建立纪念馆。联调电脑明文保存，主办人设备身份到期会清除清单和订单。</small>
  </section>
}

function CopyChecks({g,c}:{g:Group;c:Client}){
  const [keys,pick]=useState<string[]>([])
  const [status,say]=useState('')
  const items=checkedTasks().flatMap(i=>g.tasks.filter(t=>t.text===guide[i].text&&!t.done&&(!t.assignee||t.assignee===c.v.me)))
  const selected=items.filter(t=>keys.includes(t.id))
  if(!items.length)return status?<p role="status">{status}</p>:null
  return <details className="sheet">
    <summary>预览本标签已核对的事项</summary>
    <small>仅限北京指南。提交的事项会在「{g.label}」标为由你完成，所有成员可见。个人心愿始终留在本机。</small>
    {items.map(t=><label key={t.id}><input type="checkbox" checked={keys.includes(t.id)}
      onChange={e=>{pick(e.target.checked?[...keys,t.id]:keys.filter(id=>id!==t.id));say('')}}/>{t.text}</label>)}
    <button className="solid" disabled={!selected.length} onClick={async()=>{
      if(await submit(c,{op:'confirmChecks',group:g.id,ids:selected.map(t=>t.id)})){
        say('已将 '+selected.length+' 件核对事项标为本人完成');pick([])
      }
    }}>确认共享并标为完成 · {selected.length} 件</button>
    {status&&<p role="status">{status}</p>}
  </details>
}

export function Household({c,g}:{c:Client;g:Group}){
  const [text,set]=useState('')
  const {readArticle}=useNavigation()
  const actor=c.v.me
  const manager=g.owner===actor
  const writer=g.members.find(m=>m.id===actor)?.level!=='reader'
  const rank=(t:Group['tasks'][number])=>t.done?3:t.assignee===actor?0:!t.assignee?1:2
  const complete=g.tasks.filter(t=>t.done).length
  return <>
    <div className="between"><strong>家人分工</strong><span>{complete} / {g.tasks.length} 件完成</span></div>
    {writer && guide.some(x=>!g.tasks.some(t=>t.text===x.text)) && <button className="light" onClick={()=>void submit(c,{op:'checklist',group:g.id})}>补齐北京清单</button>}
    {[...g.tasks].sort((a,b)=>rank(a)-rank(b)).map((t,i)=>{
      const m=g.members.find(x=>x.id===t.assignee)
      const article=guide.find(x=>x.text===t.text)?.article
      const editable=writer && (manager||m?.id===actor)
      return <article className="sheet" key={t.id}>
        <small>{String(i+1).padStart(2,'0')} · {t.done?'已完成':m?'处理中':'待认领'}{m?' · '+m.name:''}</small>
        <strong className="block mt-2">{t.assignee===actor&&!t.done?'我负责 · ':''}{t.text}</strong>
        <div className="between">
          {article && <button onClick={()=>readArticle(article)}>看资料</button>}
          {writer && !m && <button onClick={()=>void submit(c,{op:'take',group:g.id,task:t.id})}>我来认领</button>}
          {m && editable && <><button onClick={()=>void submit(c,{op:'check',group:g.id,task:t.id,done:!t.done})}>{t.done?'重新打开':'标为完成'}</button>
            <button onClick={()=>void submit(c,{op:'release',group:g.id,task:t.id})}>释放任务</button></>}
        </div>
      </article>
    })}
    {writer&&<CopyChecks g={g} c={c}/>}
    <details className="members"><summary>查看家庭成员和权限</summary>
      {g.members.map(m=><div className="between" key={m.id}><small>{m.name}{m.id===actor?'（我）':''} · {titles[m.level]}</small>
        {!g.circle && (manager||actor===m.id) && m.id!==g.owner && <button onClick={()=>{
          if(window.confirm('离开清单后不能再查看订单或认领任务，已提交的记录会保留。'))void submit(c,{op:'remove',group:g.id,member:m.id})
        }}>{manager?'移除成员':'退出清单'}</button>}</div>)}
      {g.circle && <a className="entry" href={'/?page=memorial&circle='+g.id+'&panel=members'}>在纪念馆管理成员与邀请</a>}
    </details>
    <div className="between"><h2>办事资料</h2><a href="/?page=policy">北京办事指南</a></div>
    {writer && <form className="sheet" onSubmit={async e=>{
      e.preventDefault()
      if(await submit(c,{op:'task',group:g.id,text}))set('')
    }}>
      <label>补充事项<input maxLength={80} placeholder="只填家庭测试事项" value={text} onChange={e=>set(e.target.value)}/></label>
      <button disabled={!text.trim()} className="light">添加家庭事项</button></form>}
    {manager&&!g.circle && <Issue c={c} g={g}/>}
    {manager && !g.circle && <button className="danger" onClick={async()=>{
      if(!window.confirm('永久删除整份清单、已结束的模拟交易、所有流水和邀请？所有参与人将失去访问权限。'))return
      if(await submit(c,{op:'eraseTeam',group:g.id}))location.replace(path())
    }}>删除整份家庭清单</button>}
  </>
}
