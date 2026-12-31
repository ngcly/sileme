import { useCallback, useEffect, useState } from 'react'
import { Play } from '@/components/Play'
import { useNavigation } from '@/contexts'
import { cast, guestIndex, phaseText, styles, type Action, type Show } from '@/lib/rehearsal'
import { usePlay } from '@/services/playRepository'
import { lookup, removeShow, updateShow } from '@/services/rehearsals'
import { Invitations, Program, Reviews } from '@/pages/pickup/Program'
import { Act, Review } from '@/pages/pickup/Act'
import { CurtainCall, Finale } from '@/pages/pickup/Finale'
import Lobby from '@/pages/pickup/Lobby'

function Room({s,ticket,now}:{s:Show;ticket:string|null;now:number}){
  const {setCurrentPage,goBack}=useNavigation()
  const [error,fail]=useState('')
  const [confirm,ask]=useState(false)
  const host=ticket===null
  const who=host?-1:guestIndex(s,ticket,now)
  const live=s.phase==='playing'||s.phase==='paused'
  const send=useCallback((a:Action)=>{
    fail('')
    void updateShow(s,ticket,a).then(()=>{
      if(['review','return','raise','start','rise','end','next'].includes(a.type))window.scrollTo(0,0)
    }).catch(e=>{fail(e.message);window.scrollTo(0,0)})
  },[s,ticket])
  const props={s,who,send}
  return <>
    {error && <p role="alert" className="warn">{error}</p>}
    <div className="between"><strong>{s.nickname} · 第 {s.edition} 版</strong><span className="seal">{phaseText[s.phase]}</span></div>
    <p className="byline">生前彩排 · 虚构 / {host?'本人视角':'模拟好友 · '+cast[who]}</p>
    {!host && <button className="light" onClick={goBack}>退出好友视角</button>}
    {live?<Act {...props} key={s.cue}/>:<>
      <small>{styles[s.style][0]} / 预算 {s.budget} 枚 / {s.bans.join('、')||'无禁区'}</small>
      {s.cameo && <p>客串 · {s.cameo}</p>}
      {s.phase==='done'?<CurtainCall s={s} host={host}/>:<p>{s.note||styles[s.style][1]}</p>}
      {host && s.phase==='plan' && <Invitations {...props} expired={now>=s.expires}/>}
      <Program {...props}/>
      {host && s.phase==='review' && <Review {...props}/>}
      {host && s.phase==='plan' && <button className="solid red" onClick={()=>send({type:'review'})}>锁定节目单，本人审片</button>}
      {!host && s.phase==='review' && <p className="receipt">节目单已锁定，等本人拍板。</p>}
      <Reviews {...props}/>
      {host && s.phase==='done' && <Finale s={s}/>}
    </>}
    {host && <>
      {s.phase!=='plan' && <Invitations {...props} expired={now>=s.expires}/>}
      <div className="between mt-4"><button onClick={()=>setCurrentPage('pickup-custom')}>回彩排大厅</button>
        <button onClick={()=>ask(!confirm)}>删除本场</button></div>
      {confirm && <div className="sheet">删除节目单、评语并作废邀请？已存私人草稿与功德流水保留。
        <div className="pair"><button onClick={()=>ask(false)}>取消</button>
          <button className="solid red" onClick={()=>void removeShow(s.id,ticket).then(()=>setCurrentPage('pickup-custom')).catch(e=>fail(e.message))}>确认删除</button></div>
      </div>}
    </>}
  </>
}

export default function PickupCustomPage(){
  const {play,invite}=useNavigation()
  const book=usePlay()
  const [now,tick]=useState(Date.now)
  const time=Math.max(now,Date.now())
  const s=lookup(book,play,invite,time)
  useEffect(()=>{
    if(!s||s.expires<=Date.now())return
    const t=setTimeout(()=>tick(Date.now()),s.expires-Date.now()+10)
    return ()=>clearTimeout(t)
  },[s])
  return <Play title={invite!==undefined?'受邀彩排':'好友彩排'}>
    {play===undefined && invite===undefined?<Lobby/>:s?
      <Room key={s.id+invite} s={s} ticket={invite??null} now={time}/>:
      <div className="sheet" role="status">找不到这场彩排。链接仅限同一浏览器，邀请可能已过期、撤销或删除。</div>}
  </Play>
}
