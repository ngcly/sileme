import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {randomUUID} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {request,Agent} from 'node:https'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {setTimeout as sleep} from 'node:timers/promises'
import {WebSocket} from 'ws'
import {isolated} from './m9-server.mjs'
import {launchBrowser} from './browser.mjs'

const n=100
const clients=[]
const kind='trial'
let room
async function fixture(dir){
  const file=join(dir,'fixture.mjs')
  await build({entryPoints:['src/lan/store.ts'],platform:'node',format:'esm',bundle:true,outfile:file,
    alias:{'@':'./src'},define:{'process.env.PILOT_STAGE_LIMIT':'"100"'}})
  const {Store}=await import(pathToFileURL(file))
  const db=new Store(join(dir,'pilot.sqlite'))
  try{
    const act=(actor,data)=>db.act(actor,{requestId:randomUUID(),...data},Date.now(),new Set(),true)
    const owner=db.issue(Date.now())
    act(owner.u.id,{op:'admin'})
    room=act(owner.u.id,{op:'create',kind})
    clients.push({token:owner.token})
    for(let i=1;i<n;i++){
      const u=db.issue(Date.now()), token=randomUUID()
      act(owner.u.id,{op:'ticket',slot:i,room,round:room,version:db.data.rooms[0].seq,token})
      act(u.u.id,{op:'join',id:room,kind,token})
      clients.push({token:u.token})
    }
    assert.throws(()=>act(owner.u.id,{op:'ticket',slot:n,room,round:room,version:db.data.rooms[0].seq,token:randomUUID()}))
  }finally{db.db.close()}
}
async function until(test){
  const start=performance.now()
  while(!test()){
    if(performance.now()-start>6000)throw Error('Snapshot timeout')
    await sleep(5)
  }
}
async function scale({url,dir}){
  const ca=readFileSync(join(dir,'cert.pem'))
  const agent=new Agent({ca,keepAlive:true,maxSockets:100})
  const browser=await launchBrowser(['--no-proxy-server'])
  const headers=c=>({Cookie:'__Host-pilot='+c.token,Origin:url})
  const action=(c,p)=>new Promise((yes,no)=>{
    const req=request(url+'/api/act',{method:'POST',agent,headers:{...headers(c),'Content-Type':'application/json'}},r=>{
      let text=''
      r.on('data',s=>text+=s)
      r.on('end',()=>r.statusCode===200?yes():no(Error(r.statusCode+' '+text)))
    })
    req.on('error',no)
    req.setTimeout(5000,()=>req.destroy(Error('Request timeout')))
    req.end(JSON.stringify({requestId:randomUUID(),room,round:room,...p}))
  })
  const page=await browser.newPage({ignoreHTTPSErrors:true,viewport:{width:390,height:844}})
  const observers=clients.slice(1)
  let messages=0,bytes=0
  try{
    await page.context().addCookies([{name:'__Host-pilot',value:clients[0].token,url,secure:true,httpOnly:true}])
    await page.goto(url+'/?page=lan&kind=trial&session='+room)
    await page.getByRole('button',{name:'开演'}).waitFor({timeout:7000})
    for(const c of observers){
      const ws=c.ws=new WebSocket(url.replace('https','wss')+'/events?id='+room+'&kind='+kind,{ca,headers:headers(c)})
      ws.on('message',raw=>{c.view=JSON.parse(String(raw));messages++;bytes+=raw.length})
      ws.on('error',e=>{c.error=e})
    }
    await until(()=>observers.every(c=>c.view?.count===n))
    await page.getByRole('button',{name:'开演'}).click()
    await until(()=>observers.every(c=>c.view?.state==='running'))
    const times=[],waves=[]
    messages=0;bytes=0
    for(const index of [0,2]){
      const started=performance.now()
      await Promise.all(clients.map(async c=>{
        await action(c,{op:'gesture',index})
        times.push(performance.now()-started)
      }))
      await until(()=>observers.every(c=>c.view.counts[index]===n))
      await page.getByRole('button',{name:index?/扔鸡蛋 · 100/:/抽一鞭 · 100/}).waitFor({timeout:4000})
      waves.push(Math.round(performance.now()-started))
    }
    const p95=Math.ceil(times.sort((a,b)=>a-b)[Math.ceil(times.length*.95)-1])
    assert.ok(observers.every(c=>c.view.individual===2&&!c.error))
    await page.getByRole('button',{name:'暂停现场'}).click()
    await until(()=>observers.every(c=>c.view.state==='paused'))
    console.log(JSON.stringify({url,identities:n,acknowledged:times.length,ackP95ms:p95,wavesMs:waves,messages,bytes}))
    assert.ok(p95<1000&&Math.max(...waves)<1000,'Local convergence exceeded the one-second test target')
  }finally{
    for(const c of observers)c.ws?.terminate()
    await browser.close()
    agent.destroy()
  }
}
await isolated(scale,fixture,Number(process.env.PILOT_TEST_PORT||20543))
