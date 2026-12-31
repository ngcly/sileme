import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { join } from 'node:path'
import { build } from 'esbuild'
import { pathToFileURL } from 'node:url'

export async function careRules(tmp){
  const file=join(tmp,'care.mjs'),db=join(tmp,'care.sqlite')
  await build({stdin:{contents:"export * from '@/lan/store';export * from '@/lan/guard'",resolveDir:process.cwd()},alias:{'@':'./src'},platform:'node',bundle:true,format:'esm',outfile:file})
  const {Store,deadline}=await import(pathToFileURL(file))
  let store=new Store(db)
  let now=Date.parse('2026-01-01T00:00Z')
  const [a,b,c,d]=Array.from({length:4},()=>store.issue(now).u.id)
  const view=(id,area='guard',token)=>store.care(store.data.users.find(u=>u.id===id),now,token,area)
  const act=(id,data,requestId=randomUUID())=>store.act(id,{requestId,op:'care',data},now,new Set())
  const tick=time=>{now=time;store.expire(now,()=>false,60000)}
  const plan=()=>view(a).plan
  const action=(type,extra={})=>act(a,{type,version:plan()?.version??0,...extra})
  const schedule={name:'守护甲',zone:'Asia/Shanghai',days:1,grace:1,time:'08:05'}
  const invite=(level,scope=a)=>{const token=randomUUID();act(a,{type:'invite',level,scope,token});return token}
  const accept=(id,level,scope)=>{
    const token=invite(level,scope),data={type:'answer',name:'亲友'+id.slice(0,2),token,accept:true,level}
    assert.equal(view(id,'guard',token).offer.level,level)
    act(id,data)
    assert.throws(()=>act(d,data))
  }
  action('schedule',{schedule})
  assert.throws(()=>action('start'))
  const unused=invite('guard')
  assert.throws(()=>action('drill'))
  action('cancel',{id:view(a).passes[0].id})
  assert.equal(view(b,'guard',unused).offer,undefined)
  accept(b,'guard')
  accept(c,'guard')
  assert.throws(()=>action('start'))
  action('drill',{fail:true})
  const drill=plan().drill
  for(let i=0;i<6;i++)tick(drill.cutoff+2000*i)
  assert.ok(view(a).outbox.every(j=>j.failed && j.tries===3))
  assert.equal(view(b).inbox.length,0)
  action('cancelDrill')
  action('drill')
  const cycle=plan().drill
  tick(cycle.cutoff-1)
  assert.equal(view(b).inbox.length,0)
  tick(cycle.cutoff);tick(now);tick(now+3000)
  for(const id of [b,c]){
    assert.equal(view(id).inbox.length,1)
    const job=view(id).inbox[0]
    assert.throws(()=>act(d,{type:'ack',id:job.id}))
    act(id,{type:'ack',id:job.id})
  }
  assert.ok(plan().contacts.every(x=>!x.trained))
  action('safe',{cycle:cycle.id,drill:true})
  assert.ok(view(b).inbox[0].closed)
  action('start')
  const x=plan().active
  assert.equal(new Date(x.due).toISOString(),'2026-01-01T00:05:00.000Z')
  tick(x.due)
  assert.ok(plan().active.reminded)
  tick(x.cutoff-1)
  assert.equal(view(b).inbox.length,1)
  tick(x.cutoff)
  store.db.close()
  store=new Store(db)
  tick(now)
  assert.equal(view(b).inbox.length,2)
  assert.equal(view(c).inbox.length,1)
  assert.equal(view(d).inbox.length,0)
  const request=randomUUID()
  const safe={type:'safe',cycle:x.id,drill:false}
  act(a,safe,request)
  act(a,safe,request)
  tick(now+61000)
  assert.ok(view(b).inbox[0].closed)
  assert.equal(view(c).inbox.length,1)
  assert.notEqual(plan().active.id,x.id)
  assert.throws(()=>act(a,safe))
  const y=plan().active
  tick(y.cutoff);tick(now+60000)
  assert.equal(view(c).inbox.length,2)
  const second=view(c).inbox[0]
  assert.throws(()=>act(b,{type:'mistake',id:second.id}))
  act(a,{type:'mistake',id:second.id})
  assert.ok(view(a).outbox.find(j=>j.id===second.id).mistake)
  action('pause')
  assert.ok(view(c).inbox[0].closed)
  action('schedule',{schedule:{...schedule,zone:'UTC'}})
  action('start')
  const z=plan().active
  assert.equal(new Date(z.due).getUTCHours(),8)
  tick(z.due)
  action('pause')
  tick(z.cutoff+1)
  assert.equal(view(b).inbox.length,3)
  const localTime=(time,from)=>new Date(deadline({...schedule,time,zone:'America/New_York'},Date.parse(from))).toISOString()
  assert.equal(localTime('02:30','2026-03-08T06:00Z'),'2026-03-08T07:00:00.000Z')
  assert.equal(localTime('01:30','2026-11-01T04:00Z'),'2026-11-01T05:30:00.000Z')
  console.log('✓ ordered guard, simulated channel retries, consent, grace, idempotency, late release, pause, timezone and DST')
  const save={type:'save',base:'',section:'life',answers:['独立内容']}
  act(a,save)
  const f={base:view(a,'book').files[0].versions[0].id,section:'life'}
  assert.throws(()=>act(a,save))
  assert.throws(()=>act(a,{...save,section:'legacy'}))
  assert.throws(()=>act(b,{type:'delete',...f}))
  assert.throws(()=>act(a,{...f,type:'grant',target:b}))
  act(a,{...f,type:'confirm'})
  assert.throws(()=>act(a,{...f,type:'grant',target:d}))
  act(a,{...f,type:'grant',target:b})
  assert.equal(view(b,'book').shared.length,1)
  assert.equal(view(c,'book').shared.length,0)
  act(a,{...save,...f,answers:['新版本']})
  assert.equal(view(b,'book').shared.length,0)
  store.db.close();store=new Store(db)
  assert.equal(view(a,'book').files[0].versions.length,2)
  const id=act(a,{type:'family',memorial:'1',name:'家人甲'})
  accept(b,'writer',id);accept(c,'reader',id)
  const family=who=>view(who,'family').families[0]
  const story={type:'story',id,title:'旧茶杯',text:'一段',image:'data:image/jpeg;base64,/9j/AA=='}
  assert.throws(()=>act(c,story));assert.throws(()=>act(d,story))
  act(b,story)
  assert.equal(family(c).stories[0].image,undefined)
  act(a,{type:'photos',id,target:c,allow:true})
  assert.equal(family(c).stories[0].image,story.image)
  act(a,{type:'append',id,story:family(b).stories[0].id,text:'二段'})
  assert.equal(family(c).stories[0].parts.length,2)
  act(c,{type:'event',id,action:{kind:'letter',visibility:'private',message:'只有本人可见'}})
  act(b,{type:'event',id,action:{kind:'incense'}})
  assert.equal(family(a).events.length,1)
  assert.equal(family(b).events.length,1)
  assert.equal(family(c).events.length,2)
  assert.equal(family(d),undefined)
  assert.throws(()=>act(c,{type:'event',id,action:{kind:'clear'}}))
  assert.throws(()=>act(b,{type:'member',id,target:c,level:'writer'}))
  act(a,{type:'member',id,target:b})
  assert.equal(family(b),undefined)
  assert.throws(()=>act(b,story))
  act(c,{type:'contact',owner:a,target:c})
  assert.equal(view(c).inbox.length,0)
  tick(now+259200000)
  assert.equal(store.data.care.files.length+store.data.care.families.length+store.data.care.plans.length,0)
  store.db.close()
  console.log('✓ persisted version boundaries, unauthorized reads/writes, attachment ACL, private letters, expiry and revocation')
}
