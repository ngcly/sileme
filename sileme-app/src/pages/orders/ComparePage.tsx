import { useEffect, useState } from 'react'
import { Mark } from '@/components/ContentMark'
import { Header, CopyText } from '@/components/World'
import { useNavigation } from '@/contexts'
import { catalog, product } from '@/lib/business'
import { cents, PriceTable } from '@/pages/orders/PriceTable'
import { selectedService } from '@/services/guide'

const blank=()=>({price:'',freight:'',card:'',date:''})
type Sheet=ReturnType<typeof blank>
export default function ComparePage(){
  const {setCurrentPage}=useNavigation()
  const [id,change]=useState<string>(()=>selectedService()||'bouquet')
  const [qty,pick]=useState(1)
  const [quotes,set]=useState(()=>[blank(),blank()])
  const [now,tick]=useState(Date.now)
  useEffect(()=>{
    const timer=setInterval(()=>tick(Date.now()),5000)
    return ()=>clearInterval(timer)
  },[])
  const names=['甲方','乙方']
  const columns=quotes.map(({price,freight,card,date},i)=>({
    name:names[i],available:true,
    offer:{prices:[cents(price)],freight:cents(freight),extra:cents(card)??0,terms:0,at:0,
      until:date?Date.parse(date+':00+08:00'):Infinity},
  }))
  const invalid=columns.some(({offer:o})=>(o.prices[0]??1)<=0||(o.freight??0)<0||o.extra<0||Number.isNaN(o.until))
  const title=product(id)!.title
  const missing=columns.flatMap(({name,offer:o})=>[
    o.prices[0]===null&&name+'的'+title+'单价是多少？',
    o.freight===null&&name+'是否包送？如另收费，请列出金额。',
    o.until===Infinity?name+'的报价有效到什么时候？':o.until<=now&&name+'的报价已过期，请重新确认价格。',
  ].filter(Boolean))
  function update(i:number,entry:Partial<Sheet>){set(quotes.map((q,n)=>n===i?{...q,...entry}:q))}
  const used=quotes.some(q=>Object.values(q).some(Boolean))
  const discard=()=>!used||window.confirm('替换已填价格和有效期？')
  return <main className="world compare-form"><Header title="自己核对两份报价"/>
    <Mark kind="practical" note="本页试算 · 不提交"/>
    <p>按相同数量比较两家报价。金额单位为元，留空待问清。只用模拟数字，离开即清除。</p>
    <div className="pair">
      <label>服务项目<select value={id} onChange={e=>{if(discard()){change(e.target.value);set([blank(),blank()])}}}>{catalog.map(p=><option value={p.id} key={p.id}>{p.title}</option>)}</select></label>
      <label>数量<select value={qty} onChange={e=>pick(Number(e.target.value))}>{Array.from({length:20},(_,i)=><option key={i} value={i+1}>{i+1} {product(id)?.unit}</option>)}</select></label>
    </div>
    <div className="pair"><button className="light" onClick={()=>{
      if(discard()){change('bouquet');pick(1);set([{...blank(),price:'120',freight:'30'},{...blank(),price:'145',freight:'0'}])}
    }}>填入花束示例</button><button className="light" disabled={!used} onClick={()=>{if(discard())set([blank(),blank()])}}>清空报价</button></div>
    <div className="pair">{quotes.map((q,i)=><div key={i}>
      <strong>{names[i]}</strong>
      {(['price','freight','card'] as const).map((field,n)=>{
        const label=['必选单价','配送 / 交通','自选留言卡'][n]
        return <label key={field}>{label}<input aria-label={names[i]+label} inputMode="decimal" placeholder={n===2?'没有可不填':n===1?'包送填 0':'待问清'} value={q[field]} onChange={e=>update(i,{[field]:e.target.value})}/></label>
      })}
    </div>)}</div>
    <details><summary>填写报价有效期（北京时间）</summary>
      {quotes.map((q,i)=><label key={i}>{names[i]}有效至<input type="datetime-local" value={q.date} onChange={e=>update(i,{date:e.target.value})}/></label>)}
    </details>
    {invalid?<p role="alert">请核对单价、费用和时间。单价大于零，金额不超过十万元，最多两位小数。</p>:<>
      <PriceTable lines={[{id,qty}]} columns={columns} now={now}/>
      {!!missing.length&&<details><summary>还要问清的事 · {missing.length} 项</summary><CopyText text={'【实用工具 · 核对问法】\n'+missing.join('\n')}/></details>}
    </>}
    <button className="light" onClick={()=>setCurrentPage('tribute')}>写追思通知或讣告</button>
  </main>
}
