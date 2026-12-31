import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {launchBrowser} from './browser.mjs'
const routes=Array.from(readFileSync('src/routes/registry.ts','utf8').matchAll(/^  '?([a-z-]+)'?: \{[^\n]*component:/gm),m=>m[1])
const cli=await launchBrowser(['--no-proxy-server'])
const issues=[],measure=[],modes=['standard','serious','grief','both']
import {isolated} from './m9-server.mjs'
import { startStaticServer, resolveDistDir } from './static.mjs'
const {server,url:staticUrl}=await startStaticServer(resolveDistDir())
async function audit(url,mode,i,site){

  const ctx=await cli.newContext({viewport:{width:320,height:568},reducedMotion:i%2?'reduce':'no-preference',ignoreHTTPSErrors:true})
  const p=await ctx.newPage()
  p.setDefaultTimeout(4000)
  await ctx.addInitScript(i=>{
    localStorage.setItem('sileme:serious-mode',JSON.stringify(!!(i&1)))
    localStorage.setItem('sileme:grief:v1',JSON.stringify(!!(i&2)))
  },i)
  p.on('pageerror',e=>issues.push([site,p.url(),'runtime',e.message]))
  for(const r of routes){
   const q=r==='vigil'?'room=trial':'page='+r
   await p.setViewportSize({width:320,height:568})
   await p.goto(url+'/?'+q)
   await p.waitForFunction(()=>document.body.innerText.trim().length>5&&!document.body.innerText.includes('页面加载中'))
   await p.waitForTimeout(75)
   await p.waitForFunction(()=>document.documentElement.dataset.appMode)
   const report=await p.evaluate(()=>{
    const problems=[]
    for(const el of document.querySelectorAll('button,a,summary,input,textarea,select')){
     if(!el.checkVisibility()||el.closest('[hidden]'))continue
     const b=el.getBoundingClientRect()
     if(!b.width||!b.height||el.matches(':disabled')||getComputedStyle(el).visibility==='hidden')continue
     const name=(el.getAttribute('aria-label')||el.textContent||el.getAttribute('title')||el.closest('label')?.textContent||el.getAttribute('placeholder')||'').trim().replace(/\s+/g,' ').slice(0,15)
     if(!name)problems.push(['name',el.outerHTML.slice(0,75)])
     const hit=el.closest('label')?.getBoundingClientRect()||b
     if(hit.width<43.9||hit.height<43.9)problems.push(['small',name,Math.round(hit.width),Math.round(hit.height)])
    }
    if(document.documentElement.scrollWidth>innerWidth+1)problems.push(['overflow',document.documentElement.scrollWidth])
    if(document.documentElement.dataset.appMode==='serious'&&document.querySelector('.mark.fiction,.mark.parody'))problems.push(['mode'])
    return {problems,bytes:performance.getEntriesByType('resource').reduce((s,e)=>s+e.transferSize,0),paint:performance.getEntriesByName('first-contentful-paint')[0]?.startTime}
   })
   measure.push([site,mode,r,report.bytes,report.paint])
   if(report.problems.length)issues.push([site,mode,r,report.problems])
   for(const [width,height] of [[375,812],[390,844],[430,932],[844,390],[1280,830]]){
     await p.setViewportSize({width,height})
     if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))issues.push([site,mode,r,'overflow',width])
   }
   await p.setViewportSize({width:375,height:812})
   const over=await p.evaluate(()=>{
     document.documentElement.style.fontSize='22px'
     return document.documentElement.scrollWidth>innerWidth+1
   })
   if(over)issues.push([site,mode,r,'large text overflow'])
  }
  await ctx.close()
  console.log('✓ '+site+' '+mode+' '+routes.length+' entries')
}
try{
  assert.ok(routes.includes('vigil')&&routes.includes('home'))
  await isolated(async({desk})=>{
    for(const [i,mode] of modes.entries())await Promise.all([audit(desk,mode,i,'lan'),audit(staticUrl,mode,i,'standalone')])
  },undefined,22543)
}finally{server.close();await cli.close()}
if(process.env.M9_REPORT)writeFileSync(process.env.M9_REPORT,JSON.stringify({measure,issues},null,2))
console.log(measure.length+' screens · '+issues.length+' with findings')
console.log(JSON.stringify(issues.filter(x=>x[1]==='standard')).slice(0,1750))
assert.equal(issues.length,0,'Resolve screen findings')
