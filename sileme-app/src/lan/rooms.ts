import { direct, emptyCrew, release } from '@/lan/retakes'
import { allowed } from '@/lib/farewell'
import { act, cast, createShow, type Show, type Action } from '@/lib/rehearsal'
import { type Packet, isKind } from '@/lib/pilot'
import { format,isProgram } from '@/mock/programs'
import { digest, uid, log, short, touch, member, requireOk as check, elapsed, closeRoom, type Room, type Archive, type User } from '@/lan/model'

const emptyComic=():NonNullable<Room['comic']>=>({chain:[],responses:{},props:{}})
const configured=Number(process.env.PILOT_STAGE_LIMIT??12)
export const stageLimit=Number.isInteger(configured)&&configured>=2&&configured<=100?configured:12
export const capacity=(r:Room)=>r.show||r.bill?5:r.kind==='family'?12:stageLimit
function participant(u:User,slot:number,alias:string) {
  return {id:u.id,slot,alias,muted:false,online:false}
}
export function createRoom(b:Archive,u:User,input:Extract<Packet,{op:'create'}>,now:number,replay?:Show) {
  const {kind,family,setup}=input
  check(isKind(kind))
  if(kind==='family')check((family==='1'||family==='2') && u.roles.includes(family),'请先获得这间纪念馆的主持授权')
  else check(u.roles.includes('club'),'请先申请好友局权限')
  const circle=input.circle
  if(circle!==undefined){
    const f=b.care?.families.find(x=>x.id===circle)
    check(kind==='family'&&f&&f.memorial===family&&f.members.some(m=>m.id===u.id&&m.level!=='reader'),'请由本馆管理或共建成员申请主持')
  }
  const start=input.start??now
  check(Number.isSafeInteger(start) && start>=now-30000 && start<now+86400000,'请选择未来一天内的时间')
  check(!b.rooms.some(r=>r.state!=='closed' && r.show?.phase!=='done' && r.kind===kind && (kind==='family'?family===r.family&&circle===r.circle:u.id===r.owner)
    && Math.abs(r.start-start)<3600000),'这个时段已有安排，请先结束上一场或错开一小时')
  check(b.rooms.filter(r=>r.state!=='closed').length<16,'联调已满，请稍后再试')
  let show:Show|undefined
  const bill=input.bill
  if(input.dress)check(input.dress===true&&bill&&u.skin?.wear,'请先取得并穿戴外观')
  if(bill!==undefined){
    check(kind==='rehearsal'&&!setup&&!replay&&!input.start&&!input.club&&allowed(bill),'请重新选择公开节目')
  }else if(kind==='rehearsal'){
    const data=replay??setup
    check(data && Array.isArray(data.bans) && data.bans.length<=4 && Number.isInteger(data.style) && data.budget<=100000)
    show=createShow({nickname:short(data.nickname,12),bans:data.bans,style:data.style,budget:data.budget},start,replay)
  }
  const id=show?.id??uid()
  const room:Room={
    kind,scriptVersion:isProgram(kind)?format.version:undefined,family:kind==='family'?family:undefined,circle,sponsor:circle?u.id:undefined,id,owner:u.id,state:'waiting',start,ends:start+86400000,
    seq:1,eventId:uid(),type:'create',round:id,epoch:1,
    scope:input.club && isProgram(kind)?'club':'invite',
    media:'none',mic:true,interactive:true,floating:kind!=='family',messages:[],tickets:[],banned:[],
    bill:bill?{template:bill.template,cues:bill.cues,index:0}:undefined,
    people:[participant(u,-1,'主持人')],show,began:bill?now:0,counts:[0,0,0,0],votes:{},cooldown:{},
  }
  if(room.bill){
    if(input.dress)room.bill.dressed=true
    room.state='running';room.crew=emptyCrew(room.bill.cues.length)
  }
  b.rooms.unshift(room)
  log(b,u.id,'开设场次',id)
  return id
}
export function joinRoom(b:Archive,u:User,p:Extract<Packet,{op:'join'}>,now:number){
  const r=b.rooms.find(x=>x.id===p.id)
  check(r && r.kind===p.kind && r.ends>now && r.state!=='closed' && !r.banned.includes(u.id))
  if(member(r,u.id))return r.id
  const ticket=p.token && r.tickets.find(t=>!t.bound && t.expires>now && t.hash===digest(p.token!))
  if(!ticket)check(r.scope==='club' && u.roles.includes('club') && !u.blocked.includes(r.owner))
  check(r.people.length<capacity(r),'场次已满')
  const slot=ticket?ticket.slot:r.people.length
  if(ticket)ticket.bound=u.id
  const alias=r.show?cast[slot]:r.kind==='family'?'亲友 '+u.id.slice(0,4):'看客 '+u.id.slice(0,4)
  r.people.push(participant(u,slot,alias))
  touch(r,'join')
  return r.id
}
function remove(r:Room,target:string,ban:boolean,now:number){
  const m=member(r,target)
  check(m && target!==r.owner)
  release(r,target)
  if(ban)r.banned.push(target)
  r.people=r.people.filter(x=>x.id!==target)
  r.tickets=r.tickets.filter(t=>t.bound!==target)
  r.messages=r.messages.filter(post=>post.from!==target)
  if(r.handoff===target)delete r.handoff
  if(r.show)act(r.show,r.show.revision,null,{type:'revoke',index:m.slot},now)
  if(r.applause)delete r.applause[target]
  if(ban&&r.comic){
    const index=r.comic.chain.findIndex(s=>s.by===target)
    if(index>=0&&elapsed(r,now)<format.stages[3])r.comic.chain.splice(index)
    delete r.comic.responses[target]
  }
  if(elapsed(r,now)<format.stages[3] && ban)delete r.votes[target]
}
function issue(r:Room,p:Extract<Packet,{op:'ticket'}>,now:number){
  check(!r.crew?.done)
  check(typeof p.token==='string' && /^[a-f\d-]{36}$/.test(p.token))
  r.tickets=r.tickets.filter(t=>t.bound || t.expires>now)
  check(r.tickets.filter(t=>!t.bound).length+r.people.length<capacity(r),'邀请名额已满')
  check(Number.isInteger(p.slot) && p.slot>=0 && p.slot<100000 && !r.tickets.some(t=>t.slot===p.slot))
  if(r.show)act(r.show,r.show.revision,null,{type:'invite',index:p.slot},now)
  r.tickets.push({id:uid(),hash:digest(p.token),slot:p.slot,expires:Math.min(r.ends,now+86400000)})
}
function submit(r:Room,user:string,text:string,review=false,petition=false) {
  if(review)r.messages=r.messages.filter(m=>!m.review||m.from!==user)
  check(r.messages.filter(m=>m.from===user && m.pending).length<4,'请等主持人审核后再发言')
  if(r.messages.length>=60){
    const victim=r.messages.findIndex(m=>!m.petition||m.rejected)
    check(victim>=0,'本场投稿已满')
    r.messages.splice(victim,1)
  }
  r.messages=[...r.messages,{from:user,text:short(text),id:uid(),pending:r.owner!==user,review,petition}]
}
function perform(r:Room,u:User,p:Extract<Packet,{op:'perform'}>,now:number){
  const s=r.show,m=member(r,u.id),a=p.action
  check(s && m && a && typeof a==='object' && now>=r.start)
  check(['release','vote','cut','choose','comment','review','return','raise','start','rise','pause','resume','next','end','trick'].includes(a.type))
  if(['release','vote','cut','choose'].includes(a.type))check('index' in a && Number.isInteger(a.index))
  const ticket=u.id===r.owner?null:s.tickets[m.slot]
  check(u.id===r.owner||ticket)
  if(a.type==='comment' && a.text){
    check(ticket && s.phase==='plan' && s.revision===p.revision)
    submit(r,u.id,a.text,true)
    return
  }
  act(s,p.revision,ticket,a as Action,now,key=>key==='')
  if(a.type==='comment')r.messages=r.messages.filter(x=>!x.review || x.from!==u.id)
  if(a.type==='review')r.messages=r.messages.filter(x=>!x.review || !x.pending)
  r.state=s.phase==='paused'?'paused':'running'
}
const privileged=['curtain','again','ruleLine','turn','ticket','withdraw','remove','mute','pass','cancelPass','approve','reject','interactive','floating','mic','begin','pause','resume','text','publish','finish','restart','replay','erase']
export function mutate(b:Archive,u:User,r:Room,p:Packet,now:number,online:Set<string>){
  const me=member(r,u.id), host=r.owner===u.id, stage=isProgram(r.kind)
  check(me && r.ends>now && r.state!=='closed')
  check(p.round===r.round,'场次已切换，请重新确认')
  if(privileged.includes(p.op)){
    check(host)
    if(p.op!=='finish')check(Number.isInteger(p.version)&&(p.version??-1)>=(r.controlSeq??r.seq)&&(p.version??-1)<=r.seq,'场次已更新，请核对后重试')
    log(b,u.id,p.op,r.id)
  }
  const t=elapsed(r,now), active=r.state==='running'
  if(['seat','offerLine','chat','gesture','ballot','perform','applaud','completeLine','react'].includes(p.op))check(host||(!me.muted && r.interactive),'主持人已暂停互动或禁言')
  switch(p.op){
    case 'ticket':issue(r,p,now);break
    case 'withdraw':{
      const ticket=r.tickets.find(x=>x.id===p.target && !x.bound)
      check(ticket)
      r.tickets=r.tickets.filter(x=>x!==ticket)
      if(r.show)act(r.show,r.show.revision,null,{type:'revoke',index:ticket.slot},now)
      break
    }
    case 'remove':remove(r,p.target,true,now);break
    case 'leave':remove(r,u.id,false,now);break
    case 'mute':{
      const m=member(r,p.target)
      check(m && m!==me)
      m.muted=!m.muted
      if(m.muted)release(r,m.id)
      if(m.muted)r.messages=r.messages.filter(x=>x.from!==m.id||!x.pending)
      break
    }
    case 'pass':check(r.kind==='family' && p.target!==me.id && member(r,p.target) && online.has(p.target));r.handoff=p.target;break
    case 'cancelPass':delete r.handoff;break
    case 'take':{
      check(r.kind==='family' && r.handoff===u.id)
      const prior=member(r,r.owner)!
      prior.alias='亲友 '+prior.id.slice(0,4)
      me.alias='主持人';me.muted=false;r.owner=u.id
      r.tickets=r.tickets.filter(t=>t.bound && t.bound!==u.id)
      delete r.handoff;delete r.offlineSince
      r.media='none';r.mic=true;r.epoch++;r.state='waiting'
      log(b,u.id,'接任本场主持',r.id)
      break
    }
    case 'interactive':r.interactive=!r.interactive;break
    case 'floating':r.floating=!r.floating;break
    case 'mic':check(r.kind==='family');r.mic=!r.mic;break
    case 'chat':check(!stage||active && t<format.stages[4]);submit(r,u.id,p.text);break
    case 'approve':case 'reject':case 'recall':{
      const msg=r.messages.find(x=>x.id===p.target)
      check(msg && (host||p.op==='recall' && msg.from===me.id))
      if(msg.petition && p.op!=='recall')check(active&&stage&&t<format.stages[3]&&msg.pending,'审核已截止')
      if(p.op==='reject'&&msg.petition){
        msg.pending=false;msg.rejected=true
        break
      }
      if(p.op==='approve'){
        check(msg.pending)
        if(msg.review){
          const m=member(r,msg.from),s=r.show
          check(m && s && s.tickets[m.slot] && s.phase==='plan')
          act(s,s.revision,s.tickets[m.slot],{type:'comment',text:msg.text},now)
          r.messages=r.messages.filter(x=>x!==msg)
        }else msg.pending=false
      }else r.messages=r.messages.filter(x=>x!==msg)
      break
    }
    case 'block':check(member(r,p.target) && p.target!==me.id)
      u.blocked=u.blocked.includes(p.target)?u.blocked.filter(id=>id!==p.target):[...u.blocked,p.target]
      break
    case 'report':check(!p.target||member(r,p.target));b.reports.unshift({id:uid(),room:r.id,by:u.id,target:p.target||r.owner,reason:short(p.text),resolved:false});b.reports=b.reports.slice(0,200);break
    case 'curtain':case 'again':case 'ruleLine':case 'seat':case 'offerLine':
      if(p.op==='curtain')r.tickets=r.tickets.filter(t=>t.bound)
      direct(r,u.id,p)
      break
    case 'turn':
      check(r.bill&&!r.crew?.done&&active&&Number.isInteger(p.index)&&p.index>=0&&p.index<r.bill.cues.length)
      r.bill.index=p.index
      break
    case 'perform':perform(r,u,p,now);break
    case 'replay':check(r.show?.phase==='done');return createRoom(b,u,{op:'create',kind:'rehearsal',requestId:p.requestId},now,r.show)
    case 'erase':check(r.show||r.bill);b.rooms=b.rooms.filter(x=>x!==r);return ''
    case 'gesture':{
      check(active && (r.kind==='family'||stage && t<format.stages[2]) && Number.isInteger(p.index) && p.index>=0 && p.index<4)
      const key=stage?u.id+'-'+p.index:u.id
      check((r.cooldown[key]??0)<=now,'先歇一秒')
      if(stage&&p.index===3)submit(r,u.id,short(p.text),false,true)
      else check(p.text===undefined)
      r.cooldown[key]=now+format.cooldown
      r.counts[p.index]++
      if(stage){
        const sheet=r.comic??=emptyComic()
        const props=sheet.props[u.id]??=[0,0,0,0]
        props[p.index]++
      }
      const actions=r.actions??={}
      actions[u.id]=(actions[u.id]??0)+1
      break
    }
    case 'completeLine':{
      check(stage&&active&&t<format.stages[2]&&r.interactive&&!me.muted,'接梗已暂停或截止')
      const sheet=r.comic??=emptyComic()
      const n=sheet.chain.length
      check(p.seat===n&&n<3&&[0,1,2].includes(p.pick),'这句已有朋友接上，请看下一句')
      check(!n||sheet.chain[n-1].by!==u.id,'轮到另一位朋友了')
      sheet.chain.push({by:u.id,pick:p.pick})
      break
    }
    case 'react':{
      check(stage&&active&&t>=format.stages[3]&&t<format.stages[4]&&r.interactive&&!me.muted&&[0,1,2].includes(p.pick))
      const sheet=r.comic??=emptyComic()
      sheet.responses[u.id]=p.pick
      break
    }
    case 'applaud':{
      const m=r.messages.find(x=>x.id===p.target)
      check(stage&&active&&t<format.stages[3]&&m?.petition&&!m.pending&&!m.rejected&&!u.blocked.includes(m.from))
      const likes=r.applause??={}
      if(likes[u.id]===m.id)delete likes[u.id]
      else likes[u.id]=m.id
      break
    }
    case 'ballot':check(stage && active && t>=format.stages[2] && t<format.stages[3] && [0,1,2].includes(p.index),'当前不在投票时段');r.votes[u.id]=p.index;break
    case 'begin':case 'publish':case 'text':{
      check(!b.rooms.some(o=>o!==r && o.state!=='closed' && o.state!=='waiting' && o.family && o.family===r.family&&o.circle===r.circle),'该家庭已有场次在进行')
      check(now>=r.start && (stage?p.op==='begin' && r.state==='waiting':r.kind==='family' && p.op!=='begin'),'未到开场时间或场次不匹配')
      if(stage)check(!b.rooms.some(o=>o!==r && o.kind===r.kind && o.owner===u.id && (o.state==='running'||o.state==='paused')))
      r.began=now;r.state='running';delete r.paused
      r.media=stage?'none':p.op==='text'?'text':'connecting';r.epoch++
      break
    }
    case 'restart':
      check(stage && t===format.stages[5]);delete r.settledAt;r.actions={};r.applause={};r.comic=emptyComic();r.round=uid();r.began=now;r.counts=[0,0,0,0];r.messages=[];r.votes={};r.cooldown={};break
    case 'pause':
      check(!r.bill && !r.show && active && (!stage||t<format.stages[5]))
      // Resuming shifts the start time. Keep the actual verdict date for late joiners.
      if(stage&&t>=format.stages[3])r.settledAt??=r.began+format.stages[3]*1000
      r.paused=now;r.state='paused';r.epoch++;break
    case 'resume':check(!r.show && r.state==='paused' && r.paused);r.began+=now-r.paused;delete r.paused;r.state='running';r.epoch++;break
    case 'finish':closeRoom(r);return r.id
    default:throw Error('操作未开放')
  }
  touch(r,p.op==='gesture'?'gesture-'+p.index:p.op)
  return r.id
}
