import { useEffect, useState } from 'react'
import { Radio } from 'lucide-react'
import { desk, lanHref, link } from '@/services/pilot'
import { pilot } from '@/services/care'
import { states, type Kind, type Summary } from '@/lib/pilot'

export function LanLink({kind,title,family,circle}:{kind:Kind;title:string;family?:string;circle?:string}){
  return <a className="flex items-center justify-center text-brand border border-brand/30 rounded-xl p-3 my-3 gap-2 font-semibold"
    href={lanHref(kind,family,circle)}><Radio size={18}/>{title}</a>
}

export function NetworkNews({quiet}:{quiet:boolean}){
  const [items,show]=useState<Summary[]>([])
  useEffect(()=>{
    if(!pilot)return
    let active=true
    const sync=()=>void desk(quiet).then(d=>{if(active)show(d.rooms)}).catch(()=>{if(active)show([])})
    sync()
    const timer=setInterval(sync,5000)
    return ()=>{active=false;clearInterval(timer)}
  },[quiet])
  const visible=items.filter(r=>!quiet||r.kind==='family')
  if(!visible.length)return null
  return <><h2>已加入的局域网场次</h2><div className="rows">
    {visible.map(item=><button key={item.id} onClick={()=>location.assign(link(item.kind,item.id))}>
      <span>{item.kind==='family'?'家庭追思 · 示例':'虚构娱乐'} · {item.title}<small>{states[item.state]} · 最晚保留到 {new Date(item.ends).toLocaleString('zh-CN')}</small></span>进入</button>)}
  </div></>
}
