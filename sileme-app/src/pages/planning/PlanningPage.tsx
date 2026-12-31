import { CareLink } from '@/components/CareLink'
import { pilot } from '@/services/care'
import Book from '@/pages/care/Book'
import {useListField} from '@/contexts/navigation'
import { usePlanning } from '@/contexts'
import { Entry, Section } from '@/components/Print'
import { Header } from '@/components/World'
import { Check, FileText, Image, Phone, Flower2, Stethoscope } from 'lucide-react'

export default function PlanningPage() {
  return pilot?<Book/>:<LocalDraft/>
}
function LocalDraft(){
  const [scope,choose]=useListField<string>('scope','个人意愿')
  const { medical,funeral, emergencyContacts, wills, medicalSaved, funeralSaved, checklistItems, legacyItems } = usePlanning()
  const done=checklistItems.filter(i=>i.isCompleted).length
  return <main className="world">
    <Header title="生前规划"/>
    <small>本机模拟示例 · 请只用虚构资料。草稿不会自动执行、转交或通知家人。</small>
    <div className="filters">{['个人意愿','待办事项','档案授权'].map(x=><button key={x} aria-pressed={scope===x} onClick={()=>choose(x)}>{x}</button>)}</div>
    {scope==='个人意愿'?<>
    <Section title="个人意愿"/>
    <small>医疗第 {medical.version} 版 · 丧葬第 {funeral.version} 版 · {wills.length} 份遗嘱草稿</small>
    <Entry art={FileText} page="will" title="遗嘱草稿" desc="记录想法，不提供存证" tag={wills.length?'已设置':''}/>
    <Entry art={Phone} page="contacts" title="紧急联系人" desc="重要联系人设置" tag={emergencyContacts.length?'已设置':''}/>
    <Entry art={Stethoscope} page="medical" title="医疗意愿" desc="临终医疗决策" tag={medicalSaved?'已保存':''}/>
    <Entry art={Flower2} page="funeral" title="丧葬偏好" desc="身后事安排" tag={funeralSaved?'已保存':''}/>
    <Entry art={Image} page="legacy" title="数字遗产" desc="数字账号与资产交接" tag={legacyItems.length?'已设置':''}/>
    </>:scope==='待办事项'?<>
      <Section title="尚未完成"/>
      {checklistItems.filter(i=>!i.isCompleted).map(i=><p key={i.id}>{i.title} · {i.dueDate||'未设日期'}</p>)}
    </>:<p>联调档案需在配对设备上确认版本与访问权限，个人演示资料不会自动上传。</p>}
    <Entry art={Check} page="checklist" title="生前清单" desc="个人心愿" tag={done+' / '+checklistItems.length}/>
    <CareLink page="planning" title="人生说明书 · 局域网档案与授权"/>
  </main>
}
