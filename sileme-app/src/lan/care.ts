import { business, hasTrade, projectWork, prune, type Office } from '@/lan/business'
import { requireOk as check, digest, short, uid, type User } from '@/lan/model'
import { acknowledge, begin, closeJobs, deadline, reset, safe, tick, validate, type GuardData } from '@/lan/guard'
import { contribute, create, participant, subject } from '@/lan/family'
import { choices, clues, sections, type CareAction, type CareView, type Family, type FileRecord, type Pass, type Person } from '@/lib/care'

interface Ticket extends Pass {hash:string}
export interface CareData extends GuardData {office?:Office;families:Family[]; passes:Ticket[]; files:FileRecord[]}
export const emptyCare=():CareData=>({plans:[],jobs:[],faults:[],families:[],passes:[],files:[]})
const mine=(b:CareData,id:string)=>b.plans.find(p=>p.owner===id)
const related=(b:CareData,me:string)=>{
  const people=new Map<string,string>()
  for(const f of b.families)if(participant(f,me))for(const m of f.members)people.set(m.id,m.name)
  for(const p of b.plans){
    if(p.owner===me)for(const m of p.contacts)people.set(m.id,m.name)
    if(p.contacts.some(x=>x.id===me))people.set(p.owner,p.name)
  }
  people.delete(me)
  return Array.from(people,([id,name])=>({id,name}))
}
function forget(b:CareData,one:string,other:string){
  for(const f of b.files)if(f.owner===one || f.owner===other)f.grants=f.grants.filter(m=>m.id!==one && m.id!==other)
}
function ticket(b:CareData,token:unknown,now:number){
  if(typeof token!=='string'||token.length!==36)return
  const hash=digest(token)
  return b.passes.find(t=>t.hash===hash && t.expires>now)
}
export function readCare(b:CareData,u:User,now:number,token:unknown,area:string|undefined,users:User[]):CareView{
  const me=u.id, people=related(b,me)
  check(!area||['work','guard','family','book'].includes(area),'页面不可用，请刷新。')
  if(area==='work')return {me,now,expires:u.expires,work:projectWork(b,me,now,token,users),people:[],shared:[],families:[],passes:[],guarding:[],inbox:[],outbox:[],files:[]}
  const t=ticket(b,token,now)
  const home=t && b.families.find(h=>t.scope===h.id)
  const name=t && (home?participant(home,t.owner)?.name:mine(b,t.owner)?.name)
  const shared:CareView['shared']=[]
  if(area==='book')for(const f of b.files){
    const from=people.find(x=>x.id===f.owner)
    if(from && f.grants.some(x=>x.id===me) && f.versions[0].confirmed)shared.push({from,section:f.section,version:f.versions[0]})
  }
  const families=area==='family'?b.families.filter(f=>participant(f,me)).map(f=>({
    ...f, stories:f.stories.map(s=>f.owner===me||s.by===me||participant(f,me)?.photos?s:{...s,image:undefined}),
    events:f.events.filter(e=>e.kind!=='letter'||e.visibility==='family'||e.visitorId===me)
  })):[]
  return {
    me,now,expires:u.expires,plan:mine(b,me),families,shared,people:area==='book'?people:[],
    offer:t && name && t.owner!==me?{name,level:t.level,subject:home && subject(home.memorial)?.name}:undefined,
    passes:b.passes.filter(x=>x.owner===me && x.expires>now).map(({id,owner,scope,expires,level})=>({id,owner,scope,expires,level})),
    guarding:b.plans.filter(p=>p.contacts.some(x=>x.id===me)).map(p=>({id:p.owner,name:p.name})),
    inbox:b.jobs.filter(j=>j.recipient.id===me && j.sent && mine(b,j.owner)?.contacts.some(x=>x.id===me)),
    outbox:b.jobs.filter(j=>j.owner===me),
    files:area==='book'?b.files.filter(f=>f.owner===me):[]
  }
}

