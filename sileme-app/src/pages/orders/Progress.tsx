import { usePageField } from '@/services/care'
import { DateChange } from '@/pages/orders/DateChange'
import { windowError, reconcile, yuan, type Deal } from '@/lib/business'
import { stamp } from '@/lib/care'
import { downloadSummary, send, type Client } from '@/services/business'

interface Props {c:Client;d:Deal;manager:boolean}
function Receipt({c,d,manager}:{c:Client;d:Deal;manager:boolean}){
  const p=d.payments[0]
  const ledger=reconcile(d)
  const pending=d.payments.find(x=>!x.result)
  const who=manager||(!d.group && pending?.kind==='refund')
  return <>
    {pending && who && <section className="sheet">
      <strong>模拟渠道回调 · {yuan(pending.amount)}</strong>
      <small>仅更新联调账本，不会收款或转账。关闭页面后仍可继续。</small>
      <div className="pair">{(['ok','failed'] as const).map(result=><button key={result} className={result==='ok'?'solid':'light'}
        onClick={()=>void send(c,d,{op:'callback',payment:pending.id,amount:pending.amount,result})}>
        模拟{pending.kind==='pay'?'支付':'退款'}{result==='ok'?'成功':'失败'}</button>)}</div>
    </section>}
    {p && <details className="sheet"><summary>模拟对账 · {ledger.ok?'一致':'异常'} · 净额 {yuan(ledger.net)}</summary>
      <p>收款 {yuan(ledger.paid)} / 退款 {yuan(ledger.returned)}</p>
      {d.payments.map(t=><div className="line" key={t.id}>{t.kind==='pay'?'支付':'退款'} {yuan(t.amount)} · {t.result?t.result==='ok'?'成功':'失败':'待回调'}
        <small>{stamp(t.settled??t.at)} · 流水 {t.id.slice(0,8)}</small></div>)}
      <button className="light" onClick={()=>downloadSummary(d)}>下载模拟对账单</button>
    </details>}
  </>
}
export function Progress({c,d,manager}:Props){
  const {id,phase}=d
  const [draft,update]=usePageField(c,'note/'+id,{note:'',refund:false},v=>!!v.work?.deals.some(t=>t.id===id&&t.phase===phase))
  const {note,refund}=draft
  const set=(note:string)=>update({...draft,note})
  const ask=(refund:boolean)=>update({note:'',refund})
  const vendor=!d.group
  const state=d.phase
  const issue=['unpaid','paid'].includes(state)?windowError(d,c.v.now,d.expires??c.v.expires):''
  const canRefund=manager&&['paid','working','delivered','done'].includes(state)
  const reason=refund&&canRefund?'requestRefund':vendor&&state==='working'?'deliver':manager&&state==='delivered'?'revise':vendor&&state==='refund'?'denyRefund':undefined
  return <>
    {issue && <p role="alert">{issue}。如已付款，请按约定协商改期或退款。</p>}
    <DateChange {...{d,c,manager}}/>
    {!issue && manager && !c.v.tradeHold && state==='unpaid' && <button className="solid" onClick={()=>void send(c,d,{op:'pay'})}>发起模拟支付 · {yuan(d.amount!)}</button>}
    {vendor && !issue && !d.reschedule && !c.v.tradeHold && state==='paid' && <button className="solid" onClick={()=>void send(c,d,{op:'begin'})}>接单并开始服务</button>}
    {manager && state==='delivered' && <button className="solid" onClick={()=>window.confirm('确认核对交付内容并完成模拟订单？') && void send(c,d,{op:'finish'})}>确认验收</button>}
    {vendor && state==='refund' && <button className="solid" onClick={()=>void send(c,d,{op:'approveRefund'})}>同意全额退款</button>}
    {reason && <section className="sheet">
      <label>{{requestRefund:'退款原因',deliver:'交付说明',revise:'需要补做的内容',denyRefund:'退回申请的理由'}[reason]}
        <textarea rows={2} maxLength={120} placeholder="只填测试内容，家属与服务方均可见" value={note} onChange={e=>set(e.target.value)}/></label>
      <button className="light" disabled={!note.trim()} onClick={()=>void send(c,d,{op:reason,text:note})}>
        {{requestRefund:'提交退款申请',deliver:'提交交付回执',revise:'请求返工',denyRefund:'退回退款申请'}[reason]}</button>
    </section>}
    <Receipt {...{c,d,manager}}/>
    {canRefund && <button className="light" onClick={()=>{ask(!refund)}}>{refund?'不申请了':'申请全额退款'}</button>}
    {manager && ['seeking','quoted','unpaid'].includes(state) && <button className="danger" onClick={()=>{
      if(window.confirm('确认取消？所有未使用的报价邀请会失效。'))void send(c,d,{op:'cancel'})
    }}>{d.order?'取消订单':'取消询价'}</button>}
  </>
}
