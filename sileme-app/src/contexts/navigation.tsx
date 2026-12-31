import { createContext, useCallback, useContext, useRef, useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { isProgram,type Program } from '@/mock/programs'
import { initialHallId } from '@/services/hallEntry'
import { HIDE_BOTTOM_NAV_PAGES, PAGE_REGISTRY, isTab, type PageType } from '@/routes/registry'
import type { TabType } from '@/types'

export { HIDE_BOTTOM_NAV_PAGES }
export type RoomId = 'family' | Program['id']
// Only view identifiers cross history entries. See .agents/notes/implemented/product/2026-12-31-print-continuity.md
interface Entry { leaf?:string; depth?:number; item?:string; play?:string; invite?:string; article?:string; page: PageType; tab: TabType; room?: RoomId; previous?: PageType; scroll: number; invalid?: boolean }
type Destination = Pick<Entry,'room'|'article'|'play'|'invite'|'item'> & {
  context?:'tasks'|'family'|''
  replace?:'root'|'current'
}
function root(page: PageType,tab: TabType = 'home'): Entry {
  return {page, tab:isTab(page)?page:tab, scroll:0}
}
// Retain the visit's purpose without changing account preferences. See 2026-12-30-m7-continuity.md.
function scene(page:PageType,room?:RoomId){
  const q=new URLSearchParams(location.search)
  if(q.get('focus')==='tasks'||page==='consult'||page==='advisor'||page==='orders'||page==='policy'||page==='compare'||page==='tribute'||document.querySelector('meta[name=pilot]')&&['service','service-custom','funeral-service'].includes(page))return 'tasks'
  if(q.get('focus')==='family'||q.has('hall')||room==='family'||page==='ar-sweep'||page==='family'||page==='family-lobby'||page==='memorial'||page==='family-tree'||page==='theater'||
    (page==='care'&&!!location.hash)||(page==='lan'&&q.get('kind')==='family'))return 'family'
  return ''
}

// Only non-sensitive list controls belong here. Forms and invite tokens never enter history.
export function useListField<T extends string|boolean>(name:string,fallback:T){
  const read=()=>history.state?.silemeFilters?.[name]
  const [value,set]=useState<T>(()=>typeof read()===typeof fallback?read():fallback)
  return [value,(next:T)=>{
    const state=history.state
    history.replaceState({...state,silemeFilters:{...state?.silemeFilters,[name]:next}},'')
    set(next)
  }] as const
}
function initial(): Entry {
  const query = new URLSearchParams(location.search)
  if (query.has('memorial') && !initialHallId) return {...root('home'),invalid:true}
  if (query.has('hall')) return {...root('theater','soul'),item:query.get('item')==='altar'?'altar':undefined,invalid:!initialHallId}
  const room = query.get('room')
  if (room !== null) {
    return room === 'family' || isProgram(room) ?
      {...root('vigil','soul'),room} : {...root('home'),invalid:true}
  }
  const page = query.get('page')
  if (!page) return root('home')
  if (page==='pickup-custom')return {...root(page,'soul'),play:query.get('play')??undefined,invite:query.get('invite')??undefined}
  if (page==='article') return {...root('article','home'),article:query.get('story')??undefined}
  if(page==='recycle'){
    const legacy=query.get('item')
    if(legacy==='mine'||legacy?.startsWith('task-'))return {...root('checklist'),item:legacy==='mine'?undefined:legacy.slice(5)}
  }
  if (!Object.prototype.hasOwnProperty.call(PAGE_REGISTRY,page) || page === 'vigil') return {...root('home'),invalid:true}
  const tab = ['product','cart','matching','fitting','deals'].includes(page) ? 'market' :
    ({living:'home', service:'home', memorial:'soul', planning:'profile'} as const)[PAGE_REGISTRY[page as PageType].pillar]
  return {...root(page as PageType,tab),item:query.get('item')??undefined}
}
// Discard restored entries for retired routes, just like unknown deep links.
function restoreEntry(saved?:Entry){
  return saved && Object.prototype.hasOwnProperty.call(PAGE_REGISTRY,saved.page) ? saved : initial()
}
function useStack(){
  const [entry,setEntry] = useState<Entry>(() => restoreEntry(history.state?.silemeV2))
  // Decide before changing the entry. A second popstate listener can run after the editor unmounts.
  // See 2026-12-31-print-radio.md.
  const checkExit=useRef<((target:PageType)=>boolean)>()
  const guardExit=useCallback((check:(target:PageType)=>boolean)=>{
    checkExit.current=check
    return ()=>{if(checkExit.current===check)checkExit.current=undefined}
  },[])
  useEffect(()=>{
    history.scrollRestoration = 'manual'
    const back = (event:PopStateEvent) => {
      const next:Entry=restoreEntry(event.state?.silemeV2)
      if(checkExit.current&&!checkExit.current(next.page)){
        history.forward()
        return
      }
      setEntry(next)
    }
    window.addEventListener('popstate',back)
    return ()=>window.removeEventListener('popstate',back)
  },[])
  useLayoutEffect(()=>{
    window.scrollTo(0,entry.scroll)
    if(!entry.scroll) return
    const observer = new ResizeObserver(()=>{
      if (document.documentElement.scrollHeight >= entry.scroll + innerHeight - 1) {
        window.scrollTo(0,entry.scroll)
        observer.disconnect()
      }
    })
    observer.observe(document.body)
    const timer = setTimeout(()=>observer.disconnect(),1500)
    return ()=>{ observer.disconnect(); clearTimeout(timer) }
  },[entry])
  const focus=entry.page==='coordination'&&entry.leaf==='help'?'tasks':scene(entry.page,entry.room)
  function navigate(page:PageType,options:Destination={}) {
    if(checkExit.current&&!checkExit.current(page))return
    const {replace,article,play,invite,context=focus,item}=options
    let {room}=options
    const url = new URL(location.href)
    url.hash=''
    if(context)url.searchParams.set('focus',context)
    else url.searchParams.delete('focus')
    for (const key of ['item','sample','caseId','groupId','panel','circle','session','kind','familyId','hall','page','room','memorial','story','play','invite']) url.searchParams.delete(key)
    if (page==='vigil') {
      room ??= 'family'
      url.searchParams.set('room',room)
    } else if (page!=='home') url.searchParams.set('page',page)
    if(item)url.searchParams.set('item',item)
    if(article)url.searchParams.set('story',article)
    if(play)url.searchParams.set('play',play)
    if(invite)url.searchParams.set('invite',invite)
    if (!replace && entry.article===article && entry.item===item && entry.play===play && entry.invite===invite && entry.page===page && entry.room===room && !entry.invalid) { window.scrollTo(0,0); return }
    const previous = replace==='root' ? undefined : replace==='current' ? entry.previous : entry.page
    const next = {...root(page,entry.tab),room,item,article,play,invite,previous}
    if (!replace) history.replaceState({...history.state,silemeV2:{...entry,scroll:scrollY}},'')
    history[replace?'replaceState':'pushState']({silemeV2:next},'',url)
    setEntry(next)
  }
  function showLeaf(leaf:string, replace=false){
    if(entry.leaf===leaf)return
    const state=history.state
    const depth=(entry.depth??0)+(replace?0:1)
    if(!replace)history.replaceState({...state,silemeV2:{...entry,scroll:scrollY}},'')
    const next={...entry,leaf,depth,scroll:0}
    history[replace?'replaceState':'pushState']({...state,silemeV2:next},'')
    setEntry(next)
  }
  const source=document.referrer?new URL(document.referrer):null
  const preview=source&&['127.0.0.1','localhost'].includes(source.hostname)&&['5173','5307'].includes(source.port)&&
    ['127.0.0.1','localhost'].includes(location.hostname)&&location.port==='5444'
  const internal=source && (source.origin===location.origin||preview) &&
    source.pathname===location.pathname && history.length>1 && !location.hash && !source.searchParams.has('session') &&
    ['lan','orders','compare','tribute','memorial','care','planning','theater','checkup','funeral-service'].includes(entry.page)
  return {
    leaf:entry.leaf??'',showLeaf,depth:entry.depth??0,
    closeLeaves:()=>{if(entry.depth)history.go(-entry.depth)},
    replaceItem:(item:string)=>{
      const url=new URL(location.href)
      url.searchParams.set('item',item)
      const next={...entry,item}
      history.replaceState({...history.state,silemeV2:next},'',url)
      setEntry(next)
    },
    focus, guardExit, visitTasks:()=>navigate('shop',{context:'tasks'}),
    endVisit:()=>{
      const url=new URL(location.href)
      url.searchParams.delete('focus')
      url.searchParams.delete('mode')
      history.replaceState(history.state,'',url)
      setEntry({...entry})
    },
    currentPage:entry.page, activeTab:entry.tab, article:entry.article,
    item:entry.item,
    openItem:(page:PageType,item:string)=>navigate(page,{item}),
    play:entry.play,invite:entry.invite,
    openShow:(id:string)=>navigate('pickup-custom',{play:id}),
    tryInvite:(token:string)=>navigate('pickup-custom',{invite:token}),
    room:entry.room, invalid:entry.invalid,
    replaceWithTracking:()=>navigate('tracking',{replace:'current'}),
    goBack:()=>entry.depth || entry.previous || internal ? history.back() : navigate(entry.tab===entry.page?'home':entry.tab,{replace:'root'}),
    setCurrentPage:(page:PageType)=>navigate(page),
    readArticle:(id:string)=>navigate('article',{article:id}),
    openRoom:(room:RoomId)=>navigate('vigil',{room}),
  }
}
const NavigationContext = createContext<ReturnType<typeof useStack> | null>(null)
export function NavigationProvider({children}:{children:ReactNode}) {
  return <NavigationContext.Provider value={useStack()}>{children}</NavigationContext.Provider>
}
export function useNavigation(){
  const nav=useContext(NavigationContext)
  if(!nav) throw Error('Missing navigation')
  return nav
}
