import { dialogue } from '@/mock/retakes'
import { bans } from '@/mock/rehearsal'
import { slots, comedy, ordinary, exclusions, byGuest, type Option } from '@/mock/farewell'

export interface Draft {
  ids:string[]
  order:number[]
  guests:number
  budget:number
  bans:string[]
  dubs?:Record<string,number>
}
export interface Act extends Option {
  total:number
  detail:string
  cue:string
}
export type PublicBill={template:'poster'|'list';cues:string[]}
export type Projection=PublicBill & {index:number;dressed?:boolean}
export type Proposal={id:string;actor:string;index:number;cue:string;state:'pending'|'approved'|'declined'}
export type Crew={seats:(string|null)[];offers:Proposal[];done:boolean;edition:number;changed:number[]}
export const bare=(cue:string)=>cue.split('~')[0]
export const dub=(cue:string)=>Number(cue.split('~')[1]??0)

export function start({ids,budget}:{ids:string[];budget:number}):Draft{
  return {ids:[...ids],order:slots.map((_,i)=>i),guests:8,budget,bans:[]}
}
export const options=(normal:boolean)=>normal?ordinary:comedy
export function eligible(id:string,limits:string[]){
  return !limits.includes(exclusions[id])
}
function whole(n:number,min:number,max:number){
  return Number.isInteger(n)&&n>=min&&n<=max
}
function unique(list:unknown):list is unknown[]{
  return Array.isArray(list)&&new Set(list).size===list.length
}
export function valid(d:Draft|undefined,normal:boolean):d is Draft{
  if(!d||!whole(d.guests,1,99)||!whole(d.budget,0,99999)||!unique(d.bans)||!unique(d.ids)||!unique(d.order))return false
  if(d.order.length!==slots.length||!d.order.every(i=>whole(i,0,slots.length-1))||
    !d.bans.every(b=>!normal&&bans.includes(b)))return false
  const picks=options(normal).filter(x=>d.ids.includes(x.id)&&eligible(x.id,d.bans))
  if(d.dubs&& (normal||typeof d.dubs!=='object'||!Object.entries(d.dubs).every(([id,n])=>comedy.some(o=>o.id===id)&&whole(n,1,2))))return false
  return picks.length===d.ids.length&&unique(picks.map(x=>x.part))
}

const twists=[
  ['air','first','风一开，我先飘到了现场。司仪问票呢？我说在后面那口棺材里。','sedan'],
  ['sedan','late','八位师傅抬着空轿姗姗来迟。我在门口给他们签了收货，死者本人签收。','air'],
  ['pal','brief','主持人把稿子翻到最后。损友清了清嗓子，“谢谢大家。”'],
  ['pot','byo','司仪揭开锅盖，郑重宣布：“本场实行自带毛肚制。”'],
  ['pot','extra','我还阳后坐下来吃自己的席。亲友高兴了两秒，开始追讨礼金。','ice'],
  ['latte','float','冰柜忘了关。骨灰拿铁刚送到手，就多了颗本人做的冰球。','ice'],
  ['soup','policyLost','喝完汤，保险公司要我说出上辈子的保单号。我这才知道它凭什么敢保。','policy'],
  ['dance','speed','舞团在前面跑，我蹬着单车在后面追。这场告别，只有死者没跟上。','bike'],
  ['bow','last','帷幕刚落，我回来鞠了个躬。亲友以为诈尸，司仪说，这是加演。'],
] as const

