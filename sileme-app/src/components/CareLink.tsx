import { ChevronRight, ShieldCheck } from 'lucide-react'
import { useNavigation } from '@/contexts'
import { pilot, sectionUrl, useCare } from '@/services/care'
import { stamp } from '@/lib/care'

export function CareLink({tasks=false,page='care',title='亲友守护 · 局域网'}:{tasks?:boolean;page?:'care'|'memorial'|'planning';title?:string}){
  const {setCurrentPage}=useNavigation()
  return <a className="flex items-center justify-between gap-2 text-brand font-semibold min-h-12 py-3" href={sectionUrl(page)+(tasks?'&panel=tasks':'')}
    onClick={e=>{if(pilot&&!tasks){e.preventDefault();setCurrentPage(page)}}}><ShieldCheck size={19}/><span className="flex-1">{title}</span><ChevronRight size={17}/></a>
}
export function GuardStatus(){
  const c=useCare()
  return <GuardCard c={c}/>
}
export function GuardCard({c,primary=false}:{c:ReturnType<typeof useCare>;primary?:boolean}){
  const p=c.v?.plan, x=p?.active
  const inbox=c.v?.inbox.filter(j=>!j.closed && !j.ack)??[]
  const pending=c.pending.length>0
  return <div>
    {!primary&&<CareLink/>}
    {c.lost && <><p role="alert">局域网未连接 · 状态可能有变{c.v?' · 上次核对 '+stamp(c.v.now):' · 暂无核对记录'}</p>
      <button className="guard-retry" onClick={()=>void c.refresh()}>重新核对</button></>}
    {pending && <p role="status">本机已记录，待同步，提醒可能仍会发出。</p>}
    {c.error && <small>{c.error}</small>}
    {inbox.map(j=><strong className="block text-alert" key={j.id}>{j.name} · {j.drill?'演练':'漏签提醒'}待确认</strong>)}
    {c.v?.outbox.filter(j=>j.ack&&j.cycle===x?.id).map(j=><small key={j.id}>{j.recipient.name}已签收提醒 · {stamp(j.ack!)}</small>)}
    {x && !x.confirmed && c.v && c.v.now>=x.due && <strong role="alert" className="text-alert">{c.v.now<x.cutoff?'已到截止时间，请确认平安':'已过宽限期，查看亲友提醒进度'}</strong>}
    {p && <><small>{p.name} · {c.lost?'离线，需核对':p.paused?'计划暂停':x?.confirmed?'本周期已同步':'待确认'}{p.drill?' · 演练中':''}</small>
      <small>{p.contacts.map(m=>m.name).join('、')||'待邀请'}{x?(x.confirmed?' · 下次截止 ':' · 截止 ')+stamp(x.confirmed && x.next?x.next:x.due,p.zone)+' '+p.zone:''}</small>
      {x && !x.confirmed && <small>确认本周期平安，解除站内提醒。断网时仅排队，提醒仍可能发出。</small>}
      {x && !x.confirmed && <button className={primary?'solid':'light'} disabled={pending||c.busy} onClick={()=>void c.confirm(x)}>向亲友报平安</button>}</>}
  </div>
}
