import {Entry,Section} from '@/components/Print'
import { CaseFiles, Chapter, FinaleLink } from '@/pages/daily/Chapter'
import { participate } from '@/services/playRepository'
import { useState } from 'react'
import { Star, Forward } from 'lucide-react'
import { useNavigation, useProfile } from '@/contexts'
import { CopyText, Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { issueFor, issueIndex, shift, receipt, callback, submit, titleFor, favorites, tryFlavor } from '@/services/dispatches'
export default function DailyPage(){
  const {today}=useProfile()
  const {setCurrentPage,leaf:screen,showLeaf,item,goBack}=useNavigation()
  const [leaf,preview]=screen.split('/')
  const archive=leaf==='today'?'':leaf
  const select=(d:string)=>showLeaf(d||'today',!!leaf)
  const [error,setError]=useState(false)
  const [,update]=useState(0)
  const day=archive || today
  const index=issueIndex(day)
  const issue=issueFor(day)
  const [query,search]=useState('')
  const stars=favorites().filter(d=>(d+issueFor(d)[0]).includes(query.trim()))
  const record=receipt(day)
  const picked=record?.choice ?? -1
  const active=picked>=0
  const title=index===3 && active ? titleFor(day,picked) : ''
  const stamp=index===1?'情况属实，十分离谱':'地府已阅'
  const days=Array.from({length:7},(_,i)=>shift(today,-i))
  const week=days.slice(0,issueIndex(today)+1).filter(d=>(receipt(d)?.choice??-1)>=0)
  const summary='本周已批 '+ week.length +' 份，今日卷宗已装订。'+[...week].reverse().map(d=>issueFor(d)[2][receipt(d)!.choice]).join('、')
  function choose(choice:number,star=false) {
    const saved=submit(day,choice,star)
    setError(!saved)
    if(saved && choice>=0) void participate('daily',day).catch(()=>setError(true))
    update(n=>n+1)

  }
  if(!leaf&&item!=='today')return <main className="world"><Header title="地府公文"><Mark kind="fiction"/></Header>
    <Entry art="granny" title="今日卷宗" desc={issue[0]} tag={active?'已批':'开卷'} onOpen={()=>select('')}/>
    <Section title="本周卷宗"/>
    <Chapter day={today} today={today} jump={select}/>
    <CaseFiles today={today} jump={select}/>
    <Section title="近七日 · 本机回执"/>
    {days.map(d=><Entry key={d} art={receipt(d)?.star?Star:Forward} title={issueFor(d)[0]} desc={d} tag={(receipt(d)?.choice??-1)>=0?'重看':'补看'} onOpen={()=>select(d)}/>)}
    <Entry art="book" title="收藏夹与本周结算单" onOpen={()=>select('')}/>
  </main>
  if(preview)return <main className="world"><Header title="匿名分享预览"/><CopyText text={'【虚构娱乐 · 地府公文】'+(preview==='week'?summary:issue[0]+' · '+(issue[2][picked]??'未批')+' · '+stamp)}/><button className="light" onClick={goBack}>关闭预览</button></main>
  return <main className="world"><Header title="地府公文"><Mark kind="fiction"/></Header>
    <Chapter day={day} today={today} jump={d=>{select(d===today?'':d)}}/>
    {issue ? <article key={day} className="paper open-file">
      <small>{day} {archive && '· 补看'}</small>
      <h1>{issue[0]}</h1><p>{issue[1]}</p>
      {callback(day) && <p className="receipt">昨日回音 · {callback(day)}</p>}
      {active ? <>
        <div className="verdict">{stamp}</div>
        <p>我的批示 · {issue[2][picked]}</p>
        {index===2&&<section className="sheet">
          <strong>试饮发布会 · 本机意向票</strong><p>你想让哪一款正式上架？</p>
          {issue[2].map((text,i)=><button className="light" key={text} aria-pressed={record?.taste===i} onClick={()=>{
            setError(!tryFlavor(day,i));update(n=>n+1)
          }}>{text}{record?.taste===i?' · 已选':''}</button>)}
          {record?.taste!==undefined&&<small>只记录你的选择，不统计他人票数。</small>}
        </section>}
        {index===5 && day>=shift(today,-issueIndex(today)) && <button className="light" onClick={()=>setCurrentPage('pickup-custom')}>去好友局排一场</button>}
        {title && <strong>获得称号 · {title}</strong>}
        <div className="pair"><button className="light" aria-pressed={!!record?.star} onClick={()=>choose(picked,true)}><Star size={17}/>{record?.star?'已收藏':'收藏'}</button>
        <button className="solid" onClick={()=>showLeaf((leaf||'today')+'/share')}><Forward size={17}/>分享预览</button></div>
      </> : <>
        {record && <p>已跳过，随时可以补办。</p>}
        {issue[2].map((s,i)=><button key={s} className="light" onClick={()=>choose(i)}>{s}</button>)}
        {!record && <button onClick={()=>choose(-1)}>跳过今天的公文</button>}
      </>}
      {error && <p role="alert">未能存到本机，请重试。</p>}
    </article>:<p>今日无公文，可补看往期。</p>}
    {index>=4&&day>=shift(today,-issueIndex(today))&&<FinaleLink day={day}/>}
    <h2>本周结算单</h2><p>{summary}</p>
    <button className="light" onClick={()=>showLeaf((leaf||'today')+'/week')}>预览匿名周报</button>
    <details className="sheet"><summary>收藏夹 · 跨周保留在本浏览器</summary>
      <input type="search" className="w-full" placeholder="搜标题或日期" value={query} onChange={e=>search(e.target.value)}/>
      {stars.map(d=><button key={d} className="light" onClick={()=>{select(d);scrollTo(0,0)}}>{d} · {issueFor(d)[0]}</button>)}
      {!stars.length&&<small>没有匹配的收藏。</small>}
    </details>
    {archive&&<button className="light" onClick={()=>{select('');scrollTo(0,0)}}>回到今天</button>}
    <CaseFiles today={today} jump={d=>{select(d);scrollTo(0,0)}}/>
    <h2>近七日 · 本机回执</h2><div className="rows">{days.map(d=>{
      const r=receipt(d)
      return <button key={d} onClick={()=>{select(d===today?'':d);scrollTo(0,0)}}><small>{d.slice(5)}</small>
        <span>{issueFor(d)?.[0]}</span>{r?.star && <Star size={15}/>}{!r?'补看':r.choice<0?'已跳过':'重看'}</button>
    })}</div></main>
}
