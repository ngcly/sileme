import { launchBrowser } from './browser.mjs'
import { startStaticServer,resolveDistDir } from './static.mjs'
import { strict as assert } from 'node:assert'
const {server,url}=await startStaticServer(resolveDistDir())
const browser=await launchBrowser(['--no-proxy-server'])
try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
  await p.goto(url+'/?room=trial',{waitUntil:'networkidle'})
  await p.reload({waitUntil:'networkidle'})
  await p.locator('.scene .court').waitFor()
  const result=await p.evaluate(async()=>{
    const buttons=Array.from(document.querySelectorAll('.props button'))
    const timings=[]
    const start=performance.now()
    let frames=0,counting=true
    const next=()=>{if(counting){frames++;requestAnimationFrame(next)}}
    requestAnimationFrame(next)
    for(let i=0;i<24;i++){
      const button=buttons[i%3]
      if(button.disabled)throw Error('Prop still cooling down')
      const t=performance.now()
      button.click()
      await new Promise(resolve=>requestAnimationFrame(resolve))
      if(!button.disabled)throw Error('Missing click response')
      timings.push(performance.now()-t)
      await new Promise(resolve=>setTimeout(resolve,340))
    }
    counting=false
    return {fps:Math.round(frames*1000/(performance.now()-start)),actions:timings.length,p95ms:Math.ceil(timings.sort((a,b)=>a-b)[22])}
  })
  console.log('Headless browser, click to next frame',result)
  assert.ok(result.p95ms<100&&result.fps>=30)
  await p.getByRole('button',{name:/快进至互动/}).click()
  await p.getByRole('button',{name:/快进至投票/}).click()
  await p.setViewportSize({width:320,height:320})
  await p.evaluate(()=>scrollTo(0,0))
  const jump=p.getByRole('button',{name:/回到投票区/})
  await jump.waitFor({timeout:2500})
  await jump.click()
  const option=p.locator('.votes button').first()
  assert.ok(await option.evaluate(el=>document.activeElement===el))
  await option.click()
  assert.equal(await option.getAttribute('aria-pressed'),'true')
  assert.equal(await jump.count(),0)
  await p.setViewportSize({width:390,height:844})
  console.log('✓ Off-screen ballot reminder, focus, selection and dismissal')
  await p.goto(url+'/?page=home')
  await p.route('**/assets/DailyPage-*.js',route=>route.abort('failed'))
  await p.getByRole('button',{name:'地府',exact:true}).click()
  await p.getByRole('button',{name:/地府公文/}).click()
  await p.getByRole('button',{name:'重新加载'}).waitFor({timeout:5000})
  await p.unroute('**/assets/DailyPage-*.js')
  await p.getByRole('button',{name:'重新加载'}).click()
  await p.getByText('近七日',{exact:false}).waitFor({timeout:5000})
  console.log('✓ Missing lazy page bundle, explicit retry and restored route')
}finally{await browser.close();server.close()}
