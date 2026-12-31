import { checks, type PairAction, type CheckRow, type PairView } from '@/lib/checkup'
import { digest,uid,requireOk as check } from '@/lan/model'

const fresh=():CheckRow=>({sent:0,seen:0,marks:checks.map(()=>0)})
type Session={id:string;until:number;owner:string;guest?:string;hash:string;a:CheckRow;b:CheckRow}

// Short-lived pairs never grant a business role. See 2026-12-30-m9-acceptance.md.
export function checkups(){
  const rooms=new Map<string,Session>()
  const prune=(now:number)=>{for(const [key,r] of rooms)if(now>=r.until)rooms.delete(key)}
  const sweep=setInterval(()=>prune(Date.now()),30000)
  sweep.unref()
  return (user:string,p:PairAction,now:number):{state?:PairView}=>{
    prune(now)
    if(p.op==='probe')return {}
    let r=[...rooms.values()].find(x=>x.owner===user||x.guest===user)
    if(p.op==='open'||p.op==='join'){
      check(typeof p.token==='string'&&/^[a-f0-9-]{36}$/.test(p.token),'配对码无效')
      const hash=digest(p.token)
      if(p.op==='open'){
        check(!r&&rooms.size<32,'请先结束已有配对，或稍后再试')
        r={id:uid(),owner:user,until:now+1800000,a:fresh(),b:fresh(),hash}
        rooms.set(r.id,r)
      }else{
        check(!r,'请换一台设备，或先结束已有配对')
        r=[...rooms.values()].find(x=>x.hash===hash&&!x.guest)
        check(r,'配对码已使用或已过期')
        r.guest=user
        r.hash=''
      }
    }
    if(!r){check(p.op==='read','配对已结束');return {}}
    const owner=r.owner===user, mine=owner?r.a:r.b,peer=r.guest?(owner?r.b:r.a):undefined
    if(p.op!=='open'&&p.op!=='join'&&p.op!=='read'){
      check('id' in p&&p.id===r.id,'配对已更新')
      if(p.op==='end'){rooms.delete(r.id);return {}}
      check(peer&&Number.isSafeInteger(p.value),'等待另一台设备')
      if(p.op==='mark'){
        check(Number.isInteger(p.index)&&p.index>=0&&p.index<checks.length&&[0,1,2].includes(p.value))
        mine.marks[p.index]=p.value
      }else if(p.op==='pulse'){
        check(p.value===mine.sent||p.value===mine.sent+1)
        mine.sent=p.value
      }else{
        check(p.op==='seen'&&p.value<=peer.sent&&p.value>=0)
        mine.seen=Math.max(mine.seen,p.value)
      }
    }
    return {state:{id:r.id,until:r.until,owner,mine,peer}}
  }
}
