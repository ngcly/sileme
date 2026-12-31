import { uuid } from '@/lib/rehearsal'
import { CopyText } from '@/components/World'
import { useState } from 'react'
import { useProfile } from '@/contexts'
import { switches, type Feature, grants, type Command, type LobbyInfo, type Preferences } from '@/lib/pilot'
import { receipt, shift, submit, week } from '@/services/dispatches'

export default function Console({info,run,quiet}:{info:LobbyInfo;run:(a:Command)=>Promise<boolean>;quiet:boolean}){
  const {today,preference,setSeriousMode}=useProfile()
  const [transfer,input]=useState('')
  const [code,set]=useState('')
  const [message,say]=useState('')
  const [confirm,ask]=useState('')
  const data:Preferences={quiet:preference,receipts:Array.from({length:7},(_,i)=>{
    const day=shift(today,-i)
    return {day,edition:week(day),choice:receipt(day)?.choice??-1}
  }).filter(x=>x.choice>=0)}
  return <>
    {info.admin && <section className="sheet">
      <h2>场务控制台</h2>
      {info.local&&<details className="switchboard"><summary>分项暂停与恢复</summary>
        {(Object.keys(switches) as Feature[]).filter(key=>!quiet||!['story','stage','rehearsal'].includes(key)).map(key=>{
          const [title,description]=switches[key]
          const held=!!info.holds?.[key], locked=info.locked?.[key]
          const action=(held?'恢复':'暂停')+title
          return <div className="rule" key={key}><div className="between"><b>{title} · {held?'已暂停':'开放'}</b>
            <button className="stop" disabled={locked} onClick={()=>{
              if(confirm!==action){ask(action);return}
              ask('')
              void run({op:'hold',key,paused:!held,previous:held})
            }}>{locked?'启动参数锁定':confirm===action?'确认'+action:action}</button></div>
            <small>{description}</small>{confirm===action&&<button onClick={()=>ask('')}>取消操作</button>}</div>
        })}
      </details>}
      {info.applications.map(a=><div key={a.id} className="rule"><p>{a.name} · {a.user.slice(0,6)} · {grants[a.role]}</p>
        <small>向申请人核对设备编号和授权范围。</small>
        <div className="pair"><button className="light" onClick={()=>void run({op:'decide',id:a.id,yes:false})}>拒绝</button>
          <button className="solid" onClick={()=>void run({op:'decide',id:a.id,yes:true})}>同意授权</button></div></div>)}
      {!info.applications.length && <small>暂无待审核申请。</small>}
      {info.reports.map(r=><div className="rule" key={r.id}><p>举报 · {r.room.slice(0,6)} / 对象 {r.target.slice(0,6)} · {r.reason}</p>
        <button onClick={()=>void run({op:'resolve',id:r.id})}>标为已处理</button></div>)}
      {info.controls.map(r=><div key={r.id} className="between"><span>{r.title} · {r.id.slice(0,6)}</span>
        <button className="stop" onClick={()=>confirm===r.id?void run({op:'stop',id:r.id}):ask(r.id)}>{confirm===r.id?'确认停场':'停场'}</button></div>)}
      <details><summary>已授权设备</summary>
        {info.permitted.map(x=>x.roles.filter(g=>!quiet||g!=='club').map(g=><div key={x.id+g}><small>{x.name} / {x.id.slice(0,6)} / {grants[g]}</small>
          <button onClick={()=>confirm===x.id+g?void run({op:'rescind',user:x.id,role:g}):ask(x.id+g)}>{confirm===x.id+g?'确认撤权并停场':'撤销主持权限'}</button></div>))}
      </details>
      <details><summary>联调统计与操作记录</summary>
        <p>服务启动后，峰值同房 {info.usage.peak} 台，播出 {info.usage.minutes.toFixed(1)} 分钟，下行媒体 {(info.usage.bytes/1048576).toFixed(1)} MB。</p>
        {info.guardStats?.map(row=><p key={row}>{row}</p>)}
        {info.audit.map((row,i)=><small key={i}>{row}</small>)}
      </details>
    </section>}
    {!quiet && info.roles.includes('club') && <details className="sheet"><summary>本机回执备份与恢复</summary>
      <small>仅备份此设备的正常版偏好和近七日 {data.receipts.length} 条公文选项。同一天保留已有选择，称号按回执生成。不会迁移签到、守护或家庭数据。</small>
      <button className="light" onClick={()=>void run({op:'backup',data}).then(ok=>{if(ok){set('');say('已保存到局域网服务')}})}>同意并合并到设备档案</button>
      <button className="light" onClick={async()=>{
        const token=uuid()
        if(await run({op:'backup',data,transfer:token}))set(token)
      }}>同意备份并生成一次性转移码</button>
      {code && <><small>五分钟内在另一台获同好授权的设备上输入。只传模式和公文，不授予房间权限。</small><CopyText text={code}/></>}
      <form className="chat" onSubmit={async e=>{
        e.preventDefault()
        if(await run({op:'import',transfer:transfer.trim()})){input('');say('已合并到设备档案，点击恢复后写入本浏览器。')}
      }}>
        <input aria-label="回执转移码" placeholder="另一设备的转移码" required value={transfer} onChange={e=>input(e.target.value)}/><button>合并档案</button>
      </form>
      {info.saved && <button className="light" onClick={()=>{
        const saved=info.saved!
        const success=saved.receipts.every(x=>submit(x.day,x.choice,false,x.edition??0))
        if(saved.quiet)setSeriousMode(true)
        say(success?'已恢复，未覆盖已有批示':'浏览器存储不可用')
      }}>从档案恢复 {info.saved.receipts.length} 条回执</button>}
      <p role="status">{message}</p>
    </details>}
  </>
}