function fileAction(b:CareData,me:string,a:Extract<CareAction,{section:string}>,now:number){
  check(sections.includes(a.section))
  const f=b.files.find(d=>d.owner===me && d.section===a.section), latest=f?.versions[0]
  check((latest?.id??'')===a.base,'档案版本已更新，请核对后重试')
  if(a.type==='save'){
    const answers=a.answers
    check(Array.isArray(answers) && answers.length===(a.section==='medical'?7:1))
    const clean=answers.map((s,i)=>{
      check(typeof s==='string' && s.length<=1500)
      if(a.section==='medical' && i<6)check(!s || choices(i).includes(s))
      if(a.section==='legacy')check(clues.includes(s),'只允许选择模拟线索')
      return s.trim()
    })
    check(clean.some(Boolean),'请先填写测试内容')
    const record:FileRecord=f??{owner:me,section:a.section,versions:[],grants:[]}
    record.versions.unshift({id:uid(),n:(latest?.n??0)+1,at:now,answers:clean})
    record.grants=[]
    if(!f)b.files.push(record)
    return
  }
  check(f && latest)
  switch(a.type){
    case 'delete':b.files=b.files.filter(x=>x!==f);break
    case 'withdraw':delete latest.confirmed;f.grants=[];break
    case 'confirm':latest.confirmed=now;break
    case 'revoke':f.grants=f.grants.filter(x=>x.id!==a.target);break
    case 'grant':{
      const to=related(b,me).find(m=>m.id===a.target)
      check(to && latest.confirmed)
      if(!f.grants.some(m=>m.id===to.id))f.grants.push(to)
      break
    }
    default:check(false)
  }
}

