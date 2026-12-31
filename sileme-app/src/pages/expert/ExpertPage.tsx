import { useState } from 'react'
import { useSession } from '@/services/session'
import { CopyText,Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { useNavigation } from '@/contexts'
import { catalog, product } from '@/lib/business'
import { selectedService, saveService, otherRegion } from '@/services/guide'
import { pilot } from '@/services/care'
import { path } from '@/services/business'

const prompts=['请问需要准备哪些材料？是否要带原件？','哪些项目是必选的？哪些可不选？可以按数量和单价列明细吗？','改期、取消和退款分别怎么办？','办理窗口在哪里？开放时段和预约方式是什么？','总价含配送或交通吗？还有哪些额外费用？报价有效到什么时候？','交付时间如何约定？能提供哪些回执？']
export default function ExpertPage(){
  const {setCurrentPage,leaf,showLeaf}=useNavigation()
  const [notes,write,failed]=useSession('question','')
  const [items,select,lost]=useSession('questions',[0,1,4])
  const [id,choose]=useState<string>(selectedService)
  const [blocked,report]=useState(false)
  const result=[...prompts.filter((_,i)=>items.includes(i)),notes.trim()].filter(Boolean)
  const name=product(id)?.title
  const questions=['【实用工具 · 提问单】',name?'想咨询的项目 · '+name:'',...result].filter(Boolean)
  if(leaf&&result.length)return <main className="world"><Header title="核对提问单"/><small>共 {result.length} 个问题 · 由你自行转交</small>
    <CopyText text={questions.join('\n')}/>
    <button className="light" onClick={()=>setCurrentPage('nearby')}>查周边服务</button>
    <button className="light" onClick={()=>setCurrentPage('compare')}>自己核对两份报价</button>
    {pilot&&!otherRegion()&&<a className="entry text-brand" href={path('','','new')}>新建模拟询价 · 不带入问题文字</a>}
    <button className="light" onClick={()=>setCurrentPage('policy')}>查看办事指南</button></main>
  return <main className="world"><Header title="整理要问的问题"/>
    <Mark kind="practical" note="仅在当前标签页暂存"/>
    <p>选出想问的几句，去窗口或打电话时照着问。问题不会自动发送。</p>
    <label>想问的项目（选填）
      <select className="w-full mt-1 mb-2" value={id} onChange={e=>{choose(e.target.value);report(!saveService(e.target.value))}}>
        <option value="">通用问法</option>{catalog.map(p=><option value={p.id} key={p.id}>{p.title}</option>)}
      </select>
    </label>
    <small>选中的项目名可带到本机比价和个人模拟询价，不代表机构提供该服务。</small>
    {(failed||lost||blocked)&&<p role="alert">浏览器限制存储，离开后请重新核对。</p>}
    <div className="mt-3">{[0,3,1,4,5,2].map(i=><label className="border-b py-3" key={i}><input type="checkbox" checked={items.includes(i)} onChange={()=>select(items.includes(i)?items.filter(j=>j!==i):[...items,i])}/>{prompts[i]}</label>)}</div>
    <textarea className="w-full mt-4" aria-label="补充问题" rows={3} value={notes} onChange={e=>write(e.target.value)} placeholder="补充问题，避免填写个人信息" maxLength={160}/>
    <button className="solid" disabled={!result.length} onClick={()=>showLeaf('review')}>核对提问单</button>
    <button className="light" onClick={()=>setCurrentPage('policy')}>查看办事指南</button>
  </main>
}
