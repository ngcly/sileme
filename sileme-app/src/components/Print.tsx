import { ChevronRight, type LucideIcon } from 'lucide-react'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { useNavigation, useProfile } from '@/contexts'
import type { PageType } from '@/types'

const drawings = new Set(['album', 'folder', 'lantern', 'directory', 'chairs'])
export function Illustration({name}:{name:string}) {
  return <img className="woodcut" alt="" src={'/prints/'+name+(drawings.has(name)?'.svg':'.webp')}/>
}

export function Edition(){
  const {seriousMode,griefMode,setSeriousMode,temporary,endPreview}=useProfile()
  const {setCurrentPage}=useNavigation()
  if(griefMode)return <button className="text-brand text-sm" onClick={()=>setCurrentPage('privacy')}>哀伤保护中</button>
  if(temporary)return <button className="quiet-visit" onClick={endPreview}>
    本次安静 · <span>恢复偏好</span>
  </button>
  return <div className="edition" role="group" aria-label="显示模式">
    <button aria-pressed={seriousMode} onClick={()=>setSeriousMode(true)}>正常版</button>
    <button aria-pressed={!seriousMode} onClick={()=>setSeriousMode(false)}>恶搞版</button>
  </div>
}

export function DirectoryHeading({title, children}:{title:string;children?:ReactNode}){
  const heading=useRef<HTMLHeadingElement>(null)
  useLayoutEffect(()=>{
    const previous=document.title
    document.title=title+' · 死了么'
    if(document.activeElement?.matches('.dock button:focus-visible')){
      heading.current?.focus({preventScroll:true})
    }
    return ()=>{document.title=previous}
  },[title])
  return <h1 tabIndex={-1} ref={heading}>{children??title}</h1>
}

export function Title({title,stamp,children}:{title:string;stamp?:string;children?:ReactNode}){
  return <header className="print-title"><DirectoryHeading title={title}/>{stamp&&<span className="stamp">{stamp}</span>}<div>{children}</div></header>
}

export function Section({title,page,action}:{title:string;page?:PageType;action?:string}){
  const {setCurrentPage}=useNavigation()
  return <div className="print-section"><h2>{title}</h2>
    {page&&<button onClick={()=>setCurrentPage(page)}>{action}<ChevronRight size={15}/></button>}
  </div>
}

interface EntryProps {
  art:string|LucideIcon
  title:string
  desc?:string
  tag?:string
  page?:PageType
  onOpen?:()=>void
}
export function Entry({art:Icon,title,desc,tag,page,onOpen}:EntryProps){
  const {setCurrentPage}=useNavigation()
  return <button className="print-entry" onClick={onOpen??(()=>page&&setCurrentPage(page))}>
    {typeof Icon==='string'?<Illustration name={Icon}/>:<Icon className="text-brand" size={22}/>}
    <span><strong>{title}</strong>{desc&&<small>{desc}</small>}</span>
    {tag&&<b>{tag}</b>}<ChevronRight className="end" size={15}/>
  </button>
}
