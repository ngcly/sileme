import { calendar,notices,policyFeed } from '@/mock/bulletins'
import { reference } from '@/services/guide'
import { cast } from '@/mock/radio'
import { forks } from '@/mock/serials'
import { catalogue, dayNumber, lead, schedule } from '@/lib/radio'
import { dateKey, readLocal, saveLocal } from '@/services/local'
import { pilot, type CareClient } from '@/services/care'

export {cast}
export const radioEnabled=import.meta.env.VITE_HOME_RADIO!=='off'
export const edition='ink3'
const paused=(import.meta.env.VITE_RADIO_SKIP??'').split(',').map((x:string)=>x.trim())
const filters='radio:muted:v1'
const optIn='radio:answer:v1'
const key='radio:position'
export function muted(){
  const ids=readLocal<unknown>(filters,[])
  return Array.isArray(ids)?catalogue.map(s=>s[0]).filter(id=>ids.includes(id)):[]
}
export const blockClip=(id:string)=>saveLocal(filters,[...muted(),id])
export function clearRadio(){
  try{
    for(const id of [filters,optIn])localStorage.removeItem('sileme:'+id)
    sessionStorage.removeItem('sileme:'+key)
    return true
  }catch{return false}
}
export function airdate(day:string) {
  return radioEnabled?schedule(day,[...paused,...muted()]):[]
}
export const airKey=(day:string,id:string)=>[edition,day,id].join('/')
export function validClip(day:string,id:string){
  return airdate(day).find(s=>airKey(day,s[0])===id)
}
export function replay(id:string){
  if(radioEnabled&&!paused.includes(id)&&!muted().includes(id))return catalogue.find(s=>s[0]===id&&!s[6])
  return undefined
}
// Only one expressly retained preset. No other records feed this schedule. See 2026-12-31-m15-returns.md.
type Answer={day:string;id:string;second:boolean}
function answer(day:string){
  const v=readLocal<Answer|null>(optIn,null)
  if(!v||typeof v.second!=='boolean'||typeof v.day!=='string'||typeof v.id!=='string'||!forks[v.id]||lead(v.day)!==v.id)return
  const gap=dayNumber(day)-dayNumber(v.day)
  if(gap>1){saveLocal(optIn,null);return}
  return gap>=0&&replay(v.id)?v:undefined
}
export function chosen(day:string,id:string){
  const v=answer(day)
  return v&&v.day===day&&v.id===id?v.second:undefined
}
export function echo(day:string,id:string){
  const v=answer(day)
  if(!v||day===v.day||lead(day)!==id||!replay(id))return
  const f=forks[v.id]
  return f.next===id?f.echoes[Number(v.second)]:undefined
}
export function opt(day:string,id:string,second?:boolean){
  if(day!==dateKey()||lead(day)!==id||!forks[id]||!replay(id))return false
  return saveLocal(optIn,second===undefined?null:{day,id,second})
}
export function interruption(c:CareClient){
  if(!pilot)return false
  const cycle=c.v?.plan?.active
  return !c.v || !!c.lost || !!c.error || !!c.pending.length || c.v.guardHold ||
    !!(cycle && !cycle.confirmed) || c.v.inbox.some(j=>!j.closed&&!j.ack)
}
export type Headline={id:string;kind:'fiction'|'notice'|'policy';title:string}
export function practical(day:string){
  const n=dayNumber(day)
  const slot=calendar[n]
  const notice=notices.find(s=>s[0]===slot)
  const policies=policyFeed.filter(item=>item.added<=day).sort((a,b)=>b.added.localeCompare(a.added))
  const latest=policies.find(p=>dayNumber(day)-dayNumber(p.added)<14&&!reference(p.source,Date.parse(day+'T12:00')).due)
  const items:Headline[]=[]
  if(notice)items.push({kind:'notice',id:'notice-'+notice[0],title:notice[1]})
  if(latest)items.push({kind:'policy',id:'policy-'+latest.source,title:'模拟收录 · '+latest.title})
  return {notice,policies,items}
}
export function lineup(day:string,fun:boolean){
  const items=practical(day).items
  const last=readLocal<Position|null>(key,null,true)
  const clips=fun?airdate(day):[]
  const clip=clips.find(x=>x[0]===last?.id&&last.date===day&&last.version===edition)??clips[0]
  if(clip)items.unshift({kind:'fiction',id:clip[0],title:(echo(day,clip[0])?'昨日回音 · ':'')+clip[2]})
  return items
}
type Position={date:string;version:string;id:string}
export function startAt(date:string,items:Headline[]){
  const last=readLocal<Position|null>(key,null,true)
  const pos=last?.version===edition&&last.date===date?items.findIndex(t=>t.id===last.id):-1
  return Math.max(0,pos)
}
export function remember(date:string,id:string){
  saveLocal(key,{date,id,version:edition},true)
}
