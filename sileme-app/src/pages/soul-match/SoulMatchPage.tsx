import { Header } from '@/components/World'
import { LanLink } from '@/components/LanLink'
import { Entry } from '@/components/Print'
import {useNavigation} from '@/contexts'
import {programById} from '@/mock/programs'
const matches=[
  ['想听地府摸鱼','孟婆刚批了年假，周末就失踪了。','weekend'],
  ['在线上班摸鱼','同桌的判官也在等甲方的最后一版。','brief'],
  ['同样不想上班','对面那位打了三百年卡，今天刚领到年终饼。','bonus'],
] as const
export default function SoulMatchPage(){
  const {leaf,showLeaf,openRoom}=useNavigation()
  const current=matches.find(m=>m[2]===leaf)
  return <main className="world"><Header title="同好拼场"/>
    <article className="paper text-center"><img src="/prints/dispatch-map.jpg" alt="" className="desk-art"/>
      <h2>{current?'碰上一位同好':'想找个什么样的搭子？'}</h2><small>本机模拟匹配 · 不会联系其他用户</small>
      {current&&<p>{current[1]}</p>}</article>
    {current?<button className="solid" onClick={()=>openRoom(current[2])}>单人试玩 · {programById(current[2]).title}</button>:
      matches.map(([title,,kind])=><Entry key={kind} art="seal" title={title} onOpen={()=>showLeaf(kind)}/>)}
    <LanLink kind={current?.[2]??'weekend'} title="进入联机大厅"/>
    <small>联机时另行授权，只匹配开放的虚拟专场。每个设备一票，允许改选。可退出、屏蔽和举报。家庭场与私人彩排不开放匹配。</small>
  </main>
}
