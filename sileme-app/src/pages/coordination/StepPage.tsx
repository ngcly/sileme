import { useNavigation, useService } from '@/contexts'
import { Header, CopyText } from '@/components/World'
import { detail, partner } from '@/pages/coordination/data'

export default function StepPage(){
  const {item,setCurrentPage:go}=useNavigation()
  const {consultation:{area,phase},updateConsultation}=useService()
  const i=Number(item)
  const [title,desc,message]=detail[i]??detail[0]
  return <main className="world"><Header title={title}/>
    <h2>合作专员可以做什么</h2><p>{desc}</p>
    <h2>家属可以这样问</h2><CopyText text={message}/>
    {partner[area]?<button className="solid" onClick={()=>{if(phase==='ready')updateConsultation({subject:i});go('consult')}}>{phase==='ready'?'联系合作专员 · 模拟':'返回本次协办'}</button>:
      <button className="light" onClick={()=>go('nearby-map')}>查周边服务</button>}
  </main>
}
