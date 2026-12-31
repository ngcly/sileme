import {readLocal} from '@/services/local'
import { pilot, useCare } from '@/services/care'
import { progress, stamp } from '@/lib/care'
import { balance, decorations, usePlay } from '@/services/playRepository'
import { Contact, Bell, Landmark, ShieldCheck, UserRound, BriefcaseBusiness, Smartphone, CheckCircle, LockKeyhole } from 'lucide-react'
import { useNavigation,useProfile,usePlanning,useService } from '@/contexts'
import { Title, Entry, Section, Edition, Illustration } from '@/components/Print'
import { status } from '@/pages/coordination/data'

export default function ProfilePage(){
  const {seriousMode,checkInStreak,deviceConnected,settingError}=useProfile()
  const {setCurrentPage:go,openItem}=useNavigation()
  const {consultation:{phase}}=useService()
  const {emergencyContacts,medicalSaved,funeralSaved,wills,legacyItems}=usePlanning()
  const book=usePlay()
  const {v}=useCare('book')
  const summary=progress(v?.files??[])
  const count=pilot?summary.count:[emergencyContacts.length,medicalSaved,funeralSaved,wills.length,legacyItems.length].filter(Boolean).length
  return <main className="world directory">
    <Title title="我的" stamp={pilot?'联调':'本机'}>
      <button onClick={()=>go('notifications')}><Bell size={16}/>消息与邀请</button>
    </Title>
    <button className="personal" onClick={()=>go('planning')}>
      <span><small>生前档案 / {pilot?(v?'本设备 · '+v.me.slice(0,5):'核对设备中'):'本机示例'}</small>
        <strong>{pilot?'已确认':'已整理'} {pilot&&!v?'—':count} / 5 类</strong>
        <small>{summary.latest?'最近确认 '+stamp(summary.latest):'个人意愿 · 继续整理'}</small>
        <progress max={5} value={count}/></span>
      <Illustration name="folder"/>
    </button>
    <div className="display-mode"><strong>显示模式</strong><Edition/></div>
    {settingError&&<p role="alert">浏览器未能保存，下次打开会恢复。</p>}
    <Entry art={UserRound} title="个人资料" desc={readLocal('nickname','')||'设置本机昵称'} onOpen={()=>openItem('privacy','identity')}/>
    <Entry art={ShieldCheck} title="亲友守护" desc="守护周期、联络与确认记录" page="care" tag={pilot?(!v?'核对中':v.plan?.active?'守护中':v.plan?.paused?'已暂停':'未启用'):'局域网'}/>
    <Entry art={Landmark} title="家庭纪念" desc="纪念馆、家庭树、追思会" page="family"/>
    <Entry art={BriefcaseBusiness} title="服务与订单" desc={phase==='ready'?'协办、询价与购物记录':status[phase]+' · 演示'} page="records"/>
    <Entry art={Smartphone} title="设备与网络" desc="设备管理、连接自检、配对" page="checkup"/>
    <Entry art={LockKeyhole} title="模式与隐私" desc="哀伤保护、首页广播、档案授权" page="privacy"/>
    {!seriousMode&&<>
      <Section title="阴间档案" page="points" action="流水"/>
      <Entry art="book" title="回执与判词" desc={'公文、收藏与装扮 · '+decorations[book.equipped][0]} tag={balance(book)+' 功德'} page="points"/>
      <Entry art="bear" title="我的场次" desc={book.shows.length+' 场彩排 · '+book.shows.reduce((n,s)=>n+(s.expires>Date.now()?s.tickets.filter(Boolean).length:0),0)+' 张有效邀请'} page="my-shows"/>
      <Entry art="seal" title="地府加项" desc="虚拟存根与广播收藏" page="stubs"/>
      <Entry art="granny" title="公文、称号与周报" page="daily"/>
    </>}
    <Section title="本机记录"/>
    <Entry art={CheckCircle} title="本机签到" desc={'连续 '+checkInStreak+' 天 · 不影响亲友守护'} page="check-in"/>
    <Entry art={Contact} title="本机演示联系人" desc={emergencyContacts.length+' 人 · 无自动联络'} page="contacts"/>
    <Entry art={Smartphone} title={deviceConnected?'设备模拟中':'设备离线'} desc="设备管理与提醒演示" page="device"/>
  </main>
}
