import { goods, places, startingCoins, windowMinutes, type DealsView, type Goods, type Status, type DealAction } from '@/lib/deals'
import { digest, requireOk as check, uid, type Archive, type User } from '@/lan/model'

export interface Group {
  id:string;sku:Goods;status:Status;people:string[];confirmed:string[];until:number;hash?:string
}
function available(u:User,sku:Goods,price:number){
  return sku==='flowers'||(!u.skin&&startingCoins>=price)
}
function deliver(u:User,sku:Goods,price:number,now:number){
  if(sku==='livery')u.skin={cost:price,at:now,wear:true}
  else (u.flowers??=[]).unshift({id:uid(),cost:price,at:now,state:'offered'})
}
function close(g:Group,status:Status){
  g.status=status
  delete g.hash
}
export function maintainGroups(b:Archive,now:number){
  if(!b.groups)return false
  let dirty=false
  const live=new Set(b.users.filter(u=>u.expires>now).map(u=>u.id))
  for(const g of b.groups){
    if(g.status==='open'&&(now>=g.until||g.people.some(id=>!live.has(id)))){
      close(g,'timeout')
      dirty=true
    }
  }
  const count=b.groups.length
  b.groups=b.groups.filter(g=>g.people.some(id=>live.has(id)))
  return dirty||count!==b.groups.length
}
function valid(t:string){
  return typeof t==='string'&&/^[a-f0-9-]{36}$/.test(t)
}
const invitation=(b:Archive,t:string)=>valid(t)?b.groups?.find(g=>g.status==='open'&&g.hash===digest(t)):undefined
export const heldAction=(a:DealAction)=>!['cancel','exit','wear'].includes(a.kind)

// Apply and grant in one Store.act transaction. See 2026-12-31-m14-friends.md.
export function trade(b:Archive,u:User,a:DealAction,now:number){
  check(!b.holds?.trade||!heldAction(a),'场务已暂停新增交易')
  maintainGroups(b,now)
  const groups=b.groups??=[]
  const mine=(sku:Goods)=>groups.find(g=>g.status==='open'&&g.sku===sku&&g.people.includes(u.id))
  switch(a.kind){
    case 'start':case 'single':{
      const sku=a.sku
      check(sku==='livery'||sku==='flowers')
      check(!mine(sku),'请先处理这件商品的进行中拼团')
      check(available(u,sku,goods[sku][a.kind==='start'?'duo':'solo']),'已拥有该外观或余额不足')
      if(a.kind==='single'){
        deliver(u,sku,goods[sku].solo,now)
        return ''
      }
      check(valid(a.token)&&!invitation(b,a.token))
      const id=uid()
      groups.unshift({id,sku,status:'open',people:[u.id],confirmed:[],hash:digest(a.token),until:Math.min(now+windowMinutes*60000,u.expires)})
      return id
    }
    case 'enter':{
      const g=invitation(b,a.token)
      check(g&&g.people.length===1&&!g.people.includes(u.id),'邀请已使用、已过期或不能邀请自己')
      check(!mine(g.sku)&&available(u,g.sku,goods[g.sku].duo),'已有进行中的同款拼团，或已拥有该装扮')
      g.people.push(u.id);delete g.hash
      g.until=Math.min(g.until,u.expires)
      return g.id
    }
    case 'renew':case 'exit':case 'confirm':{
      const g=groups.find(x=>x.id===a.id&&x.people.includes(u.id))
      check(g&&g.status==='open','本团已结束，请核对最新结果')
      if(a.kind==='renew'){
        check(g.people[0]===u.id&&g.people.length===1&&valid(a.token)&&!invitation(b,a.token))
        g.hash=digest(a.token)
      }else if(a.kind==='exit')close(g,'exit')
      else{
        if(!g.confirmed.includes(u.id))g.confirmed.push(u.id)
        if(g.confirmed.length===2){
          const pair=g.people.map(id=>b.users.find(p=>p.id===id&&p.expires>now))
          const cost=goods[g.sku].duo
          if(!pair.every(person=>person&&available(person,g.sku,cost)))close(g,'unavailable')
          else{
            pair.forEach(person=>deliver(person!,g.sku,cost,now))
            close(g,'won')
          }
        }
      }
      return g.id
    }
    case 'order':case 'cancel':{
      const order=u.flowers?.find(o=>o.id===a.id)
      check(order&&order.state!=='cancelled','模拟订单已取消或无权操作')
      if(a.kind==='cancel')order.state='cancelled'
      else{
        check(order.state==='offered'&&Number.isInteger(a.place)&&places[a.place])
        order.place=a.place;order.state='confirmed'
      }
      return order.id
    }
    case 'wear':
      check(u.skin&&typeof a.on==='boolean')
      u.skin.wear=a.on
      return ''
    default:throw Error('没有这项拼团操作')
  }
}
export function offers(b:Archive,u:User,now:number,token:string,quiet:boolean,hold:boolean):DealsView{
  const invited=invitation(b,token)
  const visible=(sku:Goods)=>!quiet||sku==='flowers'
  return {
    now,expires:u.expires,hold,
    offer:invited&&visible(invited.sku)&&invited.until>now&&!invited.people.includes(u.id)?{sku:invited.sku,until:invited.until}:undefined,
    rounds:(b.groups??[]).filter(g=>g.people.includes(u.id)&&visible(g.sku)).map(g=>({
      id:g.id,sku:g.sku,status:g.status==='open'&&now>=g.until?'timeout':g.status,until:g.until,
      host:g.people[0]===u.id,mine:g.confirmed.includes(u.id),other:g.confirmed.some(id=>id!==u.id),paired:g.people.length===2
    })),
    orders:u.flowers??[],skin:quiet?undefined:u.skin
  }
}
