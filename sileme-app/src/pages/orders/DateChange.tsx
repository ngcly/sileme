import { useState } from 'react'
import { localDay, periods, windowError, type Deal } from '@/lib/business'
import { stamp } from '@/lib/care'
import { send, type Client } from '@/services/business'

export function DateChange({d,c,manager}:{d:Deal;c:Client;manager:boolean}){
  const now=c.v.now
  const [date,choose]=useState(localDay(now+86400000))
  const [period,when]=useState(d.period)
  const proposal=d.reschedule
  const expires=d.expires??c.v.expires
  if(d.phase!=='paid'||d.bids.find(b=>b.slot===d.selected)?.offer?.terms!==1)return null
  const mayAnswer=manager||!d.group
  const mine=proposal?.by===(manager?'owner':'vendor')
  const error=windowError(proposal??{date,period},now,expires)
  if(proposal)return <section className="sheet">
    <h2>待确认改期 · {proposal.date} {proposal.period}</h2>
    <p>双方确认后生效，原价不变。原时间为 {d.date} {d.period}。</p>
    {error&&<p role="alert">{error}</p>}
    {mayAnswer&&<>
      {!mine&&<button className="solid" disabled={!!error||c.v.tradeHold} onClick={()=>void send(c,d,{op:'answerDate',accept:true})}>同意改期</button>}
      <button className="light" onClick={()=>void send(c,d,{op:'answerDate',accept:false})}>{mine?'撤回改期':'拒绝改期'}</button>
    </>}
  </section>
  if(!mayAnswer)return null
  return <details className="sheet"><summary>协商改期 · 接单前可申请</summary>
    <small>北京时间 · 身份有效至 {stamp(expires,'Asia/Shanghai')}，对方同意后生效。</small>
    <label>改期日期<input type="date" min={localDay(now)} max={localDay(expires)} value={date} onChange={e=>choose(e.target.value)}/></label>
    <div className="pick">{periods.map(x=><button key={x} disabled={!!windowError({date,period:x},now,expires)} aria-pressed={period===x} onClick={()=>when(x)}>{x}</button>)}</div>
    {error&&<p role="alert">{error}</p>}
    <button className="solid" disabled={!!error||c.v.tradeHold||date===d.date&&period===d.period} onClick={()=>void send(c,d,{op:'reschedule',date,period})}>提交改期申请</button>
  </details>
}
