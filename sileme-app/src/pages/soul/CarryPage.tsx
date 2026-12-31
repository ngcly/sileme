import {useListField} from '@/contexts/navigation'
import { useState } from 'react'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { Entry } from '@/components/Print'
import { keepStub } from '@/services/stubs'
import { useNavigation } from '@/contexts'

const lines=['起棺！逝者对这条路线没有意见吧？','白无常低头看表。「里头的，说好九点走。」','黑无常敲了回来。「别催，前面堵了三辈子。」','棺内乘客申请下车。两位师傅放下棺材，掏出了饭碗。']
export default function CarryPage(){
  const {setCurrentPage:go}=useNavigation()
  const [count,change]=useListField('knocks',String(0))
  const hits=/^[0-3]$/.test(count)?Number(count):0
  const knock=(n:number)=>change(String(n))
  const [fast,speed]=useListField<boolean>('fast',false)
  const [error,fail]=useState(false)
  return <main className="world">
    <Header title="下去抬棺"><Mark kind="fiction"/></Header>
    {hits===3?<img className="wide-art" alt="无常停工吃饭" src="/prints/rest.webp"/>:
      <div className={'wide-art parade '+(fast?'speed-2':'')} role="img" aria-label="黑白无常抬着纸棺出发"/>}
    <div className="paper" aria-live="polite"><small>本人纸替身 · 敲棺 {hits} / 3</small><h2>{lines[hits]}</h2></div>
    {hits<3?<div className="pair">
      <button className="light" onClick={()=>speed(!fast)}>{fast?'走慢点':'加快脚步'}</button>
      <button className="solid" onClick={()=>knock(hits+1)}>敲棺叫停</button>
    </div>:<>
      <button className="solid" onClick={()=>keepStub('下去抬棺','中途下车，运费不退')?go('stubs'):fail(true)}>领取下车凭证</button>
      <button className="light" onClick={()=>knock(0)}>再走一趟</button>
      {error&&<p role="alert">本机保存失败，请重试。</p>}</>}
    <Entry art="pair" title="约朋友来抬" desc="开一场告别式彩排" page="friends"/>
  </main>
}
