import { useState } from 'react'
import { PaperProp } from '@/pages/home/PaperProp'
import { useListField } from '@/contexts/navigation'
import { useCare, pilot } from '@/services/care'
import { useNavigation,useProfile } from '@/contexts'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { PlayPrint } from '@/pages/home/PlayPrint'

const things=[
  ['周报','report','享年七天，临终前把你加进了下周例会。',[
    ['电子火化','周报烧成灰。领导说，把灰分三点讲。','三粒灰站了起来，开始逐一汇报。','ash'],
    ['送去投胎','周报投了个好胎，出生就叫《年终总结》。','开口第一句话是「同比」。','annual']]],
  ['闹钟','clock','它每天叫我起床，自己却从没下过床。',[
    ['给它放假','它没上闹铃，特意早起打电话提醒你。','你把电话挂了，它回了一句「五分钟后再打」。','call'],
    ['改做门铃','六点半，它自己出门按了一下。','隔壁的闹钟也醒了。','ding']]],
  ['失踪的左袜','sock','洗衣机已交代，它只负责把人转晕。',[
    ['贴寻袜启事','右袜撕掉了启事，说自己是主动离的。','另一只已经在晾衣架上相亲了。','date'],
    ['请无常找找','黑白无常各穿了一只，坚称从未见过。','你发现，这双原来就是鸳鸯袜。','found']]],
] as const

export default function RecyclePage(){
  const {seriousMode}=useProfile()
  const {item='',leaf,showLeaf,goBack,replaceItem}=useNavigation()
  const [stamp,set]=useListField<string>('verdict','')
  const [take,replay]=useState(0)
  const c=useCare()
  const fun=!seriousMode&&(!pilot||!!c.v&&!c.lost&&!c.v.storyHold)
  if(!fun)return <main className="world"><Header title="破事回收"/><p role="status">{pilot&&!c.v&&!c.lost?'正在连接…':'试演暂不可用，请稍后再来。'}</p></main>
  const thing=item==='report'?things[0]:things.find(t=>t[0]===leaf)
  const action=thing?.[3].find(a=>a[0]===stamp)
  return <main className="world">
    <Header title="破事回收"><Mark kind="fiction"/></Header>
    {!thing?<><article className="paper print-game"><img className="desk-art" src="/prints/grill.webp" alt=""/>
      <h2>今天送走哪件破事？</h2><p>只收破事，不收人。原件留在人间，纸替身交给无常。</p></article>
      {things.map(([name,art])=><button key={name} className="print-entry" onClick={()=>{set('');showLeaf(name)}}>
        <PaperProp art={art}/><span><strong>{name}</strong></span>交给无常 ›</button>)}</>:
    <>
      <article key={stamp+take} className="paper print-game prop-show" aria-live="polite">
        <PaperProp art={thing[1]} effect={action?.[3]}/>
        <h2>{thing[0]}{action?'，好走。':''}</h2>
        <p>{action?action[1]:thing[2]}</p>
        {action&&<div className="punchline">{action[2].split('「').map((text,i)=>i?<span key={i} className='block'>「{text}</span>:text)}</div>}
        <small>虚构娱乐 · 仅限纸道具</small>
      </article>
      {action?<><PlayPrint name={'破事回收 · '+thing[0]+' · '+action[0]} result={action[1]+action[2]}/>
        <div className="pair"><button className="light" onClick={()=>set('')}>换一种处理方式</button>
          <button className="light" onClick={()=>replay(n=>n+1)}>再看一遍</button></div>
        <button className="radio-off" onClick={()=>item==='report'?replaceItem(''):goBack()}>换件破事</button></>:
        thing[3].map(([name],index)=><button className={index===0?'solid':'light'} key={name} onClick={()=>set(name)}>{name}</button>)}
    </>}
  </main>
}
