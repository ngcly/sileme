import type { Family } from '@/lib/care'

export type Team=Pick<Family,'id'|'owner'|'members'|'tasks'> & {personal?:true}
export const guide=[
  {text:'商定联络人，记下负责跑腿和记录的家人',ref:'team',article:'visit'},
  {text:'查官方名录，向窗口核对地点和办理时间',ref:'directory',article:'directory'},
  {text:'核对所需证件、适用条件和减免范围',ref:'support',article:'documents'},
  {text:'索取书面报价，分清自选项目和附加费用',ref:'price',article:'quote'},
  {text:'核对服务时间、交付方式、改期和退款约定',ref:'terms',article:'delivery'},
  {text:'核对交付内容，保存结算清单与回执',ref:'price',article:'receipt'},
] as const
export const catalog=[
  {id:'bouquet',title:'纪念花束',unit:'束',price:8800,detail:'浅色应季花材，交付数量清单。'},
  {id:'album',title:'家庭纪念册',unit:'本',price:12800,detail:'示例相册排版和印制，使用内置样张。'},
  {id:'visit',title:'代为祭扫',unit:'次',price:16800,detail:'整理、献花和文字回执，无真实墓址或现场拍摄。'},
  {id:'room',title:'告别会布置',unit:'场',price:38000,detail:'布置签到桌、留言卡和相片展示区。'},
] as const
export const vendors=['青禾礼遇','朝露花房'] as const
export const terms=['开始服务前可申请全退，交付有误可返工','允许协商改期，无法按期服务可申请全退']
export const districts=['朝阳区','海淀区','石景山区','丰台区','其他区']
export const periods=['上午','下午','全天']
// Shared Beijing service windows. See 2026-12-30-m7-continuity.md.
export function windowEnd({date,period}:Pick<Request,'date'|'period'>){
  return Date.parse(date+'T00:00:00+08:00')+([12,18,24][periods.indexOf(period)]??0)*3600000
}
export function windowError(slot:Pick<Request,'date'|'period'>,now:number,expires:number){
  const end=windowEnd(slot)
  if(!periods.includes(slot.period)||!/^\d{4}-\d{2}-\d{2}$/.test(slot.date)||!Number.isFinite(end)||localDay(Date.parse(slot.date))!==slot.date)return '请选择有效日期与时段'
  if(end<=now)return '该时段已结束，请重新选择'
  if(end>=expires)return '时段超出试点身份有效期，请选择更早的时间'
  return ''
}
export interface Reschedule {date:string;period:string;by:'owner'|'vendor'}
export const yuan=(cents:number)=>'¥'+(cents/100).toFixed(2)
export const product=(id:string)=>catalog.find(x=>x.id===id)
export interface Line {id:string;qty:number}
export interface Request {district:string;date:string;period:string;lines:Line[]}
export type Price=number|null
export interface Offer {prices:Price[];freight:Price;extra:number;terms:number;at:number;until:number}
export const money=(v:Price)=>v===null?'待问清':yuan(v)
export const delivery=(v:Price)=>v===0?'已含配送':money(v)
export function linePrice(price:Price,qty:number){return price===null?null:price*qty}
export function required(lines:Line[],prices:Price[]):Price{
  let sum=0
  for(const [i,l] of lines.entries()){
    const price=prices[i]
    if(price==null)return null
    sum+=l.qty*price
  }
  return sum
}
// Missing terms cannot turn into a free service. See 2026-12-31-m12-family-desk.md.
export function total(req:Pick<Request,'lines'>,o:Pick<Offer,'prices'|'freight'|'extra'>,extra:boolean):Price{
  const base=required(req.lines,o.prices)
  return base===null||o.freight==null?null:base+o.freight+(extra?o.extra:0)
}
export interface Bid {slot:number;offer?:Offer;previous?:Offer;declined?:boolean;available:boolean}
export const phases={
  seeking:'等待报价',quoted:'核对报价',unpaid:'待模拟支付',paying:'模拟支付处理中',paid:'等待服务方接单',
  working:'服务中',delivered:'等待家属验收',done:'已完成',cancelled:'已取消',refund:'等待退款审核',returning:'模拟退款处理中',refunded:'已退款',lost:'本次未选用',
}
export type Phase=keyof typeof phases
export interface Payment {id:string;kind:'pay'|'refund';amount:number;at:number;result?:'ok'|'failed';settled?:number}
export interface Update {at:number;who:string;text:string;slot?:number}
export interface Deal extends Request {
  reschedule?:Reschedule; expires?:number
  id:string;group:string;version:number;phase:Phase;created:number;bids:Bid[]
  history:Update[];selected?:number;order?:string;amount?:number;extra?:boolean;payments:Payment[]
}
export interface WorkPass {id:string;target:string;role:'writer'|'reader'|'provider';slot?:number;expires:number}
export interface WorkView {
  teams:(Team & {expires:number;circle:boolean;label:string})[];passes:WorkPass[];deals:Deal[]
  invite?:{role:WorkPass['role'];label:string}
}
export type ChangeOrder =
 | {op:'reschedule';date:string;period:string}
 | {op:'answerDate';accept:boolean}
 | {op:'inviteVendor';slot:number;token:string}
 | {op:'removeVendor';slot:number}
 | {op:'unbindVendor';slot:number}
 | {op:'offer';prices:Price[];freight:Price;extra:number;terms:number}
 | {op:'choose';slot:number;extra:boolean;offerAt:number;amount:number}
 | {op:'deliver'|'revise'|'requestRefund'|'denyRefund';text:string}
 | {op:'callback';payment:string;amount:number;result:'ok'|'failed'}
 | {op:'decline'|'cancel'|'pay'|'begin'|'finish'|'approveRefund'}
export type Business =
 | {op:'createTeam';name:string}
 | {op:'share';target:string;role:'writer'|'reader';token:string}
 | {op:'join';token:string;role:WorkPass['role'];name:string}
 | {op:'retract';id:string}
 | {op:'remove';group:string;member:string}
 | {op:'checklist';group:string}
 | {op:'confirmChecks';group:string;ids:string[]}
 | {op:'eraseTeam';group:string}
 | {op:'task';group:string;text:string}
 | {op:'take'|'release'|'check';group:string;task:string;done?:boolean}
 | {op:'request';group:string;request:Request}
 | ({id:string;version:number} & ChangeOrder)

export function reconcile(d:Deal){
  const sum=(kind:Payment['kind'])=>d.payments.reduce((n,p)=>n+(p.kind===kind&&p.result==='ok'?p.amount:0),0)
  const paid=sum('pay'),returned=sum('refund')
  const expected=['paid','working','delivered','done','refund','returning'].includes(d.phase)?d.amount:0
  const net=paid-returned
  return {paid,returned,net,ok:net===expected && paid<=(d.amount??0) && returned<=paid}
}
export function localDay(now:number){return new Date(now+8*3600000).toISOString().slice(0,10)}
