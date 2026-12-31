import { useEffect, useState } from 'react'
import { Bell, PhoneCall, ChevronRight, ShieldCheck } from 'lucide-react'
import { pilot, useCare } from '@/services/care'
import { GuardCard } from '@/components/CareLink'
import { DirectoryHeading, Edition, Entry, Illustration } from '@/components/Print'
import { useNavigation, useProfile, usePlanning, useSoul, useService } from '@/contexts'
import { readLocal, checkinKey } from '@/services/local'
import { dueTasks,revise,restore } from '@/services/wishes'
import { status } from '@/pages/coordination/data'
import { interruption,radioEnabled } from '@/services/radio'
import Receiver from '@/pages/home/Receiver'
import Porters from '@/pages/home/Porters'

function Wishes(){
  const {setCurrentPage,openItem}=useNavigation()
  const {checklistItems:items,setChecklistItems,wishError}=usePlanning()
  const [recent,remember]=useState<string>()
  const last=items.find(x=>String(x.id)===recent&&x.isCompleted)
  const {today}=useProfile()
  const left=dueTasks(items,today)
  const done=items.filter(t=>t.isCompleted).length
  const later=items.length-done-left.length
  return <section className="wishes">
    <div className="between"><h2>我的待办</h2><progress aria-label="勾选进度" max={items.length||1} value={done}/>
      <b>{done} / {items.length}</b>
      <button onClick={()=>setCurrentPage('checklist')}>全部<ChevronRight size={15}/></button></div>
    {last&&<div className="wish between" role="status"><span>已勾选 · {last.title}</span>
      <button onClick={()=>{setChecklistItems(list=>list.map(i=>i.id===last.id?restore(i):i));remember(undefined)}}>撤销</button>
    </div>}
    {left.slice(0,last?1:2).map(item=><div className="wish" key={item.id}>
      <label><input type="checkbox" checked={false} onChange={()=>{
        remember(String(item.id))
        setChecklistItems(list=>list.map(i=>i.id===item.id?revise(i,today):i))
      }}/>{item.dueDate?(item.dueDate===today?'今天 · ':'到期 · '):''}{item.title}</label>
      <button aria-label={'查看清单 · '+item.title} onClick={()=>openItem('checklist',item.id)}><ChevronRight size={16}/></button>
    </div>)}
    {later>0&&<button className="light" onClick={()=>setCurrentPage('checklist')}>另有 {later} 件未到期</button>}
    {done===items.length&&<button className="light" onClick={()=>setCurrentPage('checklist')}>清单已完成 · 添加心愿</button>}
    {wishError&&<p role="alert">存储操作失败，请检查本机权限。</p>}
  </section>
}

// Note: 2026-12-31-print-radio.md. The grid never changes with the day's broadcasts.
const six=import.meta.env.VITE_HOME_GRID!=='four'
function Tools(){
  const {setCurrentPage:go,openItem,visitTasks}=useNavigation()
  const {seriousMode:quiet,deviceConnected,checkInStreak}=useProfile()
  const {memorials,selectedMemorialId}=useSoul()
  const {emergencyContacts}=usePlanning()
  const family=<Entry art="folder" title="家属办事" desc="查材料与费用" onOpen={visitTasks}/>
  const cottage=<Entry art="album" title="回忆小屋" desc={pilot?'选择受邀家庭':'翻翻老照片'} page={pilot?'memorial':'theater'}/>
  return <>
    <div className={'duets tools-grid'+(six?' six':'')}>
      <Entry art={quiet?'plain0':'pic0'} title="生前规划" desc="留下个人意愿" page="planning"/>
      <Entry art="pic1" title="云上灵堂" desc={pilot?'选家庭祭奠':'祭奠 · '+(memorials.find(m=>m.id===selectedMemorialId)?.name||'亲友')}
        onOpen={()=>pilot?go('memorial'):openItem('theater','altar')}/>
      {six&&family}
      <Entry art={quiet?'plain4':'pic4'} title="周边服务" desc="查附近服务点" page="nearby-map"/>
      <Entry art={quiet?'plain5':'pic5'} title="丧葬百科" desc="查习俗与流程" page="encyclopedia"/>
      {six&&(quiet?cottage:<Entry art="grill" title="破事回收" desc="送走烦心事" page="recycle"/>)}
    </div>
    {!six&&family}
    {quiet&&<div className="between home-status">
      <button onClick={()=>go('check-in')}>签到 {checkInStreak} 天</button>
      <button onClick={()=>go('contacts')}>首选联系人 · {emergencyContacts.find(c=>c.isPrimary)?.name??'未设置'}</button>
      <button onClick={()=>go('device')}>{deviceConnected?'模拟连接':'设备离线'}</button>
    </div>}
    <Wishes/>
    {(!quiet||!six)&&<div className="after-fold">{cottage}</div>}
  </>
}

