import { useState } from 'react'
import { Header } from '@/components/World'
import { Entry } from '@/components/Print'
import { Mark } from '@/components/ContentMark'
import { useNavigation } from '@/contexts'
import { keepStub } from '@/services/stubs'
const orders=[
  ['批假，我来顶班','围裙交给你了。第一位客人说他要一碗少忘点的，下午还得打卡。'],
  ['先喝一口再批','你端起汤碗。孟婆趁你想不起自己是谁，把工牌挂在了你胸前。'],
  ['请阎王亲自顶班','阎王批示「原则同意」。他负责原则，你负责顶班。'],
]
const replies=[['给他半碗','忘了上午来过，下午又打了一次卡。'],['兑水','客人想起了密码。整座奈何桥开始找你退钱。'],['免单','客人记住了你的好。孟婆说，咱这行最怕回头客。']]
export default function TeahousePage(){
  const [choice,pick]=useState(-1)
  const [reply,answer]=useState(-1)
  const [error,fail]=useState(false)
  const {setCurrentPage:go,openItem}=useNavigation()
  return <main className="world"><Header title="地府茶馆"><Mark kind="fiction"/></Header>
    <div className="paper" aria-live="polite">
      <img className="desk-art" alt="" src="/prints/dispatch-tea.jpg"/>
      <h2>{choice===-1?'孟婆请假八百年，批不批？':reply===-1?'临时工，开锅吧':'交班记录'}</h2>
      <p>{choice===-1?'阎王说，批假可以，先找个自愿顶班的。整间茶馆安静下来，只有你举起了茶杯。':reply===-1?orders[choice][1]:replies[reply][1]}</p>
    </div>
    {reply===-1?(choice===-1?orders:replies).map(([name],i)=><button className="light" key={name} onClick={()=>choice===-1?pick(i):answer(i)}>{name}</button>):
    <><button className="solid" onClick={()=>keepStub('孟婆顶班 · '+replies[reply][0],replies[reply][1])?go('stubs'):fail(true)}>盖章下班</button>
      <button className="light" onClick={()=>{pick(-1);answer(-1)}}>再顶一班</button>
      {error&&<p role="alert">本机保存失败，请重试。</p>}
      <Entry art="soup" title="孟婆汤 · 撤回券" desc="去商城试玩虚拟道具" onOpen={()=>openItem('product','play2')}/></>}
    <Entry art="mic" title="约人同场" desc="前往局域网联机大厅" page="soul-match"/>
  </main>
}