export function change(b:CareData,me:string,a:CareAction,now:number,users:User[]):string{
  const p=mine(b,me)
  switch(a.type){
    case 'business':return business(b,me,a.action,now,users)
    case 'schedule':{
      const s=validate(a.schedule)
      check((p?.version??0)===a.version,'计划已修改，请重新核对')
      if(p){
        reset(b,p,now,'改期，原计划已暂停')
        if(s.name!==p.name)b.passes=b.passes.filter(t=>t.scope!==me)
        Object.assign(p,s)
      }
      else b.plans.push({...s,owner:me,contacts:[],paused:true,version:1})
      break
    }
    case 'invite':{
      check(typeof a.token==='string' && /^[a-f0-9-]{36}$/.test(a.token) && !ticket(b,a.token,now))
      check(a.level==='guard'?p && a.scope===me:['reader','writer'].includes(a.level) && b.families.some(f=>f.id===a.scope && f.owner===me))
      check(b.passes.filter(x=>x.owner===me).length<16,'请先撤销旧邀请')
      const id=uid()
      b.passes.push({id,owner:me,hash:digest(a.token),scope:a.scope,level:a.level,expires:now+900000})
      return id
    }
    case 'cancel':b.passes=b.passes.filter(t=>t.owner!==me||t.id!==a.id);break
    case 'answer':{
      const t=ticket(b,a.token,now)
      check(t && t.owner!==me && a.level===t.level)
      b.passes=b.passes.filter(x=>x!==t)
      if(a.accept!==true)break
      const person:Person={id:me,name:short(a.name,24)}
      if(t.level==='guard'){
        const owner=mine(b,t.owner)
        check(owner && !owner.contacts.some(x=>x.id===me) && owner.contacts.length<5)
        reset(b,owner,now,'守护成员变化，原计划暂停')
        owner.contacts.push(person)
      }else{
        const home=b.families.find(f=>f.id===t.scope && f.owner===t.owner)
        check(home && !hasTrade(b,home.id,me) && !participant(home,me) && home.members.length<20)
        home.members.push({...person,level:t.level})
        return home.id
      }
      break
    }
    case 'contact':{
      const owner=mine(b,a.owner)
      check(owner && (me===owner.owner||me===a.target && !a.move))
      const i=owner.contacts.findIndex(x=>x.id===a.target)
      check(i>=0)
      reset(b,owner,now,'守护关系调整，原计划暂停')
      const [c]=owner.contacts.splice(i,1)
      if(a.move)owner.contacts.unshift(c)
      else forget(b,a.owner,a.target)
      break
    }
    case 'start':case 'pause':case 'drill':case 'cancelDrill':{
      check(p && a.version===p.version,'计划有变动，请刷新')
      if(a.type==='pause'){reset(b,p,now,'本人已暂停');break}
      if(a.type==='cancelDrill'){closeJobs(b,p,true,now,'演练已取消');break}
      check(p.contacts.length && !p.drill,'请先邀请亲友，或结束当前演练')
      if(a.type==='drill'){
        p.drill=begin(p,now+6000,true)
        if(a.fail)b.faults.push(p.drill.id)
      }else{
        check(p.paused && p.contacts.every(c=>c.trained),'所有亲友须先确认一次演练')
        const cycle=begin(p,deadline(p,now))
        const members=[p.owner,...p.contacts.map(c=>c.id)]
        check(members.every(id=>(users.find(x=>x.id===id)?.expires??0)>cycle.cutoff+60000*(members.length-2)),'本周期提醒前已有设备身份到期，请调整截止时间或重新邀请')
        p.paused=false
        p.active=cycle
      }
      break
    }
    case 'safe':check(p);safe(b,p,a.cycle,a.drill,now);break
    case 'mistake':{
      const j=b.jobs.find(x=>x.id===a.id && x.owner===me && !x.drill && x.sent)
      check(j)
      j.mistake=true
      break
    }
    case 'ack':acknowledge(b,me,a.id,now);break
    case 'save':case 'confirm':case 'withdraw':case 'delete':case 'grant':case 'revoke':
      fileAction(b,me,a,now);break
    case 'family':return create(b.families,me,a.memorial,a.name)
    default:{
      const f=b.families.find(x=>x.id===a.id)
      check(f && participant(f,me))
      if(a.type==='eraseFamily'){
        check(f.owner===me)
        for(const m of f.members)for(const n of f.members)forget(b,m.id,n.id)
        if(b.office){
          const ids=new Set(b.office.deals.filter(x=>x.group===f.id).map(x=>x.id))
          b.office.tickets=b.office.tickets.filter(t=>!ids.has(t.target))
          b.office.deals=b.office.deals.filter(x=>x.group!==f.id)
        }
        b.families=b.families.filter(x=>x!==f)
        b.passes=b.passes.filter(x=>x.scope!==f.id)
      }else if(a.type==='photos'){
        const member=participant(f,a.target)
        check(member && f.owner===me && typeof a.allow==='boolean')
        member.photos=a.allow
      }else if(a.type==='member'){
        const member=participant(f,a.target)
        check(member && a.target!==f.owner && (me===f.owner||me===a.target && !a.level))
        if(a.level){
          check(a.level==='reader'||a.level==='writer')
          member.level=a.level
        }else removeMember(b,f,a.target)
      }else return contribute(f,me,a,now)
    }
  }
  return ''
}
function removeMember(b:CareData,f:Family,id:string){
  for(const m of f.members)forget(b,m.id,id)
  f.members=f.members.filter(x=>x.id!==id)
  f.events=f.events.filter(x=>x.visitorId!==id || x.kind!=='letter' || x.visibility!=='private')
  for(const t of f.tasks)if(t.assignee===id)delete t.assignee
}
export function maintain(b:CareData,users:User[],now:number){
  const alive=new Set(users.filter(x=>x.expires>now).map(x=>x.id))
  let dirty=tick(b,now,alive)
  // Retired test records are never served. Preserve their original identity expiry. See 2026-12-31-product-direction.md.
  const legacy=b as CareData & {sheets?:{boards:{owner:string}[];links:unknown[]}}
  if(legacy.sheets){
    const records=legacy.sheets.boards.filter(record=>alive.has(record.owner))
    if(legacy.sheets.links.length||legacy.sheets.boards.length!==records.length||!records.length)dirty=true
    if(records.length)legacy.sheets={boards:records,links:[]}
    else delete legacy.sheets
  }
  for(const f of b.families)for(const m of f.members)if(!alive.has(m.id)){removeMember(b,f,m.id);dirty=true}
  function keep<T>(arr:T[],fn:(t:T)=>boolean){
    const kept=arr.filter(fn)
    if(kept.length!==arr.length)dirty=true
    return kept
  }
  b.plans=keep(b.plans,x=>alive.has(x.owner))
  b.families=keep(b.families,x=>alive.has(x.owner))
  b.passes=keep(b.passes,x=>alive.has(x.owner)&&x.expires>now)
  b.jobs=keep(b.jobs,x=>alive.has(x.owner)&&alive.has(x.recipient.id))
  b.files=keep(b.files,x=>alive.has(x.owner))
  for(const f of b.files)f.grants=keep(f.grants,m=>alive.has(m.id))
  return prune(b,alive,now)||dirty
}
