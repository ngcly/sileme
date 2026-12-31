import { handoff } from '@/pages/orders/WorkInbox'
import { useEffect, useState } from 'react'
import { ChevronRight, ListChecks, ScrollText, ClipboardPlus } from 'lucide-react'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { phases, product, vendors, yuan, type Deal } from '@/lib/business'
import { stamp } from '@/lib/care'
import { path, send, submit, titles, type Client, type Group } from '@/services/business'
import { useCare } from '@/services/care'
import { Feedback, Waiting } from '@/pages/care/Access'
import { Accept, Issue } from '@/pages/orders/Invitations'
import { Household, Create } from '@/pages/orders/Household'
import RequestForm from '@/pages/orders/RequestForm'
import { Comparison } from '@/pages/orders/PriceTable'
import { Estimate, QuoteForm } from '@/pages/orders/Quotes'
import { Progress } from '@/pages/orders/Progress'
import '@/pages/orders/office.css'

function listing(d:Deal){
  return d.lines.map(l=>product(l.id)?.title+' × '+l.qty).join('、')
}
function List({items,manager=false}:{items:Deal[];manager?:boolean|((d:Deal)=>boolean)}){
  return <div className="rows">
    {items.map(d=><button key={d.id} onClick={()=>location.assign(path(d.group,d.id))}>
      <span><small>{d.group?'家属':vendors[d.bids[0].slot]} · {(d.order??d.id).slice(0,8)} · {d.date}</small>
        <strong>{listing(d)}</strong><small>{handoff(d,typeof manager==='function'?manager(d):manager)}</small><small>{phases[d.phase]}{d.amount?' · '+yuan(d.amount):''}</small>
      </span><ChevronRight size={18}/></button>)}
  </div>
}
function Detail({d,c,g}:{c:Client;d:Deal;g?:Group}){
  const me=g?.members.find(m=>m.id===c.v.me)
  const manager=me?.level==='owner'
  const open=['seeking','quoted'].includes(d.phase)
  const vendorAction=!g&&['paid','working','refund'].includes(d.phase)
  const canRebind=manager && !['cancelled','refunded'].includes(d.phase)
  const chosen=d.bids.find(x=>x.slot===d.selected)
  return <>
    <a className="entry" href={g?.personal?path():path(d.group,'','orders')}>‹ 返回询价和订单</a>
    <section className="intro">
      <small>{g?.label??vendors[d.bids[0].slot]+' · 模拟服务方'} · {d.order?'订单':'询价'} {(d.order??d.id).slice(0,8)}</small>
      <h2>{phases[d.phase]}{d.amount?' · '+yuan(d.amount):''}</h2>
      <p>{listing(d)}</p>
      <small>{g?g.personal?'独立询价 · 家人不可见':'共用清单 · 本清单成员可查看，主办人确认':'仅本单和自己的报价对你可见'}</small>
      <small>北京 · {d.district} · {d.date} {d.period}</small>
      {d.history[0] && <p className="latest">{d.history[0].who} · {d.history[0].text}</p>}
    </section>
    {manager && g && (open || canRebind&&chosen&&!chosen.available) && (open&&d.bids.every(b=>b.offer)&&d.bids.length===vendors.length?<details className="sheet"><summary>管理已报价的服务方</summary><Issue c={c} g={g} d={d}/></details>:<Issue c={c} g={g} d={d}/>)}
    {g && open && !manager && <p>主办人负责邀请服务方、确定报价、模拟付款和验收。</p>}
    {!g && open && <QuoteForm d={d} c={c}/>}
    {d.phase!=='lost' && <>
      {vendorAction&&<Progress key={d.phase} {...{c,d,manager}}/>}
      {open && d.bids.some(b=>b.offer) && <h2>分项报价</h2>}
      {open && g && <Comparison d={d} now={c.v.now}/>}
      {d.bids.filter(b=>open||b.slot===d.selected).map(b=>
        <Estimate key={b.slot+'-'+b.offer?.at} b={b} d={d} c={c} owner={manager}/>)}
      {!vendorAction&&<Progress key={d.phase} {...{c,d,manager}}/>}
      {manager && d.order && !['cancelled','refunded','returning','refund'].includes(d.phase) && <a className="entry" href="/?page=tribute">另写一份追思通知</a>}
    </>}
    {canRebind && chosen?.available && <details className="sheet"><summary>服务方换设备</summary>
      <p>先让原设备退出这一单，再给同一服务方的新设备发邀请。已确认的金额和回执会保留。</p>
      <button className="danger" onClick={()=>{
        if(window.confirm('撤销服务方原设备对本单的全部权限？需要重新扫码才可继续履约。'))
          void send(c,d,{op:'unbindVendor',slot:chosen.slot})
      }}>撤销原设备权限</button>
    </details>}
    <details className="sheet"><summary>进度记录 · {d.history.length} 条</summary>
      {d.history.map((x,i)=><div className="line" key={i}><small>{stamp(x.at)} · {x.who}</small><p>{x.text}</p></div>)}
      {!d.history.length && <small>已接收询价。</small>}
    </details>
  </>
}