export default function HomePage(){
  const {setCurrentPage:go,focus}=useNavigation()
  const care=useCare()
  const {consultation:{phase}}=useService()
  const unresolved=pilot&&(!care.v||!!care.lost)
  const active=!!care.v?.plan?.active||unresolved
  const {today,seriousMode:quiet,checkInStreak,checkedInToday:done,handleDailyCheckIn,checkError,settingError}=useProfile()
  const [played,play]=useState('')
  const time=done?readLocal(checkinKey,{time:''}).time:''
  const alert=care.v?.inbox.some(j=>!j.closed&&!j.ack)
  const blocked=interruption(care)
  const allow=!quiet&&!blocked&&!care.v?.storyHold
  const playing=played===today&&done&&allow&&!active
  useEffect(()=>{if(!playing&&played)play('')},[playing,played])
  const local=<div className={done?"punch signed":"punch"}>
    <h2>本机签到<time dateTime={today}>{+today.slice(5,7)}月{today.slice(8)}日</time></h2>
    <button className="framed" aria-describedby="check-in-scope" onClick={()=>{
      if(done){go('check-in');return}
      if(handleDailyCheckIn()&&allow&&!active)play(today)
    }}>{done?<>{active?'本机已签到':'已签到'} <time>{time}</time></>:active?'只记今天':quiet?'确认签到':'今天还活着'}</button>
    <small id="check-in-scope">{active?'不计入亲友守护':done?'仅本机 · 再点写平安消息':'仅记在本机 · 不通知亲友'}</small>
    {checkError&&!done&&<small role="alert">本机保存失败，请重试。</small>}
    <span className="sr-only" aria-live="polite">连续 {checkInStreak} 天</span>
  </div>
  return <main className="world directory front">
    <div className={'front-top'+(active?' protecting':'')}>
      <header className="brandline">
        <DirectoryHeading title="首页"><img src="/prints/logotype.webp" alt="死了么"/></DirectoryHeading>
        <Edition/><button aria-label="消息中心" className={alert?'unread':''} onClick={()=>go('notifications')}><Bell size={22}/></button>
      </header>
      {settingError&&<p role="alert">模式未能保存，下次打开会恢复。</p>}
      {active?<section className="guard-first">
        <strong>{care.lost?'暂时无法核对守护':unresolved?'正在核对守护计划…':'本周期平安确认'}</strong>
        <GuardCard c={care} primary/>
        <details><summary>本机签到 · 不影响守护计划</summary>{local}</details>
      </section>:<>
        {local}
        <Porters key={today} quiet={!allow} done={done} time={time} playing={playing} play={play}/>
      </>}
    </div>
    <button className="coordinate" onClick={()=>go('coordination')}>
      <Illustration name={quiet||phase!=='ready'?'directory':'bear'}/><span><strong>{quiet||phase!=='ready'?'身后事一条龙':'一键收尸'}</strong>
      <small>{phase==='ready'?(quiet?'合作机构服务':'协办咨询或彩排'):status[phase]}</small></span>
      <b>仅演示</b><ChevronRight size={19}/>
    </button>
    <div className="quick">
      <button onClick={()=>go('emergency')}><PhoneCall size={16}/>{care.lost?'手动紧急联络':'紧急联络'}</button>
      <button onClick={()=>go('care')} aria-label="亲友守护" aria-describedby={pilot?undefined:'care-scope'}>
        <ShieldCheck size={16}/>亲友守护{!pilot&&<small id="care-scope">需局域网</small>}
      </button>
    </div>
    {!active&&(alert||care.error||care.pending.length>0||care.v?.plan)&&<GuardCard c={care} primary/>}
    {radioEnabled&&!focus&&!blocked&&<Receiver held={!!care.v?.storyHold}/>}
    <Tools/>
  </main>
}
