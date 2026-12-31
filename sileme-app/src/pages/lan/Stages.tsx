import { useCallback, useState, useEffect, useRef } from 'react'
import type { View } from '@/lib/pilot'
import { type Action, phaseText, styles } from '@/lib/rehearsal'
import { booked, reserve, remember } from '@/services/tickets'
import { dateKey } from '@/services/local'
import { chorus,starProp } from '@/lib/comedy'
import Poster from '@/pages/points/Poster'
import BallotBox from '@/pages/vigil/BallotBox'
import { Clue,clueFor } from '@/pages/vigil/Clue'
import { Encore } from '@/pages/lan/Encore'
import { Evidence, PropIcon,useFoley } from '@/pages/vigil/Evidence'
import { format, programs,nextProgram } from '@/mock/programs'
import { phase, labels, verdict } from '@/services/rooms'
import { type Send } from '@/services/pilot'
import { Program, Reviews } from '@/pages/pickup/Program'
import { Review, Act } from '@/pages/pickup/Act'
import { CurtainCall, Finale } from '@/pages/pickup/Finale'
import { CopyText } from '@/components/World'

export function Rehearsal({v,send,connected}:{v:View;send:Send;connected:boolean}){
  const s=v.show!, me=v.people.find(p=>p.id===v.me)!,host=v.owner===v.me
  const dispatch=useCallback((action:Action)=>{
    void send({op:'perform',action,revision:s.revision}).then(ok=>{
      if(ok && ['review','start','rise','end','next','raise','return'].includes(action.type))scrollTo(0,0)
    })
  },[s.revision,send])
  const props={s,who:host?-1:me.slot,send:dispatch}
  const stage=s.phase==='playing'||s.phase==='paused'
  return <>
    <div className="between"><b>第 {s.edition} 版 / {styles[s.style][0]}</b><span className="seal">{phaseText[s.phase]}</span></div>
    <p>{s.note||styles[s.style][1]}</p>
    <small>生前彩排 · 虚构 / {s.bans.join('、')||'无禁区'} / 虚拟预算 {s.budget} 枚</small>
    <fieldset disabled={!connected||v.serverTime<v.start||!host && (me.muted||!v.interactive)}>
      {stage?<Act {...props} key={s.cue} network frozen={!connected}/>:<>
        {s.phase==='done' && <CurtainCall s={s} host={false} ends={v.ends}/>}
        <Program {...props}/>
        {host && s.phase==='plan' && <button className="solid red" onClick={()=>dispatch({type:'review'})}>锁定节目单，本人审片</button>}
        {host && s.phase==='review' && <Review {...props}/>}
        <Reviews {...props}/>
        {host && s.phase==='done' && <Finale s={s} onReplay={()=>void send({op:'replay'})}/>}
      </>}
    </fieldset>
  </>
}
export function Virtual({v,send}:{v:View;send:Send}){
  const p=programs.find(x=>x.id===v.kind)!
  const host=v.me===v.owner, at=phase(v.elapsed), play=v.state==='running'
  const [still,freeze]=useState(false)
  const [hide,set]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [open,toggle]=useState(false)
  const [text,edit]=useState('')
  const [saving,lock]=useState(false)
  const [problem,fail]=useState('')
  const archived=useRef('')
  const [cooldown,cool]=useState<number[]>([])
  const delay=(index:number)=>cool(prev=>Object.assign([...prev],{[index]:performance.now()+format.cooldown}))
  useEffect(()=>{
    if(!cooldown.some(Boolean))return
    const timer=setTimeout(()=>cool(prev=>prev.map(end=>end<=performance.now()?0:end)),Math.max(1,Math.min(...cooldown.filter(Boolean))-performance.now()))
    return ()=>clearTimeout(timer)
  },[cooldown])
  const next=nextProgram(p.id)
  const [reserved,book]=useState(()=>booked(next.id))
  const canAct=play&&v.interactive&&!v.people.find(x=>x.id===v.me)?.muted
  const [sound,enable]=useState(false)
  const foley=useFoley()
  const [effect,announce]=useState('')
  useEffect(()=>{
    if(!v.type.startsWith('gesture-'))return
    announce(p.effects[Number(v.type.slice(8))])
    const t=setTimeout(()=>announce(''),1600)
    return ()=>{clearTimeout(t);announce('')}
  },[v.eventId,v.type,p])
  const totals=Object.fromEntries(v.ballots.flatMap((n,i)=>Array.from({length:n},()=>i)).map((x,i)=>[i,x]))
  const [title,line]=verdict(p,totals)
  const message=[...v.messages].reverse().find(m=>!m.pending&&!m.rejected&&!m.petition)
  const best=v.messages.find(m=>m.id===v.encore?.featured)
  useEffect(()=>{
    if(at<3||archived.current===v.roundId)return
    if(remember({id:p.id,round:v.roundId,title,line,choice:v.choice,outcome:p.results.findIndex(x=>x===title),
      marks:p.id==='trial'?v.counts:undefined,prop:starProp(p.id,v.encore?.props??[]),joined:v.encore?.parts.length===3?chorus(p.id,v.encore.parts):undefined,
      day:dateKey(new Date(v.encore?.settledAt??v.serverTime-(v.elapsed-format.stages[3])*1000)),count:v.individual,network:true}))archived.current=v.roundId
    else fail('本机判词保存失败')
  },[v,at,p,title,line])
  const interactions=v.counts.reduce((n,x)=>n+x,0)
  return <>
    <div className="screen play-stage" data-still={!play||still}>
      <img src={p.art} alt=""/>
      <span className="flag">虚拟现场 / {v.state==='waiting'?'候场':labels[at]} · {v.elapsed}s</span>
      <Evidence time={v.elapsed} p={p} counts={v.counts} verdict={at>=3?title:undefined}/>
      {at<3 && !hide&&!still && message && v.floating && <div className="caption">{message.text}</div>}
    </div>
    <h2>{at===2?p.prompt:at>=3?title:p.intro}</h2>
    {at===2&&<small>每人一票。平票再审，无票休庭。</small>}
    {problem&&<p role="alert">{problem}</p>}
    {v.state==='waiting' && (host?<button className="solid red" disabled={v.serverTime<v.start} onClick={()=>void send({op:'begin'})}>开演</button>:<p>等待主持人开演</p>)}
    <div className="cue-line">
      <small>{!play?v.state==='waiting'?'等待开演':'已暂停':at<2?(format.stages[2]-v.elapsed)+' 秒后投票':at===2?(format.stages[3]-v.elapsed)+' 秒后宣判':'本轮已判'}</small>
      <button aria-pressed={sound} onClick={()=>enable(!sound)}>{sound?'关闭道具音效':'开启道具音效'}</button>
      <button aria-pressed={still} onClick={()=>freeze(!still)}>{still?'恢复动效':'看静帧'}</button>
      {v.floating && <button disabled={still} onClick={()=>set(!hide)}>{hide||still?'显示飘屏':'隐藏飘屏'}</button>}
    </div>
    {v.state!=='waiting' && at<2 && <>
      <p className="prop-response" role="status" aria-atomic="true">
        {effect||(interactions>=format.threshold?p.bonus:'全场还差 '+(format.threshold-interactions)+' 次互动解锁彩蛋。')}
      </p>
      <div className="reactions">{p.actions.map((a,index)=><button className="light" disabled={!canAct||!!cooldown[index]} key={a} onClick={()=>{if(index===3)toggle(!open);else{delay(index);if(sound)foley(index);void send({op:'gesture',index})}}}><PropIcon p={p} i={index}/>{a} · {cooldown[index]?'冷却中':v.counts[index]}</button>)}</div>
      {open&&<form className="chat" onSubmit={async e=>{
        e.preventDefault()
        if(saving||!text.trim())return
        lock(true)
        delay(3)
        if(sound)foley(3)
        const ok=await send({op:'gesture',index:3,text})
        if(ok){edit('');toggle(false)}
        lock(false)
      }}>
        <input aria-label={p.actions[3]} placeholder="仅写虚构内容，审核后公开" maxLength={60} value={text} onChange={e=>edit(e.target.value)}/>
        <button disabled={!canAct||!text.trim()||saving}>提交</button>
      </form>}
      <small>投稿经主持人审核后可点赞，最高赞由司仪选读。每人一票，点赞不加票。</small>
    </>}
    {at<2&&<Encore {...{v,at,send,canAct}} id={p.id}/>}
    <Clue id={p.id} settled={at>=3}/>
    {at>=2&&<BallotBox finished={at>=3} seconds={format.stages[3]-v.elapsed} selected={v.choice} enabled={canAct&&at===2}>
      {p.options.map((a,index)=><button className="light" aria-pressed={v.choice===index} key={a} disabled={!canAct||at!==2}
      onClick={()=>void send({op:'ballot',index})}>{a} · {v.ballots[index]} 票 {v.choice===index?'已投':at===2&&v.choice===undefined&&clueFor(p.id)?.intention===index?'周五意向，点此确认':''}</button>)}
    </BallotBox>}
    {at>=3&&<>
      <p className="receipt">司仪 · {line}</p>
      {best?<p className="paper">司仪选读 · {best.text}（{best.likes} 赞）</p>:<p>司仪补白 · 本场没有公开投稿，书记员画了个圈。</p>}
      <p>我的贡献 · 互动 {v.individual} 次 · {p.options[v.choice??-1]??'未投票'}</p>
    </>}
    {at>=2&&<Encore {...{v,at,send,canAct}} id={p.id}/>}
    {at>=3&&<Poster round={v.roundId}/>}
    {at>=4&&<button className="light" onClick={()=>{
      if(reserve(next.id,!reserved)){book(!reserved);fail('')}else fail('预约未保存')
    }}>{reserved?'取消本机预约':'预约下一场 · '+next.title} · 单人场，保留 7 天</button>}
    {at>=4 && <CopyText text={'【虚构娱乐】'+p.title+' · '+title+'。'+line}/>}
    {host && at===5 && <button className="solid" onClick={()=>void send({op:'restart'})}>另开一轮</button>}
  </>
}
