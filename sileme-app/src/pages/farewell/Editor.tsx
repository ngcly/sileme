import { ArrowUp, ArrowDown, Undo2 } from 'lucide-react'
import { useState } from 'react'
import { byGuest, exclusions, slots } from '@/mock/farewell'
import { bans } from '@/mock/rehearsal'
import { arrange, eligible, options, sum, type Act, type Draft } from '@/lib/farewell'
import { Scene } from '@/pages/farewell/Stage'

const price=(n:number,normal:boolean)=>normal?'¥'+n:n+' 枚'
export function Balance({d,acts,normal}:{d:Draft;acts:Act[];normal:boolean}){
  const diff=d.budget-sum(acts)
  return <div className="fare-total" aria-live="polite">
    <b>{normal?'估算 ':'合计 '}{price(sum(acts),normal)}{!normal&&'纸币'}</b>
    <span className={diff<0?'text-alert':''}>{diff===0?'刚好用完':(diff>0?'余 ':'超支 ')+price(Math.abs(diff),normal)}</span>
  </div>
}
export function Compare({d,other,normal}:{d:Draft;other?:Draft;normal:boolean}){
  if(!other)return null
  const a=arrange(other,normal),b=arrange(d,normal)
  const changes:string[]=[]
  for(const [i,label] of slots.entries()){
    const old=a.find(x=>x.part===i),now=b.find(x=>x.part===i)
    if(old?.id!==now?.id||old?.total!==now?.total)changes.push(label+' · '+(old?old.name+' '+old.total:'略过')+' → '+(now?now.name+' '+now.total:'略过'))
    else if(old?.cue!==now?.cue)changes.push(label+' · 台词有变')
  }
  if(a.map(x=>x.part).join()!==b.map(x=>x.part).join()&&a.length===b.length)changes.push('出场顺序已调整')
  if(other.guests!==d.guests)changes.push('人数 '+other.guests+' → '+d.guests)
  if(other.budget!==d.budget)changes.push('预算 '+other.budget+' → '+d.budget)
  if(other.bans.join()!==d.bans.join())changes.push('禁区 '+(other.bans.join('、')||'无')+' → '+(d.bans.join('、')||'无'))
  if(!changes.length)return null
  const delta=sum(b)-sum(a)
  return <div className="fare-changes">
    <b>改前 {price(sum(a),normal)} → {price(sum(b),normal)} · {delta===0?'总额不变':(delta>0?'多 ':'省 ')+price(Math.abs(delta),normal)}</b>
    {changes.map(s=><small key={s}>{s}</small>)}
  </div>
}
type Props={d:Draft;normal:boolean;other?:Draft;part:number;pick:(n:number)=>void;update:(d:Draft)=>void;save:()=>void}
export default function Editor({d,normal,other,part,pick,update,save}:Props){
  const [undo,record]=useState<Draft[]>([])
  const [guests,count]=useState(String(d.guests))
  const [budget,set]=useState(String(d.budget))
  const acts=arrange(d,normal)
  const x=acts.find(x=>x.part===part)
  const choices=options(normal).filter(o=>o.part===part)
  const ok=budget!==''&&+guests>=1&&+guests<=99
  const combo=d.ids.includes('air')&&d.ids.includes('sedan')
  function edit(patch:Partial<Draft>){
    record([...undo.slice(-24),d])
    update({...d,...patch})
  }
  function move(i:number,step:number){
    const order=[...d.order]
    const parts=acts.map(a=>a.part)
    const j=i+step
    const current=parts[i]
    parts[i]=parts[j]
    parts[j]=current
    const next=order.map(n=>acts.some(a=>a.part===n)?parts.shift()!:n)
    edit({order:next})
  }
  return <>
    <div className="fare-tabs" role="group" aria-label="选择环节">
      {slots.map((name,i)=><button key={name} aria-pressed={part===i} onClick={()=>pick(i)}>
        {name}<span>{acts.find(a=>a.part===i)?.name??'＋ 选一项'}</span></button>)}
    </div>
    {x?<div className="fare-peek" aria-live="polite">
      <Scene act={x} normal={normal} animate/>
      <p>{x.line}</p>
    </div>:<p className="fare-blank">暂不安排{slots[part]}，也可以选一项看看。</p>}
    <div className="fare-choices">
      {choices.map(a=>{
        const off=!eligible(a.id,d.bans)
        return <button key={a.id} aria-pressed={x?.id===a.id} disabled={off} onClick={()=>{
          if(x?.id!==a.id)edit({ids:[...d.ids.filter(id=>id!==x?.id),a.id]})
        }}>
          {a.name}<small>{off?exclusions[a.id]:price(a.cost,normal)+(byGuest.includes(a.id)?'/人':a.id==='pot'?' 起':a.id==='bike'?' ＋ 8':'')}</small>
        </button>
      })}
      <button aria-pressed={!x} onClick={()=>edit({ids:d.ids.filter(id=>id!==x?.id)})}>跳过</button>
    </div>
    {x?.detail&&<small>{x.detail} ＝ {price(x.total,normal)}</small>}
    {x?.id==='pot'&&<small>锅底固定，余款够每人 10 枚就加毛肚，否则自带。</small>}
    <div className="fare-fields">
      <label>{normal?'预算（元）':'预算（枚纸币）'}<input inputMode="numeric" maxLength={5} value={budget} onChange={e=>{
        const v=e.target.value
        if(/^\d{0,5}$/.test(v)){set(v);if(v)edit({budget:+v})}
      }}/></label>
      <label>人数<input inputMode="numeric" maxLength={2} value={guests} onChange={e=>{
        const v=e.target.value
        if(/^\d{0,2}$/.test(v)){count(v);if(+v)edit({guests:+v})}
      }}/></label>
    </div>
    {!ok&&<small role="alert">请填入预算和 1 至 99 人，金额暂按上一次有效输入计算。</small>}
    {!normal&&<>
      <strong>节目禁区</strong>
      <div className="fare-limits">{bans.map(b=><button key={b} aria-pressed={d.bans.includes(b)} onClick={()=>{
        const limits=d.bans.includes(b)?d.bans.filter(s=>s!==b):[...d.bans,b]
        edit({bans:limits,ids:d.ids.filter(id=>eligible(id,limits))})
        if(b==='不聊工作'&&d.ids.includes('pal'))pick(2)
      }}>{b}</button>)}</div>
      <small>不聊工作会改写损友稿，其他禁区会移除对应节目。只处理预设内容。</small>
    </>}
    <h2>{normal?'流程顺序':'出场顺序'} · {acts.length} 项</h2>
    {combo&&<small>联动生效 · 纸人先飘到，空轿后到。拆开组合可自由排序。</small>}
    {!acts.length&&<small>至少选一个想保留的环节。</small>}
    {acts.map((a,i)=><div key={a.id} className="fare-step">
      <button onClick={()=>{pick(a.part);window.scrollTo(0,0)}}>{i+1} · {a.name}<small>{price(a.total,normal)}</small></button>
      {[-1,1].map(step=>{
        const adjacent=acts[i+step]
        const lock=combo&&[a,adjacent].every(o=>o&&['air','sedan'].includes(o.id))
        return <button key={step} aria-label={(step<0?'上移':'下移')+a.name} disabled={!adjacent||lock} onClick={()=>move(i,step)}>
          {step<0?<ArrowUp size={16}/>:<ArrowDown size={16}/>}</button>
      })}
    </div>)}
    <Compare d={d} other={other} normal={normal}/>
    <div className="fare-desk">
      <Balance d={d} acts={acts} normal={normal}/>
      <div><button disabled={!undo.length} onClick={()=>{
        const prev=undo.at(-1)!
        record(undo.slice(0,-1));count(String(prev.guests));set(String(prev.budget));update(prev)
      }}><Undo2 size={16}/>撤销</button>
      <button className="solid" disabled={!acts.length||!ok} onClick={save}>{normal?'保存并预览':'生成我的方案'}</button></div>
    </div>
  </>
}
