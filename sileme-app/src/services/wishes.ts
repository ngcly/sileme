import { readLocal,saveLocal } from '@/services/local'
import type { ChecklistItem } from '@/types'

const key='wishes:v1'
export function wishes(){
  const items=readLocal<ChecklistItem[]|null>(key,null)
  return Array.isArray(items)&&items.every(t=>typeof t?.title==='string'&&typeof t?.id==='string')?items:null
}
export const storeWishes=(value:ChecklistItem[]|null)=>saveLocal(key,value)

export function revise(item:ChecklistItem,day:string,dueDate?:string):ChecklistItem {
  return {...item,previous:{isCompleted:item.isCompleted,dueDate:item.dueDate},changedOn:day,
    isCompleted:dueDate===undefined,dueDate:dueDate??item.dueDate}
}
export function restore(item:ChecklistItem):ChecklistItem{
  return {...item,...(item.previous??{isCompleted:false,dueDate:''}),previous:undefined,changedOn:undefined}
}
export function taskStatus(t:ChecklistItem,today:string){
  if(t.isCompleted)return t.changedOn?'已归档 · '+t.changedOn:'已完成'
  return !t.dueDate?'待处理':(t.dueDate<today?'已到期 · ':t.dueDate===today?'今天 · ':'改至 ')+t.dueDate
}
export function dueTasks(list:ChecklistItem[],today:string){
  return list.filter(t=>!t.isCompleted&&(!t.dueDate||t.dueDate<=today))
    .sort((a,b)=>(a.dueDate||'9999').localeCompare(b.dueDate||'9999'))
}
