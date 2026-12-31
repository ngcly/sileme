import { alternatives, recut, type Crew } from '@/lib/farewell'
import { requireOk as check, uid, type Room } from '@/lan/model'
import type { Packet } from '@/lib/pilot'

export const emptyCrew=(size:number):Crew=>({seats:Array<string|null>(size).fill(null),offers:[],done:false,edition:1,changed:[]})

export function release(r:Room,id:string){
  if(!r.crew)return
  r.crew.seats=r.crew.seats.map(x=>x===id?null:x)
  r.crew.offers=r.crew.offers.filter(o=>o.actor!==id)
}
export function direct(r:Room,actor:string,p:Packet){
  const b=r.bill
  check(b&&r.state==='running')
  const c=r.crew??=emptyCrew(b.cues.length)
  if(p.op==='again'){
    check(actor===r.owner&&c.done)
    r.round=uid()
    c.done=false;c.edition++;c.offers=[];b.index=0
    return
  }
  check(!c.done,'本版已谢幕')
  if(p.op==='curtain'){
    check(actor===r.owner)
    c.done=true
    c.offers.forEach(o=>{if(o.state==='pending')o.state='declined'})
    return
  }
  if(p.op==='ruleLine'){
    const o=c.offers.find(x=>x.id===p.target&&x.state==='pending')
    check(actor===r.owner&&o&&typeof p.yes==='boolean'&&c.seats[o.index]===o.actor,'提议已撤回或处理')
    if(!p.yes){o.state='declined';return}
    check(alternatives(b,o.index).includes(o.cue),'节目有变，请重新提议')
    recut(b,o.index,o.cue)
    if(!c.changed.includes(o.index))c.changed.push(o.index)
    o.state='approved'
    return
  }
  check(actor!==r.owner&&(p.op==='seat'||p.op==='offerLine'))
  const i=p.index
  if(p.op==='seat'&&i===-1){release(r,actor);return}
  check(Number.isInteger(i)&&i>=0&&i<b.cues.length&&alternatives(b,i).length,'这幕只供观看')
  if(p.op==='seat'){
    check(!c.seats[i]&&!c.seats.includes(actor),'角色已有人，请刷新')
    c.seats[i]=actor
    return
  }
  check(c.seats[i]===actor&&alternatives(b,i).includes(p.cue),'请先接对应角色，再从预设中选一句')
  check(!c.offers.some(o=>o.actor===actor&&o.state==='pending'),'请等本人回应')
  c.offers=c.offers.filter(o=>o.actor!==actor)
  c.offers.push({id:uid(),actor,index:i,cue:p.cue,state:'pending'})
}
