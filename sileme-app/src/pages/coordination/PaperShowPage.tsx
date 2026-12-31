import {useListField} from '@/contexts/navigation'
import { useState } from 'react'
import { useNavigation } from '@/contexts'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { extrasData, menuList } from '@/pages/coordination/prints'
import { keepStub } from '@/services/stubs'

export default function PaperShowPage(){
  const {item,setCurrentPage:go,replaceItem}=useNavigation()
  const [kind,index]=item?.split(':')??[]
  const id=Number(index)
  const [position,set]=useListField<string>('act','0')
  const step=Number(position)
  const advance=(n:number)=>set(String(n))
  const [error,fail]=useState(false)
  const burn=kind==='burn'
  const dish=menuList[id],play=extrasData[id]
  if(burn?!dish:kind!=='play'||!play)return <main className="world"><Header title="虚拟加项"/>没有这场演出。</main>
  const title=burn?dish[0]:play[0]
  const result=burn?dish[7]:play[3][step-1]?.[1]
  const end=burn?step===2:step>0
  const headline=burn?dish[step*3+1]:step?result:title
  const line=burn?dish[step*3+2]:step?play[3][step-1][2]:play[2]
  return <main className="world">
    <Header title={burn?'地府火化间':title}><Mark kind="fiction"/></Header>
    <small>本人纸替身 · 不提供真实服务</small>
    {!burn&&id===1?<div key={step} className={'wide-art parade speed-'+step}/>:
      <img key={id+'-'+step} className="wide-art" alt="" src={burn?'/prints/print-'+id+'-'+step+'.webp':'/prints/ride-'+id+'.webp'}/>}
    {burn&&<div className="dish-grid">{menuList.map(([name],i)=>
      <button key={i} aria-pressed={id===i} onClick={()=>{replaceItem("burn:"+i);advance(0);fail(false)}}>{name}</button>)}</div>}
    <section className="paper" aria-live="polite"><h2>{headline}</h2><p>{line}</p>
      {end&&burn&&<b className="stamp">{dish[9]}</b>}
    </section>
    {end?<div className="pair">
      <button className="light" onClick={()=>{advance(0);fail(false)}}>{burn?'再来一炉':'重新选择'}</button>
      <button className="solid" onClick={()=>keepStub(title,result)?go('stubs'):fail(true)}>领取虚拟存根</button>
    </div>:burn?<button className="solid" onClick={()=>advance(step+1)}>{dish[step*3+3]}</button>:
      play[3].map(([name],i)=><button key={name} className="light" onClick={()=>advance(i+1)}>{name}</button>)}
    {error&&<p role="alert">本机保存失败，请重试。</p>}
  </main>
}
