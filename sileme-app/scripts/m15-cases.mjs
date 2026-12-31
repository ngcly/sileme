import assert from 'node:assert/strict'
import {build} from 'esbuild'

async function checkCalendar(){
  const bundle=await build({stdin:{contents:"export * from '@/lib/radio';export * from '@/mock/serials'",resolveDir:process.cwd()},alias:{'@':'./src'},platform:'node',bundle:true,format:'esm',write:false})
  const {schedule,catalogue,lead,fromPrint,outcome,forks}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
  const date=n=>new Date(Date.UTC(2026,11,31+n)).toISOString().slice(0,10)
  const shows=Array.from({length:56},(_,n)=>schedule(date(n)))
  const all=catalogue.map(s=>s[0])
  assert.equal(new Set(all).size,42)
  assert.equal(new Set(catalogue.map(s=>s[2])).size,42)
  for(const s of catalogue){
    for(const other of [false,true])assert.equal(fromPrint(s[2]+' '+outcome(s,other)[1]),s[0])
  }
  for(const [i,rows] of shows.entries()){
    assert.equal(new Set(rows.map(x=>x[0])).size,3)
    assert.equal(rows[0][0],lead(date(i)))
    if(forks[rows[0][0]])assert.equal(lead(date(i+1)),forks[rows[0][0]].next)
    assert.deepEqual(schedule(date(i),[rows[0][0]]),rows.slice(1))
    assert.deepEqual(schedule(date(i),all),[])
    if(i<29)assert.equal(new Set(shows.slice(i,i+28).map(s=>s[0][0])).size,28)
    if(i%7===0)assert.equal(new Set(shows.slice(i,i+7).flat().map(s=>s[0])).size,21)
  }
  for(let i=0;i<28;i++){
    assert.deepEqual(shows[i][0],shows[i+28][0])
    assert.ok(shows[i].slice(1).every(s=>!shows[i+28].includes(s)))
  }
  assert.equal(schedule('2027-02-29').length,0)
  console.log('✓ M15 56 local dates, 28 unique leads, 14 archive clips, 5 pairs, withdrawal and blank slots')
}

export async function checkReturns(browser,url){
  await checkCalendar()
  const ctx=await browser.newContext({viewport:{width:320,height:568},reducedMotion:'reduce',timezoneId:'Asia/Shanghai'})
  const p=await ctx.newPage()
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(4500)
  const button=name=>p.getByRole('button',{name,exact:typeof name==='string'}).first()
  const click=async name=>button(name).click()
  const see=text=>p.getByText(text,{exact:typeof text==='string'}).first().waitFor()
  const open=async (q='')=>{await p.goto(url+'/'+q);await p.locator('main').waitFor()}
  const time=n=>p.clock.setFixedTime(new Date(Date.UTC(2026,11,31+n,1)))
  const save=()=>p.evaluate(()=>localStorage.getItem('sileme:radio:answer:v1'))
  const width=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true)
  const returnLog=async n=>{
    await time(n);await open('?page=checkup');await click('体验走查')
    await p.getByText(/自愿回访/).click()
  }
  try{
    for(const i of [0,1,2,3,6,7,9,10,14,16,17,21,23,24,27,28]){
      await time(i);await open()
      await see('虚构广播')
      await p.locator('.tune').click()
      await see(/无真实优惠/)
      if(i===28)await see(/返场/)
      if([1,3,10,17,24].includes(i))await see(/昨日回音/)
      if(i===1)await see(/昨天你准了闹钟的假/)
      if([0,2,9,16,23].includes(i)){
        await p.locator('button.light').first().click()
        await p.locator('.receipt').waitFor()
        assert.equal(await p.locator('.air-scene').evaluateAll(list=>list.flatMap(s=>s.getAnimations({subtree:true})).length),0)
        if(i===0)assert.equal(await save(),null)
        await click('记住这个选择，明天听回音')
        await see(/取消明日回音/)
        assert.equal(JSON.parse(await save()).second,true)
        if(i===0){
          await click('收藏这张虚拟存根')
          await see('重听这条广播')
          await click('返回')
          await see(/代班通知/)
          await click(/换个结局/)
          await see(/隔壁那块也响了/)
          await see(/改用这个结局接明天/)
        }
      }
      await width()
    }
    await time(32);await open('?page=stubs&item=radio')
    await click('重听这条广播')
    await click('批准闹钟调休')
    await see(/代班通知/)
    assert.equal(await button(/明天听回音/).count(),0)
    p.once('dialog',d=>d.accept())
    await click('屏蔽这条')
    await see(/屏蔽或停播/)
    await open('?page=broadcast&item=encore/alarm');await see(/过期或暂停/)
    await open('?page=broadcast&item=ink2/2026-12-31/alarm');await see(/过期或暂停/)
    await open('?page=privacy')
    await p.getByText('本机娱乐记录与清除').click()
    p.once('dialog',d=>d.accept());await click(/清除广播记录/)
    await see(/恢复 0 条/)
    await open('?page=stubs&item=radio');await see('重听这条广播')
    await open('?page=stubs&item=radio&mode=serious');await see('此内容暂不可用')
    await open('?page=broadcast&item=encore/alarm&focus=family');await see('此内容暂不可用')
    await open('?mode=serious')
    await see('回忆小屋')
    assert.equal(await p.locator('.wire').count(),0)
    await time(56);await open('?page=broadcast');await click('批准闹钟调休')
    await click('记住这个选择，明天听回音');await click(/取消明日回音/)
    await time(57);await open('?page=broadcast')
    assert.equal(await p.locator('.yesterday').count(),0)
    await time(58);await open('?page=broadcast')
    await click('让他们按门铃');await click('记住这个选择，明天听回音')
    await time(62);await open('?page=broadcast')
    assert.equal(await save(),'null')
    assert.equal(await p.locator('.yesterday').count(),0)
    await returnLog(63);await click('同意开始回访记录');await click('主动回来玩')
    await returnLog(91);await see(/第 7 天 · 没有记录/);await click('朋友邀请')
    await see(/第 29 天 · 朋友邀请/);await see(/第 1 天 · 主动回来玩/)
    await returnLog(97);await see('同意开始回访记录')
    assert.deepEqual(errors,[])
    console.log('✓ M15 opt-in echoes, cancellation, weekends, catch-up, cross-month, expiry, archived clips, blocked links, quiet mode and voluntary reasons')
  }finally{await ctx.close()}
}
