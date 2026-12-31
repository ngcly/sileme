import { useState } from 'react'
import { alternatives, arrange, dub, publicActs, sum, type Projection } from '@/lib/farewell'
import type { View } from '@/lib/pilot'
import { characters } from '@/mock/retakes'
import { finalDraft } from '@/services/farewell'
import type { Send } from '@/services/pilot'
import { asset } from '@/pages/farewell/assets'
import { SharedStage } from '@/pages/farewell/Stage'
import { Compare } from '@/pages/farewell/Editor'
import { CopyText } from '@/components/World'
import { warning } from '@/pages/farewell/print'

function pitch(bill:Projection,cue:string){
  const x=publicActs({template:bill.template,cues:[cue]})[0]
  return dub(cue)?'改词 · '+x.line:'换成'+x.name
}

export function Production({v,send,enabled,ended=false}:{v:View;send:Send;enabled:boolean;ended?:boolean}){
  const b=v.bill!,c=v.crew
  const acts=publicActs(b)
  const [busy,lock]=useState(false)
  const me=v.people.find(p=>p.id===v.me)!
  const host=v.me===v.owner
  const mine=c?.seats.indexOf(v.me)??-1
  const ready=!me.muted&&v.interactive
  const available=acts.map((a,i)=>alternatives(b,i).length?i:-1).filter(i=>i>=0)
  const offer=c?.offers.find(o=>o.actor===v.me)
  const act:Send=async command=>{lock(true);try{return await send(command)}finally{lock(false)}}
  const privateCopy=host&&c?finalDraft(v.id,b,c.changed):undefined
  const [status,say]=useState('')
  const [replay,turn]=useState<number>()
  const local=privateCopy&&arrange(privateCopy.next,false)
  if(ended&&replay!==undefined)return <>
    <SharedStage bill={{...b,index:replay}} host enabled turn={turn}/>
    <button className="light" onClick={()=>turn(undefined)}>返回定稿</button>
  </>
  if(c?.done)return <fieldset className="fare" disabled={!enabled||busy}>
    <h2>第 {c.edition} 版已谢幕</h2>
    <small>只收录本人采纳的改动 · {c.changed.length} 幕有改动</small>
    {acts.map((a,i)=><div className="fare-public" key={i}><img src={asset(b.dressed&&a.id==='cab'?'sedan':a.art)} alt=""/><span><b>{i+1} · {a.name}</b>{a.line&&<p>{a.line}</p>}</span></div>)}
    {host&&<>
      {privateCopy&&local?<section className="sheet">
        <small>仅主持人本机 · 含未公开项目</small>
        <strong>最终账单 {sum(local)} 枚纸币</strong>
        <Compare d={privateCopy.next} other={privateCopy.base} normal={false}/>
        <button className="solid" onClick={()=>{
          if(confirm('将采纳的改动存入本机方案并替换本页草稿？原方案可恢复。'))say(privateCopy.save()?'已保存，可从「给我彩排」查看或独自重演。':'未能保存，请检查浏览器存储。')
        }}>保存这一版到我的方案</button>
        <small role="status">{status}</small>
      </section>:<small>请用开场时的标签页保存完整方案。本页可复制公开节目。</small>}
      <details><summary>留一份公开节目</summary><CopyText text={[warning,...acts.map(a=>a.name+' '+a.line)].join('\n')}/></details>
      {ended?<button className="light" onClick={()=>turn(0)}>本机重演定稿</button>:<>
        <button className="light" onClick={()=>{say('');void act({op:'again'})}}>原班人马再演一遍</button>
        <small>保存后可在下方结束并关闭全场。</small>
      </>}
    </>}
  </fieldset>
  return <>
    <SharedStage bill={b} host={host} enabled={enabled&&!busy} turn={index=>void act({op:'turn',index})}/>
    {c&&<fieldset disabled={!enabled||busy} className="retakes">
      {host?<div>
        {c.offers.map(o=><div key={o.id} className="retake-note">
          <small>{characters[acts[o.index].part]} · {v.people.find(m=>m.id===o.actor)?.alias}</small>
          <b>{pitch(b,o.cue)}</b>
          {o.state==='pending'?<div className="pair">
            <button className="light" onClick={()=>void act({op:'ruleLine',target:o.id,yes:false})}>驳回</button>
            <button className="solid" onClick={()=>void act({op:'ruleLine',target:o.id,yes:true})}>采纳并演这幕</button>
          </div>:<small>{o.state==='approved'?'已采纳':'已驳回'}</small>}
        </div>)}
        {!!c.changed.length&&local&&<small>完整账单 · 仅你可见 {sum(local)} 枚纸币</small>}
        <div className="between"><small>第 {c.edition} 版 · {c.seats.filter(Boolean).length} 位朋友接戏</small>
          <button onClick={()=>{if(!c.offers.some(o=>o.state==='pending')||confirm('还有未处理的提议，谢幕后不再采纳。确认谢幕？'))void act({op:'curtain'})}}>谢幕定稿</button>
        </div>
      </div>:!ready?<small>暂时只能围观。</small>:mine>=0?<div className="retake-note">
        <div className="between"><b>{characters[acts[mine].part]} · {acts[mine].name}</b><button onClick={()=>void act({op:'seat',index:-1})}>退回围观</button></div>
        {offer&&<p role="status">{offer.state==='pending'?'等本人拍板':offer.state==='approved'?'本人已采纳':'本人已驳回'} · {pitch(b,offer.cue)}</p>}
        {offer?.state!=='pending'&&alternatives(b,mine).map(cue=><button className="light" key={cue} onClick={()=>void act({op:'offerLine',index:mine,cue})}>提议{pitch(b,cue)}</button>)}
      </div>:available.length>0&&<>
        <small>正在围观 · 自愿接一角，仅限纸替身演出。</small>
        <div className="opt">{available.map(i=><button key={i} disabled={!!c.seats[i]} onClick={()=>void act({op:'seat',index:i})}>
          {c.seats[i]?'已有人 · ':'接演 · '}{characters[acts[i].part]}</button>)}</div>
      </>}
    </fieldset>}
  </>
}