function TeamDesk({c,g,initial}:{c:Client;g:Group;initial:string}){
  const me=g.members.find(m=>m.id===c.v.me)!
  const [tab,choose]=useState(initial==='custom'?'new':initial||'tasks')
  const items=c.work.deals.filter(d=>d.group===g.id)
  const manager=g.owner===c.v.me
  function change(id:string){
    choose(id)
    history.replaceState(history.state,'',path(g.id,'',id))
  }
  const options=[['tasks','分工',ListChecks],['orders','订单',ScrollText],['new','询价',ClipboardPlus]] as const
  return <>
    <div className="between"><strong>{g.label} · {titles[me.level]}</strong><a href={path()}>全部清单</a></div>
    <div className="pick">{options.map(([id,name,Icon])=>(manager||id!=='new') && <button key={id} aria-pressed={id===tab} onClick={()=>change(id)}><Icon size={17}/>{name}</button>)}</div>
    {tab==='new' && manager?<RequestForm g={g} c={c} custom={initial==='custom'}/>:tab==='orders'?<>
      <h2>询价和订单</h2>
      {items.length?<List items={items} manager={me.level==='owner'}/>:<p>还没有询价记录。选好需要的服务后再邀请服务方。</p>}
      {manager && <button className="light" onClick={()=>change('new')}>新建询价</button>}
    </>:<Household g={g} c={c}/>}
  </>
}
function Overview({c,initial}:{c:Client;initial:string}){
  const {teams,deals}=c.work
  const shared=teams.filter(t=>!t.personal)
  const personal=teams.find(t=>t.personal)
  const own=deals.filter(d=>d.group&&d.group===personal?.id)
  const family=deals.filter(d=>d.group&&d.group!==personal?.id)
  const incoming=deals.filter(d=>!d.group)
  return <>
    {incoming.length>0 && <><h2>我接到的询价</h2><List items={incoming}/></>}
    {own.length>0&&<><h2>我的询价与订单</h2><List items={own} manager/></>}
    <section className="intro">
      <h2>我来询价</h2>
      <p>选好需要的服务，直接请对方报个价。只有你和受邀的模拟服务方能查看各自的记录。</p>
      <button className="solid" onClick={()=>location.assign(path('','','new'))}>新建询价</button>
    </section>
    <a className="entry" href="/?page=compare">自己核对两份报价</a>
    <a className="entry" href="/?page=policy">查看北京办事指南</a>
    {shared.length>0&&<><h2>家人共用的清单</h2><div className="rows">{shared.map(g=><button key={g.id}
      onClick={()=>location.assign(path(g.id,'','tasks'))}><span><strong>{g.label}</strong>
        <small>{g.circle?'纪念馆家庭':'独立清单'} · {g.members.length} 人 · {titles[g.members.find(m=>m.id===c.v.me)!.level]}</small></span><ChevronRight size={18}/></button>)}</div></>}
    {family.length>0&&<><h2>家庭询价记录</h2><List items={family} manager={d=>shared.some(t=>t.id===d.group&&t.owner===c.v.me)}/></>}
    <details className="sheet" open={initial==='tasks'&&!shared.length}><summary>需要家人一起准备材料？</summary><Create c={c}/></details>
    {personal&&<details className="sheet"><summary>管理本人记录</summary>
      <button className="danger" onClick={async()=>{
        if(!window.confirm('删除本人已结束的全部模拟询价、订单和流水？此操作无法恢复。'))return
        if(await submit(c,{op:'eraseTeam',group:personal.id}))location.replace(path())
      }}>删除本人记录</button>
    </details>}
  </>
}
export default function Office({initial=''}:{initial?:string}){
  const [token,update]=useState(location.hash.slice(1))
  useEffect(()=>{
    const changed=()=>update(location.hash.slice(1))
    window.addEventListener('hashchange',changed)
    return ()=>window.removeEventListener('hashchange',changed)
  },[])
  const client=useCare('work',token)
  if(!client.v)return <Waiting c={client} title="家属办事"/>
  const {v}=client
  if(!v.work)return <main className="world"><Header title="家属办事"/><p>家庭协作暂停，请稍后重试。</p></main>
  const c={...client,v,work:v.work}
  const q=new URLSearchParams(location.search)
  const id=q.get('caseId'),group=q.get('groupId'),tab=q.get('panel')??initial
  const d=v.work.deals.find(x=>x.id===id)
  const g=v.work.teams.find(x=>x.id===(d?.group||group))
  return <main className="world care office">
    <Header title={token?'办事邀请':'家属办事'}/><Mark kind="demo" note="局域网联调 · 无真实交易"/>
    {g&&!d&&!token&&!c.error&&!c.lost&&!c.pending.length?<details><summary>同步状态与试点期限</summary><Feedback client={c}/><small>主办人身份到 {stamp(g.expires)}，届时清除清单与订单。</small></details>:<Feedback client={c}/>}
    {v.tradeHold && <p role="alert">新增交易暂停，保留取消、在途回执与退款。</p>}
    <fieldset disabled={c.busy}>
      {token?<Accept c={c} token={token}/>:id!==null?!d?<Denied/>:<Detail c={c} d={d} g={d.group?g:undefined}/>:
        group!==null?!g||g.personal?<Denied/>:<TeamDesk c={c} g={g} initial={tab}/>:
        tab==='new'||tab==='custom'?<RequestForm c={c} custom={tab==='custom'}/>:<Overview c={c} initial={tab}/>}
    </fieldset>
  </main>
}
function Denied(){return <><p>没有访问权限，或该记录已失效。</p><a className="entry" href={path()}>查看自己的清单</a></>}
