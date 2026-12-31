// Browser stand-ins on one computer. No camera, mic, pilot records or human results.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {launchBrowser} from './browser.mjs'
import {isolated} from './m9-server.mjs'

const browsers=[],errors=[]
const route='/?page=lan&kind=salary'
const button=(p,name)=>p.getByRole('button',{name,exact:typeof name==='string'}).first()
const tap=(p,name)=>button(p,name).click()
const see=(p,pattern)=>p.getByText(pattern,{exact:typeof pattern==='string'}).first().waitFor()
async function page(width,height){
  const b=await launchBrowser(['--no-proxy-server'])
  browsers.push(b)
  const p=await b.newPage({viewport:{width,height},isMobile:width<600,hasTouch:width<600,ignoreHTTPSErrors:true})
  p.setDefaultTimeout(9000)
  p.on('pageerror',e=>errors.push(e.message))
  return p
}
async function shot(p,name){
  if(!process.env.M16_SHOTS)return
  assert.equal(await p.locator('.code:visible,.copy:visible').count(),0)
  await p.evaluate(()=>scrollTo(0,0))
  await p.screenshot({path:join(process.env.M16_SHOTS,name+'.png')})
}
async function accept(host,guest,count){
  await tap(host,'生成单次邀请')
  const address=await host.locator('.copy p').innerText()
  assert.equal(new URL(address).protocol,'https:')
  if(process.env.PILOT_TEST_LAN)assert.doesNotMatch(new URL(address).hostname,/^(127\.|localhost)/)
  await guest.goto(address)
  await tap(guest,'接受邀请并加入')
  await Promise.all([host,guest].map(p=>see(p,new RegExp(count+' 人在线'))))
  assert.equal(new URL(guest.url()).hash,'')
}
async function close(host,...others){
  await tap(host,'结束并关闭全场')
  await tap(host,/确认结束/)
  await Promise.all([host,...others].map(p=>see(p,'场次不可用')))
}
const p95=s=>Math.ceil([...s].sort((a,b)=>a-b)[Math.ceil(s.length*.95)-1])

async function sample(sender,...recipients){
  const local=[],remote=[]
  for(const p of [sender,...recipients]){
    await p.locator('.reactions').scrollIntoViewIfNeeded()
    await p.evaluate(()=>{
      document.addEventListener('pointerdown',e=>{
        if(!e.target.closest('.reactions button'))return
        window.hit=performance.timeOrigin+performance.now()
      },true)
      window.framesSeen=[]
      const count=t=>{window.framesSeen.push(t);if(t-window.framesSeen[0]<15000)requestAnimationFrame(count)}
      requestAnimationFrame(count)
    })
  }
  for(let n=1;n<=20;n++){
    const index=(n-1)%3,total=Math.ceil(n/3)
    const r=sender.locator('.reactions button').nth(index)
    await r.tap()
    const [start,paint]=await sender.evaluate(async index=>{
      const node=document.querySelectorAll('.reactions button')[index]
      if(!node.disabled||!node.innerText.includes('冷却中'))throw Error('missing local feedback')
      await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)))
      return [window.hit,performance.timeOrigin+performance.now()]
    },index)
    local.push(paint-start)
    const times=await Promise.all(recipients.map(async p=>{
      await p.waitForFunction(([i,n])=>document.querySelectorAll('.reactions button')[i]?.innerText.endsWith('· '+n),[index,total])
      return p.evaluate(async i=>{
        const b=document.querySelectorAll('.reactions button')[i].getBoundingClientRect()
        if(b.top<0||b.bottom>innerHeight)throw Error('counter out of viewport')
        await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)))
        return performance.timeOrigin+performance.now()
      },index)
    }))
    remote.push(Math.max(...times)-start)
    await sender.waitForTimeout(320)
  }
  const fps=await Promise.all([sender,...recipients].map(p=>p.evaluate(()=>{
    const f=window.framesSeen
    return Math.round(1000*(f.length-1)/(f.at(-1)-f[0]))
  })))
  console.log('✓ 20 touchscreen gestures (pointerdown to two rAFs), local p95',p95(local),'ms, slower remote p95',p95(remote),'ms, rAF/s',fps)
  assert.ok(p95(local)<=100&&p95(remote)<1000&&fps.every(x=>x>=30))
}
async function exchange({desk,url,dir}){
  const [d,m,g]=await Promise.all([page(1280,850),page(390,844),page(430,932)])
  await d.goto(desk+route)
  await d.getByLabel('管理码').fill(readFileSync(join(dir,'admin-code.txt'),'utf8').trim())
  await tap(d,'验证')
  await tap(d,'创建场次')
  await accept(d,m,2)
  await tap(d,'开演')
  await button(m,/摇存钱罐/).tap()
  await see(d,'摇存钱罐 · 1')
  await close(d,m)
  console.log('✓ desktop hosts, mobile joins over',new URL(m.url()).origin)
  await d.goto(desk+route)
  await m.goto(url+route)
  await m.getByPlaceholder('审核用昵称').fill('纸人试演')
  await tap(m,'发申请')
  await see(d,/纸人试演/)
  await tap(d,'同意授权')
  await tap(m,'创建场次')
  await accept(m,d,2)
  await accept(m,g,3)
  await see(d,/3 人在线/)
  await tap(m,'开演')
  await Promise.all([d,m,g].map(p=>see(p,'翻钱包 · 0')))
  await shot(g,'network-entry')
  await tap(d,'看静帧')
  assert.equal(await d.locator('.play-stage').getAttribute('data-still'),'true')
  assert.equal(await g.locator('.play-stage').getAttribute('data-still'),'false')
  await tap(d,'恢复动效')
  await sample(g,d,m)
  await shot(m,'network-host')
  await shot(d,'network-desktop')
  await g.context().setOffline(true)
  await see(g,'立即重连')
  assert.ok(await button(g,/翻钱包/).isDisabled())
  await shot(g,'network-offline')
  await tap(d,/传唤外卖/)
  await see(m,'传唤外卖 · 7')
  const start=performance.now()
  await g.context().setOffline(false)
  await see(g,'传唤外卖 · 7')
  await see(g,/3 人在线/)
  const elapsed=Math.ceil(performance.now()-start)
  assert.ok(elapsed<=5000)
  await shot(g,'network-restored')
  await g.reload()
  await see(g,'传唤外卖 · 7')
  await close(m,g,d)
  await shot(g,'network-ended')
  assert.deepEqual(errors,[])
  console.log('✓ approved mobile host, desktop & second mobile guests, reconnect caught up in',elapsed,'ms, reload and end shared')
}
try{await isolated(exchange,undefined,19543)}
finally{await Promise.all(browsers.map(b=>b.close()))}
