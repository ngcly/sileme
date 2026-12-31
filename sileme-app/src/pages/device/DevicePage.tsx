import { Illustration,Entry} from '@/components/Print'
import { GuardStatus } from '@/components/CareLink'
import { useNavigation, useProfile, usePlanning } from '@/contexts'
import { PageHeader } from '@/components/layout/PageHeader'
export default function DevicePage(){
  const {goBack,setCurrentPage,leaf,showLeaf}=useNavigation()
  const {deviceConnected,setDeviceConnected,alertThreshold,setAlertThreshold,secondDevice,setSecondDevice}=useProfile()
  const {emergencyContacts}=usePlanning()
  if(leaf)return <main className="world"><PageHeader title={leaf==='watch'?'手表详情':'手环详情'} onBack={goBack}/>
    <article className="paper"><img alt="" src="/prints/plug.webp" className="w-24"/>
    <h2>{(leaf==='watch'?deviceConnected:secondDevice)?'模拟连接中':'设备离线'}</h2>
    {leaf==='watch'&&deviceConnected&&<p>模拟数据 · 心率 72 bpm</p>}<small>不采集健康信息，不发出预警。</small></article>
    <button className="solid" onClick={()=>leaf==='watch'?setDeviceConnected(!deviceConnected):setSecondDevice(!secondDevice)}>{leaf==='watch'?'手表 · '+(deviceConnected?'断开':'模拟连接'):'手环 · '+(secondDevice?'断开':'模拟连接')}</button>
    <Entry art="plug" page="checkup" title="设备与网络自检"/>
    <Entry art="lantern" page="care" title="守护计划与手动确认"/>
  </main>
  return <main className="world"><PageHeader title="设备演示" onBack={goBack}/>
    <GuardStatus/><h2>{deviceConnected||secondDevice?'模拟连接中':'设备离线'}</h2>
    <p>没有接入传感器，无法监测或发出预警。设备离线不影响手动确认。</p>
    <Entry art="plug" title="手表" tag={deviceConnected?'模拟连接':'离线'} onOpen={()=>showLeaf('watch')}/>
    <Entry art="plug" title="手环" tag={secondDevice?'模拟连接':'离线'} onOpen={()=>showLeaf('band')}/>
    <Entry art="lantern" title="手动报平安" desc="回首页确认当前周期或本机签到" page="home"/>
    <div className="rows">
      <label>提醒间隔预览 <select value={alertThreshold} onChange={e=>setAlertThreshold(+e.target.value)}>{[6,12,24,48].map(h=><option value={h} key={h}>{h} 小时</option>)}</select></label>
      <button onClick={()=>setCurrentPage('contacts')}>管理联系人 · {emergencyContacts.length} 人</button>
    </div></main>
}
