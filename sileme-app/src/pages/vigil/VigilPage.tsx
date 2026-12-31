import { note } from '@/services/walk'
import BallotBox from '@/pages/vigil/BallotBox'
import { LanLink } from '@/components/LanLink'
import { Clue,clueFor } from '@/pages/vigil/Clue'
import { Evidence, PropIcon, useFoley } from '@/pages/vigil/Evidence'
import { starProp } from '@/lib/comedy'
import Poster from '@/pages/points/Poster'
import { dateKey } from '@/services/local'
import { booked,remember } from '@/services/tickets'
import { participate } from '@/services/playRepository'
import { useEffect, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { useNavigation,useProfile } from '@/contexts'
import { CopyText, Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { format, programs, nextProgram, type Program } from '@/mock/programs'
import { join, phase, labels, seconds, dispatch, verdict, stages } from '@/services/rooms'
import { issueIndex, receipt, shift, titleFor } from '@/services/dispatches'
import FamilyRoom from '@/pages/vigil/FamilyRoom'

export default function VigilPage(): React.JSX.Element {
  const {room}=useNavigation()
  if(room==='family') return <FamilyRoom/>
  const program=programs.find(p=>p.id===room)
  return program?<Stage key={program.id} p={program}/>:<p>场次不存在</p>
}
function Stage({p}:{p:Program}){
  const {openRoom,goBack,setCurrentPage}=useNavigation()
  const {today}=useProfile()
  const [s,update]=useState(()=>join(p.id))
  const [now,tick]=useState(Date.now)
  const [error,fail]=useState('')
  const [disconnected,disconnect]=useState(false)
  const [effect,setEffect]=useState(-1)
  const [input,edit]=useState('')
  const [petition,write]=useState(false)
  const [still,freeze]=useState(false)
  const [sound,mute]=useState(false)
  const [fly,toggle]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [share,preview]=useState(false)
  const [alias,wear]=useState(false)
  const [broken,hide]=useState(false)
  const time=seconds(s,now)
  const at=phase(time)
  const total=s.counts.reduce((a,b)=>a+b,0)
  const weekend=p.id==='weekend'
  const paused=s.paused!==undefined
  const foley=useFoley()
  const [result,line]=verdict(p,s.votes)
  const heading=[p.intro,'免费动作累计 '+format.threshold+' 次，解锁隐藏桥段。',p.prompt,result,result,result][at]
  const fri=clueFor(p.id,today)?.intention
  const thursday=shift(today,3-issueIndex(today))
  const badge=titleFor(thursday,receipt(thursday)?.choice??-1)
  const next=nextProgram(p.id)
  useEffect(()=>{
    if(at>=3&&!remember({id:p.id,round:s.round,title:result,line,marks:p.id==='trial'?s.counts:undefined,prop:starProp(p.id,s.counts),outcome:p.results.findIndex(x=>x===result),day:s.report??dateKey(new Date(s.start+stages[3]*1000)),
      choice:s.votes.me,count:total,network:false}))fail('未能保存本轮判词，关闭后可能丢失')
  },[at,p,s,result,line,total])
  useEffect(()=>{
    if(at===5)return
    const refresh=()=>{if(!document.hidden)tick(Date.now())}
    let timer=0
    function resume(){
      clearInterval(timer)
      if(!document.hidden){refresh();timer=window.setInterval(refresh,500)}
    }
    resume()
    document.addEventListener('visibilitychange',resume)
    return ()=>{clearInterval(timer);document.removeEventListener('visibilitychange',resume)}
  },[at])
  useEffect(()=>{
    const next=s.cooldown.filter(t=>t>now).sort((a,b)=>a-b)[0]
    if(!next) return
    const timer=setTimeout(()=>tick(Date.now()),Math.max(0,next-Date.now()))
    return ()=>clearTimeout(timer)
  },[s.cooldown,now])
  function send(event:Parameters<typeof dispatch>[1]){
    if (disconnected) { fail('本次未确认，恢复后请重试');return }
    const {next,error}=dispatch(event.kind==='book'?{...s,booked:booked(nextProgram(p.id).id)}:s,event)
    fail(error)
    tick(Date.now())
    update(next)
    if(next===s)return
    if(event.kind==='vote' && !error)void participate('stage',s.round).catch(()=>fail('虚拟功德未保存'))
    if(event.kind==='prop') {
      note('prop')
      setEffect(event.index)
      if(sound)foley(event.index)
    } else setEffect(-1)
    if(event.kind==='chat'||event.kind==='prop' && event.index===3||event.kind==='restart') edit('')
    if(event.kind!=='pause') write(false)
    preview(false)
  }
  const reason=petition && at<=1
  const action=(i:number)=>i===3?write(!petition):send({kind:'prop',index:i})
  return <main className={'world stage '+p.id} data-still={paused||disconnected||still}>
    <Header title={p.title}><button aria-label={sound?'静音':'开启音效'} onClick={()=>mute(!sound)}>{sound?<Volume2/>:<VolumeX/>}</button></Header>
    <div className="between"><Mark kind="fiction" note={p.genre}/><small>单人模拟 · {paused?'暂停':labels[at]} {Math.floor(time/60)}:{String(time%60).padStart(2,'0')}</small></div>
    {disconnected && <button className="light" onClick={()=>{disconnect(false);fail('');update(join(p.id));tick(Date.now())}}>模拟断线 · 重新连接</button>}
    <div className="scene">
      {!broken?<img src={p.art} alt={p.title+' · 虚构戏台'} onError={()=>hide(true)}/>:<strong>布景暂缺 · 文字场</strong>}
      <Evidence time={time} p={p} counts={s.counts} verdict={at>=3?result:undefined}/>
      {at<3 && !still && fly && s.messages.slice(-2).map((m,i)=><span className="fly" key={m+i}>{m}</span>)}
    </div>
    <progress aria-label="本场进度" value={time} max={180}/>
    <div className="host" aria-live="polite"><strong>司仪 {heading}</strong>
      {at>=3 && <p>{line}</p>}
      {at===3&&s.petition&&<p>司仪选读 · {s.petition}</p>}
      {at<=1 && total>0 && <p>{total>=format.threshold?p.bonus:'进度 '+total+' / 5'} {effect>=0 && p.effects[effect]}</p>}
      {at===0&&total===0&&<small>试试「{p.actions[0]}」 · 全场 {format.threshold} 次解锁隐藏证据</small>}
      {at===2 && <small>每人一票，可改选。平票择日再审，无票休庭。</small>}
      {error && <p role="alert">{error}</p>}
    </div>
    {at<=1 && <>
      <div className="props">{p.actions.map((text,i)=>{
        const cooling=now<s.cooldown[i]
        return <button disabled={disconnected||paused||now<s.cooldown[i]} key={text} onClick={()=>action(i)}><PropIcon p={p} i={i}/>{text}<small>{cooling?'冷却中':s.counts[i]+' 次'}</small></button>
      })}</div>
      <small>{90-time} 秒后投票 · 四种动作免费，间隔约 1 秒</small>
    </>}
    <Clue id={p.id} settled={at>=3}/>
    {at===2 && <BallotBox seconds={stages[3]-time} enabled={!paused&&!disconnected} selected={s.votes.me}><div className="votes">{p.options.map((text,i)=>
      <button key={text} disabled={paused||disconnected} className="light" aria-pressed={s.votes.me===i} onClick={()=>send({kind:'vote',index:i})}>
      {text}{s.votes.me===i?' · 已投 1 票':s.votes.me===undefined && fri===i?' · 周五意向，点此确认':''}</button>)}</div></BallotBox>}
    {at>=3&&<Poster key={s.round} round={s.round}/>}
    {at===3 && <button className="light" disabled={disconnected||paused} onClick={()=>send({kind:'like'})}>{s.liked?'已赞':'点赞'} · {s.petition || line}</button>}
    {at<4 ? <>
      <form className="chat" onSubmit={e=>{e.preventDefault();send(reason?{kind:'prop',index:3,text:input}:{kind:'chat',text:input})}}>
        <input aria-label={reason?p.actions[3]:'弹幕'} maxLength={60} placeholder={reason?weekend?'写下没做完的事':'写一句理由':'发弹幕 · 仅自己可见'} value={input} onChange={e=>edit(e.target.value)}/>
        <button disabled={disconnected||paused||!input.trim()}>{reason?'提交':'发送'}</button>
        <button type="button" disabled={still} onClick={()=>toggle(!fly)}>飘屏{!still&&fly?'开':'关'}</button>
      </form>
      {s.petition && <p>{p.actions[3]} · {s.petition}</p>}
      <div className="log">{[...s.messages].reverse().map((m,i)=><p key={i}>{alias && badge?badge:'我'} · {m}</p>)}</div>
    </>:<>
      <p>我的贡献 · 互动 {total} 次 {p.options[s.votes.me]||'未投票'}</p>
      <button className="solid" onClick={()=>preview(!share)}>分享判词预览</button>
      {share && <CopyText text={'【虚构娱乐】'+p.title+' '+result+'。'+line}/>}
      <button className="light" onClick={()=>send({kind:'book'})}>{booked(next.id)?'已预约 · 本浏览器保留 7 天，点击取消':'预约下一场 · '+next.title}</button>
      <div className="pair"><button onClick={()=>openRoom(next.id)}>去下一场</button><button onClick={()=>send({kind:'restart'})}>再来一轮</button><button onClick={goBack}>离场</button></div>
    </>}
    {at<5&&<div className="between"><small>单人联调工具 · 只影响本场模拟</small>
      <button aria-pressed={still} onClick={()=>freeze(!still)}>{still?'恢复动效':'看静帧'}</button>
    </div>}
    {at<5 && <div className="pair controls"><button onClick={()=>send({kind:'pause'})}>{paused?'继续':'暂停'}</button>
      <button onClick={()=>send({kind:'advance'})}>快进至{labels[at+1]} · {stages[at+1]}s</button></div>}
    {(at===1||at===2) && <small>前情提要 · {p.intro}</small>}
    {!disconnected && at<4 && <button className="text-sm text-gray-500" onClick={()=>disconnect(true)}>模拟断线</button>}
    {badge && <button onClick={()=>wear(!alias)}>{alias?'卸下':'佩戴'}称号 · {badge}</button>}
    {at>=3&&<button className="light" onClick={()=>setCurrentPage('points')}>查看判词收藏</button>}
    <LanLink kind={p.id} title="另开好友场 · 一起接梗"/>
    <small>局域网同场，单人进度和留言不会带入。</small>
    {s.previous.length>0 && <details><summary>往期判词</summary>{s.previous.map((v,i)=><p key={i}>{v}</p>)}</details>}
  </main>
}
