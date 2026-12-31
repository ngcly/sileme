import { useListField } from '@/contexts/navigation'
import { useState } from 'react'
import { MapPin, FileQuestion } from 'lucide-react'
import { useNavigation } from '@/contexts'
import { Header,CopyText,LinkRow } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { Reference } from '@/components/Reference'
import { guide } from '@/lib/business'
import { Materials } from '@/pages/policy/Materials'
import { checkedTasks, saveTasks, stale, otherRegion, chooseRegion } from '@/services/guide'

export default function PolicyPage(){
  const [list,set]=useState(checkedTasks)
  const [error,fail]=useState(false)
  const [bj,choose]=useListField<boolean>('beijing',!otherRegion())
  const {readArticle}=useNavigation()
  return <main className="world"><Header title="家属办事指南"/>
    <div className="filters">{['北京市','其他地区'].map((city,i)=><button key={city} aria-pressed={bj===(i===0)} onClick={()=>{choose(i===0);chooseRegion(i!==0)}}>{city}</button>)}</div>
    <Mark kind="practical" note={bj?'北京 · 准备清单':'核对方法'}/>
    {bj && <small className="mt-2">供在京办理的家庭准备材料。具体条件由经办机构核验，其他地区请查当地规定。</small>}
    {bj?<><Materials/><section className="safety mt-4">
      <h2>{list.length===guide.length?'六项已核对':'先理清手头的事'}</h2>
      <progress className="w-full accent-brand" max={guide.length} value={list.length}/>
      <small>已核对 {list.length} / {guide.length} · 勾选仅保留在本标签页。</small>
    </section>
    {error && <p>浏览器限制存储，刷新后标记会丢失。</p>}
    {guide.map(({text,ref,article},i)=><article className="sheet" key={ref+i}>
      <label className="flex gap-3 items-start py-2 font-semibold">
        <input type="checkbox" className="shrink-0 w-5 h-5 accent-brand" checked={list.includes(i)} onChange={()=>{
          const next=list.includes(i)?list.filter(n=>n!==i):[...list,i]
          fail(!saveTasks(next));set(next)
        }}/>{text}</label>
      <Reference id={ref}/>
      {!stale(ref) && <button className="text-brand font-semibold mt-1" onClick={()=>readArticle(article)}>查看准备要点 →</button>}
    </article>)}
    <div className="rows"><LinkRow page="nearby" title="查看机构名录" icon={MapPin}/></div></>:
      <section className="sheet"><h2>当地政策尚未收录</h2><p>请查办理地民政部门的公开文件。记下发布单位、适用对象、生效日期和办理窗口，请工作人员确认材料与收费。</p>
        <CopyText text="请问适用哪份公开文件？能否提供文件标题、发布日期和查询入口，方便家人核对？"/></section>}
    <h2>打电话时可以这样问</h2>
    <CopyText text="您好，想确认办理时间和所需材料。可以把必选、可选项目和额外费用分开列给我吗？如果改期，怎么处理？"/>
    <div className="rows mt-4"><LinkRow page="expert" title="整理要问的问题" icon={FileQuestion}/></div>
  </main>
}
