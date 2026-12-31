import { FileText, ListChecks } from 'lucide-react'
import { useService, useExplore, useNavigation } from '@/contexts'
import { Header, CopyText, LinkRow } from '@/components/World'
import { Mark } from '@/components/ContentMark'

import { services, estimate, base } from '@/pages/service/additional'
export default function EstimatePage(){
  const {selectedDisposal,additionalServices,consultation,updateConsultation}=useService()
  const {setCurrentPage}=useNavigation()
  const sampleAmount=estimate(selectedDisposal,additionalServices)
  const {installmentPlan}=useExplore()
  const period=installmentPlan?installmentPlan+' 期，每期约 ¥'+Math.round(sampleAmount/installmentPlan).toLocaleString():'一次付清'
  const extras=services.filter(item=>additionalServices.includes(item.id)).map(item=>item.name).join('、')||'未选择'
  return <main className="world"><Header title="预算与协议要点"><Mark kind="demo"/></Header>
    <small>选择项目会改变示例总额。这里不会签约、下单或付款。</small>
    <section className="paper"><h2>{selectedDisposal}</h2><p>基础项目 · ¥{base(selectedDisposal).toLocaleString()}</p>
      {services.filter(s=>additionalServices.includes(s.id)).map(s=><p key={s.id} className="between">{s.name}<span>¥{s.price}</span></p>)}
      <h2>合计 ¥{sampleAmount.toLocaleString()}</h2><strong>{period}</strong></section>
    <button className="solid" onClick={()=>{updateConsultation({quote:selectedDisposal+' · '+extras+' · ¥'+sampleAmount.toLocaleString()+' · '+period});setCurrentPage(consultation.area===2?'coordination':'consult')}}>带入本次模拟询价</button>
    <small>仅附上预算供核对，协办报价另计。</small>
    <h2>向服务方核对</h2>
    <CopyText text={'希望了解'+selectedDisposal+'的分项报价。增值项目为「'+extras+'」。请说明服务范围、计费方式、变更和取消条件。'}/>
    <div className="rows">
      <LinkRow icon={FileText} page="policy" title="询价核对单"/>
      <LinkRow icon={ListChecks} page="orders" title="查看询价与订单"/>
    </div>
  </main>
}
