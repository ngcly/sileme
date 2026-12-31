import type { Cycle, Delivery, Plan, Schedule } from '@/lib/care'
import { requireOk as check, short, uid } from '@/lan/model'

export interface GuardData {plans:Plan[]; jobs:Delivery[]; faults:string[]}

export function validate(s:Schedule):Schedule {
  const {time,zone,days,grace}=s
  check(typeof time==='string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(time) && [1,2,3,7].includes(days)
    && Number.isInteger(grace) && grace>=1 && grace<=360 && typeof zone==='string' && zone.length<=60,'请检查计划时间与宽限期')
  try { new Intl.DateTimeFormat('en',{timeZone:zone}) } catch { throw Error('时区无效') }
  return {name:short(s.name,24),time,zone,days,grace}
}

// Civil clock in the selected zone. First occurrence in a fold, first valid minute in a gap.
export function deadline(s:Schedule,from:number,advance=false){
  const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:s.zone,year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'})
  function wall(ts:number){
    const [d,m,y,h,i]=fmt.format(ts).match(/\d+/g)!.map(Number)
    return Date.UTC(y,m-1,d,h,i)
  }
  const day=86400000,local=wall(from), [h,m]=s.time.split(':').map(Number)
  let target=Math.floor(local/day)*day+(60*h+m)*60000+(advance?s.days*day:0)
  for(;;){
    const offsets=[-day,day].map(diff=>wall(target+diff)-(target+diff))
    let t=target-Math.max(...offsets)
    while(wall(t)<target)t+=60000
    if(t>from)return t
    target+=advance?s.days*day:day
  }
}
export function begin(p:Plan,due:number,drill=false):Cycle {
  return {id:uid(),version:p.version,due,next:drill?undefined:deadline(p,due,true),cutoff:due+(drill?4000:p.grace*60000)}
}
export function closeJobs(b:GuardData,p:Plan,drill:boolean,now:number,reason:string) {
  for(const job of b.jobs){
    if(job.owner===p.owner && job.drill===drill && !job.closed){
      job.closed=now;job.reason=reason
    }
  }
  if(drill){
    b.faults=b.faults.filter(x=>x!==p.drill?.id)
    delete p.drill
  }
}
export function reset(b:GuardData,p:Plan,now:number,reason:string){
  closeJobs(b,p,true,now,reason)
  closeJobs(b,p,false,now,reason)
  delete p.active
  p.paused=true
  p.version++
}
export function acknowledge(b:GuardData,me:string,id:string,now:number){
  const j=b.jobs.find(x=>x.id===id && x.recipient.id===me)
  const p=b.plans.find(x=>x.owner===j?.owner)
  const person=p?.contacts.find(c=>c.id===me)
  check(j?.sent && !j.closed && person && p,'提醒已解除或授权已变更')
  j.ack??=now

}
export function safe(b:GuardData,p:Plan,cycle:string,drill:boolean,now:number){
  const c=drill?p.drill:p.active
  check(c && c.id===cycle && c.version===p.version,'周期已变更，请核对新计划后再次确认')
  if(c.confirmed)return
  check(!c.next || c.next>now,'本周期已结束，请核对新一期后确认')
  c.confirmed=now
  if(drill){
    for(const m of p.contacts){
      const ack=b.jobs.find(j=>j.cycle===c.id && j.recipient.id===m.id)?.ack
      if(ack)m.trained=ack
    }
  }else p.last=now
  closeJobs(b,p,drill,now,drill?'演练已解除':'本人已报平安')
}

// Only the SQLite writer schedules attempts. See .agents/notes/implemented/architecture/2026-12-30-care-circle.md
export function tick(b:GuardData,now:number,alive:Set<string>){
  let dirty=false
  for(const p of b.plans){
    if(!alive.has(p.owner) || p.contacts.some(c=>!alive.has(c.id))){
      reset(b,p,now,'设备身份到期，计划暂停')
      p.contacts=p.contacts.filter(c=>alive.has(c.id))
      dirty=true
      continue
    }
    if(p.active && now>=p.active.due){
      let next=p.active.next??deadline(p,p.active.due,true)
      if(p.active.confirmed || now>=next){
        // Catch up to the most recent due cycle without flooding contacts after downtime.
        while(next<=now){
          const following=deadline(p,next,true)
          if(following>now)break
          next=following
        }
        p.active=begin(p,next)
        dirty=true
      }
    }
    for(const drill of [false,true]){
      const cycle=drill?p.drill:p.active
      if(!cycle || cycle.version!==p.version || (!drill && p.paused) || cycle.confirmed || now<cycle.due)continue
      if(!cycle.reminded){cycle.reminded=now;dirty=true}
      if(now<cycle.cutoff)continue
      let due=cycle.cutoff
      for(const contact of p.contacts){
        if(now<due || (!drill && !contact.trained))break
        let j=b.jobs.find(x=>x.cycle===cycle.id && x.recipient.id===contact.id)
        if(!j){
          j={id:uid(),owner:p.owner,name:p.name,recipient:{id:contact.id,name:contact.name},
            cycle:cycle.id,drill,due,at:due,tries:0}
          b.jobs.unshift(j)
          dirty=true
        }
        if(!drill && j.ack)break
        if(!j.sent && !j.failed && !j.closed && now>=j.at){
          j.tries++
          if(drill && b.faults.includes(cycle.id)){
            j.failed=j.tries>=3
            j.at=now+2000
          }else j.sent=now
          dirty=true
        }
        if(!j.sent && !j.failed)break
        due=j.failed?now:(j.sent??now)+(drill?3000:60000)
      }
    }
  }
  return dirty
}
