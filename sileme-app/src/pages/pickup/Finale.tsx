import { useState } from 'react'
import ShareTicket from '@/pages/pickup/ShareTicket'
import { useNavigation } from '@/contexts'
import { excerpt, replay, saveExcerpt } from '@/services/rehearsals'
import { jobs, tricks, countVotes, played, ruling, propAt, type Show } from '@/lib/rehearsal'

export function CurtainCall({s,host,ends}:{s:Show;host:boolean;ends?:number}){
  const picks=jobs.map((_,i)=>i).filter(i=>played(s,i)).sort((a,b)=>countVotes(s,b)-countVotes(s,a))
  const winner=picks[0]
  return <div className="paper">
    <span className="verdict">{s.heckle?'本人活跃':'本人签收'}</span>
    <h2>{s.slots.some((p,i)=>i>s.cue && !p.cut)?'提前散场':'全剧终'} · {picks.length} 幕</h2>
    <strong className="punchline">{ruling(s)}</strong>
    {winner!==undefined?<p>{countVotes(s,winner)?'人气节目':'散场彩蛋'} · {propAt(s,winner).label}<br/>{propAt(s,winner).retort||'下辈子还请这班人，价钱另议。'}</p>:null}
    {s.trick && played(s,s.trick.cue) && <p>临时加戏 · {tricks[s.trick.id].label}<br/>{tricks[s.trick.id].line}</p>}
    <small>仅本局可见 · {ends?'局域网保留至 '+new Date(ends).toLocaleString('zh-CN')+'，提前关场或撤权后不可查看':'已保存在本浏览器'}{host?' · 本场功德 +20':''}</small>
  </div>
}

export function Finale({s,onReplay}:{s:Show;onReplay?:()=>void}){
  const {openShow,setCurrentPage}=useNavigation()
  const [tab,set]=useState('')
  const [items,pick]=useState<number[]>([])
  const [error,fail]=useState('')
  const [busy,lock]=useState(false)
  return <>
    <div className="pair">
      <button className="light" onClick={()=>{set(tab==='share'?'':'share')}}>分享预览</button>
      <button className="light" disabled={!s.slots.some((_,i)=>played(s,i))} onClick={()=>{pick([]);set(tab==='pick'?'':'pick')}}>摘录私人草稿</button>
    </div>
    {tab==='share' && <ShareTicket s={s}/>}
    {tab==='pick' && <div className="sheet">
      <strong>只选想留下的节目</strong>
      {jobs.map((j,i)=>played(s,i)&&<label key={j}><input type="checkbox" checked={items.includes(i)} onChange={e=>pick(e.target.checked?[...items,i]:items.filter(n=>n!==i))}/>{excerpt(s,i)}</label>)}
      <button className="solid" disabled={!items.length} onClick={()=>set('confirm')}>下一步，核对摘录</button>
    </div>}
    {tab==='confirm' && <div className="sheet"><strong>确认新建私人草稿？</strong>
      {items.map(i=><p key={i}>{excerpt(s,i)}</p>)}
      <small>仅存于本标签页，关闭后清除。正式告别偏好保持不变。</small>
      <div className="pair"><button onClick={()=>set('pick')}>返回修改</button>
        <button className="solid" onClick={()=>saveExcerpt(s,null,items)?set('saved'):fail('未能保存草稿')}>确认保存草稿</button></div>
    </div>}
    {tab==='saved' && <p className="receipt" role="status">已保存，回本机彩排大厅查看私人摘录。</p>}
    {error && <p role="alert">{error}</p>}
    <button className="solid red" disabled={busy} onClick={async()=>{
      if(onReplay){onReplay();return}
      lock(true)
      try{openShow(await replay(s.id,null))}
      catch(err){fail(String(err));lock(false)}
    }}>重演 · 另开第 {s.edition+1} 版</button>
    <small>保留旧版与未否决的道具。好友须重新受邀、抢岗和投票。</small>
    {!onReplay && <button className="light" onClick={()=>setCurrentPage('points')}>去阴间档案看功德</button>}
  </>
}
