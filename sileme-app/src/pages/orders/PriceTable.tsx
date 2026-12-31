import { delivery, linePrice, money, product, required, terms, total, vendors, yuan, type Deal, type Line, type Offer } from '@/lib/business'
import { stamp } from '@/lib/care'
import '@/pages/orders/prices.css'

export function cents(value:string){
  if(!value.trim())return null
  const n=/^\d{1,6}(\.\d{1,2})?$/.test(value)?Math.round(Number(value)*100):-1
  return n<=10000000?n:-1
}
const card=(o:Offer)=>o.extra?yuan(o.extra):'未提供'
export function Changes({lines,before,after}:{lines:Line[];before:Offer;after:Offer}){
  const changes=[
    ...lines.map((l,i)=>[product(l.id)?.title+'单价',money(before.prices[i]),money(after.prices[i])]),
    ['交通 / 配送',delivery(before.freight),delivery(after.freight)],
    ['自选留言卡',card(before),card(after)],
    ['服务约定',terms[before.terms],terms[after.terms]],
    ['不含自选合计',money(total({lines},before,false)),money(total({lines},after,false))],
  ].filter(([,a,b])=>a!==b)
  return <div className="price-changes" role="status">
    <b>模拟报价已更新</b>{changes.map(([label,a,b])=><p key={label}>{label} · {a} → {b}</p>)}
    {!changes.length&&<p>金额及约定未变，请核对有效期。</p>}
    <small>上次有效至 {stamp(before.until,'Asia/Shanghai')} · 旧报价不可选</small>
  </div>
}
type Column={name:string;offer:Offer;available:boolean}
export function PriceTable({lines,columns,now}:{lines:Line[];columns:Column[];now:number}){
  const figures=columns.map(({offer:o,available})=>{
    const amount=total({lines},o,false)
    const expired=!available||o.until<=now
    const expiry=expired?'已失效':Number.isFinite(o.until)?stamp(o.until,'Asia/Shanghai'):'待问清'
    return {amount,expired,expiry}
  })
  const [a,b]=figures
  const invalid=figures.some(f=>f.expired)
  const delta=invalid||a.amount===null||b.amount===null?null:a.amount-b.amount
  function row(title:string,values:string[]){
    return <tr key={title}><th scope="row">{title}</th>{values.map((v,i)=><td key={i}>{v}</td>)}</tr>
  }
  return <section className="price-table" aria-label="两份报价对比">
    <div role="status">
      <strong>{delta===null?invalid?'含失效报价，暂不比较':'费用待问清，暂不比较':delta===0?'两份含配送合计相同':columns[delta>0?1:0].name+' 较低 · 差额 '+yuan(Math.abs(delta))}</strong>
      <small>模拟比价 · 同一份需求，计入配送，不含自选。有效期按北京时间。</small>
      {figures.some(f=>f.expiry==='待问清')&&<small>有效期未填，仅比较金额，请再核实报价是否有效。</small>}
    </div>
    <table><thead><tr><th scope="col">模拟报价</th>{columns.map(c=><th key={c.name} scope="col">{c.name}</th>)}</tr></thead>
      <tbody>
        {lines.map((l,i)=>row(product(l.id)?.title+' ×'+l.qty,columns.map(c=>money(linePrice(c.offer.prices[i],l.qty)))))}
        {row('必选小计',columns.map(c=>money(required(lines,c.offer.prices))))}
        {row('配送',columns.map(c=>delivery(c.offer.freight)))}
        {row('自选留言卡',columns.map(c=>card(c.offer)))}
        {row('有效至',figures.map(f=>f.expiry))}
        {row('合计',figures.map(f=>f.expired?'已失效':money(f.amount)))}
      </tbody>
    </table>
  </section>
}
export function Comparison({d,now}:{d:Deal;now:number}){
  const columns=d.bids.flatMap(b=>b.offer?[{name:vendors[b.slot],offer:b.offer,available:b.available}]:[]).sort((a,b)=>vendors.indexOf(a.name)-vendors.indexOf(b.name))
  return columns.length===2?<PriceTable lines={d.lines} columns={columns} now={now}/>:null
}
