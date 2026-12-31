import WorkInbox from '@/pages/orders/WorkInbox'
import { GuardStatus } from '@/components/CareLink'
import { NetworkNews } from '@/components/LanLink'
import { usePlay } from '@/services/playRepository'
import { weekendReply } from '@/services/rooms'
import { Mail, Smartphone, ScrollText } from 'lucide-react'
import { status,partner } from '@/pages/coordination/data'
import {useProfile,useService} from '@/contexts'
import { Header,LinkRow } from '@/components/World'
import { callback } from '@/services/dispatches'
export default function NotificationsPage(){
  const {seriousMode,showNews,today,deviceConnected}=useProfile()
  const {consultation:{area,phase}}=useService()
  const {shows}=usePlay()
  return <main className="world"><Header title="消息中心"/>
    <NetworkNews quiet={seriousMode||!showNews}/><GuardStatus/>
    <h2>守护</h2><div className="rows"><LinkRow page="device" icon={Smartphone} title={deviceConnected?'模拟连接':'设备离线'} desc="未开启监测和提醒"/></div>
    {phase!=='ready'&&<><h2>协办进度</h2><div className="rows"><LinkRow page="consult" title={status[phase]} desc={partner[area]+' · 演示'} icon={Mail}/></div></>}
    <h2>家庭</h2><WorkInbox/><div className="rows"><LinkRow page="orders" title="询价和订单进度" icon={Mail} kind="demo"/><LinkRow page="family-lobby" title="家庭追思会" desc="查看已加入的场次或了解如何受邀" kind="demo" icon={Mail}/></div>
    {!seriousMode && showNews && <><h2>娱乐</h2><div className="rows">
      <LinkRow page={weekendReply(today)?'points':'daily'} icon={ScrollText} title={weekendReply(today) || callback(today) || '今天的公文已送达'} kind="fiction"/>
      {shows.length>0 && <LinkRow page="pickup-custom" icon={Mail} title="彩排与模拟邀请" desc={shows.filter(s=>s.phase==='review').length+' 场待本人拍板'} kind="fiction"/>}
      <LinkRow page="shows"  icon={Mail} title="虚拟专场节目单" kind="fiction"/>
    </div></>}
  </main>
}
