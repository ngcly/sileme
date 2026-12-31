import SaveLetter, { type Excerpt } from '@/pages/lan/SaveLetter'
import { useState } from 'react'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { states, type Kind, type View } from '@/lib/pilot'
import { link, useConnection } from '@/services/pilot'
import { format } from '@/mock/programs'
import { Rehearsal, Virtual } from '@/pages/lan/Stages'
import { Interaction } from '@/pages/lan/Interaction'
import FamilyLive from '@/pages/lan/FamilyLive'
import { Production } from '@/pages/farewell/Production'
import Invites from '@/pages/lan/Invites'

export default function Session({kind,id,token,quiet}:{kind:Kind;id:string;token:string;quiet:boolean}){
  const {view:v,info,error,send,connected,ended,retry}=useConnection(id,kind,token,quiet)
  const [ask,confirm]=useState(false)
  const [item,keep]=useState<Excerpt>()
  const [recap,remember]=useState<View>()
  const family=kind==='family'
  const leave=()=>location.replace(link(kind)+(quiet&&!family?'&mode=serious':''))
  if(ended)return <><Header title="场次不可用"/>
    <p role="status">场次已结束、邀请失效或设备已离场。请向主持人确认。</p>
    {recap&&<><Mark kind="fiction" note="无真实服务"/><Production v={recap} send={send} enabled ended/></>}
    {item && <SaveLetter item={item}/>}
    <button className="light" onClick={leave}>返回候场页</button></>
  if(!v||!info)return <><Header title="正在核对邀请"/><p>{error||'正在连接局域网…'}</p><button className="light" onClick={retry}>重试</button></>
  const host=v.me===v.owner
  const me=v.people.find(p=>p.id===v.me)!
  return <>
    <Header title={v.title}><strong>{connected?states[v.state]:'恢复中'}</strong></Header>
    <div className={'between rule'+(v.bill?' fare-warning':'')}>
      <Mark kind={family?'demo':'fiction'} note={family?'家庭资料':v.bill?'无真实服务':'受邀场'}/>
      <small>{me.alias} · {v.count} 人在线</small>
    </div>
    {v.start>v.serverTime && <p className="tip">{new Date(v.start).toLocaleString('zh-CN')} 开场</p>}
    {v.offlineSince && <p className="tip">主持人离线，正在恢复。持续离线 60 秒后结束。</p>}
    {(!connected||error) && <div className="warn" role="alert">
      {error||'互动已断开，操作未确认，正在重连。'}{!connected&&<> 画面中的记录可能过期，恢复后请核对结果。
        <button className="light" onClick={retry}>立即重连</button></>}</div>}
    {v.handoff===v.me && <button className="solid" disabled={!connected} onClick={()=>void send({op:'take'})}>接任本场主持，重新自检</button>}
    <div className={family||(!v.show&&!v.bill)?'broadcast':''}><section>
      {v.bill?<Production v={v} send={send} enabled={connected}/>:family?<FamilyLive v={v} send={send} connected={connected}/>:v.show?<Rehearsal v={v} send={send} connected={connected}/> :v.scriptVersion!==format.version?<p role="alert">本场剧本已下架，请重新进入广场。</p>:<fieldset disabled={!connected}><Virtual key={v.roundId} v={v} send={send}/></fieldset>}
      {host && !v.bill && !v.show && v.state!=='waiting' && (family||v.elapsed<180) && <button disabled={!connected} className="light" onClick={()=>void send({op:v.state==='paused'?'resume':'pause'})}>{v.state==='paused'?'恢复现场':'暂停现场'}</button>}
    </section>
    <aside><fieldset disabled={!connected}>
      {host && !v.crew?.done && <Invites v={v} send={send} urls={info.urls}/>}
      <Interaction v={v} send={send} item={item} keep={keep}/>
      <button className="light" onClick={leave}>{host?'暂离并返回控制台':'暂离，保留资格'}</button>
      <button className="stop w-full" onClick={()=>confirm(!ask)}>{host?'结束并关闭全场':'退出并放弃资格'}</button>
      {ask && <button className="solid red" onClick={()=>void send({op:host?'finish':'leave'}).then(ok=>{
        if(ok&&host&&v.crew&&v.bill)remember({...v,crew:{...v.crew,done:true}})
      })}>{host?'确认结束，所有邀请失效':'确认退出'}</button>}
      {host && (v.show||v.bill) && <button className="w-full" onClick={()=>{if(window.confirm('删除本局并收回所有邀请？'))void send({op:'erase'})}}>删除本场</button>}
    </fieldset></aside></div>
  </>
}
