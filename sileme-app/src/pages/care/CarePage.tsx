import { useEffect, useState } from 'react'
import { Header } from '@/components/World'
import { Illustration,Entry,Section} from '@/components/Print'
import {ShieldCheck,Users,History,Phone,CalendarDays,Inbox} from 'lucide-react'
import { Mark } from '@/components/ContentMark'
import { useNavigation } from '@/contexts'
import { stamp, type Cycle, type Delivery, type Plan, type Schedule } from '@/lib/care'
import { pilot, sectionUrl, useCare, type Connected } from '@/services/care'
import { Answer, Feedback, Passes, Waiting } from '@/pages/care/Access'

function ClockForm({c,p}:{c:Connected;p?:Plan}){
  const {goBack}=useNavigation()
  const [s,set]=useState<Schedule>(p?{name:p.name,time:p.time,zone:p.zone,grace:p.grace,days:p.days}:
    {name:'',time:'21:00',zone:Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Shanghai',grace:30,days:1})
  const zones=Array.from(new Set([s.zone,'Asia/Shanghai','Asia/Tokyo','Europe/London','America/New_York','UTC',...((Intl as typeof Intl & {supportedValuesOf?:(key:string)=>string[]}).supportedValuesOf?.('timeZone')??[])]))
  return <form className="sheet" onSubmit={e=>{
    e.preventDefault()
    if(!p || window.confirm('改期将解除未结提醒并暂停计划，保存后需手动启用。'))void c.run({type:'schedule',schedule:s,version:p?.version??0}).then(result=>{if(result&&history.state?.silemeV2?.leaf==='clock')goBack()})
  }}>
    <label>我的测试称呼<input value={s.name} required placeholder="亲友能认出的虚构名字" maxLength={24} onChange={e=>set({...s,name:e.target.value})}/></label>
    <div className="pair"><label>确认周期<select value={s.days} onChange={e=>set({...s,days:+e.target.value})}>
      {[1,2,3,7].map(n=><option key={n} value={n}>{n===1?'每天':'每 '+n+' 天'}</option>)}</select></label>
      <label>确认截止<input required type="time" value={s.time} onChange={e=>set({...s,time:e.target.value})}/></label></div>
    <label>计划时区<select value={s.zone} onChange={e=>set({...s,zone:e.target.value})}>{zones.map(z=><option key={z}>{z}</option>)}</select></label>
    <label>宽限期（分钟）<input required type="number" min={1} max={360} value={s.grace||''} onChange={e=>set({...s,grace:+e.target.value})}/></label>
    {s.days>=3 && <p role="status">本次只演练第一个截止点。身份最长 72 小时，无法覆盖下一轮 {s.days} 天周期。</p>}
    <small>试点设备身份最长 72 小时，到期停止。到点先提醒自己。宽限期后依次通知已接受的亲友，等 1 分钟无人确认再联络下一位。</small>
    <button className="solid" disabled={c.busy||!s.name.trim()}>{p?'保存并暂停':'保存守护计划'}</button>
  </form>
}

function Receipt({j,c,incoming=false}:{j:Delivery;c:Connected;incoming?:boolean}){
  const {setCurrentPage}=useNavigation()
  return <article className="line">
    <strong>{j.drill?'失联演练':'计划提醒'} · {incoming?j.name:j.recipient.name}</strong>
    <small>{stamp(j.sent||j.due)} · {j.sent?'已发出':j.failed?'失败 · 已尝试 3 次':j.closed?'已取消':'待重试 · '+j.tries+' / 3'}</small>
    {!incoming && j.sent && !j.drill && (j.mistake?<small>已标记误发</small>:<button onClick={()=>void c.run({type:'mistake',id:j.id})}>标记误发</button>)}
    {j.closed?<p>{j.reason} · {stamp(j.closed)}</p>:<>
      {j.sent && <p>{j.ack?(incoming?'我已确认':'对方已确认')+' · '+stamp(j.ack):incoming?'请确认收到，并自行联系对方核实情况。':'送达状态未知，等待亲友确认'}</p>}
      {incoming && !j.ack && <button className="solid" disabled={c.busy} onClick={()=>void c.run({type:'ack',id:j.id})}>{j.drill?'确认收到演练':'确认收到提醒'}</button>}
      {j.failed && <button className="light" onClick={()=>setCurrentPage('emergency')}>查看手动联络步骤</button>}
    </>}
  </article>
}
function Current({c,x,drill=false}:{c:Connected;x:Cycle;drill?:boolean}){
  const waiting=c.pending.some(p=>p.data.cycle===x.id)
  const now=c.v.now
  return <div className="intro">
    <h2>{drill?'演练中 · ':''}{x.confirmed?'本周期已同步':now<x.due?'等待报平安':now<x.cutoff?'到点了，请确认平安':'已过宽限期'}</h2>
    <time>截止 {stamp(x.due,c.v.plan?.zone)}</time><small>宽限至 {stamp(x.cutoff,c.v.plan?.zone)} · {c.v.plan?.zone}</small>
    {x.confirmed && x.next && <small>下次截止 {stamp(x.next,c.v.plan?.zone)}</small>}
    {x.next && x.next>=c.v.expires && <small>设备身份将在下次截止前过期，试点到期后不会继续提醒。</small>}
    {!x.confirmed && <button className="solid" disabled={waiting||c.busy} onClick={()=>void c.confirm(x,drill)}>{waiting?'待同步':drill?'模拟报平安并解除':'向亲友报平安'}</button>}
    {drill && <button onClick={()=>void c.run({type:'cancelDrill',version:x.version})}>取消演练</button>}
  </div>
}
function MyPlan({c,p}:{c:Connected;p:Plan}){
  const {leaf,showLeaf}=useNavigation()
  const {version,contacts}=p
  const [fault,simulate]=useState(false)
  const ready=contacts.length>0 && contacts.every(m=>m.trained)
  const reports=c.v.outbox.filter(j=>!j.closed)
  if(leaf==='clock')return <ClockForm c={c} p={p}/>
  if(leaf==='history')return <>
    <h2>已结束的通知</h2>
    {!c.v.outbox.some(j=>j.closed)&&<p>暂无已结束的通知。</p>}
    {c.v.outbox.filter(j=>j.closed).map(j=><Receipt c={c} key={j.id} j={j}/>)}
  </>
  return <>
    {!leaf&&<section className="sheet">
      <div className="between"><strong>{p.name} · {p.paused?'未启用 / 暂停':'守护中'}</strong>
        {!p.paused && <button onClick={()=>void c.run({type:'pause',version})}>暂停并解除</button>}</div>
      <small>每 {p.days} 天 · {p.time} · {p.zone} · 宽限 {p.grace} 分钟</small>
      {p.last && <small>上次平安确认 {stamp(p.last,p.zone)}</small>}
      {p.active && <Current c={c} x={p.active}/>}
    </section>}
    {(!leaf||leaf==='drill')&&<>
    {p.drill && !p.contacts.every(m=>c.v.outbox.some(j=>j.cycle===p.drill?.id && j.recipient.id===m.id && j.ack)) && <small className="mt-3">等所有亲友确认收到，再解除本次演练。未确认的亲友需要重新演练。</small>}
    {p.drill && <Current c={c} x={p.drill} drill/>}
    {reports.length>0 && <section className="sheet"><strong>通知进度 · 站内</strong>{reports.map(j=><Receipt c={c} key={j.id} j={j}/>)}</section>}
    </>}
    {!leaf&&<>
      <Entry art={CalendarDays} title="修改时间或称呼" desc={p.time+' · '+p.zone} onOpen={()=>showLeaf('clock')}/>
      <Entry art={Users} title="守护顺序与邀请" desc={contacts.map(m=>m.name).join('、')||'待邀请'} tag={contacts.length+' / 5'} onOpen={()=>showLeaf('people')}/>
      <Entry art={ShieldCheck} title="失联演练与启用" desc={ready?'已通过演练':'所有亲友均需确认演练'} onOpen={()=>showLeaf('drill')}/>
      <Entry art={History} title="通知与回执历史" tag={String(c.v.outbox.filter(j=>j.closed).length)} onOpen={()=>showLeaf('history')}/>
    </>}
    {leaf==='people'&&<><h2>守护顺序 · {contacts.length} / 5</h2>
    <section className="sheet">
      {contacts.map((m,i)=><div className="line" key={m.id}>
        <strong>{i+1}. {m.name}</strong><small>已接受 · {m.trained?'演练已确认':'待演练'}</small>
        <div className="between">{i>0 && <button onClick={()=>void c.run({type:'contact',target:m.id,owner:p.owner,move:true})}>排到第一位</button>}
          <button onClick={()=>window.confirm('解除守护并收回双方的档案授权？') && void c.run({type:'contact',target:m.id,owner:p.owner})}>解除关系</button></div></div>)}
      <small>调整顺序、成员加入或退出都会暂停计划。</small>
      {contacts.length<5 && <Passes c={c} scope={p.owner}/>}
    </section>
    <button className="light" onClick={()=>showLeaf('drill')}>前往失联演练</button></>}
    {leaf==='drill'&&<><h2>先和亲友试一次</h2>
    <small>{p.name} · {p.paused?'未启用 / 暂停':'守护中'} · {contacts.map(m=>m.name).join('、')||'请先邀请亲友'}</small>
    {!contacts.length&&<button className="light" onClick={()=>showLeaf('people')}>前往邀请亲友</button>}
    <section className="sheet">
      <p>6 秒后提醒你，宽限 4 秒再逐位发给亲友。等他们确认收到，再模拟报平安解除。演练不会代替日常确认。</p>
      {!p.drill && <><label><input type="checkbox" checked={fault} onChange={e=>simulate(e.target.checked)}/>模拟站内渠道故障</label>
        <button className="light" disabled={!contacts.length||c.busy} onClick={()=>void c.run({type:'drill',version,fail:fault})}>开始失联演练</button></>}
      {p.paused && <button className="solid" disabled={!ready||!!p.drill||c.busy} onClick={()=>void c.run({type:'start',version}).then(result=>{if(result&&history.state?.silemeV2?.leaf==='drill')history.go(-history.state.silemeV2.depth)})}>启用局域网守护</button>}
      {!ready && <small>需要每位亲友亲自确认演练后才能启用。</small>}
    </section>
    </>}
  </>
}
export default function CarePage(){
  const {leaf,showLeaf}=useNavigation()
  const [token,setToken]=useState(location.hash.slice(1))
  useEffect(()=>{
    const changed=()=>setToken(location.hash.slice(1))
    window.addEventListener('hashchange',changed)
    return ()=>window.removeEventListener('hashchange',changed)
  },[])
  const client=useCare('guard',token)
  if(!pilot)return <LocalCare/>
  if(!client.v)return <Waiting title="亲友守护" c={client}/>
  const c={...client,v:client.v}
  if(token)return <Answer c={c} token={token}/>
  const {plan,inbox,guarding,me}=c.v
  const headings:Record<string,string>={clock:'计划时间与称呼',people:'守护顺序与邀请',drill:'失联演练与启用',history:'通知与回执历史',inbox:'我守护的人'}
  const pending=inbox.filter(j=>!j.closed&&!j.ack)
  return <main className="world care"><Header title={headings[leaf]??'亲友守护'}/><Mark kind="demo" note="仅站内提醒"/>
    {!leaf&&<p>请保持联调电脑运行。亲友需在同一局域网打开应用查看，不能依赖它救急。漏签只代表尚未确认。</p>}
    <Feedback client={c}/>
    {c.v.guardHold && <p role="alert">新计划和演练暂停。已启用的计划仍在运行，可继续报平安或暂停。</p>}
    {!leaf&&<><Entry art={Inbox} title="我守护的人" desc={guarding.map(m=>m.name).join('、')||'接收邀请后在此查看'} tag={pending.length+' 待确认'} onOpen={()=>showLeaf('inbox')}/>
      {pending.map(j=><Receipt incoming c={c} key={j.id} j={j}/>)}</>}
    {leaf==='inbox'?<><section className="sheet">
      {!inbox.length&&<p>暂无站内提醒。请在已配对设备上打开亲友发来的专属邀请。</p>}
      {inbox.map(j=><Receipt incoming c={c} key={j.id} j={j}/>)}
      {guarding.map(m=><div className="between" key={m.id}><strong>{m.name}</strong>
        <button onClick={()=>window.confirm('退出守护并撤销双方的档案授权？') && void c.run({type:'contact',owner:m.id,target:me})}>退出守护</button></div>)}
    </section></>:<>
    {!leaf&&<Section title="我的平安计划"/>}
    {plan?<MyPlan c={c} p={plan}/>:leaf==='clock'?<ClockForm c={c}/>:<Entry art={CalendarDays} title="新建守护计划" desc="保存后邀请亲友，双方完成演练，再由你启用。" onOpen={()=>showLeaf('clock')}/>}
    </>}
    {(!leaf||leaf==='inbox')&&<Support/>}
  </main>
}

function Support(){
  return <>
    <Section title="手动联络"/>
    <Entry art={Phone} title="紧急联络" desc="自行核对号码" page="emergency"/>
    <Entry art="chairs" title="亲友陪伴" desc="准备一句问候，约一次陪伴" page="life-station"/>
    <Entry art="plug" title="设备与网络" page="checkup"/>
  </>
}

function LocalCare(){
  const {leaf,showLeaf}=useNavigation()
  const titles:Record<string,string>={host:'发起守护',guest:'我守护的人',history:'通知与回执历史'}
  return <main className="world"><Header title={titles[leaf]??'亲友守护'}/>
    <div className="folio"><Illustration name="lantern"/><div><strong>尚未连接守护站</strong>
      <small>本机签到只记在自己设备上，不会提醒亲友。</small></div></div>
    {!leaf?<><Section title="守护总览"/>
      <Entry art={CalendarDays} title="我的平安计划" desc="设置时间、邀请亲友、完成演练" onOpen={()=>showLeaf('host')}/>
      <Entry art={Inbox} title="我守护的人" desc="接收邀请与确认提醒" onOpen={()=>showLeaf('guest')}/>
      <Entry art={History} title="通知与回执历史" desc="连接后查看" onOpen={()=>showLeaf('history')}/>
      <Support/></>:<p>{leaf==='host'?'在服务电脑上设置确认周期、时区和宽限期。邀请亲友，双方完成演练后再启用。':leaf==='guest'?'在同一局域网打开亲友的邀请，核对身份后接受。收到站内提醒时，请自行联络核实。':'本机没有站内回执。在原来的设备上连接守护站，查看通知进度及解除原因。'}</p>}
    <a className="solid" href={sectionUrl('care')}>在服务电脑打开亲友守护</a>
    <a className="entry" href={sectionUrl('planning')}>打开人生说明书</a>
    <a className="entry" href={sectionUrl('memorial')}>打开家庭协作</a>
  </main>
}
