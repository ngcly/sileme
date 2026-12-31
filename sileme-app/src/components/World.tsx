import { useState, type ReactNode } from 'react'
import { Home, ChevronLeft, ChevronRight, Copy, type LucideIcon } from 'lucide-react'
import { useNavigation } from '@/contexts'
import { Mark, type Kind } from '@/components/ContentMark'
import type { PageType } from '@/types'

export function Header({title,back=true,children,backLabel}:{backLabel?:string;title:string;back?:boolean;children?:ReactNode}) {
  const {goBack,setCurrentPage}=useNavigation()
  return <header className="mast">
    {back && <button aria-label={backLabel??'返回'} onClick={goBack}><ChevronLeft/>{backLabel}</button>}
    <h1>{title}</h1>{children??(back&&<button aria-label="回到首页" onClick={()=>setCurrentPage('home')}><Home size={19}/></button>)}
  </header>
}

export function LinkRow({icon:Icon,page,title,desc,kind}:{icon:LucideIcon;page:PageType;title:string;desc?:string;kind?:Kind}){
  const {setCurrentPage}=useNavigation()
  return <button onClick={()=>setCurrentPage(page)}><Icon size={21}/><span><strong>{title}</strong>
    {desc && <small>{desc}</small>}</span>{kind && <Mark kind={kind}/>}<ChevronRight size={17}/></button>
}

export function CopyText({text,preview=true}:{text:string;preview?:boolean}) {
  const [message,set]=useState('')
  return <div className="copy">{preview&&<p>{text}</p>}<button className="light" onClick={async()=>{
    try { await navigator.clipboard.writeText(text); set('已复制') }
    catch { set('请长按上方文字复制') }
  }}><Copy size={16}/>{message || '复制文字'}</button></div>
}
