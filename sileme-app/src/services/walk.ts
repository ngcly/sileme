import { dateKey, readLocal, saveLocal } from '@/services/local'

const key='walk:v1'
export const milestones={
  visit:'打开应用', check:'本机签到', story:'主动查看剧情', radio:'点开虚构广播', replay:'重播签到动画', invite:'打开邀请', joined:'进入受邀场',
  opened:'进入虚拟场', prop:'单人动作', gesture:'同场动作已确认', voted:'同场投票已确认',
  ruling:'看到联机判词', issued:'生成好友彩排邀请',cast:'受邀者提交方案', duo:'主持端收到好友提案',
  drill:'发起守护演练',ack:'签收守护演练', live:'收到直播媒体',claim:'认领家庭任务',order:'发出询价',
} as const
export type Study={group:'开发自测'|'日常体验'|'模拟家庭';start:string;days:Record<string,Partial<Record<keyof typeof milestones,number>>>;firstMs?:number}
export function study(){
  const value=readLocal<Study|null>(key,null)
  if(!value||!value.days||!value.start)return null
  if(dateKey()>dateKey(new Date(value.start+'T12:00'),7)){
    clearStudy()
    return null
  }
  return value
}
export const clearStudy=()=>{
  try{localStorage.removeItem('sileme:'+key);return true}catch{return false}
}
export function startStudy(group:Study['group']){
  const start=dateKey()
  return saveLocal(key,{group,start,days:{[start]:{visit:1}}})
}
// Explicit opt-in only. No server sink, tracking ID, user-entered string or business payload.
export function note(step:keyof typeof milestones,ms?:number){
  const s=study()
  if(!s)return
  const day=s.days[dateKey()]??={}
  if(day[step]&&ms===undefined)return
  if(!day.visit)day.visit=1
  if(!day[step])day[step]=Object.keys(day).length+1
  if(ms!==undefined&&ms>=0&&s.firstMs===undefined)s.firstMs=Math.round(ms)
  saveLocal(key,s)
}
