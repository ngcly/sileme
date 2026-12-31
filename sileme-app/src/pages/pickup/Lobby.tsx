import { rehearsalStyle } from '@/services/dispatches'
import { LanLink } from '@/components/LanLink'
import { useState } from 'react'
import { ChevronRight, Clapperboard, Flame, TicketCheck } from 'lucide-react'
import { Ticket } from '@/components/Play'
import { LinkRow } from '@/components/World'
import { useNavigation } from '@/contexts'
import { bans, phaseText, sample, styles, type Setup } from '@/lib/rehearsal'
import { discardDraft, drafts, launch } from '@/services/rehearsals'
import { usePlay } from '@/services/playRepository'

function SetupForm(){
  const [data,set]=useState<Setup>({...sample,nickname:'',style:rehearsalStyle()??sample.style})
  const {openShow}=useNavigation()
  const [busy,lock]=useState(false)
  const [error,fail]=useState('')
  return <form onSubmit={async e=>{
    e.preventDefault()
    lock(true)
    try{openShow(await launch(data))}
    catch(err){fail(String(err));lock(false)}
  }}>
    <h2>只给自己办一场</h2>
    <p>受邀好友能看到以下内容。请使用虚构昵称，别填真实资料。</p>
    <label className="rule">公开昵称<input required maxLength={12} className="flex-1" placeholder="例：活得好好的" value={data.nickname} onChange={e=>set({...data,nickname:e.target.value})}/></label>
    {rehearsalStyle()!==undefined&&<small>按周六公文预选了风格，可修改后再开局。</small>}
    <b>演出风格</b>
    <div className="opt">{styles.map(([name],i)=><button type="button" key={name} aria-pressed={data.style===i} onClick={()=>set({...data,style:i})}>{name}</button>)}</div>
    <b>虚拟预算 · 纸币</b>
    <div className="opt">{[0,100,888,10000].map(n=><button type="button" key={n} aria-pressed={data.budget===n} onClick={()=>set({...data,budget:n})}>{n||'一毛不拔'}</button>)}</div>
    <b>节目禁区 · 可多选</b>
    <div className="opt">{bans.map(b=><button type="button" key={b} aria-pressed={data.bans.includes(b)} onClick={()=>set({...data,bans:data.bans.includes(b)?data.bans.filter(x=>x!==b):[...data.bans,b]})}>{b}</button>)}</div>
    <small>邀请 24 小时后截止。禁区过滤系统素材。预算是喜剧道具，超支会收到地府财务的白眼。</small>
    <button className="solid" disabled={busy||!data.nickname.trim()}>开局，去发邀请</button>
    {error && <p role="alert">{error}</p>}
  </form>
}

export default function Lobby(){
  const {openShow,leaf,showLeaf,goBack}=useNavigation()
  const {shows}=usePlay()
  const [list,refresh]=useState(drafts)
  const custom=leaf==='setup'
  const [busy,lock]=useState(false)
  const [error,fail]=useState('')
  if(custom)return <><SetupForm/><button className="light" onClick={goBack}>收起开局设置</button></>
  return <>
    {!custom && <Ticket issue="生前彩排 · 虚构 / 角色试演" title="我的葬礼，你来安排">
      <p>朋友们决定骑共享单车送我一程。灵车还没出小区，我已经欠了两块钱。</p>
      <button className="solid red" disabled={busy} onClick={async()=>{
        lock(true)
        try{openShow(await launch(sample,'sample'))}
        catch(e){fail(String(e));lock(false)}
      }}><Clapperboard size={18}/> 试玩一场 · 四位损友已就位</button>
    </Ticket>}
    <div className="rows"><LinkRow icon={Clapperboard} page="farewell" title="给我彩排" desc="自己挑六个环节，拿到一张带插图的方案" kind="fiction"/></div>
    {!custom && <LanLink kind="rehearsal" title="好友联机 · 跨设备抢岗"/>}
    <button className="light" onClick={()=>{showLeaf('setup')}}><TicketCheck size={18}/>{custom?'收起开局设置':'自己开局，邀请模拟好友'}</button>

    {error && <p role="alert">{error}</p>}
    <small>同一浏览器内切换角色或打开邀请链接。无真人通知、无实际服务，节目单保存在本机。</small>
    <h2>我开的场 · 邀请与回看</h2>
    <div className="rows">{!shows.length && <p>还没开场，随时可以反悔。</p>}
      {shows.map(s=><button key={s.id} onClick={()=>openShow(s.id)}>
        <span><strong>{s.nickname} · 第 {s.edition} 版</strong><small>{styles[s.style][0]} / {Date.now()>=s.expires?'邀请已截止':s.tickets.filter(Boolean).length+' 张模拟邀请'}</small></span>
        {phaseText[s.phase]}<ChevronRight size={16}/></button>)}</div>
    {list.length>0 && <><h2>私人摘录 · 仅本标签页</h2><div className="rows">
      {list.map(d=><button key={d.id} onClick={()=>{
        if(window.confirm('删除这份私人草稿？') && discardDraft(d.id))refresh(drafts())
      }}><span>{d.items.join('、')}</span>删除</button>)}</div></>}
    <h2>加演</h2><div className="rows">
      <button disabled={busy} onClick={async()=>{
        lock(true)
        try{openShow(await launch({...sample,nickname:'周报终结者'},'group'))}
        catch(e){fail(String(e));lock(false)}
      }}><Flame size={21}/><span><strong>周报告别式</strong><small>单人试演 · 周报一烧，火锅开席</small></span><ChevronRight size={18}/></button>
      <LinkRow icon={TicketCheck} page="reincarnation" title="先去投个胎" desc="把第二人生带回来客串" kind="fiction"/>
    </div>
  </>
}
