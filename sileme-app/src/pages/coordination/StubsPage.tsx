import { useNavigation, useProfile } from '@/contexts'
import { useListField } from '@/contexts/navigation'
import { menuList, extrasData } from '@/pages/coordination/prints'
import { Header, CopyText } from '@/components/World'
import { Entry } from '@/components/Print'
import { shopProducts } from '@/mock/shop'
import { useEffect, useState } from 'react'
import { forgetStub, isRadio, stubs, type Stub } from '@/services/stubs'
import { replay, interruption, radioEnabled } from '@/services/radio'
import { useCare } from '@/services/care'
import { fromPrint } from '@/lib/radio'
import { leads, themes } from '@/mock/serials'
import '@/pages/home/serials.css'
import { Mark } from '@/components/ContentMark'

export default function StubsPage(){
  const {openItem,setCurrentPage,item}=useNavigation()
  const {showNews,seriousMode}=useProfile()
  const care=useCare()
  const show=showNews&&!seriousMode&&!care.v?.storyHold&&!interruption(care)&&radioEnabled
  const [radio,filter]=useListField<boolean>('onlyRadio',item==='radio')
  const [error,fail]=useState(false)
  const [,refresh]=useState(0)
  const [selected,choose]=useListField<string>('series','0')
  const week=Number(selected)
  useEffect(()=>{
    const sync=()=>refresh(n=>n+1)
    window.addEventListener('storage',sync)
    return ()=>window.removeEventListener('storage',sync)
  },[])
  function remove(x:Stub){
    if(!confirm('删除这张本机存根？'))return
    fail(!forgetStub(x));refresh(n=>n+1)
  }
  function again(title:string){
    if(title.startsWith('破事回收 · '))return setCurrentPage('recycle')
    const product=shopProducts.find(p=>p.name===title)
    if(product)return openItem('product',product.id)
    const a=menuList.findIndex(x=>x[0]===title),b=extrasData.findIndex(x=>x[0]===title)
    if(a>=0||b>=0)openItem('paper-show',a>=0?'burn:'+a:'play:'+b)
    else setCurrentPage(title.includes('茶')||title.includes('孟婆')?'teahouse':title.includes('抬棺')?'carry':'market')
  }
  const list=stubs().filter(x=>isRadio(x)?show:!radio)
  const [expanded,expand]=useListField<boolean>('playlist',item==='radio'&&!stubs().some(isRadio))
  const playlist=leads.slice(week*7,week*7+7).map(replay)
  return <main className="world">
    <Header title="虚拟存根"><Mark kind="fiction"/></Header>
    <small>本浏览器保留最近 40 张，不计功德，不进入订单。</small>
    {show&&<section className="air-index">
      <div className="opt">{['全部存根','广播收藏'].map((label,i)=><button key={label} aria-pressed={radio===!!i} onClick={()=>filter(!!i)}>{label}</button>)}</div>
      <details open={expanded} onToggle={e=>{if(e.currentTarget.open!==expanded)expand(e.currentTarget.open)}}>
        <summary>四周试播 · 随时点播</summary>
        <div className="opt">{themes.map((name,i)=><button key={name} aria-pressed={week===i} onClick={()=>choose(String(i))}>{name}</button>)}</div>
        <div className="rows">{playlist.map((s,i)=>s&&<button key={s[0]} onClick={()=>openItem('broadcast','encore/'+s[0])}>
          <b>0{i+1}</b><span>{s[2]}</span>听</button>)}</div>
        {!playlist.some(Boolean)&&<small>本期暂无可收听的稿件。</small>}
      </details>
    </section>}
    {radio&&!show&&<p>广播已关闭或暂停。</p>}
    {error&&<p role="alert">存根删除失败，请核对浏览器权限。</p>}
    {!list.length&&<p>{radio?'没有可显示的广播收藏。':'柜台还没开张，连张废纸都没有。'}</p>}
    {list.map(x=>{
      const {title,result,date}=x
      const broadcast=isRadio(x)
      const id=broadcast?fromPrint(result):undefined
      const available=!broadcast||!!id&&!!replay(id)
      return <article key={title+result} className="paper">
        <small><b>虚构娱乐</b> · {date} · {title}</small>
        {available?<><h2>{result}</h2><span className="stamp">地府留底</span>
          <button className="light" onClick={()=>broadcast?openItem('broadcast','encore/'+id):again(title)}>{broadcast?'重听这条广播':'再玩一次'}</button>
          <details><summary>分享存根</summary><CopyText text={'【虚构娱乐 · 无实物、无真实优惠】'+title+' · '+result}/></details>
        </>:<p>这条广播已屏蔽或停播，存根仍保留。</p>}
        <button className="entry w-full" onClick={()=>remove(x)}>删除这张存根</button>
      </article>
    })}
    <Entry art="book" title="阴间档案" desc="查看判词与功德流水" page="points"/>
  </main>
}
