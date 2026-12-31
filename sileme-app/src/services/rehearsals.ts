import { uuid, act, createShow, guestIndex, jobs, played, propAt, type Show, type Action, type Setup } from '@/lib/rehearsal'
import { readLocal, saveLocal } from '@/services/local'
import { earned, record, transact, type Book } from '@/services/playRepository'

function find(b:Book,id:string) {
  const s=b.shows.find(x=>x.id===id)
  if(!s)throw Error('这场彩排已删除。')
  return s
}
export function launch(input:Setup,preset?:'sample'|'group'){
  return transact(b=>{
    const s=createShow(input,Date.now(),preset)
    b.shows.unshift(s)
    return s.id
  })
}
export function updateShow(s:Show,ticket:string|null,a:Action){
  return transact(b=>{
    const current=find(b,s.id)
    act(current,s.revision,ticket,a,Date.now(),key=>earned(b,key))
    if(current.phase==='done') record(b,'play:'+s.id,'本人执导 · 彩排谢幕',20)
  })
}
export function replay(id:string,ticket:string|null){
  return transact(b=>{
    const s=find(b,id)
    if(ticket!==null || s.phase!=='done') throw Error('仅本人能重演已结束的节目。')
    const next=createShow(s,Date.now(),s)
    b.shows.unshift(next)
    return next.id
  })
}
export function removeShow(id:string,ticket:string|null){
  return transact(b=>{
    if(ticket!==null)throw Error('仅本人能删除。')
    b.shows=b.shows.filter(s=>s.id!==id)
  })
}
export function lookup(b:Book,play:string|undefined,ticket:string|undefined,now:number){
  return b.shows.find(s=>ticket!==undefined?guestIndex(s,ticket,now)>=0:s.id===play)
}

const draftsKey='play-drafts:v1'
export const drafts=()=>readLocal<{id:string;items:string[]}[]>(draftsKey,[],true)
export const excerpt=(s:Show,i:number)=>jobs[i]+' · '+propAt(s,i).label
export function saveExcerpt(s:Show,ticket:string|null,selected:number[]){
  const items=jobs.flatMap((_,i)=>selected.includes(i) && played(s,i)?[excerpt(s,i)]:[])
  if(ticket!==null || s.phase!=='done' || !items.length)return false
  return saveLocal(draftsKey,[{id:uuid(),items},...drafts()],true)
}
export const discardDraft=(id:string)=>saveLocal(draftsKey,drafts().filter(d=>d.id!==id),true)
