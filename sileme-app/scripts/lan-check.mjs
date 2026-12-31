import { checkDuo,liveTrial } from './m14-cases.mjs'
import { checkScreening } from './m13-cases.mjs'
import { comicRound } from './m8-network.mjs'
import { businessRules } from './business-rules.mjs'
import { checkBusiness } from './business-check.mjs'
import { careRules } from './care-rules.mjs'
import { checkCare } from './care-check.mjs'
import { randomUUID } from 'node:crypto'
import { WebSocket } from 'ws'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { setTimeout as wait } from 'node:timers/promises'
import { launchBrowser } from './browser.mjs'
import { rules } from './lan-rules.mjs'

const tmp=fs.mkdtempSync(join(tmpdir(),'sileme-lan-'))
const port=Number(process.env.PILOT_TEST_PORT||16543)
const base='http://127.0.0.1:'+(port+1)+'/?page=lan&kind='
const env={...process.env,PILOT_DIR:tmp,PILOT_PORT:String(port),PILOT_LOCAL:process.env.PILOT_TEST_LAN?'':'1'}
const errors=[]
const see=(p,text)=>p.getByText(text,{exact:typeof text==='string'}).first().waitFor()
const tap=(p,name)=>p.getByRole('button',{name,exact:typeof name==='string'}).first().click()
let service,hostBrowser,viewerBrowser
async function make(browser){
  const context=await browser.newContext({viewport:{width:375,height:812},ignoreHTTPSErrors:true})
  await context.addInitScript(()=>{
    const native=window.WebSocket
    window.sockets=[]
    window.WebSocket=class extends native{
      constructor(...args){super(...args);window.sockets.push(this)}
    }
    window.audioPackets=0;window.voiced=0
    const start=AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start=function(...args){
      if(this.buffer?.sampleRate===16000){
        window.audioPackets++
        if(this.buffer.getChannelData(0).some(x=>Math.abs(x)>.005))window.voiced++
      }
      return start.apply(this,args)
    }
  })
  const p=await context.newPage()
  p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)})
  p.setDefaultTimeout(6500)
  return p
}
async function invite(host,kind='family'){
  await tap(host,kind==='family'?'生成单次邀请':'邀请好友 · 阿饼')
  await host.locator('.copy p').first().waitFor()
  const link=await host.locator('.copy p').first().innerText()
  const guest=await make(viewerBrowser)
  await guest.goto(link)
  await tap(guest,'接受邀请并加入')
  await see(guest,/2 人在线/)
  await see(host,/2 人在线/)
  return {guest,link}
}
const end=async host=>{
  await tap(host,'结束并关闭全场')
  await tap(host,/确认结束/)
  await see(host,'场次不可用')
}
async function run(){
  await businessRules(tmp)
  await careRules(tmp)
  await rules(tmp)
  service=spawn(process.execPath,['scripts/lan.mjs'],{env,stdio:['ignore','pipe','inherit']})
  await new Promise((ok,fail)=>{
    const t=setTimeout(()=>fail(Error('launch timeout')),12000)
    service.stdout.on('data',s=>{if(String(s).includes('DESK')){clearTimeout(t);ok()}})
    service.once('exit',()=>fail(Error('early exit')))
  })
  hostBrowser=await launchBrowser(['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--no-proxy-server'])
  viewerBrowser=await launchBrowser(['--no-proxy-server'])
  if(process.env.PILOT_M14_ONLY){
    const h=await make(hostBrowser)
    await h.goto(base+'trial')
    await h.getByLabel('管理码').fill(fs.readFileSync(join(tmp,'admin-code.txt'),'utf8').trim())
    await tap(h,'验证');await see(h,'创建场次')
    if(process.env.PILOT_M14_ONLY==='trial')await liveTrial({h,base,invite,end})
    else await checkDuo({h,base,guest:await make(viewerBrowser),third:await make(viewerBrowser),end})
    assert.deepEqual(errors,[])
    return
  }
  if(process.env.PILOT_COMEDY_ONLY){
    const host=await make(hostBrowser)
    await host.goto(base+'brief')
    await host.getByLabel('管理码').fill(fs.readFileSync(join(tmp,'admin-code.txt'),'utf8').trim())
    await tap(host,'验证')
    await see(host,'创建场次')
    await comicRound({host,base,invite,tap,see,end,full:true})
    assert.deepEqual(errors,[])
    return
  }
  const group=await Promise.all([hostBrowser,viewerBrowser,hostBrowser,viewerBrowser].map(make))
  await checkBusiness({owner:group[0],family:group[1],seller:group[2],other:group[3],base,tap,see})
  for(const p of group)await p.context().close()
  assert.deepEqual(errors,[])
  if(process.env.PILOT_BUSINESS_ONLY)return
  const owner=await make(hostBrowser)
  const member=await make(viewerBrowser)
  await checkCare({h:owner,g:member,base,tap,see})
  await member.context().close();await owner.context().close()
  assert.deepEqual(errors,[])
  if(process.env.PILOT_CARE_ONLY)return
  const h=await make(hostBrowser)
  await h.goto(base+'family')
  await h.getByLabel('管理码').fill(fs.readFileSync(join(tmp,'admin-code.txt'),'utf8').trim())
  await tap(h,'验证')
  await tap(h,'创建场次')
  await tap(h,'相机和麦克风自检')
  await h.waitForFunction(()=>document.querySelector('video')?.readyState>=2)
  await see(h,'相机就绪 · 麦克风输入')
  const {guest:g,link}=await invite(h)
  console.log('  joined with two processes via',new URL(link).origin)
  const intruder=await make(viewerBrowser)
  await intruder.goto(link)
  await tap(intruder,'接受邀请并加入')
  await see(intruder,'场次不可用')
  assert.doesNotMatch(await intruder.locator('body').innerText(),/张建国|李秀英/)
  assert.equal(await h.evaluate(()=>window.sockets.some(s=>s.url.includes('/media'))),false)
  assert.equal(await g.locator('canvas').evaluate(c=>c.width),300)
  const t=performance.now()
  await tap(h,'确认开播')
  await see(g,'正在直播')
  const first=Math.round(performance.now()-t)
  assert.equal(await g.evaluate(()=>window.audioPackets),0)
  await tap(g,'打开声音')
  await g.waitForFunction(()=>window.audioPackets>4 && window.voiced>0)
  await tap(g,'省流')
  await g.waitForFunction(()=>document.querySelector('canvas').width===320)
  await tap(g,'只听声音')
  await tap(g,'标准')
  await g.waitForFunction(()=>document.querySelector('canvas').width===640)
  const frame=()=>g.locator('canvas').evaluate(c=>c.toDataURL())
  const a=await frame()
  await wait(500)
  assert.notEqual(await frame(),a)
  await g.getByLabel('写留言').fill('联调留言')
  await tap(g,'发送')
  await see(h,'联调留言')
  await tap(h,'通过')
  await g.getByText(/待审核/).waitFor({state:'hidden'})
  await tap(g,/摘录我的留言/)
  await tap(h,'禁言')
  await see(g,'你已被禁言')
  await tap(h,'解除禁言')
  await tap(h,'静音')
  await see(g,/主持静音/)
  await tap(h,'开启麦克风')
  await tap(h,'暂停现场')
  await see(g,'已暂停')
  await tap(h,'恢复现场')
  await tap(h,'确认开播')
  await see(g,'正在直播')
  const reconnect=performance.now()
  await g.evaluate(()=>window.sockets.find(s=>s.url.includes('/events')&&s.readyState===1).close())
  await see(g,/互动已断开/)
  await see(g,'正在直播')
  await g.getByText(/互动已断开/).waitFor({state:'hidden'})
  const delta=Math.round(performance.now()-reconnect)
  await h.evaluate(()=>window.sockets.find(s=>s.url.includes('/media')&&s.readyState===1).close())
  await g.waitForTimeout(1500)
  await see(g,'正在直播')
  const usage=await h.evaluate(async()=> (await (await fetch('/api/desk',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})).json()).usage)
  assert.ok(usage.bytes>0)
  console.log('✓ relay forwarded '+usage.bytes+' payload bytes in sample, live ticks '+Math.round(usage.minutes*60))
  h.once('dialog',d=>d.accept())
  await tap(h,'移出')
  await see(g,'场次不可用')
  await see(g,'没有可收录的已授权纪念馆。')
  await g.waitForFunction(()=>window.sockets.every(s=>s.readyState===3))
  await g.goto(link)
  await tap(g,'接受邀请并加入')
  await see(g,'场次不可用')
  await end(h)
  console.log('✓ moving video, audio playback, mute, pause, quality, chat/media reconnect, revoke; first frame '+first+' ms, reconnect '+delta+' ms')
  await h.goto(base+'family')
  await tap(h,'创建场次')
  await see(h,'相机和麦克风自检')
  await h.evaluate(()=>{navigator.mediaDevices.getUserMedia=()=>Promise.reject(Error('denied'))})
  await tap(h,'相机和麦克风自检')
  await see(h,/相机或麦克风不可用/)
  const fallback=await invite(h)
  await tap(h,'改开图文场')
  await see(fallback.guest,'图文场')
  await tap(h,'邀请接任主持')
  await tap(fallback.guest,/接任本场主持/)
  await see(h,'等待主持人开场')
  await end(fallback.guest)
  await see(h,'场次不可用')
  await h.goto(base+'rehearsal')
  await h.getByLabel('公开昵称').fill('联调主角')
  await tap(h,'创建场次')
  const {guest}=await invite(h,'rehearsal')
  await tap(guest,'抢交通岗')
  await tap(guest,/共享单车/)
  await see(h,'共享单车')
  await guest.reload()
  await see(guest,'共享单车')
  await guest.context().setOffline(true)
  await see(guest,/互动已断开|未连接/)
  await tap(h,'本人选戏')
  await tap(h,/葬礼改成年会/)
  await see(h,'葬礼改成年会')
  await guest.context().setOffline(false)
  await see(guest,'葬礼改成年会')
  await tap(h,/锁定节目单/)
  await tap(h,'揭棺而起')
  await tap(h,/下一幕/)
  await see(guest,/谁拿我手机/)
  await tap(h,/提前结束/)
  await see(guest,'已谢幕')
  assert.equal(await guest.getByText('分享预览').count(),0)
  await end(h)
  assert.deepEqual(errors,[])
  console.log('✓ denied camera, text fallback, handoff, completed network rehearsal, owner-only export')
  await checkScreening({h,base,tap,see,end,invite})
  await mobilePresenter(h,link)
  await comicRound({host:h,base,invite,tap,see,end})
  await loadTest(h)
  await checkDuo({h,base,guest:await make(viewerBrowser),third:await make(viewerBrowser),end})
}
async function loadTest(h){
  await h.goto(base+'salary')
  await tap(h,'创建场次')
  const pay=await invite(h)
  await tap(h,'开演')
  await tap(pay.guest,/摇存钱罐/)
  await see(h,/摇出 1 颗纽扣/)
  await end(h)
  await see(pay.guest,'场次不可用')
  await h.goto(base+'trial')
  await tap(h,'创建场次')
  const {guest}=await invite(h)
  await tap(h,'开演')
  await see(guest,/抽一鞭/)
  await tap(guest,/递状纸/)
  await guest.getByLabel('递状纸').fill('时钟为证，刚来就走')
  await tap(guest,'提交')
  await see(h,'时钟为证，刚来就走')
  await tap(h,'通过')
  await tap(guest,/点赞/)
  await see(h,'点赞 · 1')
  await tap(guest,'撤回')
  for(const page of [guest,h]){
    await page.waitForFunction(()=>!document.body.innerText.includes('时钟为证，刚来就走'))
  }
  const elapsed=[]
  for(let i=1;i<=10;i++){
    const t=performance.now()
    await tap(guest,/抽一鞭/)
    await see(h,'抽一鞭 · '+i)
    elapsed.push(performance.now()-t)
    await wait(915)
  }
  console.log('✓ 10 remote interactions p95 '+Math.round(elapsed.sort((a,b)=>a-b).at(-1))+' ms')
  await pressure(h,new URL(h.url()).searchParams.get('session'),'trial')
  await end(h)
  await see(guest,'场次不可用')
}
async function mobilePresenter(h,link){
  const phone=await make(hostBrowser)
  await h.goto(base+'family')
  await phone.goto(new URL(link).origin+'/?page=lan&kind=family')
  await phone.getByPlaceholder('审核用昵称').fill('模拟手机')
  await tap(phone,'发申请')
  await see(h,/模拟手机/)
  await tap(h,'同意授权')
  await see(phone,'创建场次')
  await tap(phone,'创建场次')
  await tap(phone,'相机和麦克风自检')
  await see(phone,'相机就绪 · 麦克风输入')
  const {guest}=await invite(phone)
  await tap(phone,'确认开播')
  await see(guest,'正在直播')
  await tap(guest,'打开声音')
  await guest.waitForFunction(()=>window.voiced>0)
  const old=guest.url()
  await tap(h,'停场')
  await tap(h,'确认停场')
  await see(phone,'场次不可用')
  await see(guest,'场次不可用')
  await guest.goto(old)
  await see(guest,'场次不可用')
  assert.equal(await guest.locator('canvas').count(),0)
  console.log('✓ HTTPS presenter, approved device, non-silent audio, operator stop and expired playback')
}
async function pressure(h,id,kind){
  const root=new URL(base).origin
  async function post(cookie,name,data){
    const res=await fetch(root+'/api/'+name,{method:'POST',headers:{Cookie:cookie,Origin:root,'Content-Type':'application/json'},body:JSON.stringify(data)})
    if(!res.ok)throw Error('Load client '+res.status+' '+(await res.json()).error)
    return res
  }
  const cookie=(await h.context().cookies()).map(c=>c.name+'='+c.value).join('; ')
  const clients=[]
  const durations=[]
  const waitFor=async ok=>{
    const start=performance.now()
    while(!ok()){
      if(performance.now()-start>4000)throw Error('network snapshot lag')
      await wait(8)
    }
  }
  try{
    for(let n=0;n<10;n++){
      const ticket=randomUUID()
      const desk=await (await post(cookie,'desk',{})).json()
      const seq=desk.rooms.find(r=>r.id===id).seq
      await post(cookie,'act',{op:'ticket',room:id,round:id,version:seq,slot:n+50,token:ticket,requestId:randomUUID()})
      const who=(await post('','desk',{})).headers.get('set-cookie').split(';')[0]
      await post(who,'act',{op:'join',id,kind,token:ticket,requestId:randomUUID()})
      const ws=new WebSocket(root.replace('http:','ws:')+'/events?kind='+kind+'&id='+id,{headers:{Cookie:who,Origin:root}})
      const record={ws,who,seen:0,count:0}
      ws.on('message',data=>{
        const snapshot=JSON.parse(String(data))
        record.seen=snapshot.counts[2]
        record.count=snapshot.count
      })
      clients.push(record)
    }
    await waitFor(()=>clients.every(x=>x.count===12))
    for(let n=1;n<=10;n++){
      const start=performance.now()
      await Promise.all(clients.map(({who})=>post(who,'act',{op:'gesture',room:id,round:id,index:2,requestId:randomUUID()})))
      await waitFor(()=>clients.every(x=>x.seen===10*n))
      durations.push(performance.now()-start)
      await wait(935)
    }
    console.log('✓ 12 participants, 100 confirmed gestures, 10-subscriber convergence p95 '+Math.round(durations.sort((a,b)=>a-b).at(-1))+' ms')
  }finally{for(const c of clients)c.ws.close()}
}
try{await run()}finally{
  await hostBrowser?.close()
  await viewerBrowser?.close()
  if(service?.exitCode===null){const exit=once(service,'exit');service.kill();await exit}
  fs.rmSync(tmp,{recursive:true,force:true})
}
