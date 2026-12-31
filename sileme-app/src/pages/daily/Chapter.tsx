import { issueIndex,shift,thread,chapter,receipt } from '@/services/dispatches'
import { programById } from '@/mock/programs'
import { useNavigation } from '@/contexts'
import { LanLink } from '@/components/LanLink'
import '@/pages/daily/serial.css'

export function Chapter({day,today,jump}:{day:string;today:string;jump:(s:string)=>void}){
  const story=thread(day)
  const n=issueIndex(day)
  return <section className="chapter">
    <div className="between"><strong>{chapter(day).name}</strong><small>第 {n+1} / 7 幕</small></div>
    <nav aria-label="本周卷宗">{Array.from('一二三四五六日',(label,i)=>{
      const when=shift(story.start,i)
      const vote=when<=today?receipt(when):null
      const answered=!!vote&&vote.choice>=0
      return <button key={label} disabled={when>today} aria-current={day===when?'step':undefined}
        aria-label={'周'+label+' · '+(when>today?'待开卷':answered?'已批':vote?'跳过':'补看')}
        onClick={()=>jump(when)}><b>{label}</b><span>{when>today?'·':answered?'已批':vote?'跳过':'可看'}</span></button>
    })}</nav>
    {story.clue?<small>随身证物 · {story.clue}{story.flavor?'　/　试饮票 · '+story.flavor:''}</small>:
      <small>{n?'可补看周一领取证物，也可直接接着玩。':'周一的批示会带来一件证物，周末司仪会给你留一句彩蛋。'}</small>}
  </section>
}
export function CaseFiles({today,jump}:{today:string;jump:(day:string)=>void}){
  const monday=shift(today,-issueIndex(today))
  return <details className="sheet">
    <summary>往期卷宗 · 近三周</summary>
    {Array.from({length:3},(_,i)=>{
      const start=shift(monday,-7*(i+1))
      const done=Array.from({length:7},(_,j)=>receipt(shift(start,j))).filter(r=>r&&r.choice>=0).length
      return <button key={start} className="light" onClick={()=>jump(start)}>
        {start.slice(5)} · {chapter(start).name} · 已批 {done}/7
      </button>
    })}
    <small>可逐日补看。往期证物留在原卷，带去现场的只有本周证物。</small>
  </details>
}
export function FinaleLink({day}:{day:string}){
  const {openRoom}=useNavigation()
  const {finale,intention}=thread(day)
  const p=programById(finale)
  return <section className="sheet">
    <small>本周终场 · 虚构娱乐</small>
    <h2>{p.title}</h2><p>{p.intro}</p>
    {intention>=0&&<small>你的意向 · {p.options[intention]}。到投票阶段仍需亲手确认。</small>}
    <button className="solid" onClick={()=>openRoom(finale)}>单人进入{p.title}</button>
    <LanLink title="邀请朋友一起结案" kind={p.id}/>
  </section>
}