export function arrange(d:Draft,normal:boolean):Act[]{
  const has=(id:string)=>d.ids.includes(id)
  const acts=d.order.flatMap(part=>{
    const x=options(normal).find(o=>o.part===part&&has(o.id))
    if(!x)return []
    const isUnit=byGuest.includes(x.id)
    const total=isUnit?x.cost*d.guests:x.id==='bike'?10:x.cost
    const detail=isUnit?x.cost+' × '+d.guests+' 人':x.id==='bike'?'骑行 2 ＋ 超区费 8':''
    return [{...x,total,detail,cue:x.id}]
  })
  const pot=acts.find(x=>x.id==='pot')
  const lean=pot && acts.reduce((n,x)=>n+x.total,0)+10*d.guests>d.budget
  if(pot){
    pot.detail=lean?'锅底 60 · 不含毛肚':'锅底 60 ＋ 毛肚 10 × '+d.guests+' 人'
    if(!lean)pot.total+=10*d.guests
  }
  if(has('air')&&has('sedan')){
    // Keep the punchline after its cause, even when the user moves another scene.
    const i=acts.findIndex(x=>x.id==='air'),j=acts.findIndex(x=>x.id==='sedan')
    if(i>j)[acts[i],acts[j]]=[acts[j],acts[i]]
  }
  const active=['first','late','extra','float','policyLost','speed']
  if(lean)active.unshift('byo')
  if(d.bans.includes('不聊工作'))active.push('brief')
  if(acts.length>1&&acts.at(-1)?.id==='bow')active.push('last')
  return acts.map(x=>{
    const t=twists.find(([id,key,,needs])=>id===x.id&&active.includes(key)&&(!needs||has(needs)))
    const voice=d.dubs?.[x.id]
    if(voice&&t?.[1]!=='brief')return {...x,line:dialogue[x.part][voice-1],cue:x.id+'~'+voice}
    return t?{...x,line:t[2],cue:t[1]}:x
  })
}
export function sum(acts:Act[]){return acts.reduce((n,x)=>n+x.total,0)}
export function verdict(acts:Act[],normal:boolean){
  if(normal)return '按心意保留喜欢的环节，费用仅供演示。'
  const has=(cue:string)=>acts.some(x=>bare(x.cue)===cue)
  if(has('late'))return '人走得比车快。八位师傅申请把工种改成送空箱。'
  if(has('brief'))return '一生浓缩成四个字。司仪甚至没来得及开麦。'
  if(has('byo'))return '锅底算我的，毛肚算各位的。总算办了场清汤寡水的身后事。'
  if(has('extra'))return '随礼原路退回，筷子麻烦再添一双。'
  if(has('bike'))return '肉身已归还，单车仍在计费。'
  if(has('policyLost'))return '保费交了一辈子，理赔要等想起来。'
  if(has('soup'))return '账算清了，孟婆一勺下去，谁付的钱又成了悬案。'
  if(has('air'))return '本人已随风散去，清洁费请找下风口结算。'
  return acts.length===1?'全场只有一个环节。亲友迟个到，就算参加了头七。':'司仪问谁对流程有意见。棺材里有只手举得很高。'
}

// Only fixed cues leave the tab. See 2026-12-31-m13-farewell.md.
export function selectPublic(acts:Act[],ids:string[],template:PublicBill['template']):PublicBill{
  const cues=acts.filter(x=>ids.includes(x.id)).map(x=>{
    const needs=twists.find(t=>t[1]===x.cue)?.[3]
    return template==='list'||(needs&&!ids.includes(needs))?x.id:x.cue
  })
  return {template,cues}
}
export function publicActs(b:PublicBill){
  return b.cues.map(cue=>{
    const t=twists.find(t=>t[1]===cue)
    const x=comedy.find(o=>o.id===(t?t[0]:bare(cue)))!
    return {...x,cue,line:b.template==='list'?'':dub(cue)?dialogue[x.part][dub(cue)-1]:t?.[2]??x.line}
  })
}
export function allowed(b:PublicBill){
  if(!b||Object.keys(b).sort().join(',')!=='cues,template'||!['poster','list'].includes(b.template)||
    !unique(b.cues)||!b.cues.length||b.cues.length>slots.length)return false
  if(!b.cues.every(c=>typeof c==='string'&&/^[a-zA-Z]+(?:~[12])?$/.test(c)))return false
  const ids=b.cues.map(c=>b.template==='poster'?twists.find(t=>t[1]===c)?.[0]??bare(c):c)
  const parts=ids.map(id=>comedy.find(o=>o.id===id)?.part)
  return !parts.includes(undefined)&&unique(parts)&&b.cues.every(c=>{
    const needs=twists.find(t=>t[1]===c)?.[3]
    return !needs||ids.includes(needs)
  })
}
export function alternatives(b:PublicBill,index:number){
  const act=publicActs(b)[index]
  if(!act)return []
  const rides=act.part===0?['bike','cab'].filter(id=>id!==act.id):[]
  const voices=b.template==='poster'&&act.cue!=='brief'?dialogue[act.part].map((_,i)=>act.id+'~'+(i+1)).filter(c=>c!==act.cue):[]
  return [...rides,...voices]
}
export function recut(b:Projection,index:number,cue:string){
  b.cues[index]=cue
  if(!dub(cue)){
    // A changed vehicle can invalidate an old two-act gag. Keep the other act private.
    b.cues=b.cues.map(c=>c==='first'?'air':c==='speed'&&cue!=='bike'?'dance':c)
    if(cue==='bike'&&b.template==='poster')b.cues=b.cues.map(c=>c==='dance'?'speed':c)
  }
  b.index=index
}
export function applyCut(d:Draft,b:Projection,changed:number[]):Draft{
  const ids=[...d.ids],dubs={...d.dubs}
  const acts=publicActs(b)
  for(const index of changed){
    const x=acts[index]
    const old=comedy.find(o=>o.part===x.part&&ids.includes(o.id))
    if(!old)continue
    ids[ids.indexOf(old.id)]=x.id
    delete dubs[old.id]
    if(dub(x.cue))dubs[x.id]=dub(x.cue)
    else delete dubs[x.id]
  }
  return {...d,ids,dubs}
}
