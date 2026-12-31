import { bans, cast, catalog, jobs, styles, tricks, cues } from '@/mock/rehearsal'

export { bans, cast, catalog, jobs, styles, tricks, cues }
export type Setup = { nickname: string; style: number; budget: number; bans: string[]; cameo?: string }
export const sample: Setup = {nickname:'王富贵', style:0, budget:100, bans:[]}
export type Slot = { guest: number | null; prop: string; cut?: boolean }
export type Show = Setup & {
  id:string; edition:number; revision:number; expires:number
  phase:'plan'|'review'|'playing'|'paused'|'done'
  trick?:{cue:number;id:number}
  cue:number; heckle:boolean; slots:Slot[]; note:string
  tickets:(string|null)[]; votes:(number|null)[]; comments:string[]
}
export const phaseText = {plan:'排节目',review:'等本人拍板',playing:'开演中',paused:'暂停中',done:'已谢幕'}
export function uuid(){
  if(crypto.randomUUID)return crypto.randomUUID()
  const bytes=crypto.getRandomValues(new Uint8Array(16))
  bytes[6]=(bytes[6]&15)|64
  bytes[8]=(bytes[8]&63)|128
  return Array.from(bytes,(byte,i)=>([4,6,8,10].includes(i)?'-':'')+byte.toString(16).padStart(2,'0')).join('')
}
const vacant = (i:number):Slot => ({guest:null, prop:catalog[i][0].id})
export function createShow(input:Setup, now:number, preset?:'sample'|'group'|Show):Show {
  const nickname = input.nickname.trim()
  if (!nickname || nickname.length>12 || !styles[input.style] || !Number.isSafeInteger(input.budget)
    || input.budget<0 || input.bans.some(b=>!bans.includes(b))) throw Error('请检查昵称、风格和预算')
  const replay = typeof preset==='object' ? preset : null
  const filled = preset==='sample' || preset==='group'
  return {
    nickname,style:input.style,budget:input.budget,bans:[...input.bans],cameo:input.cameo,
    id:uuid(),edition:(replay?.edition??0)+1,revision:0,expires:now+86400000,
    phase:filled?'review':'plan',cue:0,heckle:false,note:'',
    tickets:cast.map(()=>filled?uuid():null), votes:filled?[1,3,3,0]:cast.map(()=>null),
    comments:filled?['本场没有彩蛋，本人随时破壳。','骑完记得还，超区费比车贵。','本人要是接话，按捧哏收费。','等一下，刚下的虾滑还没浮起来。']:cast.map(()=>''),
    slots:jobs.map((_,i)=>{
      const id = filled ? (i===0 && preset==='group'?'group':catalog[i][1].id) : replay?.slots[i].prop
      return id && allowed(input,i,id) && !replay?.slots[i].cut ? {guest:filled?i:null,prop:id} : vacant(i)
    }),
  }
}
export const allowed = (s:Setup,i:number,id:string)=>catalog[i]?.find(p=>p.id===id && !(p.ban && s.bans.includes(p.ban)) && !(p.id==='group' && s.bans.includes('不聊工作')))
export const propAt = (s:Show,i:number)=>allowed(s,i,s.slots[i].prop) ?? catalog[i][0]
export const countVotes = (s:Show,i:number)=>s.votes.filter(v=>v===i).length
export const played = (s:Show,i:number)=>!s.slots[i].cut && (s.phase!=='done'||i<=s.cue)
export const total = (s:Show)=>s.slots.reduce((sum,_,i)=>sum+(played(s,i)?propAt(s,i).price:0),0)
export const statusOf = (s:Show,i:number)=>s.slots[i].cut?'本人否决':!played(s,i)?'未演出':s.slots[i].guest===null?'剧组补位':cast[s.slots[i].guest]
export const guestIndex = (s:Show,ticket:string,now:number)=>ticket && now<s.expires?s.tickets.indexOf(ticket):-1
export type Action =
  | {type:'invite'|'revoke'|'release'|'vote'|'cut'; index:number}
  | {type:'choose'; index:number; prop:string}
  | {type:'trick'; id:number}
  | {type:'comment'; text:string}
  | {type:'review'|'return'|'raise'|'start'|'rise'|'pause'|'resume'|'next'|'end'}

