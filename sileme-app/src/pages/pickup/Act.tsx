import { useEffect, useState } from 'react'
import { type Production } from '@/pages/pickup/Program'
import { usePlay, earned } from '@/services/playRepository'
import { jobs, propAt, statusOf, cues, tricks } from '@/lib/rehearsal'

export function Review({send}:Production){
  return <div className="mt-4">
    <b>本人拍板</b>
    <div className="pair"><button className="light" onClick={()=>send({type:'return'})}>我不同意</button>
      <button className="light" onClick={()=>send({type:'raise'})}>加钱重办 +100</button></div>
    <div className="pair"><button className="solid red" onClick={()=>send({type:'rise'})}>揭棺而起</button>
      <button className="solid" onClick={()=>send({type:'start'})}>就这样吧</button></div>
    <small>揭棺而起会让本人逐幕吐槽。就这样吧，安静看完。加钱只增加虚拟预算。</small>
  </div>
}
export function Act({s,who,send,network,frozen}:Production & {network?:boolean;frozen?:boolean}){
  const i=s.cue, item=propAt(s,i), host=who===-1, paused=s.phase==='paused'
  const book=usePlay()
  const [left,tick]=useState(15)
  const cut=s.slots[i].cut
  const finale=!s.slots.some((x,j)=>j>i && !x.cut)
  useEffect(()=>{
    if(paused||!host||frozen)return
    if(!left){tick(15);send({type:'next'});return}
    const timer=setTimeout(()=>tick(left-1),1000)
    return ()=>clearTimeout(timer)
  },[left,paused,host,send,frozen])
  return <>
    <img className="still" src="/prints/ride-1.webp" alt="纸替身彩排"/>
    <section className={"perform mood"+s.style} aria-live="polite">
      <div className="strip">{jobs.map((j,n)=><i key={j} className={n<=i?'on':''}/>)}</div>
      <small>第 {i+1} 幕 / {jobs[i]} · {statusOf(s,i)} {paused?' · 已暂停':''}</small>
      <h2>{item.label}</h2>
      {!cut && <small className="mt-2">{cues[s.style][i]}</small>}
      <p>{cut?'本人一把拉上了幕布。这一幕，连纸币都不给。':item.desc}</p>
      {s.heckle && !cut && <blockquote>本人揭棺而起<br/>{item.retort||'我都躺好了，你们给我整了个「'+item.label+'」？'}</blockquote>}
      {s.cameo && !cut && <blockquote>特邀嘉宾 · {s.cameo}</blockquote>}
      {!cut && s.trick?.cue===i && <blockquote>{tricks[s.trick.id].line}</blockquote>}
    </section>
    {host?<><div className="pair"><button className="light" onClick={()=>send({type:paused?'resume':'pause'})}>{paused?'继续演出':'暂停'}</button>
      <button className="light" disabled={cut} onClick={()=>send({type:'cut',index:i})}>否决这项</button></div>
      <button className="solid red" disabled={paused} onClick={()=>send({type:'next'})}>{finale?'谢幕结算':'下一幕'} · {left}s</button>
      {!s.trick && !cut && <div className="between"><small>加戏 · 每场限一次</small>
        <div className="opt">{tricks.map((t,id)=>(network?!t.key:earned(book,t.key)) && <button key={id} onClick={()=>send({type:'trick',id})}>{t.label}</button>)}</div></div>}
      <button className="w-full" onClick={()=>send({type:'end'})}>提前结束，按已演节目结算</button>
    </>:<p>请等本人推进演出。</p>}
  </>
}
