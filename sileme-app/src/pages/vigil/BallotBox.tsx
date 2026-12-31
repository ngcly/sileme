import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Vote } from 'lucide-react'

export default function BallotBox({finished,seconds,selected,enabled,children}:{finished?:boolean;seconds:number;selected?:number;enabled:boolean;children:ReactNode}){
  const box=useRef<HTMLDivElement>(null)
  const [away,toggle]=useState(false)
  useEffect(()=>{
    const target=box.current
    if(!target||finished)return
    const update=()=>{
      const rect=target.getBoundingClientRect()
      const port=window.visualViewport
      const top=port?.offsetTop??0
      toggle(rect.top>top+(port?.height??innerHeight)-96||rect.bottom<top+60)
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    window.visualViewport?.addEventListener('resize',update)
    return ()=>{
      window.removeEventListener('scroll',update)
      window.removeEventListener('resize',update)
      window.visualViewport?.removeEventListener('resize',update)
    }
  },[finished])
  const needVote=selected===undefined&&enabled
  if(finished)return <div className="ballot-box">{children}</div>
  return <div className="ballot-box" ref={box}>
    <p role="status">{!enabled?'暂不可投票':needVote?'开票了，选一项决定结局。':'已记票，截止前可改选。'}</p>
    {children}
    {needVote&&away&&<button className="ballot-link" onClick={()=>{
      box.current?.scrollIntoView({block:'center'})
      box.current?.querySelector<HTMLButtonElement>('button.light')?.focus({preventScroll:true})
    }}><Vote size={19}/>回到投票区 · 剩 {seconds} 秒</button>}
  </div>
}
