import { usePageField } from '@/services/care'
import { useState } from 'react'
import { windowError, product, terms, total, vendors, yuan, delivery, money, linePrice, type Bid, type Deal } from '@/lib/business'
import { stamp } from '@/lib/care'
import { send, type Client } from '@/services/business'

import { cents, Changes } from '@/pages/orders/PriceTable'
export function QuoteForm({d,c}:{d:Deal;c:Client}){
  const bid=d.bids[0]
  const o=bid.offer
  const id=d.id
  const [draft,update]=usePageField(c,'bid/'+id,{
    prices:d.lines.map((line,i)=>o?.prices[i]===null?'':String((o?.prices[i]??product(line.id)!.price)/100)),
    freight:o?.freight==null?'':String(o.freight/100),extra:String((o?.extra??0)/100),policy:o?.terms??0,base:o?.at,
  },v=>!!v.work?.deals.some(t=>t.id===id&&!t.group&&['seeking','quoted'].includes(t.phase)))
  const {prices,freight,extra,policy}=draft
  const set=(prices:string[])=>update({...draft,prices})
  const cost=(freight:string)=>update({...draft,freight})
  const add=(extra:string)=>update({...draft,extra})
  const pick=(policy:number)=>update({...draft,policy})
  if(bid.declined)return <p>已婉拒这份询价。</p>
  const values={prices:prices.map(cents),freight:cents(freight),extra:cents(extra)??0,terms:policy}
  const issue=windowError(d,c.v.now,d.expires??c.v.expires)
  const valid=values.prices.some(n=>n!==null)&&values.prices.every(n=>n===null||n>0)&&[values.extra,values.freight].every(n=>n===null||n>=0)
  const sum=total(d,values,false)
  const conflict=draft.base!==o?.at
  return <section className="sheet">
    {conflict&&<p role="alert">报价已更新，请核对下方记录。<button className="light" onClick={()=>update({...draft,base:o?.at})}>已核对，继续编辑</button></p>}
    <h2>{vendors[bid.slot]} · 服务方报价</h2><small>金额单位为元，预填金额均为虚构样例。有效期 30 分钟，最晚到所选时段结束。</small>{issue&&<p role="alert">{issue}</p>}
    {d.lines.map((l,i)=><label key={l.id}>{product(l.id)?.title}单价 × {l.qty}
      <input inputMode="decimal" value={prices[i]} onChange={e=>set(prices.map((p,j)=>i===j?e.target.value:p))}/></label>)}
    <div className="pair">
      <label>配送 / 交通<input placeholder="留空待问清" inputMode="decimal" value={freight} onChange={e=>cost(e.target.value)}/></label>
      <label>加印留言卡（自选）<input inputMode="decimal" value={extra} onChange={e=>add(e.target.value)}/></label>
    </div>
    <button className="light" aria-pressed={freight==='0'} onClick={()=>cost(freight==='0'?'':'0')}>已含配送 · 不另收费</button>
    <small>单价或配送费留空代表待问清。至少报一项单价。留言卡留空表示不提供。</small>
    <label>服务约定<select value={policy} onChange={e=>pick(+e.target.value)}>{terms.map((x,i)=><option key={i} value={i}>{x}</option>)}</select></label>
    {valid?<p aria-live="polite">{sum===null?'尚有费用待问清，补齐后家属才能选定。':<>不含自选项 · <b>{yuan(sum)}</b></>}</p>:<p role="alert">单价须大于零，每笔不超过十万元，最多两位小数。</p>}
    <button className="solid" disabled={conflict||!valid||!!issue||c.v.tradeHold} onClick={async()=>{
      const r=await send(c,d,{op:'offer',...values})
      if(r?.view?.work)update({...draft,base:r.view.work.deals.find(t=>t.id===id)?.bids[0].offer?.at})
    }}>{sum===null?'提交部分报价':o?'更新分项报价':'提交分项报价'}</button>
    <button className="light" onClick={()=>window.confirm('婉拒后该报价不可用。确认？') && void send(c,d,{op:'decline'})}>婉拒询价</button>
  </section>
}
export function Estimate({c,d,b,owner}:{c:Client;d:Deal;b:Bid;owner:boolean}){
  const [opt,toggle]=useState(false)
  const o=b.offer
  if(!o)return null
  const selecting=d.phase==='quoted'
  const extra=!!(selecting?opt:d.extra)
  const expired=selecting && (o.until<=c.v.now||!b.available)
  const amount=total(d,o,extra)
  return <article className="sheet docket">
    <div className="between"><strong>{vendors[b.slot]}</strong><small>{d.selected===b.slot?'已选定':!selecting?'已结束':expired?'已失效 · 请重新报价':'有效至 '+stamp(o.until,'Asia/Shanghai')}</small></div>
    {selecting&&b.previous&&<Changes lines={d.lines} before={b.previous} after={o}/>}
    {d.lines.map((l,i)=><div key={l.id} className="between line"><span>{product(l.id)?.title}<small>{money(o.prices[i])} × {l.qty}</small></span>
      <b>{money(linePrice(o.prices[i],l.qty))}</b></div>)}
    <div className="between line">交通 / 配送<span>{delivery(o.freight)}</span></div>
    {o.extra>0 && <label>{selecting&&owner&&!expired && <input type="checkbox" checked={opt} onChange={()=>toggle(!opt)}/>}加印留言卡 · {yuan(o.extra)}（{extra?'已选':'自选，不计入'}）</label>}
    <p>{terms[o.terms]}</p>
    <div className="between subtotal">模拟合计 <b>{money(amount)}</b></div>
    {selecting&&amount===null&&<p>请服务方补全单价和配送费用，再确认订单。</p>}
    {selecting && amount!==null && owner && !expired && !c.v.tradeHold && <button className="solid" onClick={()=>{
      if(window.confirm('选定'+vendors[b.slot]+'，合计 '+yuan(amount)+'。创建模拟订单并关闭其他报价？'))
        void send(c,d,{op:'choose',slot:b.slot,offerAt:o.at,amount,extra})
    }}>选定{vendors[b.slot]}并建单</button>}
  </article>
}
