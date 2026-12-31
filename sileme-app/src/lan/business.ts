import { windowError, guide, vendors, type Business, type Team, type WorkPass, type WorkView } from '@/lib/business'
import type { CareData } from '@/lan/care'
import { subject } from '@/lan/family'
import { type User, digest, requireOk as check, short, uid } from '@/lan/model'
import { accepting, forVendor, fresh, orderAction, type Trade } from '@/lan/orders'

interface Ticket extends WorkPass {hash:string}
export interface Office {teams:Team[];tickets:Ticket[];deals:Trade[]}
const blank=():Office=>({teams:[],tickets:[],deals:[]})
const groups=(b:CareData):Team[]=>[...(b.office?.teams??[]),...b.families]
const member=(t:Team,me:string)=>t.members.find(m=>m.id===me)
const title=(t:Team)=>t.personal?'本人询价':('memorial' in t && typeof t.memorial==='string'?subject(t.memorial)?.name+'家 · ':'')+t.members[0].name+'的清单'
const ticket=(w:Office,token:unknown,now:number)=>typeof token==='string' && token.length===36?w.tickets.find(t=>t.hash===digest(token)&&t.expires>now):undefined
const targetTeam=(w:Office,t:Ticket)=>t.role==='provider'?w.deals.find(d=>d.id===t.target)?.group:t.target
function grant(w:Office,token:string,fields:Pick<WorkPass,'target'|'role'|'slot'>,now:number){
  check(typeof token==='string' && /^[a-f0-9-]{36}$/.test(token) && !ticket(w,token,now))
  check(w.tickets.filter(x=>x.target===fields.target).length<12,'请先撤销部分邀请')
  const id=uid()
  w.tickets.push({...fields,id,hash:digest(token),expires:now+900000})
  return id
}

// Work membership never grants access to the corresponding family archive. See 2026-12-30-family-service-pilot.md
function expires(users:User[],id:string){
  return users.find(u=>u.id===id)?.expires??0
}
export function projectWork(b:CareData,me:string,now:number,token:unknown,users:User[]):WorkView{
  const w=b.office??blank()
  const teams=groups(b).filter(t=>member(t,me))
  const find=(id?:string)=>teams.find(t=>t.id===id)
  const t=ticket(w,token,now)
  const invite=t && !find(targetTeam(w,t))?{role:t.role,label:t.role==='provider'?vendors[t.slot!]:title(w.teams.find(x=>x.id===t.target)!)}:undefined
  const deals:WorkView['deals']=[]
  for(const d of w.deals){
    if(find(d.group)){
      const {id,group,version,created,district,date,period,lines,phase,history,payments,order,amount,selected,extra}=d
      const provider=d.bids.find(x=>x.slot===d.selected&&x.available)
      const until=expires(users,find(d.group)!.owner)
      deals.push({reschedule:d.reschedule,expires:provider?Math.min(until,expires(users,provider.actor)):until,id,group,version,created,district,date,period,lines,phase,history,payments,order,amount,selected,extra,
        bids:d.bids.map(({slot,available,declined,offer,previous})=>({slot,available,declined,offer,previous}))})
    }else{
      const own=d.bids.find(x=>x.actor===me && x.available)
      if(own)deals.push({...forVendor(d,own.slot),expires:Math.min(expires(users,me),expires(users,groups(b).find(t=>t.id===d.group)?.owner??''))})
    }
  }
  return {invite,deals,teams:teams.map(t=>({expires:expires(users,t.owner),label:title(t),personal:t.personal,id:t.id,owner:t.owner,members:t.members,tasks:t.tasks,circle:'memorial' in t})),
    passes:w.tickets.filter(x=>x.expires>now && find(targetTeam(w,x))?.owner===me)
      .map(({id,target,role,slot,expires})=>({id,target,role,slot,expires}))}
}

