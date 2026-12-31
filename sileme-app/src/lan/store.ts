import { maintainGroups, trade } from '@/lan/deals'
import { chapters } from '@/mock/dispatches'
import { format,isProgram } from '@/mock/programs'
import { change, emptyCare, maintain, readCare } from '@/lan/care'
import { DatabaseSync } from 'node:sqlite'
import { randomBytes } from 'node:crypto'
import { createRoom, joinRoom, mutate } from '@/lan/rooms'
import { blank, closeRoom, digest, log, requireOk as check, roleFor, short, uid, type Archive, type Room, type User } from '@/lan/model'
import { touch } from '@/lan/model'
import { switches, type Packet } from '@/lib/pilot'

const day=86400000
export const secret=()=>randomBytes(32).toString('hex')
const validRole=(r:string)=>['1','2','club'].includes(r)

function closeDetached(b:Archive){
  let dirty=false
  for(const r of b.rooms){
    if(!r.circle||r.state==='closed')continue
    const f=b.care?.families.find(f=>f.id===r.circle)
    if(!f?.members.some(m=>m.id===r.sponsor&&m.level!=='reader')){
      closeRoom(r)
      dirty=true
    }
  }
  return dirty
}
function apply(b:Archive,u:User,p:Packet,now:number,online:Set<string>,authorize:boolean) {
  const hold=b.holds??{}
  if(p.op==='create'||p.op==='join'||p.op==='replay'||p.op==='again'||p.op==='begin'||p.op==='restart'||p.op==='ticket'){
    const room=b.rooms.find(r=>r.id===(p.op==='join'?p.id:p.room))
    const k=p.op==='create'||p.op==='join'?p.kind:room?.kind
    const known=p.op==='join'&&room?.people.some(m=>m.id===u.id)
    if(!known&&isProgram(k))check(!hold.stage,'已暂停虚拟专场的新入场与开场')
    if(!known&&k==='rehearsal')check(!hold.rehearsal,'已暂停好友彩排的新入场与开场')
  }
  if(p.op==='publish')check(!hold.video,'音视频已暂停，请使用图文场')
  switch(p.op){
    case 'deal':check(u.id===p.me,'身份已变化，请核对本机记录');return trade(b,u,p.action,now)
    case 'hold':{
      check(u.admin&&Object.prototype.hasOwnProperty.call(switches,p.key)&&typeof p.paused==='boolean')
      check(!!hold[p.key]===p.previous,'开关已更新，请重新核对')
      b.holds={...hold,[p.key]:p.paused}
      if(p.paused)for(const r of b.rooms){
        if(r.kind!=='family'||r.state==='closed')continue
        if(p.key==='family'&&r.circle)closeRoom(r)
        if(p.key==='video'&&r.media==='connecting'){r.media='text';r.epoch++;touch(r,'fallback')}
      }
      log(b,u.id,(p.paused?'暂停':'恢复')+switches[p.key][0])
      break
    }
    case 'care':{
      const result=change(b.care??=emptyCare(),u.id,p.data,now,b.users)
      closeDetached(b)
      return result
    }
    case 'admin':
      check(authorize)
      u.roles=['club','1','2'];u.admin=true;u.alias='场务'
      log(b,u.id,'本机授权');break
    case 'apply':
      check(validRole(p.role) && !u.roles.includes(p.role))
      check(!b.applications.some(a=>a.user===u.id && a.role===p.role),'已在排队')
      b.applications.push({user:u.id,id:uid(),role:p.role,name:short(p.name,12)})
      break
    case 'decide':{
      const a=b.applications.find(x=>x.id===p.id)
      check(u.admin && a && typeof p.yes==='boolean')
      const target=b.users.find(x=>x.id===a.user)
      check(target)
      if(p.yes)target.roles.push(a.role)
      b.applications=b.applications.filter(x=>x!==a)
      log(b,u.id,p.yes?'同意申请':'拒绝申请',a.user)
      break
    }
    case 'rescind':{
      const user=b.users.find(x=>x.id===p.user)
      check(u.admin && user && !user.admin && validRole(p.role))
      user.roles=user.roles.filter(x=>x!==p.role)
      for(const r of b.rooms)if(r.owner===user.id && roleFor(r)===p.role && r.state!=='closed')closeRoom(r)
      log(b,u.id,'撤销主持',user.id);break
    }
    case 'stop':{
      const r=b.rooms.find(x=>x.id===p.id)
      check(u.admin && r && r.state!=='closed')
      closeRoom(r);log(b,u.id,'场务停场',r.id);break
    }
    case 'resolve':{
      const report=b.reports.find(x=>x.id===p.id)
      check(u.admin && report)
      report.resolved=true;log(b,u.id,'处理举报',report.room);break
    }
    case 'import':{
      check(u.roles.includes('club') && typeof p.transfer==='string' && p.transfer.length===36)
      const from=b.users.find(x=>x.transfer?.hash===digest(p.transfer) && x.id!==u.id && x.expires>now && x.roles.includes('club'))
      check(from?.transfer && from.transfer.expires>now && from.saved,'转移码无效、已使用或已过期')
      const index=new Map(from.saved.receipts.map(x=>[x.day,x]))
      for(const item of u.saved?.receipts||[])index.set(item.day,item)
      u.saved={quiet:!!u.saved?.quiet||from.saved.quiet,receipts:Array.from(index.values()).sort((a,b)=>b.day.localeCompare(a.day)).slice(0,7)}
      delete from.transfer
      log(b,u.id,'导入回执')
      break
    }
    case 'backup':{
      check(u.roles.includes('club') && p.data && typeof p.data.quiet==='boolean' && Array.isArray(p.data.receipts) && p.data.receipts.length<=7)
      if(p.transfer){
        check(typeof p.transfer==='string' && /^[a-f0-9-]{36}$/.test(p.transfer))
        u.transfer={hash:digest(p.transfer),expires:now+300000}
      }else delete u.transfer
      const index=new Map(u.saved?.receipts.map(r=>[r.day,r]))
      for(const entry of p.data.receipts){
        check(/^\d{4}-\d{2}-\d{2}$/.test(entry.day) && [0,1,2].includes(entry.choice))
        check(entry.edition===undefined||Number.isInteger(entry.edition)&&!!chapters[entry.edition])
        if(!index.has(entry.day))index.set(entry.day,{day:entry.day,choice:entry.choice,...entry.edition?{edition:entry.edition}:{}})
      }
      u.saved={quiet:p.data.quiet,receipts:Array.from(index.values()).sort((a,b)=>b.day.localeCompare(a.day)).slice(0,7)}
      break
    }
    case 'create':return createRoom(b,u,p,now)
    case 'join':return joinRoom(b,u,p,now)
    default:{
      const r=b.rooms.find(x=>x.id===p.room)
      check(r)
      return mutate(b,u,r,p,now,online)
    }
  }
  return ''
}

