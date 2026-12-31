import { selectedService } from '@/services/guide'
import { usePageField } from '@/services/care'
import type { CareView } from '@/lib/care'
import { stamp } from '@/lib/care'
import { windowError, catalog, districts, localDay, periods } from '@/lib/business'
import { path, submit, type Client, type Group } from '@/services/business'

export default function RequestForm({c,g,custom=false}:{c:Client;g?:Group;custom?:boolean}){
  const id=g?.id??''
  const expires=g?.expires??c.v.expires
  const key='new/'+id
  const canWrite=(v:CareView)=>!!v.work&&(!id||v.work.teams.some(t=>t.id===id&&t.owner===v.me))
  const suggested=!id&&!custom?selectedService():''
  const [form,update]=usePageField(c,key,{
    qty:(suggested?{[suggested]:1}:{}) as Record<string,number>,date:localDay(Math.min(c.v.now+86400000,expires-1)),district:districts[0],period:periods[0],review:false,
  },canWrite)
  const {qty,date,district,period,review}=form
  const set=(qty:Record<string,number>)=>update({...form,qty})
  const choose=(date:string)=>update({...form,date})
  const when=(period:string)=>update({...form,period})
  const where=(district:string)=>update({...form,district})
  const show=(review:boolean)=>update({...form,review})
  const lines=catalog.filter(x=>qty[x.id]).map(x=>({id:x.id,qty:qty[x.id]}))
  const error=windowError({date,period},c.v.now,expires)
  const valid=!error
  return <section className="sheet">
    <h2>{review?'核对询价内容':custom?'自选服务组合':'需要哪些服务？'}</h2>
    <small>北京 · 可多选 · 数量 1 至 20。仅本页暂存，离开清除。{g?'提交后本清单成员能看见询价和订单。':'由你负责，家人看不到这份询价。'}确认后可邀请模拟服务方报价。无需上传证件或真实地址。</small>
    {suggested&&!review&&<small>已带入上次核对的项目名称，可取消勾选。提问内容不会发给对方。</small>}
    {catalog.map(p=>{
      const n=qty[p.id]||0
      if(review && !n)return null
      return <div key={p.id} className="line">
        <div className="between">
          {review?<b>{p.title}</b>:<label><input type="checkbox" checked={!!n} onChange={()=>set({...qty,[p.id]:n?0:1})}/>{p.title}</label>}
          {!!n && (review?<span>{n} {p.unit}</span>:<div className="stepper"><button aria-label={'减少'+p.title} disabled={n<2} onClick={()=>set({...qty,[p.id]:n-1})}>−</button>
            {n} {p.unit}<button aria-label={'增加'+p.title} disabled={n===20} onClick={()=>set({...qty,[p.id]:n+1})}>＋</button></div>)}
        </div>
        <small>{p.detail}</small>
      </div>
    })}
    {error&&<p role="alert">{error}</p>}
    {!review?<><label>服务区域<select value={district} onChange={e=>where(e.target.value)}>{districts.map(x=><option key={x}>{x}</option>)}</select></label>
      <label>希望日期（北京时间）<input type="date" min={localDay(c.v.now)} max={localDay(expires)} value={date} onChange={e=>choose(e.target.value)}/></label>
      <small>上午截至 12 点，下午截至 18 点，全天截至次日零点。主办人身份到 {stamp(expires,'Asia/Shanghai')}，届时清除订单。</small>
      <div className="pick">{periods.map(x=><button key={x} disabled={!!windowError({date,period:x},c.v.now,expires)} aria-pressed={period===x} onClick={()=>when(x)}>{x}</button>)}</div>
      <button className="light" disabled={!!windowError({date:localDay(c.v.now),period:'全天'},c.v.now,expires)}
        onClick={()=>update({...form,date:localDay(c.v.now),period:'全天'})}>今天演练 · 全天剩余时段</button>
      <button className="solid" disabled={c.v.tradeHold||!lines.length||!valid} onClick={()=>show(true)}>核对询价单</button>
    </>:<><p>北京 · {district} · {date} {period}</p><small>询价无需付款。不会生成真实预约。</small>
      <button className="solid" disabled={c.v.tradeHold||!valid} onClick={async()=>{
        const r=await submit(c,{op:'request',group:id,request:{lines,date,district,period}})
        if(r){c.drafts.delete(key);location.assign(path(id,r.id))}
      }}>建立模拟询价单</button>
      <button className="light" onClick={()=>show(false)}>返回修改</button></>}
  </section>
}
