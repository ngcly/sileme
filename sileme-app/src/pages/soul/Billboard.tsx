import { ArrowUpRight, Play, Radio, Ticket } from 'lucide-react'

import { useListField, useNavigation } from '@/contexts/navigation'
import { programs } from '@/mock/programs'
import { lanHref } from '@/services/pilot'
import { phaseTitle, reservation } from '@/services/rooms'
import '@/pages/soul/billboard.css'

const genres=['全部','万物追思','历史戏说','已预约'] as const
export default function Billboard(){
  const {openRoom,setCurrentPage}=useNavigation()
  const [friends,switchMode]=useListField<boolean>('withFriends',false)
  const [genre,select]=useListField<typeof genres[number]>('playGenre','全部')
  const lineup=programs.filter(p=>genre==='全部'||(genre==='已预约'?reservation(p.id):genre===p.genre))
  return <section className="billboard">
    <div className="between"><h2>万物戏台</h2>
      <button className="text-brand flex items-center gap-1" onClick={()=>setCurrentPage('points')}><Ticket size={17}/>判词收藏</button>
    </div>
    <div className="duo"><button aria-pressed={!friends} onClick={()=>switchMode(false)}><Play size={16}/>单人试玩</button>
      <button aria-pressed={friends} onClick={()=>switchMode(true)}><Radio size={17}/>邀朋友同场</button></div>
    <small>{friends?'同一局域网，选剧开房。两台设备就能轮流接梗。':'每场 3 分钟，可快进。投票定结局，判词带回家。'}</small>
    <div className="genres">{genres.map(x=><button key={x} aria-pressed={x===genre} onClick={()=>select(x)}>{x}{x==='全部'?' '+programs.length:''}</button>)}</div>
    {lineup.length===0&&<p>还没预约。在单人场谢幕后可预约下一场，保留 7 天。</p>}
    <div className="marquee">{lineup.map(p=>{
      const trial=p.id==='trial'
      return <button key={p.id} className={trial?'featured':''} onClick={()=>friends?location.assign(lanHref(p.id)):openRoom(p.id)}>
        <img alt="" className="woodcut" src={p.art}/>
        <span className="flex-1"><strong>{p.title}</strong>
        <small>{trial?'抽一鞭 · 踩一脚 · 递状纸':p.actions[0]+' · '+p.actions[1]}</small></span>
        <span className="admit">{friends?'开好友场':(reservation(p.id)?'已预约 · ':'')+phaseTitle(p.id)}<ArrowUpRight size={16}/></span>
      </button>
    })}</div>
  </section>
}
