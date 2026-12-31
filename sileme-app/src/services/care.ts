import { useCallback, useEffect, useRef, useState } from 'react'
import { note } from '@/services/walk'
import { readLocal, saveLocal } from '@/services/local'
import { desk, post, offline } from '@/services/pilot'
import { uuid } from '@/lib/rehearsal'
import type { CareAction, CareView, Cycle } from '@/lib/care'

export const pilot=!!document.querySelector('meta[name=pilot]')
export const hostPreview=!pilot&&['localhost','127.0.0.1'].includes(location.hostname)
export const pilotRoot=hostPreview?'http://127.0.0.1:5444':location.origin
export const sectionUrl=(page:string)=>pilotRoot+'/?page='+page
type Pending={me:string;requestId:string;data:Extract<CareAction,{type:'safe'}>}
const pendingKey='care:pending'
function queue(){
  const q=readLocal<Pending[]>(pendingKey,[])
  return Array.isArray(q)?q.filter(x=>x?.data?.type==='safe' && typeof x.requestId==='string' && typeof x.me==='string'):[]
}
const send=(data:CareAction,requestId:string=uuid())=>post<{id:string}>('act',{op:'care',data,requestId})
const reason=(e:unknown)=>e instanceof Error?e.message:'未能提交，请核对记录'
export type CareClient=ReturnType<typeof useCare>
export type Connected=CareClient & {v:CareView}
// Private work survives a temporary unmount, never a page exit. See 2026-12-30-m7-continuity.md.
type Draft={value:unknown;allowed:(v:CareView)=>boolean}
export function usePageField<T>(c:Connected,key:string,initial:T,allowed:(v:CareView)=>boolean){
  const [value,set]=useState<T>(()=>c.drafts.has(key)?c.drafts.get(key)!.value as T:initial)
  return [value,(value:T)=>{
    c.drafts.set(key,{value,allowed})
    set(value)
  }] as const
}
export function useCare(area:'guard'|'book'|'family'|'work'='guard',token=''){
  const [v,render]=useState<CareView>()
  const [urls,addresses]=useState<string[]>([])
  const [error,fail]=useState('')
  const [lost,disconnect]=useState('')
  const [pending,mark]=useState(queue)
  const [busy,setBusy]=useState(false)
  const [drafts]=useState(()=>new Map<string,Draft>())
  const retryRequest=useRef<{body:string;id:string}>()
  const cached=useRef<CareView & {revision:string}>()
  const actor=useRef('')
  const serial=useRef(0)
  const working=useRef(false)
  const loading=useRef(false)
  const refresh=useCallback(async()=>{
    if(!pilot)return
    const n=++serial.current
    try{
      if(!actor.current){
        const d=await desk(true)
        if(n!==serial.current)return
        actor.current=d.user
        addresses(d.urls)
      }
      const q=queue().filter(x=>x.me===actor.current)
      for(const item of q){
        try{await send(item.data,item.requestId)}
        catch(e){
          if(reason(e)===offline)throw e
          fail(reason(e))
        }
        saveLocal(pendingKey,queue().filter(x=>x.requestId!==item.requestId))
      }
      type Snapshot=CareView & {revision:string}
      const prior=cached.current
      const data=await post<Snapshot|Pick<Snapshot,'revision'|'now'>>('care',{area,token,me:actor.current,revision:prior?.revision})
      if(n!==serial.current)return
      const view='me' in data?data:prior && {...prior,now:data.now}
      if(!view)throw Error('请重新连接')
      if(view.me!==actor.current)throw Error('设备身份已变化，请重新进入')
      for(const [key,draft] of drafts)if(!draft.allowed(view))drafts.delete(key)
      mark(queue())
      cached.current=view
      render(view)
      disconnect('')
      return view
    }catch(e){
      if(n!==serial.current)return
      if(reason(e)!==offline){drafts.clear();retryRequest.current=undefined}
      disconnect(reason(e))
      if(area!=='guard'||reason(e)!==offline){cached.current=undefined;render(undefined)}
      return undefined
    }
  },[token,area,drafts])
  useEffect(()=>{
    if(!pilot)return
    function invalidate(){serial.current++}
    function sync(){
      if(document.hidden||loading.current||working.current)return
      loading.current=true
      void refresh().finally(()=>{loading.current=false})
    }
    sync()
    const t=setInterval(sync,1300)
    const off=()=>{invalidate();disconnect(offline);if(area!=='guard'){cached.current=undefined;render(undefined)}}
    const back=(e:PageTransitionEvent)=>{if(e.persisted)location.reload()}
    document.addEventListener('visibilitychange',sync)
    window.addEventListener('online',sync)
    window.addEventListener('offline',off)
    window.addEventListener('pageshow',back)
    return ()=>{
      invalidate()
      loading.current=false
      clearInterval(t)
      document.removeEventListener('visibilitychange',sync)
      window.removeEventListener('online',sync)
      window.removeEventListener('offline',off)
      window.removeEventListener('pageshow',back)
    }
  },[refresh,area])
  async function run(data:CareAction){
    if(working.current)return
    working.current=true
    fail('')
    setBusy(true)
    const request=data.type==='business'&&data.action.op==='request'
    const body=request?JSON.stringify(data):''
    const id=request&&retryRequest.current?.body===body?retryRequest.current.id:uuid()
    if(request)retryRequest.current={body,id}
    try{
      const result=await send(data,id).catch(e=>{
        if(data.type==='business' && reason(e)===offline)return send(data,id)
        throw e
      })
      if(data.type==='drill')note('drill')
      if(data.type==='ack'&&cached.current?.inbox.some(j=>j.id===data.id&&j.drill))note('ack')
      if(data.type==='claim')note('claim')
      if(request){retryRequest.current=undefined;if(data.type==='business')note('order')}
      const view=await refresh()
      return {...result,view}
    }catch(e){
      if(reason(e)===offline && data.type==='safe'){
        const next=[...queue().filter(x=>x.data.cycle!==data.cycle),{me:actor.current,requestId:id,data}]
        if(saveLocal(pendingKey,next))mark(next)
        else fail('本机记录失败，恢复连接后请重新确认。')
        disconnect(offline)
      }else {
        if(request && reason(e)!==offline)retryRequest.current=undefined
        fail(reason(e)===offline?'未收到确认，恢复连接后请核对进度再重试':reason(e))
      }
      return undefined
    }finally{working.current=false;setBusy(false)}
  }
  function confirm(c:Cycle,drill=false){return run({type:'safe',cycle:c.id,drill})}
  return {drafts,v,urls,busy,run,confirm,pending:pending.filter(x=>x.me===actor.current),lost,error,refresh}
}

export async function thumbnail(file:File){
  if(file.size>12000000 || !/^image\/(jpeg|webp|png)$/.test(file.type))throw Error('请选择 12 MB 以内的 JPG、PNG 或 WebP 测试图片')
  const image=await createImageBitmap(file)
  try{
    const canvas=document.createElement('canvas')
    const scale=Math.min(1,480/Math.max(image.width,image.height))
    canvas.width=Math.max(1,Math.round(image.width*scale))
    canvas.height=Math.max(1,Math.round(image.height*scale))
    const ctx=canvas.getContext('2d')
    if(!ctx)throw Error()
    ctx.drawImage(image,0,0,canvas.width,canvas.height)
    for(const quality of [.78,.56,.32]){
      const data=canvas.toDataURL('image/jpeg',quality)
      if(data.length<=110000)return data
    }
    throw Error('缩略图过大，请更换图片')
  }finally{image.close()}
}
