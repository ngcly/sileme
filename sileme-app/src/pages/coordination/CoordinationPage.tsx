import { CalendarDays, FileText, ListChecks, MapPin, MessagesSquare, PhoneCall, Users } from 'lucide-react'
import { Header } from '@/components/World'
import { Entry, Section } from '@/components/Print'
import { Mark } from '@/components/ContentMark'
import { useNavigation, useProfile, useService } from '@/contexts'
import { pilot } from '@/services/care'
import { detail, partner, places, status } from '@/pages/coordination/data'

export default function CoordinationPage(){
  const {setCurrentPage:go,openItem,visitTasks,leaf,showLeaf}=useNavigation()
  const {seriousMode}=useProfile()
  const {consultation:{area,phase},updateConsultation:update}=useService()
  const start=phase==='ready'
  if(!seriousMode&&start&&!leaf)return <main className="world">
    <Header title="一键收尸"/>
    <h2>今天，为谁安排？</h2>
    <div className="sheet">
      <Mark kind="demo"/>
      <Entry art="folder" title="家人办事" desc="一条龙协办 · 了解流程与费用" onOpen={()=>showLeaf('help')}/>
      <button className="radio-off" onClick={visitTasks}>直接查指南和机构</button>
    </div>
    <div className="sheet">
      <Mark kind="fiction"/>
      <Entry art="bear" title="给我彩排" desc="选排场、算纸币 · 只用本人纸替身" page="farewell"/>
      <small>不会联系机构、提交订单或影响家庭记录。</small>
    </div>
  </main>
  return <main className="world">
    <Header title="身后事一条龙"><Mark kind="demo"/></Header>
    <small>合作机构均为示例。不会拨号、转交资料或安排线下服务。</small>
    <section className="sheet partner">
      <div className="between"><strong>办理地区</strong>
        <select aria-label="办理地区" disabled={!start} value={area} onChange={e=>update({area:+e.target.value,subject:0})}>
          {places.map((name,i)=><option key={name} value={i}>{name}</option>)}
        </select>
      </div>
      {partner[area]?<>
        <h2>{partner[area]}</h2><p>由一位专员统筹接运、告别和后续安排。</p>
        {start?<div className="pair">
          <button className="solid" onClick={()=>{update({subject:0});openItem('consult','call')}}><PhoneCall size={16}/>联系合作专员</button>
          <button className="light" onClick={()=>{update({subject:0});openItem('consult','callback')}}>请专员回电</button>
        </div>:<button className="solid" onClick={()=>go('consult')}>{status[phase]}</button>}
      </>:<p>当前地区暂无合作机构。可自行查询服务点，或切换地区。</p>}
      <button className="entry w-full text-brand text-sm" onClick={()=>go('nearby-map')}><MapPin size={17}/>自行查看周边服务</button>
    </section>
    <Section title="一条龙服务内容"/>
    <div className="duets">{detail.slice(1).map(([name],i)=>
      <Entry key={name} art={[PhoneCall,Users,FileText,MessagesSquare][i]} title={name} onOpen={()=>openItem('service-step',String(i+1))}/>
    )}</div>
    <Section title="咨询与办理"/>
    <Entry art={MessagesSquare} title="在线咨询" desc="模拟顾问 · 预设回答" page="advisor"/>
    <Entry art={CalendarDays} title="殡仪服务预约" desc={pilot?'局域网询价与履约':'套餐、单项、代祭扫墓 · 模拟'} page="funeral-service"/>
    <Entry art={ListChecks} title="自选服务组合" desc={pilot?'协作报价':'预览项目与费用'} page="service-custom"/>
    <Entry art={Users} title="家属办事" desc="办事指南、材料与费用" onOpen={visitTasks}/>
    <Entry art={FileText} title="询价与订单" desc="查看报价、交付与验收记录" page="orders"/>
  </main>
}
