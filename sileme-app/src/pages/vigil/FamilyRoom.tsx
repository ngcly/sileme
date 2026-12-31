import { useState } from 'react'
import { useNavigation,useSoul } from '@/contexts'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
export default function FamilyRoom(){
  const {memorials,selectedMemorialId}=useSoul()
  const {goBack}=useNavigation()
  const name=memorials.find(m=>m.id===selectedMemorialId)?.name
  const [step,set]=useState(0)
  const [allow,toggle]=useState(true)
  const [cut,interrupt]=useState(false)
  const [messages,add]=useState<string[]>([])
  const [text,edit]=useState('')
  const send=(msg:string)=>{
    if(step===1 && msg.trim()) add(list=>[msg.trim(),...list].slice(0,30))
    edit('')
  }
  return <main className="world family-room"><Header title="家庭追思会"/>
    <Mark kind="demo" note="静态画面 · 无音视频"/>
    <img src="/world/summer.jpg" alt="阳光落进熟悉的客厅"/>
    <h2>{name} · {['等候家人','一起怀念','追思会已结束'][step]}</h2>
    {step===0 && <p>尚未开场。以下为主持人视角演示，没有启用摄像头或麦克风。</p>}
    {step===1 && <>
      <button className="light" onClick={()=>interrupt(!cut)}>{cut?'模拟断流 · 恢复静态候场':'模拟画面中断'}</button>
      {cut && <p role="status">画面中断，保留静态纪念图。留言仍然可用。</p>}
      <div className="props">{['致意','献花','点烛','鞠躬'].map(label=><button onClick={()=>send(label)} key={label}>{label}</button>)}</div>
      <button onClick={()=>toggle(!allow)}>主持人 · {allow?'关闭':'开启'}留言</button>
      {allow && <form className="chat" onSubmit={e=>{e.preventDefault();send(text)}}>
        <input maxLength={80} value={text} placeholder="留一句想说的话" onChange={e=>edit(e.target.value)}/><button>留言</button></form>}
    </>}
    <div aria-live="polite">{messages.map((msg,i)=><p key={i}>我 · {msg}</p>)}</div>
    <button className="light" onClick={()=>step===2?goBack():set(step+1)}>{['模拟开场','结束追思','离开房间'][step]}</button>
    <small>留言只在本次停留期间可见，离开后清空。</small>
  </main>
}
