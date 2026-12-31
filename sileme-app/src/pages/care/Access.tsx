import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { CopyText, Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { roles, stamp, type Pass } from '@/lib/care'
import { uuid } from '@/lib/rehearsal'
import { pilot, sectionUrl, type Connected, type CareClient } from '@/services/care'
import '@/pages/care/care.css'

export function Feedback({client:c}:{client:CareClient}){
  return <>
    {(c.lost||c.error||c.pending.length>0) && <div role="alert" className="care-alert">
      {c.error} {c.lost && '局域网断开，状态可能有变。'}
      {c.pending.length>0 && '本机已记录，待同步，提醒可能仍会发出。'}
      {c.lost && <button onClick={()=>void c.refresh()}>重新连接</button>}
    </div>}
    {c.v && <small className="mt-2">上次同步 {stamp(c.v.now)}<br/>设备身份到 {stamp(c.v.expires)}</small>}
  </>
}
export function Waiting({c,title}:{c:CareClient;title:string}){
  return <main className="world care"><Header title={title}/>
    {!pilot?<><Mark kind="demo" note="局域网联调"/><p>请和亲友连同一局域网，在运行服务的电脑上生成邀请。业务数据只用虚构资料。</p>
      <a className="entry" href={sectionUrl('care')}>在服务电脑打开亲友守护</a>
      <a className="entry" href={sectionUrl('planning')}>打开人生说明书</a>
      <a className="entry" href={sectionUrl('memorial')}>打开家庭协作</a></>:c.lost?<><p>{c.lost}</p><Feedback client={c}/></>:<p>正在连接家庭联调站…</p>}
  </main>
}

export function Passes({c,scope}:{c:Connected;scope:string}){
  const guard=scope===c.v.me
  const [url,pick]=useState(c.urls[0])
  const [code,set]=useState({id:'',token:''})
  const [level,choose]=useState<Pass['level']>(guard?'guard':'writer')
  const mine=c.v.passes.filter(t=>t.scope===scope)
  const active=mine.find(t=>t.id===code.id)
  const link=url && active?url+'/?page=care'+(guard?'':'&focus=family')+'#'+code.token:''
  return <div className="line">
    <strong>{guard?'邀请守护亲友':'邀请家庭成员'}</strong>
    <small>一人一码 · 15 分钟有效。请当面核对设备，持链接的人可接受邀请。</small>
    {!guard && <small>成员也可查看本馆的家庭任务、询价、订单和模拟流水。</small>}
    {!guard && <div className="pick mt-2">{(['writer','reader'] as const).map(k=><button key={k} aria-pressed={level===k} onClick={()=>choose(k)}>{roles[k]}</button>)}</div>}
    {c.urls.length>1 && <label>选择和手机相同的网段<select value={url} onChange={e=>pick(e.target.value)}>{c.urls.map(u=><option key={u}>{u}</option>)}</select></label>}
    {url?<button className="light" disabled={c.busy} onClick={async()=>{
      const token=uuid()
      const result=await c.run({type:'invite',scope,level,token})
      if(result)set({token,id:result.id})
    }}>生成{roles[level]}邀请</button>:<p>未找到可用网段。</p>}
    {link && active && <><QRCodeSVG className="code" size={210} value={link}/>
      <small>{roles[active.level]} · 请用另一台设备扫码，核对电脑证书指纹。</small><CopyText text={link}/></>}
    {mine.map(t=><div className="between" key={t.id}><small>{roles[t.level]} · {t.id===active?.id?'本张':'旧码'} · 到 {stamp(t.expires)}</small>
      <button onClick={()=>void c.run({type:'cancel',id:t.id})}>撤销邀请</button></div>)}
  </div>
}

export function Answer({c,token}:{c:Connected;token:string}){
  const [name,set]=useState('')
  const o=c.v.offer
  const guard=o?.level==='guard'
  async function answer(accept:boolean){
    if(!o)return
    const result=await c.run({type:'answer',accept,token,name,level:o.level})
    if(result)location.replace(sectionUrl(!accept?'home':guard?'care':'memorial')+(result.id?'&circle='+result.id:'')+(guard?'':'&focus=family'))
  }
  return <main className="world care"><Header title="收到一份邀请"/><Mark kind="demo" note="跨设备联调"/>
    <Feedback client={c}/>
    {!o?<p>邀请已使用、撤销、过期或来自本设备。</p>:<section className="sheet">
      <h2>{o.name} 邀请你{guard?'成为守护亲友':'加入'+o.subject+'的纪念馆'}</h2>
      <p>{guard?'接受后可收到演练、漏签和解除的站内提醒。请在同一局域网打开守护页查看，随时可退出。':roles[o.level]+'成员可以查看家庭资料、旧物故事、共用信件、供品、家庭任务、询价、订单和模拟流水。照片单独授权。私人信件仅作者可读。'}</p>
      <small>只填写测试称呼，接受不会共享个人档案。</small>
      <label>我的测试称呼<input maxLength={24} value={name} onChange={e=>set(e.target.value)}/></label>
      <button disabled={!name.trim()||c.busy} className="solid" onClick={()=>void answer(true)}>接受{roles[o.level]}邀请</button>
      <button className="light" onClick={()=>void answer(false)}>谢绝邀请</button>
    </section>}
  </main>
}