export function hasTrade(b:CareData,group:string,who:string){
  return b.office?.deals.some(d=>d.group===group && d.bids.some(x=>x.actor===who))
}
export function business(b:CareData,me:string,a:Business,now:number,users:User[]){
  const w=b.office??=blank()
  const team=(id?:string)=>groups(b).find(t=>t.id===id)
  if(a.op==='createTeam'){
    check(w.teams.filter(t=>!t.personal&&t.owner===me).length<10,'每台设备最多创建十份清单')
    const id=uid()
    w.teams.unshift({id,owner:me,members:[{id:me,name:short(a.name,18),level:'owner'}],tasks:guide.map(g=>({id:uid(),text:g.text,done:false}))})
    return id
  }
  if(a.op==='share'){
    const t=w.teams.find(x=>x.id===a.target)
    check(t && !t.personal && t.owner===me && ['reader','writer'].includes(a.role))
    return grant(w,a.token,{target:a.target,role:a.role},now)
  }
  if(a.op==='retract'){
    const t=w.tickets.find(x=>x.id===a.id)
    check(t && team(targetTeam(w,t))?.owner===me)
    w.tickets=w.tickets.filter(x=>x!==t)
    return ''
  }
  if(a.op==='join'){
    const t=ticket(w,a.token,now)
    check(t && t.role===a.role)
    const g=team(targetTeam(w,t))
    check(g && !member(g,me) && (t.role==='provider'||!hasTrade(b,g.id,me)),'邀请不可用，家属与服务方请使用不同设备')
    if(t.role==='provider'){
      const d=w.deals.find(x=>x.id===t.target)
      check(d && !d.bids.some(b=>b.actor===me))
      const old=d.bids.find(x=>x.slot===t.slot)
      if(old){check(!old.available && d.selected===t.slot);old.actor=me;old.available=true
        d.history.unshift({at:now,who:vendors[t.slot!],text:'服务方新设备已绑定',slot:t.slot})}
      else {check(accepting(d));d.bids.push({slot:t.slot!,actor:me,available:true,revision:d.version+1})}
      d.version++
    }else{
      check(g.members.length<20 && w.teams.some(x=>x.id===g.id))
      g.members.push({id:me,level:t.role,name:short(a.name,18)})
    }
    w.tickets=w.tickets.filter(x=>x!==t)
    return t.target
  }
  if('group' in a){
    // Direct requests use a private scope created only on submission. See 2026-12-31-product-direction.md.
    let g=team(a.group)
    if(a.op==='request' && a.group===''){
      g=w.teams.find(t=>t.personal&&t.owner===me)
      if(!g){
        g={id:uid(),personal:true,owner:me,members:[{id:me,name:'主办人',level:'owner'}],tasks:[]}
        w.teams.push(g)
      }
    }
    const m=g && member(g,me)
    check(m && g)
    check(!g.personal||a.op==='request'||a.op==='eraseTeam')
    if(a.op==='eraseTeam'){
      check(g.owner===me && w.teams.some(x=>x.id===g.id))
      const deals=w.deals.filter(d=>d.group===g.id)
      check(deals.every(d=>['done','refunded','cancelled'].includes(d.phase)),'请先完成或取消清单中未结束的订单和询价')
      w.tickets=w.tickets.filter(t=>targetTeam(w,t)!==g.id)
      w.deals=w.deals.filter(t=>t.group!==g.id)
      w.teams=w.teams.filter(t=>t.id!==g.id)
      return ''
    }
    if(a.op==='remove'){
      check(w.teams.some(x=>x.id===g.id) && (g.owner===me||a.member===me) && g.owner!==a.member)
      g.members=g.members.filter(x=>x.id!==a.member)
      for(const t of g.tasks)if(t.assignee===a.member)delete t.assignee
      return ''
    }
    check(m.level!=='reader')
    if(a.op==='confirmChecks'){
      check(Array.isArray(a.ids)&&a.ids.length>0&&a.ids.length<=guide.length&&new Set(a.ids).size===a.ids.length)
      const tasks=a.ids.map(id=>{
        const t=g.tasks.find(x=>x.id===id)
        check(t&&!t.done&&(!t.assignee||t.assignee===me)&&guide.some(x=>x.text===t.text),'分工有变化，请重新核对')
        return t
      })
      for(const task of tasks){task.assignee=me;task.done=true}
    }else if(a.op==='checklist'||a.op==='task'){
      const texts=a.op==='task'?[short(a.text,80)]:guide.map(x=>x.text)
      for(const text of texts){
        if(g.tasks.some(t=>t.text===text))continue
        check(g.tasks.length<100)
        g.tasks.push({id:uid(),text,done:false})
      }
    }else if(a.op==='request'){
      check(me===g.owner,'此清单由主办人统一询价')
      check(w.deals.filter(d=>d.group===g.id).length<40,'该范围内最多 40 次模拟询价')
      const d=fresh(g.id,a.request,now,m.name)
      const issue=windowError(d,now,expires(users,g.owner))
      check(!issue,issue)
      w.deals.unshift(d)
      return d.id
    }else{
      const t=g.tasks.find(x=>x.id===a.task)
      check(t)
      if(a.op==='take'){check(!t.assignee,'已被家人认领');t.assignee=me}
      else{
        check(t.assignee===me || me===g.owner && !!t.assignee)
        if(a.op==='release'){delete t.assignee;t.done=false}
        else{check(a.op==='check' && typeof a.done==='boolean');t.done=a.done}
      }
    }
    return ''
  }
  const d=w.deals.find(x=>x.id===a.id), g=team(d?.group)
  check(d && g)
  const m=member(g,me)
  if(a.op==='unbindVendor'){
    const bid=d.bids.find(x=>x.slot===a.slot)
    check(m?.level==='owner' && a.version===d.version && bid?.available && d.selected===bid.slot && !['cancelled','refunded'].includes(d.phase))
    bid.available=false
    d.version++
    d.history.unshift({at:now,who:m.name,text:'撤销服务方原设备权限，等待重新绑定'})
    return ''
  }
  if(a.op==='inviteVendor'||a.op==='removeVendor'){
    check(m?.level==='owner' && Number.isInteger(a.slot) && vendors[a.slot] && a.version===d.version)
    const old=d.bids.find(x=>x.slot===a.slot)
    check(accepting(d) || (d.selected===a.slot && !old?.available && !['cancelled','refunded'].includes(d.phase)),'仅可在询价期间更换服务方')
    w.tickets=w.tickets.filter(x=>x.target!==d.id||x.slot!==a.slot)
    if(a.op==='removeVendor'){
      check(accepting(d))
      d.bids=d.bids.filter(x=>x.slot!==a.slot)
      d.history=d.history.filter(x=>x.slot!==a.slot)
      d.phase=d.bids.some(b=>b.offer)?'quoted':'seeking'
      d.version++
      return ''
    }
    check(!old || d.selected===a.slot && !old.available,'请先移除原服务方')
    return grant(w,a.token,{target:d.id,role:'provider',slot:a.slot},now)
  }
  const slot=a.op==='choose'?a.slot:d.selected
  const seller=d.bids.find(x=>x.slot===slot&&x.available)
  const until=Math.min(expires(users,g.owner),a.op==='offer'?expires(users,me):expires(users,seller?.actor??''))
  orderAction(d,a,me,m?.level,m?.name??'',now,until)
  if(d.phase==='cancelled'||d.phase==='refunded'||a.op==='choose')w.tickets=w.tickets.filter(x=>x.target!==d.id)
  return d.id
}

export function prune(b:CareData,alive:Set<string>,now:number){
  const w=b.office
  if(!w)return false
  let dirty=false
  w.teams=w.teams.filter(t=>{
    if(!alive.has(t.owner)){dirty=true;return false}
    t.members=t.members.filter(m=>{
      if(alive.has(m.id))return true
      for(const task of t.tasks)if(task.assignee===m.id)delete task.assignee
      dirty=true
      return false
    })
    return true
  })
  const ids=new Set(groups(b).map(t=>t.id))
  w.deals=w.deals.filter(d=>{
    if(!ids.has(d.group)){dirty=true;return false}
    for(const bid of d.bids)if(bid.available&&!alive.has(bid.actor)){
      bid.available=false;d.version++;dirty=true
    }
    return true
  })
  w.tickets=w.tickets.filter(t=>{
    if(t.expires>now && ids.has(targetTeam(w,t)??''))return true
    dirty=true;return false
  })
  return dirty
}
