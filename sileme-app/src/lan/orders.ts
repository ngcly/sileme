import { windowEnd, windowError, districts, localDay, periods, product, reconcile, terms, total, vendors, type Bid, type ChangeOrder, type Deal, type Payment, type Request } from '@/lib/business'
import { requireOk as check, short, uid } from '@/lan/model'
import type { Level } from '@/lib/care'

export interface Trade extends Deal {
  bids:(Bid & {actor:string;revision:number})[]
  prior?:'paid'|'working'|'delivered'|'done'
}
export const accepting=(d:Trade)=>d.phase==='seeking'||d.phase==='quoted'
export function validate(req:Request,now:number):Request{
  const {district,date,period,lines}=req
  check(districts.includes(district)&&periods.includes(period),'请核对服务地区与时段')
  check(typeof date==='string' && /^\d{4}-\d\d-\d\d$/.test(date) && date>=localDay(now) && date<=localDay(now+30*86400000)
    && localDay(Date.parse(date))===date,'请选北京时间今天至未来 30 天的日期')
  const issue=windowError(req,now,Infinity)
  check(!issue,issue)
  check(Array.isArray(lines)&&lines.length>0 && lines.length<=4 && new Set(lines.map(l=>l.id)).size===lines.length)
  const items=lines.map(({id,qty})=>{
    check(product(id)&&Number.isInteger(qty)&&qty>0&&qty<=20,'只允许办事目录项目，每项最多 20 件')
    return {id,qty}
  })
  return {district,date,period,lines:items}
}
export function fresh(group:string,req:Request,now:number,who:string):Trade{
  return {...validate(req,now),id:uid(),group,created:now,version:1,bids:[],history:[{at:now,who,text:'建立北京询价单'}],phase:'seeking',payments:[]}
}
const cents=(n:number,min=0)=>Number.isSafeInteger(n)&&n>=min&&n<=10000000
const msg='状态已有变化，请核对最新进度'
export function orderAction(d:Trade,a:ChangeOrder & {version:number},me:string,level:Level|undefined,name:string,now:number,expires:number){
  const own=d.bids.find(b=>b.actor===me && b.available)
  const seller=own && own.slot===d.selected
  const manager=level==='owner'
  const record=(text:string,slot?:number)=>{
    d.version++
    d.history.unshift({at:now,who:own?vendors[own.slot]:name,text,slot})
  }
  function start(kind:Payment['kind']){
    check(d.amount && !d.payments.some(p=>!p.result))
    d.payments.push({id:uid(),amount:d.amount,kind,at:now})
    d.phase=kind==='pay'?'paying':'returning'
    record(kind==='pay'?'发起模拟支付':'同意全额退款，等待模拟回调')
  }
  check(manager||own)
  // Business effect deduplication also covers callbacks arriving under new request IDs.
  if(a.op==='callback'){
    const p=d.payments.find(p=>p.id===a.payment)
    check(p && p.amount===a.amount && ['ok','failed'].includes(a.result) && (manager||seller && p.kind==='refund'),'回调身份、金额或流水不匹配')
    if(p.result){check(p.result===a.result,'回调结果冲突');return}
    check(a.version===d.version && d.phase===(p.kind==='pay'?'paying':'returning'),msg)
    p.result=a.result;p.settled=now
    const ok=a.result==='ok'
    d.phase=p.kind==='pay'?(ok?'paid':'unpaid'):(ok?'refunded':'refund')
    record((p.kind==='pay'?'模拟支付':'模拟退款')+(ok?'已入账':'失败，可重试'))
    check(reconcile(d).ok,'流水异常')
    return
  }
  if(own && (a.op==='offer'||a.op==='decline')){
    check(Number.isInteger(a.version)&&a.version>=own.revision&&a.version<=d.version,msg)
    own.revision=d.version+1
  }else check(a.version===d.version,msg)
  function verify(slot:Pick<Request,'date'|'period'>){
    const issue=windowError(slot,now,expires)
    check(!issue,issue)
  }
  if(['offer','choose','pay','begin'].includes(a.op))verify(d)
  if(d.reschedule)check(['answerDate','requestRefund','cancel'].includes(a.op),'请先处理改期申请')
  switch(a.op){
    case 'reschedule':{
      check((manager||seller)&&d.phase==='paid'&&d.bids.find(b=>b.slot===d.selected)?.offer?.terms===1)
      check(a.date!==d.date||a.period!==d.period,'请选择新的时段')
      verify(a)
      d.reschedule={date:a.date,period:a.period,by:manager?'owner':'vendor'}
      record('申请改期至 '+a.date+' '+a.period+'，等待对方确认')
      break
    }
    case 'answerDate':{
      const slot=d.reschedule
      check(d.phase==='paid' && slot && (seller||manager) && typeof a.accept==='boolean')
      if(a.accept){
        check(slot.by!==(manager?'owner':'vendor'),'需由对方确认')
        verify(slot)
        d.date=slot.date;d.period=slot.period
      }
      record((a.accept?'双方同意改期至 ':'未改期，保留原时间 ')+d.date+' '+d.period)
      delete d.reschedule
      break
    }
    case 'offer':{
      check(own && accepting(d) && !own.declined && d.date>=localDay(now))
      const {prices,freight,extra,terms:index}=a
      check(Array.isArray(prices) && prices.length===d.lines.length && prices.every(n=>n===null||cents(n,1)) && prices.some(n=>n!==null) && cents(extra) && (freight===null||cents(freight))
        && Number.isInteger(index) && !!terms[index],'请填写有效的分项金额和条款')
      own.previous=own.offer
      own.offer={prices,freight,extra,terms:index,at:Math.max(now,(own.previous?.at??0)+1),until:Math.min(now+1800000,windowEnd(d),expires)}
      d.phase='quoted';record(total(d,own.offer,false)===null?'部分报价待问清':own.previous?'更新分项报价':'提交分项报价',own.slot);break
    }
    case 'decline':
      check(own && accepting(d))
      own.declined=true;delete own.offer;delete own.previous
      d.phase=d.bids.some(b=>b.offer)?'quoted':'seeking'
      record('谢绝询价',own.slot);break
    case 'choose':{
      const bid=d.bids.find(x=>x.slot===a.slot && x.available)
      const o=bid?.offer
      check(manager && accepting(d) && o && o.until>now && o.at===a.offerAt,'报价已变更、失效或无权确认')
      check(typeof a.extra==='boolean' && (!a.extra || o.extra>0))
      const amount=total(d,o,a.extra)
      check(amount!==null,'费用待问清，请服务方补全报价')
      check(a.amount===amount,'金额有变动，请重新核对')
      d.selected=a.slot;d.amount=amount;d.extra=a.extra;d.phase='unpaid';d.order=uid()
      record('确认 '+vendors[a.slot]+' 的报价并创建模拟订单')
      break
    }
    case 'cancel':
      check(manager && (accepting(d)||d.phase==='unpaid'),'已支付请申请退款')
      d.phase='cancelled';record('取消，未发生支付');break
    case 'pay':check(manager && d.phase==='unpaid' && d.date>=localDay(now),'请核对预约时间和付款权限');start('pay');break
    case 'begin':check(seller && d.phase==='paid');d.phase='working';record('已接单，开始服务');break
    case 'deliver':check(seller && d.phase==='working');d.phase='delivered';record('提交交付回执 · '+short(a.text,120));break
    case 'revise':check(manager && d.phase==='delivered');d.phase='working';record('请求返工 · '+short(a.text,120));break
    case 'finish':check(manager && d.phase==='delivered');d.phase='done';record('家属验收完成');break
    case 'requestRefund':
      check(manager && (d.phase==='paid'||d.phase==='working'||d.phase==='delivered'||d.phase==='done'))
      delete d.reschedule
      d.prior=d.phase;d.phase='refund';record('申请全额退款 · '+short(a.text,120));break
    case 'approveRefund':check(seller && d.phase==='refund');start('refund');break
    case 'denyRefund':
      check(seller && d.phase==='refund' && d.prior)
      d.phase=d.prior;record('退回申请 · '+short(a.text,120));break
    default:check(false)
  }
}
export function forVendor(d:Trade,slot:number):Deal{
  const {id,created,district,date,period,lines,version}=d
  const b=d.bids.find(x=>x.slot===slot)!
  const selected=d.selected===slot
  const lost=d.selected!==undefined&&!selected
  return {id,group:'',created,district,date,period,lines,version,
    bids:[{slot,available:b.available,declined:b.declined,offer:b.offer,previous:b.previous}],
    phase:lost?'lost':!selected && accepting(d)?b.offer?'quoted':'seeking':d.phase,
    history:d.history.filter(x=>x.slot===slot || selected && x.slot===undefined).map(x=>({...x,who:x.who===vendors[slot]?x.who:'家属'})),
    payments:selected?d.payments:[],...selected?{reschedule:d.reschedule,selected:slot,extra:d.extra,amount:d.amount,order:d.order}:{}}
}
