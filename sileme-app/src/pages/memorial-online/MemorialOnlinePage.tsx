import { useState } from 'react'
import { ChevronLeft, Heart } from 'lucide-react'
import { useSession } from '@/services/session'
import { useNavigation,useListField } from '@/contexts/navigation'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { PUBLIC_MEMORIALS, PUBLIC_MESSAGES, PUBLIC_TIMELINES } from '@/mock/publicMemorials'
import MemorialOfferings, { OFFERING_DEFAULTS, type OfferingKey } from '@/components/MemorialOfferings'

export default function MemorialOnlinePage(){
  const [search,find]=useState('')
  const {leaf:selected,showLeaf:open,goBack}=useNavigation()
  const [only,filter]=useListField<boolean>('following',false)
  const [followed,follow]=useSession<string[]>('follows',[],false)
  const [messages,setMessages]=useSession<Record<string,string[]>>('public-notes',{})
  const [counts,setCounts]=useSession<Record<string,typeof OFFERING_DEFAULTS>>('offerings',{})
  const [text,edit]=useState('')
  const current=PUBLIC_MEMORIALS.find(m=>m.id===selected)
  const list=PUBLIC_MEMORIALS.filter(m=>(!only||followed.includes(m.id))&&(m.name+m.biography).includes(search.trim()))
    .sort((a,b)=>Number(followed.includes(b.id))-Number(followed.includes(a.id)))
  const offerings=counts[selected]??OFFERING_DEFAULTS
  const subscribed=followed.includes(selected)
  function addOffering(kind:OfferingKey){
    setCounts({...counts,[selected]:{...offerings,[kind]:offerings[kind]+1}})
  }
  if(!current) return <main className="world">
    <Header title="公开纪念馆"/>
    <Mark kind="demo" note="公开目录 · 与私人小屋分开"/>
    <input type="search" className="w-full my-4" value={search} onChange={e=>find(e.target.value)} placeholder="搜索公开示例"/>
    <div className="filters"><button aria-pressed={!only} onClick={()=>filter(false)}>全部</button><button aria-pressed={only} onClick={()=>filter(true)}>只看关注</button></div>
    <small>已关注 {followed.length} 位 · 关注的纪念馆排在前面</small>
    {list.map(m=><button key={m.id} className="feature mt-3" onClick={()=>{open(m.id);edit('');scrollTo(0,0)}}>
      <img src={m.avatar} alt=""/><span><Mark kind="demo"/><strong>{m.name} {followed.includes(m.id)&&' · 已关注'}</strong>
        <small>{m.biography}</small></span></button>)}
    {!list.length && <p>没有找到对应的公开纪念馆。</p>}
  </main>
  return <main className="world">
    <header className="mast"><button aria-label="返回目录" onClick={goBack}><ChevronLeft/></button>
      <h1>{current.name}</h1><button onClick={()=>follow(subscribed?followed.filter(id=>id!==selected):[...followed,selected])}>
        <Heart size={18}/>{subscribed?'已关注':'关注'}</button></header>
    <Mark kind="demo" note="公开纪念 · 留言不会上传"/>
    <article className="sheet">
      <img className="rounded-xl w-full h-44 object-cover" src={current.avatar} alt="纪念物"/>
      <p>{current.biography}</p><small>{current.birthDate} — {current.deathDate} · 示例访问 {current.visits} 次</small>
      <details className="mt-4"><summary>生平故事</summary>
        {PUBLIC_TIMELINES[selected].map(item=><p key={item.year}>{item.year} · {item.event}</p>)}
      </details>
      <details className="mt-4"><summary>纪念影像</summary><p>尚未收录影像。</p></details>
      {current.hasAvatar && <details className="mt-4"><summary>模拟对话片段</summary>
        <p>预设台词 · “你来了。谢谢你记得我。”</p></details>}
    </article>
    <h2>留下心意</h2>
    <div className="bg-immersive rounded-2xl py-3"><MemorialOfferings counts={offerings} onAdd={addOffering}/></div>
    <form className="chat" onSubmit={e=>{
      e.preventDefault()
      if(!text.trim())return
      setMessages({...messages,[selected]:[text.trim(),...(messages[selected]??[])]})
      edit('')
    }}><input placeholder="留下一段思念" maxLength={120} value={text} onChange={e=>edit(e.target.value)}/><button>留言</button></form>
    <section aria-live="polite">{messages[selected]?.map((text,i)=><p key={i}>我 · {text}</p>)}</section>
    <h2>示例留言</h2>
    {PUBLIC_MESSAGES[selected].map(m=><p key={m.name}>{m.name} · {m.text}</p>)}
  </main>
}
