import { checkRehearsalRules } from './rehearsal-cases.mjs'
import assert from 'node:assert/strict'
import path from 'node:path'
import {createServer} from 'vite'

// Exercise the actual TypeScript reducer with a controllable clock, including outcomes
// a one-person UI should never fabricate (tied ballots and duplicated events).
export async function checkScenes(){
  const server=await createServer({
    configFile:false,server:{middlewareMode:true,hmr:false,watch:null},appType:'custom',
    resolve:{alias:{'@':path.resolve('src')}},optimizeDeps:{noDiscovery:true},
  })
  try {
    await checkRehearsalRules(server)
    const {remember,results,star}=await server.ssrLoadModule('/src/services/tickets.ts')
    const descriptor=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
    const memory=new Map()
    try {
      Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:key=>memory.get(key),setItem:(key,value)=>memory.set(key,value)}})
      for(let i=0;i<=120;i++){
        const round=String(i)
        const record={id:'trial',round,count:0,title:'判词',network:true,day:'2027-01-10'}
        assert.ok(remember(record))
        assert.equal(!!star(round,true),i===120)
        assert.ok(remember({...record,title:'重复写入'}))
      }
      assert.equal(results().length,121)
      assert.equal(results().filter(r=>r.starred).length,120)
      assert.equal(results()[0].title,'判词')
      assert.equal(star('0',false),'')
      assert.equal(results().length,120)
      assert.equal(star('120',true),'')
    } finally {
      if(descriptor)Object.defineProperty(globalThis,'localStorage',descriptor)
      else delete globalThis.localStorage
    }
    const {start,apply,phase,seconds,verdict}=await server.ssrLoadModule('/src/services/rooms.ts')
    const {programs}=await server.ssrLoadModule('/src/mock/programs.ts')
    for(const program of programs) {
      const s=start(program.id,0)
      assert.deepEqual([0,14,15,89,90,119,120,164,165,179,180,900].map(phaseAt),[0,0,1,1,2,2,3,3,4,4,5,5])
      function phaseAt(t){return phase(seconds(s,t*1000))}
      const prop={kind:'prop',index:1}
      const one=apply(s,prop,'tap',1)
      assert.equal(apply(one,prop,'tap',3000),one)
      assert.equal(apply(one,prop,'other',100),one)
      assert.equal(apply(one,prop,'late',90000),one)
      const family={...s,id:'family'}
      assert.equal(apply(family,prop,'bad',1),family)
      const paused=apply(s,{kind:'pause'},'p',17000)
      assert.equal(seconds(paused,190000),17)
      const resumed=apply(paused,{kind:'pause'},'r',190000)
      assert.equal(seconds(resumed,191000),18)
      assert.match(verdict(program,{})[0],/休庭/)
      assert.match(verdict(program,{a:1,b:0})[0],/平票/)
      for(const [index,result] of program.results.entries()){
        const voted=apply(s,{kind:'vote',index},'vote',90000)
        assert.equal(verdict(program,voted.votes)[0],result)
        assert.equal(apply(voted,{kind:'vote',index:1},'late',120000),voted)
        const next=apply(voted,{kind:'restart'},'next',180000)
        assert.equal(next.previous[0],result)
        assert.notEqual(next.round,s.round)
        assert.deepEqual(next.votes,{})
      }
    }
    console.log('  ✓ simulated clock, all configured endings, ties, late ballots, replay and action limits')
  } finally {await server.close()}
}

export async function checkEdges(browser,url){
  const context=await browser.newContext({viewport:{width:320,height:568},timezoneId:'Asia/Shanghai',reducedMotion:'reduce'})
  try{
    const page=await context.newPage()
    page.setDefaultTimeout(4500)
    const tap=name=>page.getByRole('button',{name,exact:typeof name==='string'}).first().click()
    const see=name=>page.getByText(name).first().waitFor()
    const go=path=>page.goto(url+'/'+path)
    await page.clock.install({time:new Date('2026-12-28T15:59:40Z')})
    await go('')
    await page.evaluate(()=>localStorage.setItem('sileme:checkin',JSON.stringify({streak:7})))
    await page.reload()
    await see('连续 0 天')
    await tap('今天还活着')
    await tap('地府')
    await tap(/地府公文/)
    await tap('送两杯奶茶')
    await tap('返回')
    await page.clock.fastForward(24000)
    await see(/两杯奶茶的报销单/)
    await tap('首页')
    await tap('今天还活着')
    await see('连续 2 天')
    await page.clock.fastForward(2*86400000)
    await see('连续 0 天')
    await tap('今天还活着')
    await see('连续 1 天')
    await go('?page=memorial-online')
    await tap(/李秀珍/)
    await tap('关注')
    await page.getByPlaceholder('留下一段思念').fill('公开示例的留言')
    await tap('留言')
    await see('我 · 公开示例的留言')
    await tap('返回目录')
    await tap(/王志远/)
    assert.doesNotMatch(await page.locator('body').innerText(),/公开示例的留言/)
    await go('?page=device')
    await tap(/手表/)
    await tap(/手表 · 模拟连接/)
    await see(/心率/)
    await tap(/手表 · 断开/)
    assert.doesNotMatch(await page.locator('body').innerText(),/心率/)
    await go('?room=weekend')
    await tap(/拔掉闹钟/)
    await go('?page=soul')
    await page.clock.fastForward(92000)
    await tap(/万物戏台/)
    await tap(/周末追思会/)
    await see(/前情提要/)
    await tap('模拟断线')
    const deferred=page.getByRole('button',{name:'周一延后',exact:true})
    assert.equal(await deferred.isDisabled(),true)
    assert.equal(await deferred.getAttribute('aria-pressed'),'false')
    await see(/暂不可投票/)
    await tap(/重新连接/)
    await tap('双休复活')
    await page.clock.fastForward(31000)
    await see(/司仪.*双休复活/)
    await page.clock.fastForward(60000)
    await see(/已结束/)
    await tap('再来一轮')
    await see('往期判词')
    await go('?page=medical')
    await tap('编辑医疗意愿')
    await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new Error('denied')}})
    await page.locator('textarea').fill('未提交的示例草稿')
    await tap('保存医疗意愿')
    await see(/未能保存/)
    assert.equal(await page.locator('textarea').inputValue(),'未提交的示例草稿')
    await tap('返回')
    await tap('返回')
    await page.locator('nav').getByText('首页').click()
    await page.clock.fastForward(86400000)
    await tap('今天还活着')
    await see(/本机保存失败/)
    await go('?page=soul')
    await page.evaluate(()=>document.documentElement.style.fontSize='20px')
    await see('灵魂游戏')
    assert.equal(await page.evaluate(()=>document.body.scrollWidth),320)
    await go('')
    await page.evaluate(()=>document.documentElement.style.fontSize='20px')
    await see('紧急联络')
    assert.equal(await page.evaluate(()=>document.body.scrollWidth),320)
    console.log('  ✓ 320px, large text, local midnight, stale streak, disabled storage, offline device, rejoin and recovery')
  } finally {await context.close()}
}
