import { pilot } from '@/services/care'
import Book from '@/pages/care/Book'
import { useNavigation, usePlanning } from '@/contexts'
import { PageHeader } from '@/components/layout/PageHeader'
import { Check, Save } from 'lucide-react'

export default function MedicalPage() {
  return pilot?<Book section="medical"/>:<LocalDraft/>
}
function LocalDraft(){
  const { goBack,leaf,showLeaf } = useNavigation()
  const { medicalWish, setMedicalWish, medical, handleMedicalSave } = usePlanning()

  const questions=[
    ['cprWish','心肺复苏 (CPR)'],['ventilatorWish','呼吸机维持'],['tubeFeedingWish','鼻饲管喂食'],
    ['dialysisWish','透析治疗'],['organDonor','器官捐赠']
  ] as const
  if(leaf!=='edit')return <main className="world">
    <PageHeader title={leaf?'复核医疗意愿':'医疗意愿'} onBack={goBack}/>
    <article className="paper"><small>仅本机讨论草稿 · 不作为医疗指令</small>
      <h2>{medical.clean?'已保存':'意愿摘要'}</h2><small>版本 {medical.version} · {medical.status}</small>
      {questions.map(([key,label])=><p className="between" key={key}>{label}<strong>{{yes:'愿意',no:'不愿意',unsure:'不确定','':'未答'}[medicalWish[key]]}</strong></p>)}
      <p>镇痛管理 · {{comfort:'舒适优先',extend:'延长生命',unsure:'不确定','':'未答'}[medicalWish.painManagement]}</p>
      <p>附加说明 · {medicalWish.additionalNotes||'未填写'}</p></article>
    {leaf?<button className="solid" onClick={handleMedicalSave}>保存医疗意愿</button>:<button className="solid" onClick={()=>showLeaf('edit')}>编辑医疗意愿</button>}
  </main>
  return <main className="world">
    <PageHeader title="医疗意愿" onBack={goBack}/>
    <p>演示草稿仅在本标签页暂存，请勿填写真实隐私。不会交给任何机构。</p>
    <small>所有选项默认留空。这里只是讨论草稿，不会作为医疗指令。</small>
    {questions.map(([key,title])=><fieldset className="wish-question" key={key}>
      <legend>{title}</legend>
      <div className="dish-grid">{(['yes','no','unsure'] as const).map((value,i)=>
        <button key={value} aria-pressed={medicalWish[key]===value} onClick={()=>setMedicalWish({...medicalWish,[key]:value})}>
          {['愿意','不愿意','不确定'][i]}
        </button>)}</div>
    </fieldset>)}
    <fieldset className="wish-question">
      <legend>镇痛管理</legend>
      <div className="dish-grid">{(['comfort','extend','unsure'] as const).map((value,i)=>
        <button key={value} aria-pressed={medicalWish.painManagement===value} onClick={()=>setMedicalWish({...medicalWish,painManagement:value})}>
          {['舒适优先','延长生命','不确定'][i]}
        </button>)}</div>
    </fieldset>
    <label>附加说明<textarea rows={4} value={medicalWish.additionalNotes}
      onChange={e=>setMedicalWish({...medicalWish,additionalNotes:e.target.value})}
      placeholder="请输入您对医疗决策的其他说明..."/></label>
    {medical.done&&<button className="text-alert" onClick={()=>{
      if(window.confirm('清空本标签页的这份演示记录和草稿？'))medical.clear()
    }}>删除演示记录</button>}
    <p role="status" className="text-sm text-brand">{medical.status}</p>
    <button className="light" onClick={()=>showLeaf('review')}>复核草稿</button>
    <button className="solid" onClick={handleMedicalSave}>
      {medical.clean?<><Check size={19}/>已保存</>:<><Save size={19}/>保存医疗意愿</>}
    </button>
  </main>
}