// One synchronous writer in a private LAN process. See 2026-12-30-lan-pilot.md
export class Store {
  db:DatabaseSync
  careRevision=uid()
  data:Archive
  constructor(file:string) {
    this.db=new DatabaseSync(file)
    this.db.exec('PRAGMA secure_delete=ON; CREATE TABLE IF NOT EXISTS archive(id INTEGER PRIMARY KEY, body TEXT NOT NULL); CREATE TABLE IF NOT EXISTS receipts(actor TEXT, op TEXT, result TEXT, at INTEGER, PRIMARY KEY(actor,op))')
    this.db.exec('CREATE TABLE IF NOT EXISTS live_rooms (id TEXT PRIMARY KEY, body TEXT NOT NULL)')
    const row=this.db.prepare('SELECT body FROM archive WHERE id=1').get()
    this.data=row?JSON.parse(String(row.body)):blank()
    check(this.data.schema===1,'不支持的存档版本')
    const live=new Map(this.db.prepare('SELECT id,body FROM live_rooms').all().map(r=>[String(r.id),String(r.body)]))
    this.data.rooms=this.data.rooms.map(r=>live.has(r.id)?JSON.parse(live.get(r.id)!):r)
  }
  // A room checkpoint and its deduplication receipt commit together. See 2026-12-30-m9-acceptance.md.
  private write(b:Archive,room?:Room){
    if(room)this.db.prepare('INSERT OR REPLACE INTO live_rooms VALUES (?,?)').run(room.id,JSON.stringify(room))
    else{
      this.db.prepare('INSERT OR REPLACE INTO archive VALUES (1,?)').run(JSON.stringify(b))
      this.db.exec('DELETE FROM live_rooms')
    }
  }
  save(b:Archive) {
    this.db.exec('BEGIN IMMEDIATE')
    try{this.write(b);this.db.exec('COMMIT');this.data=b}
    catch(e){this.db.exec('ROLLBACK');throw e}
  }
  issue(now:number){
    check(this.data.users.length<500,'试点人数已满')
    const token=secret(),id=uid()
    const u:User={id,token:digest(token),expires:now+day*3,admin:false,roles:[],alias:'来宾 '+id.slice(0,4),blocked:[]}
    this.save({...this.data,users:[...this.data.users,u]})
    return {u,token}
  }
  identify(cookie:string,now:number){
    const value=/(?:^|;\s*)__Host-pilot=([a-f0-9]{64})(?:;|$)/.exec(cookie)?.[1]
    if(!value)return
    const hash=digest(value)
    return this.data.users.find(u=>u.token===hash && u.expires>now)
  }
  act(id:string,p:Packet,now:number,online:Set<string>,authorize=false){
    check(typeof p.requestId==='string' && /^[a-f0-9-]{36}$/.test(p.requestId))
    const receipt=this.db.prepare('SELECT result FROM receipts WHERE actor=? AND op=?').get(id,p.requestId)
    if(receipt)return String(receipt.result)
    const scoped=['gesture','react','ballot','applaud','completeLine'].includes(p.op)
    const index=scoped?this.data.rooms.findIndex(r=>r.id===p.room):-1
    const room=index>=0?structuredClone(this.data.rooms[index]):undefined
    const b=room?{...this.data,rooms:[...this.data.rooms]}:structuredClone(this.data)
    if(room)b.rooms[index]=room
    const u=b.users.find(x=>x.id===id && x.expires>now)
    check(u && typeof p.op==='string')
    const result=apply(b,u,p,now,online,authorize)
    this.db.exec('BEGIN IMMEDIATE')
    try{
      this.db.prepare('INSERT INTO receipts VALUES (?,?,?,?)').run(id,p.requestId,result,now)
      this.write(b,room)
      this.db.exec('COMMIT')
      this.data=b
      if(p.op==='care'||p.op==='hold')this.careRevision=uid()
    }catch(e){this.db.exec('ROLLBACK');throw e}
    return result
  }
  care(u:User,now:number,token?:unknown,area?:string){
    return readCare(this.data.care??emptyCare(),u,now,token,area,this.data.users)
  }
  expire(now:number,online:(r:Room)=>boolean,limit:number){
    let dirty=false
    const b=this.data
    if(b.care)dirty=maintain(b.care,b.users,now)
    if(dirty)this.careRevision=uid()
    if(maintainGroups(b,now))dirty=true
    if(closeDetached(b))dirty=true
    for(const r of b.rooms){
      if(isProgram(r.kind)&&(r.scriptVersion??1)!==format.version&&r.state!=='closed'){
        closeRoom(r);dirty=true;continue
      }
      if(r.state==='closed' || r.show?.phase==='done')continue
      if(!b.users.some(x=>x.id===r.owner && x.expires>now)){
        closeRoom(r);dirty=true
      }else if(online(r)||r.state==='waiting'||r.show?.phase==='plan'||r.show?.phase==='review'){
        if(r.offlineSince){delete r.offlineSince;dirty=true}
      }else if(!r.offlineSince){r.offlineSince=now;dirty=true}
      else if(now-r.offlineSince>=limit){closeRoom(r);log(b,r.owner,'主持离线超时',r.id);dirty=true}
    }
    const rooms=b.rooms.filter(r=>r.ends>now)
    const users=b.users.filter(u=>u.expires>now)
    if(rooms.length!==b.rooms.length||users.length!==b.users.length){
      b.rooms=rooms;b.users=users
      b.applications=b.applications.filter(a=>users.some(u=>u.id===a.user))
      b.reports=b.reports.filter(a=>rooms.some(r=>r.id===a.room))
      this.db.prepare('DELETE FROM receipts WHERE at<?').run(now-day*3)
      dirty=true
    }
    if(dirty)this.save(b)
    return dirty
  }
}
