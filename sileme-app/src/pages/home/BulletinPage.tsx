import { useNavigation,useProfile } from '@/contexts'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { Reference } from '@/components/Reference'
import { useCare,pilot } from '@/services/care'
import { stale } from '@/services/guide'
import { airKey,interruption,practical,radioEnabled,remember } from '@/services/radio'

export default function BulletinPage(){
  const {item,replaceItem,goBack,setCurrentPage,visitTasks,focus}=useNavigation()
  const {today,showRadio,setShowRadio}=useProfile()
  const c=useCare()
  const {notice,policies,items}=practical(today)
  const entry=items.find(row=>airKey(today,row.id)===item)
  if(!radioEnabled||!entry||!showRadio||focus||interruption(c))return <main className="world">
    <Header title="首页广播"/>
    <p role="status">{pilot&&!c.v&&!c.lost?'正在核对状态…':'该条广播已过期或暂停。'}</p>
    <button className="light" onClick={goBack}>返回</button>
  </main>
  const [,,body,action,destination]=notice??[]
  return <main className="world">
    <Header title="首页广播"><Mark kind={entry.kind==='policy'?'demo':'practical'}/></Header>
    {items.length>1&&<div className="brief-tabs">{items.map(row=><button key={row.id} aria-pressed={row.kind===entry.kind} onClick={()=>{
      remember(today,row.id)
      replaceItem(airKey(today,row.id))
      window.scrollTo(0,0)
    }}>{row.kind==='policy'?'最新政策':'日常通知'}</button>)}</div>}
    {entry.kind==='notice'&&destination?<>
      <article className="paper brief-copy">
        <small>站内通知 · {today}</small>
        <h2>{entry.title}</h2>
        <p>{body}</p>
      </article>
      <button className="solid" onClick={()=>destination==='tasks'?visitTasks():setCurrentPage(destination)}>{action}</button>
    </>:<>
      <small>北京市 · 模拟收录，非实时更新。日期为示例收录时间，办理前请查看官方原文。</small>
      {policies.map(({source,title,added,ask})=><article className="sheet brief-copy" key={source}>
        <small>{added} 收录</small><h2>{stale(source)?'政策资料待复核':title}</h2>
        {!stale(source)&&<p>向经办窗口核对时可以问「{ask}」</p>}
        <Reference id={source}/>
      </article>)}
      {!policies.length&&<p>当天没有已收录文件，可到办事指南核对当地政策。</p>}
      <button className="light" onClick={()=>setCurrentPage('policy')}>办事指南与其他地区</button>
    </>}
    <button className="radio-off" onClick={()=>{setShowRadio(false);goBack()}}>关闭首页广播</button>
    <small>可在「我的 → 模式与隐私」重新开启。</small>
  </main>
}
