import Office from '@/pages/orders/Office'
import { pilot } from '@/services/care'
import { path } from '@/services/business'
import { useNavigation, useService, useExplore } from '@/contexts'
import { Header } from '@/components/World'
import { Entry, Section } from '@/components/Print'
import { MapPin } from 'lucide-react'
import { services, base, estimate } from '@/pages/service/additional'

export default function ServiceCustomPage() {
  return pilot?<Office initial="custom"/>:<Example/>
}
function Example(){
  const { setCurrentPage } = useNavigation()
  const { selectedDisposal, setSelectedDisposal, additionalServices, toggleService } = useService()
  const sampleAmount=estimate(selectedDisposal,additionalServices)
  const { installmentPlan, setInstallmentPlan } = useExplore()
  return <main className="world">
    <Header title="自选服务组合"/>
    <Section title="遗体处理方式"/>
    <div className="dish-grid my-4">{['火化','土葬','生态葬'].map(item=>
      <button key={item} aria-pressed={selectedDisposal===item} onClick={()=>setSelectedDisposal(item)}>{item}</button>)}</div>
    <small>模拟基础费用 ¥{base(selectedDisposal).toLocaleString()}</small>
    <Section title="场地、布置与接运"/>
    <Entry art={MapPin} title="AR选墓" desc="模拟选墓与收藏" page="ar-plots"/>
    {services.map(({id,Icon,name,desc,price})=><div key={id}>{id==='music'&&<Section title="增值服务"/>}<button className="print-entry" aria-pressed={additionalServices.includes(id)} onClick={()=>toggleService(id)}>
      <Icon size={21}/><span><strong>{name}</strong><small>{desc} · ¥{price}</small></span>
      <b>{additionalServices.includes(id)?'已选':'添加'}</b>
    </button></div>)}
    <Section title="分期试算"/>
    <div className="filters">{([null,3,6,12] as const).map(plan=>
      <button key={String(plan)} aria-pressed={installmentPlan===plan} onClick={()=>setInstallmentPlan(plan)}>{plan===null?'一次付清':plan+'期免息'}</button>
    )}</div>
    <small>示例合计 ¥{sampleAmount.toLocaleString()} {installmentPlan&&' · 每期约 ¥'+Math.round(sampleAmount/installmentPlan).toLocaleString()} · 不会扣款</small>
    <button onClick={()=>setCurrentPage('estimate')} className="solid">预览预算与协议要点</button>
    <a className="entry text-brand" href={path('','','custom')}>进入局域网询价与履约</a>
  </main>
}
