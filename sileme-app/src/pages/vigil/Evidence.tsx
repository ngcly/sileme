import { useEffect, useRef } from 'react'
import { Wallet, CupSoda, AlarmClockOff, Coffee, Egg, Footprints, ScrollText, Zap, Hourglass, PiggyBank, Bike, Key, Coins, Search, Wind, Scissors, Unplug, Files, ZoomIn, Flame, Sparkles, Utensils, Bell, Ruler, CircleDot } from 'lucide-react'
import { format,type Program } from '@/mock/programs'
import { clues } from '@/lib/comedy'
import { Court } from '@/pages/vigil/Court'
import '@/pages/vigil/props.css'

const icons={
  trial:[Zap,Footprints,Egg],weekend:[AlarmClockOff,Hourglass,Coffee],salary:[Wallet,PiggyBank,Bike],
  payday:[Key,Coins,CupSoda],hair:[Search,Wind,Scissors],brief:[Unplug,Files,ZoomIn],
  plan:[Flame,Sparkles,Utensils],bonus:[Bell,Ruler,CircleDot],
}
export function PropIcon({p,i}:{p:Program;i:number}){
  const Icon=icons[p.id][i]??ScrollText
  return <Icon size={22} aria-hidden/>
}

// Short percussive effects only. Nothing is captured, streamed or played on entry.
export function useFoley(){
  const ref=useRef<AudioContext>()
  useEffect(()=>()=>{void ref.current?.close();ref.current=undefined},[])
  return (i:number)=>{
    if(!window.AudioContext)return
    try{
      const audio=ref.current??=new AudioContext()
      if(audio.state==='suspended')void audio.resume().catch(()=>{})
      const duration=[.13,.19,.28,.22][i]
      const source=audio.createBufferSource()
      const buffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*duration),audio.sampleRate)
      const data=buffer.getChannelData(0)
      let low=0
      for(let n=0;n<data.length;n++){
        const x=n/data.length
        const noise=Math.random()*2-1
        low+=([.45,.035,.13,.7][i])*(noise-low)
        data[n]=low*(i===3?.19*Math.abs(Math.sin(x*12)):.75)*(1-x)**(i===0?6:2)
      }
      source.buffer=buffer;source.connect(audio.destination);source.start()
    }catch{return}
  }
}
export function Evidence({p,counts,verdict,time=0}:{time?:number;p:Program;counts:number[];verdict?:string}){
  const total=counts.reduce((sum,x)=>sum+x,0)
  const index=p.results.findIndex(t=>t===verdict)
  if(p.id==='trial')return <Court counts={counts} title={verdict} ending={index} age={time-format.stages[3]}/>
  if(!total&&!verdict)return null
  return <div className="prop-table" aria-label="现场变化">
    <div className="props-cast">{counts.map((n,i)=>n>0&&<span key={i+'-'+n}>
      <PropIcon p={p} i={i}/>{p.id==='salary'&&i===1?'摇出 '+n+' 颗纽扣':(clues[p.id][i]??'投稿')+' × '+n}
    </span>)}</div>
    {total>=format.threshold&&<b className="extra-seal">加戏</b>}
    {verdict&&<strong className="outcome" data-index={index}>{verdict}</strong>}
  </div>
}
