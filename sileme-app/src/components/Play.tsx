import { type ReactNode } from 'react'
import {useNavigation} from '@/contexts'
import { Header } from '@/components/World'
import '@/pages/pickup/comedy.css'

export function Play({title, children}:{title:string;children:ReactNode}){
  return <main className="world comedy"><Header title={title}/>{children}</main>
}
export function Ticket({art='curtain',issue,title,children}:{art?:'posting'|'curtain';issue:string;title:string;children:ReactNode}){
  const {currentPage}=useNavigation()
  const script=currentPage==='life-script'
  return <article className="stub ink-ticket">
    <img className={script?'book':'ticket-cover'} src={script?'/prints/book.webp':'/world/'+art+'.jpg'} alt=""/>
    <div className="bill"><small>{issue}</small><h2>{title}</h2>{children}</div>
  </article>
}
