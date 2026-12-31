import { useEffect } from 'react'
import { note } from '@/services/walk'
import { useProfile } from '@/contexts'

type Props={quiet:boolean;time:string;done:boolean;playing:boolean;play:(day:string)=>void}
export default function Porters({quiet,time,done,playing,play}:Props){
  const {today}=useProfile()
  const hour=typeof time==='string'&&time?Number(time.split(':')[0]):new Date().getHours()
  const lunch=hour>=11&&hour<14
  const night=hour>=22||hour<5
  const caption=night?'你醒着就行，我俩先睡。':lunch?'白无常只带了碗。':'收工，开饭！'
  const ending=night?'night':'break'
  useEffect(()=>{
    if(!playing)return
    const stop=()=>play('')
    const t=setTimeout(stop,3900)
    document.addEventListener('visibilitychange',stop)
    return ()=>{clearTimeout(t);document.removeEventListener('visibilitychange',stop)}
  },[playing,play])
  return <>
    <div className={quiet?'landscape quiet-view':'landscape'} aria-hidden="true"/>
    {!quiet&&<div className={playing?'actors playing':'actors'} aria-hidden="true">
      {(!done||playing)&&<i className="pose carry"/>}
      {playing&&<i className="pose lower"/>}
      {done&&<i className={'pose finish '+ending}/>}
    </div>}
    {!quiet&&done&&<button className="again-shift" aria-label={(playing?'跳过签到动画 · ':'重播签到动画 · ')+caption} onClick={()=>{
      if(playing){play('');return}
      play(today);note('replay')
    }}>
      {playing?<span>{caption}</span>:<b>再看</b>}</button>}
  </>
}
