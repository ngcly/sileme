import { useEffect, useLayoutEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { publicActs, verdict, type Act, type Projection } from '@/lib/farewell'
import { useWardrobe } from '@/services/deals'
import { staticOnly } from '@/services/farewell'
import { type Option, slots, stageLabels } from '@/mock/farewell'
import { characters } from '@/mock/retakes'
import { Procession } from '@/pages/farewell/Procession'
import { asset } from '@/pages/farewell/assets'
import '@/pages/farewell/farewell.css'

type SceneOption=Option & {cue?:string;dressed?:boolean}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function useStill(){
  const [still,set]=useState(reduced.matches)
  useEffect(()=>{
    const change=()=>set(reduced.matches)
    reduced.addEventListener('change',change)
    return ()=>reduced.removeEventListener('change',change)
  },[])
  return staticOnly||still
}
export function Scene({act,normal=false,animate=false}:{act:SceneOption;normal?:boolean;animate?:boolean}){
  const equipped=useWardrobe(!normal&&act.id==='cab'&&act.dressed===undefined)
  const dress=act.id==='cab'&&(act.dressed??equipped)
  const art=dress?'sedan':act.art
  const still=useStill()
  const moving=animate&&!still
  const [last,remember]=useState(art)
  const [exit,cover]=useState('')
  useLayoutEffect(()=>{
    if(!moving)cover('')
    if(art===last)return
    remember(art)
    const ride=(a:string)=>['sedan','bike','cab'].includes(a)
    cover(moving&&ride(last)&&ride(art)?last:'')
  },[art,last,moving])
  return <div key={art} aria-hidden="true" className={'fare-scene '+(normal?'garden ':'')+(moving?'moving ':'')+(dress?'dressed ':'')+art}>
    <i/><b/><em/>
    {art==='sedan'?<Procession move={moving} overload={!!act.line&&act.cue==='sedan'}/>:<img className="fare-prop" src={asset(art)} alt=""/>}
    {!normal&&<img className="stand-in" src={asset('paper-actor')} alt=""/>}
    {!normal&&act.line&&<span className="fare-aside">{stageLabels[act.cue??act.id]}</span>}
    {dress&&<span className="cab-trim">八抬大轿 · 外观</span>}
    {exit&&moving&&<span className="fare-curtain" onAnimationEnd={event=>{if(event.target===event.currentTarget)cover('')}}>
      <span><i/><b/><em/>{exit==='sedan'?<Procession move={false}/>:<img src={asset(exit)} alt=""/>}</span>
    </span>}
    <strong>{act.name}</strong>
  </div>
}

function Frame({acts,index,normal=false,animate,solo=false}:{acts:SceneOption[];index:number;normal?:boolean;animate:boolean;solo?:boolean}){
  const x=acts[index]
  return <div className="fare-frame" aria-live="polite" aria-atomic="true">
    <div className="between"><b>{index+1} / {acts.length} · {slots[x.part]}</b><small>{normal?'流程预览':solo?characters[x.part]+' · 单人试演':'纸替身出演'}</small></div>
    <Scene act={x} normal={normal} animate={animate}/>
    <h2>{x.name}{x.dressed&&x.id==='cab'&&<span className="sr-only">，已换八抬大轿外观</span>}</h2>
    {x.line&&<p>{x.line}</p>}
  </div>
}
export function SharedStage({bill,host,enabled,turn}:{bill:Projection;host:boolean;enabled:boolean;turn:(i:number)=>void}){
  const acts=publicActs(bill).map(x=>({...x,dressed:!!bill.dressed}))
  const {index}=bill
  const still=useStill()
  const [skip,setSkip]=useState(false)
  return <div className="fare">
    <Frame acts={acts} index={index} animate={!skip&&!still}/>
    {!still&&<div className="between">
      <small>只影响本机画面</small>
      <button className="fare-still" aria-pressed={skip} onClick={()=>setSkip(!skip)}>{skip?'恢复动效':'跳过动效 · 看静帧'}</button>
    </div>}
    {host?acts.length>1&&<div className="pair">
      <button className="light" disabled={!enabled||index===0} onClick={()=>turn(index-1)}>上一幕</button>
      <button className="solid" disabled={!enabled} onClick={()=>turn((index+1)%acts.length)}>{index===acts.length-1?'从头再看':'下一幕'}</button>
    </div>:<small>画面跟随主持人 · 可以在下方留言</small>}
  </div>
}

export function Stage({acts,normal,back}:{acts:Act[];normal:boolean;back:()=>void}){
  const [index,set]=useState(0)
  const still=useStill()
  const [playing,play]=useState(!still&&!document.hidden)
  const [staticMode,toggle]=useState(!playing)
  const last=index===acts.length-1
  useEffect(()=>{if(still){play(false);toggle(true)}},[still])
  useEffect(()=>{
    if(!playing)return
    const timer=setTimeout(()=>{if(last)play(false);else set(i=>i+1)},5100)
    const hide=()=>{if(document.hidden){play(false);toggle(true)}}
    document.addEventListener('visibilitychange',hide)
    return ()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',hide)}
  },[index,last,playing])
  const end=last&&!playing
  return <>
    <Frame solo acts={acts} index={index} normal={normal} animate={!staticMode&&!still}/>
    <div className="fare-nav">
      <button className="light" disabled={!index} onClick={()=>{set(index-1);play(false)}}><ChevronLeft size={16}/>上一步</button>
      {!still&&<button className="solid" onClick={()=>{
        if(end)set(0)
        play(!playing);toggle(playing)
      }}>{playing?<Pause size={16}/>:<Play size={16}/>}{playing?'暂停':end?'再看一遍':'播放'}</button>}
      <button className="light" disabled={last} onClick={()=>{set(index+1);play(false)}}>下一步<ChevronRight size={16}/></button>
    </div>
    {end&&<p role="status">{verdict(acts,normal)}</p>}
    <div className="between">{staticMode||still?<small role="status">静态预览中</small>:<button onClick={()=>{play(false);toggle(true)}}>静态预览</button>}<button onClick={back}>返回方案</button></div>
    <div className="rows">{acts.map((a,i)=><button key={a.id} aria-current={index===i} onClick={()=>{play(false);set(i);window.scrollTo(0,0)}}>
      <span>{i+1} · {a.name}</span>{index===i?'正在看':'跳转'}</button>)}</div>
  </>
}
