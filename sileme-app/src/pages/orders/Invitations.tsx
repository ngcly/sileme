import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { CopyText } from '@/components/World'
import { path, send, submit, titles, type Client, type Group } from '@/services/business'
import { stamp } from '@/lib/care'
import { vendors, total, type Deal } from '@/lib/business'
import { uuid } from '@/lib/rehearsal'

export function Accept({c,token}:{c:Client;token:string}){
  const o=c.work.invite
  const [name,set]=useState('')
  if(!o)return <section className="sheet"><p>邀请已失效、已使用或本设备角色冲突。</p><a className="entry" href={path()}>查看我的办事记录</a></section>
  const vendor=o.role==='provider'
  return <section className="sheet">
    <small>受邀担任 · {titles[o.role]}</small><h2>{o.label}</h2>
    <p>{vendor?'仅接收这份模拟询价。可以分项报价、交付和处理退款。不会联系真实机构。':
      '可查看清单、家庭称呼、询价、订单与模拟流水。'+(o.role==='writer'?'可以一起核对准备事项，询价和交易由主办人负责。':'只能阅读。')}</p>
    {!vendor && <label>家庭测试称呼<input value={name} onChange={e=>set(e.target.value)} maxLength={18}/></label>}
    <button className="solid" disabled={!vendor&&!name.trim()} onClick={async()=>{
      const r=await submit(c,{op:'join',role:o.role,token,name})
      if(r)location.replace(vendor?path('',r.id):path(r.id,'','tasks'))
    }}>接受{titles[o.role]}邀请</button>
    <a className="entry" href={path()}>暂不加入</a>
  </section>
}
export function Issue({c,g,d}:{c:Client;g:Group;d?:Deal}){
  const [url,pick]=useState(c.urls[0])
  const [code,set]=useState({id:'',token:''})
  const passes=c.work.passes.filter(t=>t.target===(d?.id??g.id))
  const active=passes.find(x=>x.id===code.id)
  const link=active && url?url+'/?page=orders#'+code.token:''
  async function issue(slot:number){
    const token=uuid()
    const result=d?await send(c,d,{op:'inviteVendor',slot,token}):await submit(c,{op:'share',target:g.id,role:slot?'reader':'writer',token})
    if(result)set({id:result.id,token})
  }
  return <section className="sheet">
    <strong>{!d?'邀请家人一起办':d.selected===undefined?'请另一台设备扮演服务方':'重新绑定服务方设备'}</strong>
    <p>{d?.selected!==undefined?'只给同一服务方的新设备。接受后可查看订单、历史交付与模拟流水。':d?'把不同邀请给不同设备。服务方只看到本次需求和自己的报价，家属设备不能兼任。':'家人可协助准备、查看本清单的订单和模拟流水。只有你能发起本单询价和确认交付。'}</p>
    {c.urls.length>1 && <label>邀请网段<select value={url} onChange={e=>pick(e.target.value)}>{c.urls.map(x=><option key={x}>{x}</option>)}</select></label>}
    {!url?<p>没有可用的局域网地址。</p>:d?vendors.map((name,i)=>{
      const b=d.bids.find(x=>x.slot===i)
      if(d.selected!==undefined && (d.selected!==i||b?.available))return null
      return <div key={name} className="line">
        {b && d.selected===undefined?<div className="between"><strong>{name} · {b.available?b.declined?'已婉拒':b.offer?b.offer.until<=c.v.now?'报价已失效':total(d,b.offer,false)===null?'待补价':'已报价':'已加入':'身份过期'}</strong>
          <button onClick={()=>window.confirm('移除这家服务方并撤销报价？') && void send(c,d,{op:'removeVendor',slot:i})}>移除</button></div>:
          <button className="light" onClick={()=>void issue(i)}>{passes.some(t=>t.slot===i)?'重新发码 · ':'邀请'}{name}</button>}
      </div>
    }):<div className="pair"><button className="light" onClick={()=>void issue(0)}>邀请协作家属</button>
      <button className="light" onClick={()=>void issue(1)}>邀请只读家属</button></div>}
    {active && link && <><QRCodeSVG className="code" value={link} size={218}/><strong>{active.slot===undefined?titles[active.role]:vendors[active.slot]}</strong>
      <small>只发给对应的测试人 · 15 分钟内有效 · 先核对站点证书</small><CopyText text={link}/></>}
    {passes.map(t=><div className="between" key={t.id}><small>{t.slot===undefined?titles[t.role]:vendors[t.slot]} · 到 {stamp(t.expires)}</small>
      <button onClick={()=>void submit(c,{op:'retract',id:t.id})}>撤销邀请</button></div>)}
  </section>
}