function ensure(ok:unknown,message='这一步只允许本人操作，或节目单已锁定。'):asserts ok {
  if(!ok) throw Error(message)
}
// Only mutate an isolated transaction copy. See 2026-12-30-local-rehearsal-and-merit.md
export function act(s:Show, revision:number, ticket:string|null, a:Action, now:number, unlocked:(key:string)=>boolean=()=>false){
  const host = ticket===null
  const who = host ? -1 : guestIndex(s,ticket,now)
  ensure(host || who>=0,'邀请已失效，请联系发起人。')
  ensure(revision===s.revision,'节目单已更新，请按最新空位重试。')
  const planning=s.phase==='plan', live=s.phase==='playing'||s.phase==='paused'
  const i='index' in a?a.index:-1
  const slot=s.slots[i]
  if('index' in a) ensure(Number.isInteger(i) && slot,'没有这个岗位。')
  const resetVotes=(index:number)=>{s.votes=s.votes.map(v=>v===index?null:v)}
  const clear=(index:number)=>{s.slots[index]=vacant(index);resetVotes(index)}
  switch(a.type){
    case 'invite':
      ensure(host && planning && !s.tickets[i] && now<s.expires,'邀请已发出或已截止。')
      s.tickets[i]=uuid()
      break
    case 'revoke': {
      ensure(host && s.tickets[i])
      s.tickets[i]=null
      if(planning||s.phase==='review'){
        const pos=s.slots.findIndex(p=>p.guest===i)
        if(pos!==-1)clear(pos)
        s.comments[i]=''; s.votes[i]=null
        s.phase='plan'; s.note='邀请已撤销，空岗由剧组补位。'
      }
      break
    }
    case 'release':
      ensure(planning && (host || slot.guest===who))
      clear(i)
      break
    case 'choose':
      ensure(planning && (slot.guest===null || slot.guest===who),'岗位已经被抢走，换个空位吧。')
      ensure(host || s.slots.every((p,j)=>i===j || p.guest!==who),'一人一岗，请先让出原岗位。')
      ensure(allowed(s,i,a.prop),'道具碰到了本场禁区。')
      s.slots[i]={guest:host?null:who,prop:a.prop}
      resetVotes(i)
      break
    case 'vote':
      ensure(!host && planning && slot.guest!==null && slot.guest!==who && !slot.cut,'只能投给其他好友的有效节目。')
      s.votes[who]=s.votes[who]===i?null:i
      break
    case 'comment':
      ensure(!host && planning && a.text.trim().length<=60)
      s.comments[who]=a.text.trim()
      break
    case 'review':
      ensure(host && planning)
      s.phase='review';s.note=''
      break
    case 'return':case 'raise':
      ensure(host && s.phase==='review')
      s.phase='plan'
      if(a.type==='raise')s.budget+=100
      s.note=a.type==='raise'?'本人加了 100 枚纸币。经费到位，重新排戏！':'本人不同意。请各位编剧保住自己的饭碗。'
      break
    case 'rise':case 'start':
      ensure(host && s.phase==='review' && s.slots.some(x=>!x.cut),'至少保留一个节目，请退回修改。')
      s.phase='playing';s.heckle=a.type==='rise';s.cue=s.slots.findIndex(x=>!x.cut)
      break
    case 'cut':
      ensure(host && (s.phase==='review'||live && i===s.cue) && !slot.cut)
      slot.cut=true;resetVotes(i)
      break
    case 'trick':
      ensure(host && live && !s.trick && !s.slots[s.cue].cut && tricks[a.id] && unlocked(tricks[a.id].key),'本幕无法使用这件道具。')
      s.trick={cue:s.cue,id:a.id}
      break
    case 'pause':
      ensure(host && s.phase==='playing')
      s.phase='paused';break
    case 'resume':
      ensure(host && s.phase==='paused')
      s.phase='playing';break
    case 'next': {
      ensure(host && s.phase==='playing')
      const next=s.slots.findIndex((p,j)=>j>s.cue && !p.cut)
      if(next===-1)s.phase='done'
      else s.cue=next
      break
    }
    case 'end':
      ensure(host && live)
      s.phase='done';break
  }
  s.revision++
}

export function ruling(s:Show) {
  const ids=s.slots.flatMap((slot,i)=>played(s,i)?[slot.prop]:[])
  const has=(id:string)=>ids.includes(id)
  if(!ids.length)return '本人全票否决了自己的葬礼，决定先回家吃饭。'
  if(s.style===2)return '有人带走一枝花，有人记住一个笑话。明年老地方，再坐一桌。'
  if(s.style===1)return '永生试用到期。本人卸载了生死簿，重启后竟然还能用。'
  if(has('group') && has('pot'))return '周报一烧，锅开了。全组第一次觉得写的东西有用。'
  if(has('bike') && has('pot') && s.heckle)return '遗言已更正：毛肚七上八下，单车替我还一下。'
  if(has('bike') && has('pot'))return '灵车计费两块，蘸料收费八块。本人走得很不划算。'
  if(has('annual') && s.heckle)return '本人当场复活，被记迟到半天。死了都没请到假。'
  if(has('bike'))return '无常拒绝接单。理由：超出还车范围，阴间暂无停车点。'
  if(has('pot'))return '法医没来，服务员先来了。他问：这位躺着的也算茶位吗？'
  if(has('comic'))return '司仪鞠了三个躬，本人返了四次场。演出被迫按连续剧报批。'
  if(total(s)===0)return '一分钱没花，主角自己来，自己走，走前还顺走一把瓜子。'
  if(total(s)>s.budget)return '阎王看完账单，默默把本人划回了阳间的报销队伍。'
  return s.heckle?'来宾起立默哀，主角也跟着站了起来。':'谢幕时才发现，主持人把返场券塞进了本人兜里。'
}

export function program(s:Show,names=false,comments=false){
  ensure(s.phase==='done')
  function publicLine(text:string){
    const masked=text.replace(/[\r\n\u2028\u2029\u202a-\u202e\u2066-\u2069]/g,' ').replace(/(?:\+?\d[\d -]{5,}\d)|\S+@\S+/g,'[已隐藏]')
    return names?masked:[s.nickname,...cast].reduce((line,name)=>line.split(name).join('某某'),masked)
  }
  return ['生前彩排 · 虚构', (names?publicLine(s.nickname)+' 的':'')+styles[s.style][0]+' · 第 '+s.edition+' 版',ruling(s),
    ...s.slots.map((p,i)=>jobs[i]+' / '+propAt(s,i).label+(!played(s,i)||names?' · '+statusOf(s,i):'')+
      (p.cut||!played(s,i)?'':' · '+countVotes(s,i)+' 票')),
    '虚拟账单 '+total(s)+' 枚纸币 · 无实际交易',
    ...(comments?s.comments.map((c,i)=>c?(names?cast[i]:'好友')+'：'+publicLine(c):'').filter(Boolean):[]),
  ].join('\n')
}
