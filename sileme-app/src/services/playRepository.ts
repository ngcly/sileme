import { useSyncExternalStore } from 'react'
import type { Show } from '@/lib/rehearsal'
import { dateKey, readLocal, saveLocal } from '@/services/local'

type Entry = { label:string; day:string; delta:number }
export type Posting = { id:string; wish:number; path?:number }
export interface Book {
  shows:Show[]; ledger:Record<string,Entry>; postings:Posting[]; equipped:number
}
const key='play:v1'
function load():Book {
  const empty:Book={shows:[],ledger:{},postings:[],equipped:0}
  if(typeof window==='undefined')return empty
  const data=readLocal<Book>(key,empty)
  if(!Array.isArray(data.shows)||!Array.isArray(data.postings)||!data.ledger)return empty
  return data
}
let snapshot=load()
const listeners=new Set<()=>void>()
function publish(book:Book){
  snapshot=book
  listeners.forEach(fn=>fn())
}
function sync(e:StorageEvent){
  if(e.key==='sileme:'+key || e.key===null) publish(load())
}
function listen(fn:()=>void){
  if(!listeners.size) {
    window.addEventListener('storage',sync)
    const current=load()
    if(JSON.stringify(current)!==JSON.stringify(snapshot))snapshot=current
  }
  listeners.add(fn)
  return ()=>{
    listeners.delete(fn)
    if(!listeners.size) window.removeEventListener('storage',sync)
  }
}
export const usePlay=()=>useSyncExternalStore(listen,()=>snapshot)
export const balance=(b:Book)=>Object.values(b.ledger).reduce((v,x)=>v+x.delta,0)

export function record(b:Book,id:string,label:string,delta:number) {
  if(Object.prototype.hasOwnProperty.call(b.ledger,id))return false
  if(balance(b)+delta<0) throw Error('虚拟功德不够了。')
  b.ledger[id]={label,day:dateKey(),delta}
  return true
}

// Re-read inside the lock so two tabs cannot both win the same vacancy.
export async function transact<T>(fn:(draft:Book)=>T):Promise<T>{
  const commit=()=>{
    const b=load()
    try {
      const result=fn(b)
      if(!saveLocal(key,b))throw Error('保存失败，请检查浏览器存储后重试。')
      publish(b)
      return result
    }catch(err){publish(load());throw err}
  }
  return navigator.locks?navigator.locks.request('sileme:'+key,commit):commit()
}
export function participate(kind:'stage'|'daily'|'tree',id:string){
  const label={stage:'专场投票',daily:'批阅公文',tree:'浇灌功德树'}
  return transact(b=>record(b,kind+':'+id,label[kind],kind==='tree'?10:5))
}
export const decorations=[['布衣群众',''],['免死金牌','play:'],['猫粮编制','post:'],['铁饭碗','story:'],['浇个朋友','tree:'],['场外判官','stage:']]
export const earned=(b:Book,prefix:string)=>!prefix || Object.keys(b.ledger).some(k=>k.startsWith(prefix))
export function equip(i:number){
  return transact(b=>{
    if(!decorations[i] || !earned(b,decorations[i][1]))throw Error('请先解锁这件装扮。')
    b.equipped=i
  })
}
