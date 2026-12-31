import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useNavigation, useProfile } from '@/contexts'
import { lineup, airKey, remember, startAt, type Headline } from '@/services/radio'
import { note } from '@/services/walk'
import { dateKey } from '@/services/local'

export default function Receiver({held}:{held:boolean}){
  const {today,seriousMode,showNews,showRadio,setShowRadio}=useProfile()
  const fun=showNews&&!seriousMode&&!held
  const [revision,tick]=useState(0)
  const [undoable,setUndoable]=useState(false)
  useEffect(()=>{
    if(!undoable)return
    const timer=window.setTimeout(()=>setUndoable(false),8000)
    return ()=>window.clearTimeout(timer)
  },[undoable])
  useEffect(()=>{
    const sync=(e:StorageEvent)=>{if(!e.key||e.key.startsWith('sileme:radio:'))tick(x=>x+1)}
    window.addEventListener('storage',sync)
    return ()=>window.removeEventListener('storage',sync)
  },[])
  if(!showRadio)return undoable?<div className="wire closed">
    <span role="status">首页广播已关闭</span>
    <button aria-label="撤销关闭首页广播" onClick={()=>{setShowRadio(true);setUndoable(false)}}>撤销</button>
  </div>:null
  return <Program key={today+String(fun)+revision} {...{today,fun,held}} onClose={()=>{
    setShowRadio(false)
    setUndoable(true)
  }}/>
}

function Program({today,fun,held,onClose}:{today:string;fun:boolean;held:boolean;onClose:()=>void}){
  const items=useMemo(()=>lineup(today,fun),[today,fun])
  return items.length?<div className="wire">
    <Ticker {...{items,today,held}}/>
    <button className="wire-close" aria-label="关闭首页广播" onClick={onClose}><X size={17}/></button>
  </div>:null
}

const categories={fiction:'虚构广播',policy:'政策速递',notice:'日常通知'}

// 2026-12-31-print-radio.md — the broadcast repeats even on short screens and with one story.
function Ticker({items,today,held}:{items:Headline[];today:string;held:boolean}){
  const {openItem}=useNavigation()
  const [start]=useState(()=>startAt(today,items))
  const [turn,next]=useState(0)
  const {id,kind,title}=items[(start+turn)%items.length]
  const key=airKey(today,id)
  const pressed=useRef('')
  const line=useRef<HTMLSpanElement>(null)
  useEffect(()=>{if(!held)remember(today,id)},[today,id,held])

  useLayoutEffect(()=>{
    const span=line.current!
    const slot=span.parentElement!
    const reduce=matchMedia('(prefers-reduced-motion: reduce)')
    let animation:Animation|undefined
    let timer:number|undefined
    const advance=()=>next(n=>n+1)
    const clear=()=>{
      window.clearTimeout(timer)
      if(animation){
        animation.onfinish=null
        animation.cancel()
        animation=undefined
      }
    }
    const run=()=>{
      const progress=animation?.effect?.getComputedTiming().progress??0
      clear()
      if(reduce.matches){
        if(items.length>1)timer=window.setTimeout(advance,8000)
        return
      }
      const from=turn===0?Math.max(20,(slot.clientWidth-span.scrollWidth)/2):slot.clientWidth
      const to=-span.scrollWidth
      const duration=Math.max(7500,(from-to)/.038)
      animation=span.animate([
        {transform:'translateX('+from+'px)'},
        {transform:'translateX('+to+'px)'},
      ],{duration,fill:'forwards'})
      animation.currentTime=duration*progress
      animation.onfinish=advance
    }
    const resize=new ResizeObserver(run)
    resize.observe(slot)
    resize.observe(span)
    reduce.addEventListener('change',run)
    run()
    return ()=>{clear();resize.disconnect();reduce.removeEventListener('change',run)}
  },[turn,items.length])

  return <button className="tune" onPointerDown={()=>{pressed.current=key}} onPointerCancel={()=>{pressed.current=''}} onClick={e=>{
      const locked=e.detail&&pressed.current?pressed.current:key
      pressed.current=''
      const selected=items.find(s=>airKey(dateKey(),s.id)===locked)
      if(!selected)return
      if(selected.kind==='fiction')note('radio')
      openItem(selected.kind==='fiction'?'broadcast':'bulletin',locked)
    }}>
      <span className={'wire-tag wire-'+kind}>{categories[kind]}</span>
      <span className="wire-slot"><span ref={line}>{title}</span></span>
    </button>
}
