import type { HallAction, HallEvent } from '@/lib/hall'

export interface Person {id:string; name:string}
export interface Schedule {name:string; zone:string; time:string; days:number; grace:number}
export interface Cycle {id:string; version:number; due:number; cutoff:number; next?:number; reminded?:number; confirmed?:number}
export interface Plan extends Schedule {
  owner:string; version:number; contacts:(Person & {trained?:number})[]
  active?:Cycle; drill?:Cycle; last?:number; paused:boolean
}
export interface Delivery {
  id:string; owner:string; name:string; recipient:Person; cycle:string; drill:boolean; due:number
  at:number; tries:number; sent?:number; ack?:number; closed?:number; reason?:string; failed?:boolean; mistake?:boolean
}
export const sections=['life','will','medical','funeral','legacy'] as const
export type Section=typeof sections[number]
export const titles={life:'生活嘱托',will:'遗嘱草稿',medical:'医疗意愿',funeral:'告别偏好',legacy:'数字遗产线索'}
export const clues=['云相册 · 线索在家庭相册末页','社交账号 · 线索在纸质通讯录','个人作品 · 线索在书桌抽屉','订阅服务 · 线索在账本夹页']
export const questions=['心肺复苏','呼吸机维持','鼻饲管喂食','透析治疗','器官捐赠','镇痛管理']
export const choices=(i:number)=>i===5?['舒适优先','延长生命','不确定']:['愿意','不愿意','不确定']
export interface Revision {id:string; n:number; at:number; answers:string[]; confirmed?:number}
export interface FileRecord {section:Section; owner:string; versions:Revision[]; grants:Person[]}
export type Level='reader'|'writer'|'owner'
export const roles={reader:'只读',writer:'共建',owner:'管理',guard:'守护亲友'}
export type Access=keyof typeof roles
export interface Story {
  id:string; title:string; image?:string; by:string; at:number
  parts:{by:string;name:string;at:number;text:string}[]
}
export interface FamilyTask {id:string;text:string;assignee?:string;done:boolean}
export interface Family {
  id:string; owner:string; memorial:string; about:string; version:number
  members:(Person & {level:Level;photos?:boolean})[]; stories:Story[]; tasks:FamilyTask[]; events:HallEvent[]
}
export interface Pass {id:string; owner:string; scope:string; level:Exclude<Access,'owner'>; expires:number}
export interface CareView {
  work?:import('@/lib/business').WorkView; tradeHold?:boolean
  guardHold?:boolean; familyHold?:boolean; storyHold?:boolean
  me:string; now:number; expires:number; plan?:Plan; guarding:Person[]
  inbox:Delivery[]; outbox:Delivery[]; passes:Pass[]; offer?:{level:Access;name:string;subject?:string}
  families:Family[]; files:FileRecord[]; people:Person[]
  shared:{from:Person;section:Section;version:Revision}[]
}
export type CareAction =
 | {type:'business';action:import('@/lib/business').Business}
 | {type:'schedule';schedule:Schedule;version:number}
 | {type:'start'|'pause'|'drill'|'cancelDrill';version:number;fail?:boolean}
 | {type:'safe';cycle:string;drill:boolean}
 | {type:'mistake';id:string}
 | {type:'ack';id:string}
 | {type:'contact';owner:string;target:string;move?:boolean}
 | {type:'invite';scope:string;level:Pass['level'];token:string}
 | {type:'cancel';id:string}
 | {type:'answer';token:string;name:string;accept:boolean;level:Access}
 | {type:'save';section:Section;base:string;answers:string[]}
 | {type:'confirm'|'withdraw'|'delete';section:Section;base:string}
 | {type:'grant'|'revoke';section:Section;base:string;target:string}
 | {type:'family';memorial:string;name:string}
 | {type:'photos';id:string;target:string;allow:boolean}
 | {type:'member';id:string;target:string;level?:Level}
 | {type:'about';id:string;version:number;text:string}
 | {type:'story';id:string;title:string;text:string;image?:string}
 | {type:'append';id:string;story:string;text:string}
 | {type:'task';id:string;text:string}
 | {type:'claim'|'release'|'toggle';id:string;task:string}
 | {type:'event';id:string;action:HallAction}
 | {type:'eraseFamily';id:string}

export function progress(files:FileRecord[]){
  const stamps=files.map(f=>f.versions[0].confirmed||0).filter(Boolean)
  return {count:stamps.length,latest:Math.max(0,...stamps)}
}
export function stamp(at:number, timeZone?:string){
  return new Date(at).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23',timeZone})
}
