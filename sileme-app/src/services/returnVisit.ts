import { readLocal, saveLocal, dateKey } from '@/services/local'

// Manual responses only. The eight-day walk never enrolls anyone. See 2026-12-31-m15-returns.md.
const key='return-visit:v1'
export const reasons=['主动回来玩','朋友邀请','查资料或办事','签到报平安','其他']
export const checkpoints=[1,7,29]
type Log={start:string;answers:Record<number,string>}
export function visits(today:string){
  const data=readLocal<Log|null>(key,null)
  if(!data||!data.answers||typeof data.start!=='string')return null
  const day=1+(Date.parse(today)-Date.parse(data.start))/86400000
  if(day>34){stopVisits();return null}
  if(!Number.isInteger(day)||day<1)return null
  const answers:Record<number,string>={}
  for(const i of checkpoints)if(i<=day&&reasons.includes(data.answers[i]))answers[i]=data.answers[i]
  return {day,start:data.start,answers}
}
export const beginVisits=()=>saveLocal(key,{start:dateKey(),answers:{}})
export function answerVisit(reason:string){
  const log=visits(dateKey())
  if(!log||!checkpoints.includes(log.day)||!reasons.includes(reason))return false
  return saveLocal(key,{start:log.start,answers:{...log.answers,[log.day]:reason}})
}
export function stopVisits(){
  try{localStorage.removeItem('sileme:'+key);return true}catch{return false}
}
