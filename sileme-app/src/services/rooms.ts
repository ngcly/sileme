import { booked,reserve,tomorrow } from '@/services/tickets'
import { format, programs, nextProgram, type Program } from '@/mock/programs'
import { dateKey, readLocal, saveLocal } from '@/services/local'

export const stages = format.stages
export const labels = ['入场','互动','投票','宣判','判词','已结束']
export function phase(seconds:number) {return stages.filter(s=>s<=seconds).length-1}
export function seconds(s:Session,now=Date.now()) {
  return Math.max(0,Math.min(180,Math.floor(((s.paused??now)-s.start)/1000)))
}
export type Session = {
  round:string; version:number; id: Program['id']; start:number; paused?:number; votes:Record<string,number>
  counts:number[]; cooldown:number[]; messages:string[]; petition?:string
  liked?:boolean; booked?:boolean; previous:string[]; ids:string[]; report?:string
}
type Action = {kind:'prop'|'vote';index:number;text?:string} | {kind:'chat';text:string} |
  {kind:'pause'|'advance'|'like'|'book'|'restart'}
const key=(id:Session['id'])=>'room:v2:'+id
// A local demo on a LAN may run without secure-context UUID support.
let sequence = 0
const localId = () => globalThis.crypto?.randomUUID?.() ?? String(Date.now())+'-'+(++sequence)
const memory=new Map<string,Session>()
export function start(id:Session['id'],now=Date.now()):Session {
  return {round:localId(),version:format.version,id,start:now,votes:{},counts:[0,0,0,0],cooldown:[0,0,0,0],messages:[],previous:[],ids:[]}
}
function prior(id:Session['id']) {
  const session=memory.get(id) ?? readLocal<Session|null>(key(id),null,true)
  return session?.id===id && session.version===format.version && Number.isFinite(session.start) && session.counts?.length===4 && Array.isArray(session.ids) ? session:null
}
export function reservation(id:Session['id']) {
  return booked(id)
}
export function phaseTitle(id:Session['id']){
  const s=prior(id)
  return s?labels[phase(seconds(s))]:'待入场'
}
export function join(id:Session['id']){
  const s=prior(id) ?? start(id)
  persist(s)
  return s
}
function persist(s:Session){
  memory.set(s.id,s)
  return saveLocal(key(s.id),s,true)
}
export function verdict(program:Program,votes:Session['votes']){
  const totals=program.options.map((_,i)=>Object.values(votes).filter(n=>n===i).length)
  const top=Math.max(...totals)
  const index=totals.indexOf(top)
  if (!top) return ['无人投票，休庭','司仪合上了空白卷宗。']
  if (totals.filter(t=>t===top).length>1) return ['平票，择日再审','司仪没有加票权。']
  return [program.results[index],program.lines[index]]
}
// The family waiting room has no Program and cannot dispatch an entertainment event.
export function apply(s:Session,action:Action,id:string,now:number):Session {
  const program=programs.find(p=>p.id===s.id)
  if (!program || s.ids.includes(id)) return s
  const at=phase(seconds(s,now))
  const next={...s,ids:[...s.ids.slice(-199),id]}
  switch(action.kind) {
    case 'restart':
      if (at<4) return s
      return {...start(s.id,now),previous:[verdict(program,s.votes)[0],...s.previous].slice(0,10)}
    case 'advance':
      if (at>=5) return s
      next.start=(s.paused??now)-stages[at+1]*1000
      break
    case 'pause':
      if(at>=5) return s
      if (s.paused!==undefined) { next.start+=now-s.paused; delete next.paused }
      else next.paused=now
      break
    case 'prop': {
      const i=action.index
      if (at>1 || !program.actions[i] || s.cooldown[i]>now || s.paused!==undefined) return s
      next.counts=[...s.counts]
      next.counts[i]++
      next.cooldown=[...s.cooldown]
      next.cooldown[i]=now+format.cooldown
      if (i===3) {
        if(!action.text?.trim()) return s
        next.petition=action.text.trim().slice(0,60)
      }
      break
    }
    case 'vote':
      if(at!==2 || !program.options[action.index] || s.paused!==undefined) return s
      next.votes={...s.votes,me:action.index}
      break
    case 'chat':
      if (at>=4 || !action.text.trim() || s.paused!==undefined) return s
      next.messages=[...s.messages.slice(-29),action.text.trim().slice(0,60)]
      break
    case 'like':
      if(at!==3 || s.paused!==undefined) return s
      next.liked=!s.liked
      break
    case 'book':
      if(at<4)return s
      next.booked=!s.booked
      break
  }
  if (phase(seconds(next,now))>=3 && !s.report) next.report=dateKey(new Date((at>=3?s.start:next.start)+stages[3]*1000))
  return next
}
export function dispatch(s:Session,action:Action){
  const now=Date.now()
  if (prior(s.id)?.round !== s.round) return {next:s,error:'场次已更新，请退出重进'}
  const next=apply(s,action,localId(),now)
  if(next===s) return {next,error:'操作未确认，请检查时间或稍后再试'}
  if(action.kind==='book'&&!reserve(nextProgram(s.id).id,!!next.booked))return {next:s,error:'未能保存预约'}
  const recorded=persist(next)
  return {next,error:recorded?'':'仅本次有效，刷新后可能丢失'}
}
export function weekendReply(day:string) {
  const ticket=tomorrow(day)
  if(ticket){
    if(ticket.id!=='weekend')return '结案回音 · '+ticket.title+'。'+(ticket.line??'')
    const final=ticket.outcome??programs.find(p=>p.id==='weekend')!.results.findIndex(x=>x===ticket.title)
    const response=['周一延期获批，周二已申请工伤。','双休复活了，周六还在找另一只拖鞋。','假条已获批，审批人正在休假。'][final]
    return '周末回执 · '+(response??'司仪说下回再议。')+' 判词 · '+ticket.title
  }
  const s=prior('weekend')
  return s && seconds(s)>=120 && s.votes.me!==undefined &&
    dateKey(new Date(day+'T12:00'),-1)===(s.report??dateKey(new Date(s.start+120000)))
    ? '周末回执 · 批复有效，老板未采纳。' : ''
}
