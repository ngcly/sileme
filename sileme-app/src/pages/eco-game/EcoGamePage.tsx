import { useState } from 'react'
import Sapling from '@/pages/eco-game/Sapling'
import { Droplets } from 'lucide-react'
import { Play } from '@/components/Play'
import { useNavigation, useProfile } from '@/contexts'
import { balance, participate, usePlay } from '@/services/playRepository'

const phases=[
  [0,'待岗树种','请浇点水。鸡汤也行，别放盐。'],
  [1,'试用期树苗','破土第一天，已经学会了看天吃饭。'],
  [3,'正式树干','年轮开始记工龄，落叶开始算调休。'],
  [7,'乘凉办主任','你终于种出了一片可以名正言顺躺平的阴凉。'],
] as const

export default function EcoGamePage(){
  const {today}=useProfile()
  const {setCurrentPage}=useNavigation()
  const book=usePlay()
  const [error,fail]=useState('')
  const [fresh,showGrowth]=useState('')
  const days=Object.keys(book.ledger).filter(k=>k.startsWith('tree:')).length
  const watered=!!book.ledger['tree:'+today]
  const step=days>=7?3:days>=3?2:days>=1?1:0
  const [,title,desc]=phases[step]
  const next=phases[step+1]
  return <Play title="功德林">
    <article className="paper text-center">
      <small>地府园林局 · 虚拟盆栽第 {days} 天</small>
      <div className="tree-scene"><Sapling step={step} watered={fresh===today} label={title}/></div>
      <h2>{title}</h2>
      <p>{desc}</p>
      <progress value={days} max={7}/>
      <small>{next?'再浇 '+(next[0]-days)+' 天，晋升「'+next[1]+'」':'职级已满，树下还有空位。'}</small>
    </article>
    <button className="solid" disabled={watered} onClick={()=>void participate('tree',today).then(added=>{fail('');if(added)showGrowth(today)}).catch(e=>fail(e.message))}>
      <Droplets size={18}/>{watered?'今日已浇水，明天再来':'浇水 · 虚拟功德 +10'}</button>
    {error && <p role="alert">{error}</p>}
    <small>每天限一次，只在本机生长。消费虚拟功德不影响树龄，不涉及实际植树。</small>
    <button className="light" onClick={()=>setCurrentPage('points')}>看我的流水 · 余额 {balance(book)}</button>
  </Play>
}
