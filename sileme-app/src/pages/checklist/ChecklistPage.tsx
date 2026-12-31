import type { PageType } from '@/types'
import { useState } from 'react'
import {Entry} from '@/components/Print'
import {useNavigation,usePlanning} from '@/contexts'
import {revise,restore,taskStatus} from '@/services/wishes'
import {useProfile} from '@/contexts/profile'
import { Header } from '@/components/World'
const shortcuts:Partial<Record<string,PageType>>={'1':'will','2':'legacy','3':'contacts','4':'nearby-map','5':'funeral'}
export default function ChecklistPage() {
  const {checklistItems, setChecklistItems,savingWishes,keepWishes,wishError}=usePlanning()
  const {today}=useProfile()
  const [text,edit]=useState('')
  const {item:id,openItem}=useNavigation()
  const current=checklistItems.find(i=>i.id===id)
  if(current){
    const t=current.title
    const dest=shortcuts[current.id]
    return <main className="world"><Header title="清单事项"/>
      <article className="paper"><small>{taskStatus(current,today)} · {current.priority==='high'?'紧急':'个人事项'}</small><h2>{t}</h2>
        <p>{current.description}</p>
        <label><input type="checkbox" checked={current.isCompleted} onChange={()=>setChecklistItems(items=>items.map(i=>i.id===id?i.isCompleted?{...i,isCompleted:false,previous:undefined,changedOn:undefined}:revise(i,today):i))}/> 已完成</label></article>
      {!current.isCompleted&&<section className="sheet">
        <label>在首页显示的日期<input className="block w-full" type="date" value={current.dueDate||''} min={today}
          onChange={e=>{
            const day=e.currentTarget.value
            if(!day||day>=today)setChecklistItems(list=>list.map(t=>t.id===current.id?revise(t,today,day):t))
          }}/></label>
        <small>不填日期就列入当前待办。仅在应用内显示。</small>
      </section>}
      {wishError&&<p role="alert">存储操作失败，请检查本机权限。</p>}
      {current.previous&&<button className="light" onClick={()=>setChecklistItems(list=>list.map(t=>t.id===current.id?restore(t):t))}>撤销上次修改</button>}
      {dest&&<Entry art="folder" title={dest==='nearby-map'?'查看周边服务':'整理相关规划'} page={dest}/>}
      <small>手动记录进度，不会代办。</small>
    </main>
  }
  return <main className="world"><Header title="生前清单"/>
    <h2>个人心愿</h2>
    <section className="sheet"><label className="flex items-center gap-3 min-h-12"><input type="checkbox" checked={savingWishes} onChange={e=>keepWishes(e.target.checked)}/>将心愿保存在本浏览器</label>
    <small>{savingWishes?'刷新、重开可见。关闭此项会清除已存副本。':'仅本次打开有效，刷新或关页后丢失。'}共用设备请勿填写私密内容。</small>
    {wishError&&<p role="alert">存储操作失败，请检查本机权限。</p>}</section><p>手动勾选示例事项，不会更改其他规划的保存进度。</p>
    <div className="rows">{checklistItems.map(item=>
      <div key={item.id} className="flex gap-2 items-center"><label className="grid place-items-center min-w-11 min-h-12"><input aria-label={item.title} type="checkbox" checked={item.isCompleted} onChange={()=>{
        setChecklistItems(list=>list.map(i=>i.id===item.id?i.isCompleted?{...i,isCompleted:false,previous:undefined,changedOn:undefined}:revise(i,today):i))
      }}/></label><button className="flex flex-1 items-center justify-between py-3 text-left" onClick={()=>openItem('checklist',item.id)}><span>{item.title}<small className="block">{item.dueDate||item.isCompleted?taskStatus(item,today):item.description}</small></span>〉</button></div>
    )}</div>
    <form className="chat" onSubmit={e=>{
      e.preventDefault()
      if(!text.trim())return
      setChecklistItems(list=>[...list,{id:String(Date.now()),title:text.trim(),description:'',dueDate:'',priority:'normal',isCompleted:false}])
      edit('')
    }}><input placeholder="写一件想做的事" value={text} onChange={e=>edit(e.target.value)}/><button>添加事项</button></form>
  </main>
}
