import { useCallback, useEffect, useRef, useState } from 'react'
import { uuid } from '@/lib/rehearsal'
import { pilot } from '@/services/care'
import { desk, post, command } from '@/services/pilot'
import type { DealAction, DealsView } from '@/lib/deals'

export function useWardrobe(enabled:boolean){
  const [wear,set]=useState(false)
  useEffect(()=>{
    if(!enabled||!pilot)return
    let seq=0
    const check=()=>{
      if(document.hidden)return
      const current=++seq
      void post<Pick<DealsView,'skin'>>('deals',{wardrobe:true})
        .then(v=>{if(current===seq)set(!!v.skin?.wear)})
        .catch(()=>{if(current===seq)set(false)})
    }
    check()
    window.addEventListener('focus',check)
    document.addEventListener('visibilitychange',check)
    return ()=>{
      seq++
      window.removeEventListener('focus',check)
      document.removeEventListener('visibilitychange',check)
    }
  },[enabled])
  return enabled&&wear
}
export const dealUrl=(origin:string,token:string)=>new URL('/?page=deals#'+token,origin).href
export function useDeals(quiet:boolean){
  const [token,read]=useState(()=>location.hash.slice(1))
  const [codes,setCodes]=useState<Record<string,string>>({})
  const [view,show]=useState<DealsView>()
  const [urls,assign]=useState<string[]>([])
  const [error,fail]=useState('')
  const [busy,lock]=useState(false)
  const [online,connect]=useState(false)
  const [unavailable,block]=useState(!navigator.onLine)
  const identity=useRef('')
  const ticket=useRef(0)
  const sending=useRef(false)
  const refresh=useCallback(async(manual=false)=>{
    const seq=++ticket.current
    try{
      if(!identity.current){
        const info=await desk(quiet)
        if(seq!==ticket.current)return
        identity.current=info.user
        assign(info.urls)
      }
      const d=await post<DealsView>('deals',{quiet,token,me:identity.current})
      if(seq!==ticket.current)return
      show(d);connect(true);block(false)
      if(manual)fail('')
    }catch{
      if(seq!==ticket.current)return
      identity.current='';connect(false);block(true)
    }
  },[quiet,token])
  useEffect(()=>{
    if(!pilot)return
    let live=true
    let timer=0
    const poll=async()=>{
      if(!document.hidden&&navigator.onLine&&!sending.current)await refresh()
      if(live)timer=window.setTimeout(poll,1500)
    }
    const back=()=>{if(!document.hidden)void refresh()}
    const off=()=>{ticket.current++;connect(false);block(true)}
    const change=()=>{read(location.hash.slice(1));fail('')}
    window.addEventListener('hashchange',change)
    window.addEventListener('offline',off)
    window.addEventListener('online',back)
    document.addEventListener('visibilitychange',back)
    void poll()
    return ()=>{
      live=false;ticket.current++;clearTimeout(timer)
      window.removeEventListener('hashchange',change)
      window.removeEventListener('offline',off)
      window.removeEventListener('online',back)
      document.removeEventListener('visibilitychange',back)
    }
  },[refresh])
  function dismiss(){
    history.replaceState(history.state,'',location.pathname+location.search)
    read('');fail('')
  }
  async function run(action:DealAction){
    if(sending.current||!online)return
    sending.current=true;lock(true);fail('')
    ticket.current++
    try{
      const {id}=await command({op:'deal',action,me:identity.current})
      if(action.kind==='start'||action.kind==='renew')setCodes(c=>({...c,[id]:action.token}))
      if(action.kind==='enter')dismiss()
    }catch(e){
      fail((e instanceof Error?e.message:'操作未确认')+' 请核对最新记录。')
    }finally{
      await refresh()
      sending.current=false;lock(false)
    }
  }
  return {view,busy,online,unavailable,urls,error,token,dismiss,codes,run,refresh,uuid}
}
export type Market=ReturnType<typeof useDeals>
