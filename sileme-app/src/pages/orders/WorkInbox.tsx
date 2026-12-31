import { useCare } from '@/services/care'
import { path } from '@/services/business'
import { product, total, phases, type Deal } from '@/lib/business'

export function handoff(d:Deal,owner:boolean,now=Date.now()){
  const vendor=!d.group
  if(['lost','refunded','cancelled','done'].includes(d.phase))return ''
  if(d.reschedule){
    const mine=d.reschedule.by===(vendor?'vendor':'owner')
    return mine||!vendor&&!owner?'等对方确认改期':'等我决定 · 核对改期'
  }
  if(vendor){
    if(d.bids[0].declined)return ''
    const o=d.bids[0].offer
    if(d.phase==='quoted'&&o&&o.until<=now)return '我负责 · 重新报价'
    if(d.phase==='quoted'&&o&&total(d,o,false)===null)return '我负责 · 补齐报价'
    if(d.phase==='seeking')return '我负责 · 提交报价'
    if(d.phase==='paid')return '我负责 · 接单'
    if(d.phase==='working')return '我负责 · 交付'
    if(d.phase==='refund'||d.phase==='returning')return '我负责 · 处理退款'
    return '等家属确认'
  }
  if(!owner)return '家属进度 · '+phases[d.phase]
  if(d.phase==='seeking')return d.bids.length?'等对方报价':'我负责 · 邀请服务方'
  if(d.phase==='quoted'){
    const active=d.bids.filter(b=>b.available&&b.offer&&b.offer.until>now)
    if(!active.length)return '报价失效 · 请重新核对'
    if(!active.some(b=>b.offer&&total(d,b.offer,false)!==null))return '费用待问清 · 等对方补价'
    return '等我决定 · 核对报价'
  }
  if(d.phase==='delivered')return '等我决定 · 验收或返工'
  if(['unpaid','paying','returning'].includes(d.phase))return '我负责 · '+phases[d.phase]
  return '等对方 · '+phases[d.phase]
}
export default function WorkInbox(){
  const {v}=useCare('work')
  if(!v?.work)return null
  const {teams,deals}=v.work
  return <div className="rows">
    {teams.map(g=>{
      const count=g.tasks.filter(t=>!t.done&&t.assignee===v.me).length
      return count>0&&<button key={g.id} onClick={()=>location.assign(path(g.id,'','tasks'))}>我负责 · {g.label} · {count} 件待办</button>
    })}
    {deals.map(d=>{
      const next=handoff(d,teams.some(t=>t.id===d.group&&t.owner===v.me),v.now)
      return next&&<button key={d.id} onClick={()=>location.assign(path(d.group,d.id))}>
        <span><strong>{next}</strong><small>模拟 · {product(d.lines[0].id)?.title} · {(d.order??d.id).slice(0,8)}</small></span></button>
    })}
  </div>
}
