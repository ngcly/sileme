import { useCallback, useEffect, useRef, useState } from 'react'
import type { Command, Kind, LobbyInfo, View } from '@/lib/pilot'
import { note } from '@/services/walk'
import { uuid } from '@/lib/rehearsal'

const urls=(path:string)=>new URL(path,location.origin)
export function socket(path:'events'|'media',kind:Kind,id:string,epoch=0){
  const u=urls('/'+path)
  u.protocol=location.protocol==='https:'?'wss:':'ws:'
  u.search=new URLSearchParams({id,kind,epoch:String(epoch)}).toString()
  return new WebSocket(u)
}
export function lanHref(kind:Kind,family?:string,circle?:string){
  const local=location.hostname==='localhost'||location.hostname==='127.0.0.1'
  const origin=local && ['5307','5173'].includes(location.port)?'http://127.0.0.1:5444':location.origin
  return link(kind,'','',origin,family,circle)
}
export function link(kind:Kind,id='',token='',origin=location.origin,family='',circle=''){
  const url=new URL('/',origin)
  url.searchParams.set('page','lan')
  url.searchParams.set('kind',kind)
  if(id)url.searchParams.set('session',id)
  if(circle&&kind==='family')url.searchParams.set('circle',circle)
  if(family)url.searchParams.set('familyId',family)
  if(token)url.hash=token
  if(kind==='family')url.searchParams.set('mode','serious')
  return url.href
}
export const offline='局域网服务未连接。请从联调站进入，不会自动切换到模拟场。'
export async function post<T>(path:string,data:unknown):Promise<T>{
  const ctrl=new AbortController()
  const timer=setTimeout(()=>ctrl.abort(),4500)
  try{
    const res=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:ctrl.signal})
    if(!res.headers.get('content-type')?.includes('application/json')||res.status===404)throw TypeError()
    const json=await res.json()
    if(res.status===429||res.status>=500)throw Error(offline)
    if(!res.ok)throw Error(json.error||'身份或场次失效，请重新进入。')
    return json
  }catch(e){
    if(e instanceof TypeError || ctrl.signal.aborted)throw Error(offline)
    throw e
  }finally{clearTimeout(timer)}
}
let pending:Promise<LobbyInfo>|undefined
export function desk(quiet:boolean):Promise<LobbyInfo>{
  // React StrictMode must not provision two device identities in the same mount.
  if(pending)return pending.then(()=>desk(quiet))
  pending=post<LobbyInfo>('desk',{quiet}).finally(()=>{pending=undefined})
  return pending
}
export type Send=(action:Command)=>Promise<boolean>
export async function command(action:Command,v?:View){
  const packet={...action,requestId:uuid(),room:v?.id,round:v?.roundId,version:v?.seq}
  const submit=()=>post<{id:string}>('act',packet)
  try{return await submit()}
  catch(e){
    if(e instanceof Error && e.message===offline)return submit()
    throw e
  }
}
export function useConnection(id:string,kind:Kind,token:string,quiet:boolean) {
  const [info,set]=useState<LobbyInfo>()
  const [view,render]=useState<View>()
  const [error,fail]=useState('')
  const [connected,mark]=useState(false)
  const [ended,close]=useState(false)
  const ref=useRef<View>()
  const online=useRef(false)
  const started=useRef({round:'',at:0,used:false})
  const [generation,retry]=useState(0)
  useEffect(()=>{
    let disposed=false,timer=0,ws:WebSocket|undefined,last=0,attempt=0,closed=false
    function schedule(){
      clearTimeout(timer)
      if(!disposed&&!closed&&navigator.onLine)timer=window.setTimeout(connect,Math.min(3400,800*2**Math.min(attempt++,3))+Math.random()*180)
    }
    const disconnect=()=>{online.current=false;mark(false)}
    const resume=(event:PageTransitionEvent)=>{if(event.persisted)location.reload()}
    window.addEventListener('pageshow',resume)
    function stop(){
      closed=true;clearTimeout(timer)
      disconnect();render(undefined);close(true)
      ws?.close()
    }
    async function connect(){
      if(disposed||closed)return
      if(!navigator.onLine){disconnect();fail(offline);return}
      try{
        const d=await desk(quiet)
        if(disposed)return
        set(d)
        await command({op:'join',kind,id,token:token||undefined})
        if(disposed)return
        if(token&&location.hash.slice(1)===token)history.replaceState(history.state,'',location.pathname+location.search)
        ws=socket('events',kind,id)
        last=Date.now()
        ws.onmessage=e=>{
          const snapshot=JSON.parse(e.data) as View
          if(disposed || snapshot.id!==id || snapshot.kind!==kind || snapshot.me!==d.user)return
          last=Date.now()
          if(ref.current && snapshot.seq<ref.current.seq)return
          attempt=0
          if(!document.hidden){
            if(!online.current){fail('');if(token)note('joined')}
            if(snapshot.encore&&snapshot.state==='running'&&started.current.round!==snapshot.roundId){
              started.current={round:snapshot.roundId,at:performance.now(),used:false}
              note('opened')
            }
            if(snapshot.encore&&snapshot.elapsed>=120&&ref.current?.elapsed!==snapshot.elapsed)note('ruling')
            if(snapshot.show&&snapshot.owner===snapshot.me&&snapshot.show.slots.some(slot=>slot.guest!==null)&&!ref.current?.show?.slots.some(slot=>slot.guest!==null))note('duo')
            online.current=true;mark(true)
            ref.current=snapshot;render(snapshot)
          }
        }
        ws.onclose=e=>{
          if(disposed)return
          disconnect()
          if(e.code===4003){stop();return}
          schedule()
        }
      }catch(e){
        if(disposed)return
        disconnect()
        if(e instanceof Error && e.message===offline){
          fail(offline);schedule()
        }else stop()
      }
    }
    void connect()
    const watch=setInterval(()=>{
      if(!ws||closed||document.hidden||Date.now()-last<=5500)return
      disconnect()
      ws.onclose=null;ws.onmessage=null;ws.close();ws=undefined
      schedule()
    },750)
    const off=()=>{clearTimeout(timer);disconnect();ws?.close()}
    const back=()=>{if(!closed&&!online.current)retry(n=>n+1)}
    const visible=()=>{if(document.hidden)disconnect();else back()}
    document.addEventListener('visibilitychange',visible)
    window.addEventListener('offline',off)
    window.addEventListener('online',back)
    return ()=>{
      disposed=true;online.current=false;clearInterval(watch);clearTimeout(timer);ws?.close()
      document.removeEventListener('visibilitychange',visible)
      window.removeEventListener('pageshow',resume)
      window.removeEventListener('offline',off);window.removeEventListener('online',back)
    }
  },[generation,id,kind,quiet,token])
  const send=useCallback<Send>(async action=>{
    if(!online.current||!ref.current){fail('连接中断，未提交。请恢复后重试。');return false}
    try{
      const current=ref.current
      const result=await command(action,current)
      if(action.op==='gesture'&&current.encore){
        const timing=started.current
        note('gesture',!timing.used&&timing.round===current.roundId?performance.now()-timing.at:undefined)
        timing.used=true
      }
      if(action.op==='ticket'&&current.show)note('issued')
      if(action.op==='ballot')note('voted')
      if(action.op==='perform'&&action.action.type==='choose'&&current.owner!==current.me)note('cast')
      fail('')
      if(action.op==='replay')location.assign(link(kind,result.id))
      if(['leave','finish','erase'].includes(action.op)){close(true);render(undefined)}
      return true
    }catch(e){fail(e instanceof Error?e.message:'未能提交');return false}
  },[kind])
  return {view,send,info,error,connected,ended,retry:()=>{online.current=false;mark(false);retry(n=>n+1)}}
}
