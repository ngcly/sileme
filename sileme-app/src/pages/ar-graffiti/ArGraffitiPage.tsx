import { useState } from 'react'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'

const spots=['窗前','花架','树下']
export default function ArGraffitiPage(){
  const [at,move]=useState(0)
  const [note,edit]=useState('')
  const [labels,show]=useState<string[]>(['','',''])
  return <main className="world"><Header title="留一张小纸条"/>
    <Mark kind="fiction" note="虚拟庭院"/>
    <p>选一处贴上纸条。只呈现在这张图里，离开即清空，不读取相机或位置。</p>
    <section className="relative overflow-hidden rounded-2xl h-80">
      <img className="object-cover h-full w-full" src="/world/summer.jpg" alt="夏日小院"/>
      {spots.map((spot,i)=><button key={i} className="absolute rounded-xl bg-white px-3 py-2 text-sm max-w-[60%] break-all"
        style={{top:(10+i*29)+'%',left:i===1?'34%':'8%'}} aria-pressed={at===i} onClick={()=>{move(i);edit(labels[i])}}>
        {spot} · {labels[i]||'贴纸条'}</button>)}
    </section>
    <label className="block mt-4">放在{spots[at]}<input className="w-full" value={note} maxLength={16} placeholder="例如，明年再来摘枇杷" onChange={e=>edit(e.target.value)}/></label>
    <button className="solid" disabled={!note.trim()} onClick={()=>show(labels.map((s,i)=>i===at?note.trim():s))}>贴在{spots[at]}</button>
    {labels[at] && <button className="light" onClick={()=>{show(labels.map((s,i)=>i===at?'':s));edit('')}}>取下纸条</button>}
  </main>
}
