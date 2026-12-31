import { createHash,randomUUID } from 'node:crypto'
import { isKind, type Application, type Grant, type Kind, type LobbyInfo, type Media, type Participant, type Post, type Preferences, type Report, type State, type Summary, type View } from '@/lib/pilot'
import { type Show } from '@/lib/rehearsal'
import { initialMemorials } from '@/mock/memorials'
import { programs,format,isProgram } from '@/mock/programs'

export const uid=()=>randomUUID()
export const digest=(value:string)=>createHash('sha256').update(value).digest('hex')
export function requireOk(ok:unknown,message='无权访问或邀请已失效'):asserts ok {
  if(!ok)throw new Error(message)
}
export function short(value:unknown,max=60) {
  requireOk(typeof value==='string' && value.trim().length && value.length<=max,'请检查输入长度')
  return value.trim().replace(/[\r\n\u2028\u2029\u202a-\u202e]/g,' ')
}
export interface User {
  skin?:import('@/lib/deals').Grant;flowers?:import('@/lib/deals').FlowerOrder[]
  id:string; token:string; expires:number; admin:boolean; alias:string; roles:Grant[]
  blocked:string[]; saved?:Preferences; transfer?:{hash:string;expires:number}
}
export interface Ticket { id:string; hash:string; slot:number; expires:number; bound?:string }
export interface Room {
  id:string; kind:Kind; scriptVersion?:number; family?:string; circle?:string; sponsor?:string; owner:string; state:State; start:number; ends:number
  controlSeq?:number; seq:number; eventId:string; type:string; round:string; epoch:number
  scope:'invite'|'club'; people:Participant[]; tickets:Ticket[]; banned:string[]
  media:Media; mic:boolean; interactive:boolean; floating:boolean; handoff?:string
  messages:Post[]; show?:Show; bill?:View['bill']; crew?:View['crew']; began:number; settledAt?:number; paused?:number; offlineSince?:number
  comic?:{chain:{by:string;pick:number}[];responses:Record<string,number>;props:Record<string,number[]>}
  actions?:Record<string,number>; applause?:Record<string,string>
  counts:number[]; votes:Record<string,number>; cooldown:Record<string,number>
}
export interface Archive {
  groups?:import('@/lan/deals').Group[]
  care?:import('@/lan/care').CareData
  holds?:import('@/lib/pilot').Holds
  schema:1; users:User[]; rooms:Room[]; applications:Application[]; reports:Report[]
  audit:string[]; created:number
}
export const blank=():Archive=>({schema:1,users:[],rooms:[],applications:[],reports:[],audit:[],created:Date.now()})
export function member(r:Room,id:string){return r.people.find(m=>m.id===id)}
export const roleFor=(r:Room):Grant=>r.kind==='family'?r.family as Grant:'club'
export function touch(r:Room,type:string){
  const prev=r.seq++
  r.eventId=uid();r.type=type
  // Data-only clicks do not invalidate in-flight host controls. See 2026-12-30-m9-acceptance.md.
  if(type.startsWith('gesture-')||['react','ballot','applaud','completeLine'].includes(type))r.controlSeq??=prev
  else r.controlSeq=r.seq
}
export function log(b:Archive,actor:string,op:string,room=''){
  b.audit.unshift([new Date().toISOString(),actor.slice(0,6),op,room.slice(0,6)].join(' · '))
  b.audit.length=Math.min(100,b.audit.length)
}
export function closeRoom(r:Room){
  r.state='closed';r.media='none';r.epoch++;r.tickets=[];r.handoff=undefined
  r.messages=[];r.interactive=false;delete r.bill;delete r.crew
  touch(r,'finish')
}
export function elapsed(r:Room,now:number){
  return r.began?Math.min(format.stages[5],Math.max(0,Math.floor(((r.paused??now)-r.began)/1000))):0
}
export function summary(r:Room,online:Set<string>):Summary {
  const {id,kind,state,owner,start,seq,ends}=r
  const base=r.bill?'纸替身专场':r.show?.nickname??programs.find(p=>p.id===kind)?.title??initialMemorials.find(m=>m.id===r.family)?.name??'家庭追思'
  const title=r.circle?base+' · 家庭 '+r.circle.slice(0,5):base
  return {id,kind,state,owner,start,seq,ends,title,count:r.people.filter(p=>online.has(p.id)).length}
}
export function inspect(r:Room,u:User,online:Set<string>,now:number,media:Media):View {
  const me=u.id, host=r.owner===me
  requireOk(member(r,me) && r.ends>now && (r.state!=='closed'||host))
  const show=r.show?{...r.show,tickets:[null,null,null,null]}:undefined
  if(show)show.comments=show.comments.map((text,i)=>u.blocked.includes(r.people.find(p=>p.slot===i)?.id??'')?'':text)
  const steps=r.comic?.chain??[]
  // One approved line for the whole room. Blocking its author hides it without substituting another.
  const score=(id:string)=>Object.values(r.applause??{}).filter(t=>t===id).length
  const featured=elapsed(r,now)>=format.stages[3]?r.messages.filter(m=>m.petition&&!m.pending&&!m.rejected)
    .sort((a,b)=>score(b.id)-score(a.id))[0]:undefined
  return {
    ...summary(r,online),
    encore:isProgram(r.kind)?{
      settledAt:elapsed(r,now)>=format.stages[3]?r.settledAt??r.began+format.stages[3]*1000:undefined,
      parts:steps.map(s=>s.pick),mine:steps.flatMap((s,i)=>s.by===me?[i]:[]),
      counts:[0,1,2].map(i=>Object.values(r.comic?.responses??{}).filter(x=>x===i).length),
      choice:r.comic?.responses[me],props:r.comic?.props[me]??[0,0,0,0],
      featured:featured&&!u.blocked.includes(featured.from)?featured.id:undefined,
    }:undefined,me,media,scriptVersion:r.scriptVersion??1,roundId:r.round,serverTime:now,epoch:r.epoch,
    eventId:r.eventId,type:r.type,family:r.family,circle:r.circle,scope:r.scope,
    mic:r.mic,interactive:r.interactive,floating:r.floating,handoff:r.handoff,
    individual:r.actions?.[me]??0,
    messages:r.messages.filter(m=>(m.rejected?m.from===me:!m.pending||host||m.from===me)&&!u.blocked.includes(m.from))
      .map(m=>m.petition?{...m,likes:Object.values(r.applause??{}).filter(t=>t===m.id).length,liked:r.applause?.[me]===m.id}:m),
    people:r.people.map(p=>({...p,online:online.has(p.id)})),
    blocked:r.people.filter(p=>u.blocked.includes(p.id)).map(p=>p.id),
    tokens:host?r.tickets.filter(t=>!t.bound && t.expires>now).map(({id,slot,expires})=>({id,slot,expires})):[],
    show,bill:r.bill,crew:r.crew?{...r.crew,offers:r.crew.offers.filter(x=>host||me===x.actor)}:undefined,counts:r.counts,choice:r.votes[me],elapsed:elapsed(r,now),offlineSince:r.offlineSince,
    ballots:[0,1,2].map(i=>Object.values(r.votes).filter(v=>v===i).length),
  }
}
export function dashboard(b:Archive,u:User,local:boolean,quiet:boolean,online:(id:string)=>Set<string>,urls:string[],usage:LobbyInfo['usage']):LobbyInfo{
  const view=(r:Room)=>summary(r,online(r.id))
  const rooms=b.rooms.filter(r=>isKind(r.kind) && r.ends>Date.now() && (!quiet||r.kind==='family'))
  return {
    user:u.id,alias:u.alias,roles:u.roles,admin:u.admin,local,urls,usage,saved:u.saved,
    rooms:rooms.filter(r=>member(r,u.id)&&r.state!=='closed').map(view),
    discover:!quiet && u.roles.includes('club')?rooms.filter(r=>r.scope==='club' && !member(r,u.id) && r.state!=='closed'
      && !r.banned.includes(u.id) && !u.blocked.includes(r.owner)).map(view):[],
    applications:b.applications.filter(a=>u.admin||a.user===u.id).filter(a=>!quiet||a.role!=='club'),
    controls:u.admin?rooms.filter(r=>r.state!=='closed').map(view):[],
    permitted:u.admin?b.users.filter(x=>!x.admin && x.roles.length).map(x=>({id:x.id,name:x.alias,roles:x.roles.filter(r=>!quiet||r!=='club')})):[],
    reports:u.admin?b.reports.filter(x=>!x.resolved && rooms.some(r=>r.id===x.room)):[],
    audit:u.admin?b.audit.slice(0,20):[],
  }
}
