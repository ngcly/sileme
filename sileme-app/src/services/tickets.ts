import { dateKey,readLocal,saveLocal } from '@/services/local'
import { format,programs, type Program } from '@/mock/programs'

type Id=Program['id']
export interface Result {
  id:Id; round:string; day:string; title:string; choice?:number
  script?:number; option?:string; program?:string
  count:number; network:boolean; read?:boolean; starred?:boolean
  line?:string; joined?:string; prop?:string; outcome?:number; marks?:number[]
}
const key='verdicts:v1'
export function results(){
  const rows=readLocal<Result[]>(key,[])
  return Array.isArray(rows)?rows.filter(r=>r&&typeof r.round==='string'&&typeof r.day==='string'&&typeof r.title==='string'&&programs.some(p=>p.id===r.id)):[]
}
// Keep 60 recent records plus protected favorites. No free text, invitation or participants.
function write(rows:Result[]){
  return saveLocal(key,rows.filter((r,i)=>i<60||r.starred))
}
export function star(round:string,starred:boolean){
  const rows=results()
  const row=rows.find(x=>x.round===round)
  if(!row)return '未找到本轮判词，请检查浏览器是否允许保存'
  if(starred&&!row.starred&&rows.filter(x=>x.starred).length>=120)return '已收藏 120 条，请先取消一条收藏'
  row.starred=starred
  return write(rows)?'':'无法更新本机收藏'
}
export function remember(result:Result){
  const rows=results()
  const found=rows.find(r=>r.round===result.round)
  if(found)return true
  const p=programs.find(x=>x.id===result.id)!
  const record={...result,script:format.version,program:p.title,option:p.options[result.choice??-1]}
  return write([record,...rows])
}
export function markRead(round:string){
  return saveLocal(key,results().map(x=>x.round===round?{...x,read:true}:x))
}
export function tomorrow(day:string){
  const yesterday=dateKey(new Date(day+'T12:00'),-1)
  return results().find(r=>r.day===yesterday&&r.choice!==undefined&&['weekend','brief','payday'].includes(r.id))
}
export function booked(id:Id){
  return readLocal<number>('booking:'+id,0)>Date.now()
}
export function reserve(id:Id,on:boolean){
  return saveLocal('booking:'+id,on?Date.now()+7*86400000:0)
}
