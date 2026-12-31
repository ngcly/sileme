import { useCallback, useEffect, useRef, useState } from 'react'
import {Illustration} from '@/components/Print'
import { isProgram,programs } from '@/mock/programs'
import { rehearsalStyle } from '@/services/dispatches'
import { QRCodeSVG } from 'qrcode.react'
import { ArrowRight, Radio } from 'lucide-react'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { useSoul } from '@/contexts'
import { grants, labelsByKind, states, type Command, type Grant, type Kind, type LobbyInfo, type Summary } from '@/lib/pilot'
import { bans, styles } from '@/lib/rehearsal'
import { command, desk, link } from '@/services/pilot'
import Console from '@/pages/lan/Console'

export default function Lobby({initial,quiet}:{initial:Kind;quiet:boolean}){
  const {memorials,selectedMemorialId}=useSoul()
  const [kind,pick]=useState(initial)
  const [info,set]=useState<LobbyInfo>()
  const [error,fail]=useState('')
  const [offline,lost]=useState(false)
  const [busy,lock]=useState(false)
  const [date,plan]=useState('')
  const [family,choose]=useState(new URLSearchParams(location.search).get('familyId')||selectedMemorialId)
  const circle=kind==='family'?new URLSearchParams(location.search).get('circle')??undefined:undefined
  const [club,match]=useState(false)
  const [nick,name]=useState('')
  const [style,mode]=useState(()=>rehearsalStyle()??0)
  const [budget,cost]=useState(100)
  const [exclude,ban]=useState<string[]>([])
  const [code,key]=useState('')
  const [alias,aliasAs]=useState('')
  const alive=useRef(true)
  const refresh=useCallback(async()=>{
    try{
      const d=await desk(quiet)
      if(!alive.current)return
      set(d);lost(false)
    }catch{if(alive.current)lost(true)}
  },[quiet])
  useEffect(()=>{
    alive.current=true
    void refresh()
    const t=setInterval(()=>{if(!document.hidden)void refresh()},3500)
    return ()=>{clearInterval(t);alive.current=false}
  },[refresh])
  async function run(action:Command){
    if(busy)return false
    lock(true);fail('')
    try{
      const result=await command(action)
      if(result.id && (action.op==='create'||action.op==='join'))location.assign(link(action.kind,result.id))
      else await refresh()
      return true
    }catch(e){fail(e instanceof Error?e.message:'请稍后重试');scrollTo(0,0);return false}
    finally{lock(false)}
  }
  const role=(kind==='family'?family:'club') as Grant
  const authorized=info?.roles.includes(role)
  const onHold=kind==='family'?circle&&info?.holds?.family:kind==='rehearsal'?info?.holds?.rehearsal:info?.holds?.stage
  const show=(r:Summary,match=false)=><button key={r.id} onClick={()=>match?void run({op:'join',kind:r.kind,id:r.id}):location.assign(link(r.kind,r.id))}>
    <span><strong>{r.title} · {states[r.state]}</strong>
      <small>{r.owner===info?.user?'我主持':'已受邀'} / {new Date(r.start).toLocaleString('zh-CN')} / {r.count} 人在线</small></span><ArrowRight size={18}/>
  </button>
  return <>
    <Header title="局域网联调"><strong>受邀试点</strong></Header>
    {error && <p role="alert" className="warn">{error}</p>}
    {offline && <section className="sheet"><h2>尚未连上局域网服务</h2>
      <p>请使用主持人提供的局域网地址。服务电脑可直接打开本机控制台。</p>
      {['localhost','127.0.0.1'].includes(location.hostname)&&<button className="solid" onClick={()=>location.assign('http://127.0.0.1:5444/?page=lan&kind='+kind)}>打开本机控制台</button>}
      <button className="light" onClick={refresh}>重新连接</button></section>}
    {!info && !offline && <p role="status">正在确认设备身份…</p>}
    {info && <fieldset disabled={busy||offline}>
      <p className="status"><Radio size={16}/> {info.alias} · {info.user.slice(0,6)} · {info.local?'服务电脑':'局域网设备'}</p>
      {!quiet && <div className="opt">{(['rehearsal','family','trial'] as const).map(k=>
        <button key={k} aria-pressed={k==='trial'?isProgram(kind):kind===k} onClick={()=>{
          if(k==='family')location.assign(link(k))
          else if(!(k==='trial'&&isProgram(kind))){pick(k);fail('')}
        }}>{k==='trial'?'万物戏台':labelsByKind[k]}</button>)}</div>}
      {isProgram(kind)&&<select className="w-full my-2" aria-label="选一场虚拟节目" value={kind} onChange={e=>{
        if(isProgram(e.target.value)){pick(e.target.value);fail('')}
      }}>{programs.map(p=><option key={p.id} value={p.id}>{p.genre} · {p.title}</option>)}</select>}
      <div className="folio"><Illustration name={kind==='family'?'candles':kind==='rehearsal'?'bear':'mic'}/>
        <span><strong>{labelsByKind[kind]}</strong><small>{kind==='family'?'仅限独立邀请':'邀朋友同场 · 局域网'}</small></span></div>
      <div className="between"><Mark kind={kind==='family'?'demo':'fiction'} note={kind==='family'?'家庭资料':'娱乐房'}/></div>
      {isProgram(kind)&&<p className="tip">3 分钟好友场 · 前 90 秒轮流接梗、递证词，随后一起投票定结局。两台设备就能合写一句判词。</p>}
      <small>业务资料为示例。邀请、互动{kind==='family'?'和音视频':''}会通过局域网传输，场次和留言保留至开场后 24 小时。请用虚构资料。</small>
      {info.rooms.length>0 && <><h2>我的场次</h2><div className="rows">{info.rooms.map(r=>show(r))}</div></>}
      {circle && <p className="tip">共建馆 · {memorials.find(m=>m.id===family)?.name} · 家庭 {circle.slice(0,5)}。只邀请本场观众，不授予纪念馆权限。</p>}
      {kind==='family' && !circle && <><h2>选择示例家庭</h2><div className="opt">{memorials.map(m=><button key={m.id} aria-pressed={family===m.id} onClick={()=>choose(m.id)}>{m.name}</button>)}</div></>}
      {info.local && !info.admin && <div className="sheet">
        <b>服务电脑 · 场务登录</b>
        <p><small>输入服务目录 .lan/admin-code.txt 的本机管理码。请勿分享此码。</small></p>
        <form className="chat" onSubmit={e=>{e.preventDefault();void run({op:'admin',code:code.trim()}).then(()=>key(''))}}>
          <input type="password" aria-label="管理码" autoComplete="off" value={code} onChange={e=>key(e.target.value)}/><button>验证</button></form>
      </div>}
      {kind==='family'&&info.holds?.video&&<p role="status">音视频暂停，仍可开图文场。</p>}
      {isProgram(kind)&&<small>本场最多 {info.stageLimit??12} 个设备身份。</small>}
      {onHold?<p role="status">场务已暂停此类新场次。已有场次请从上方进入。</p>:authorized?<section className="sheet">
        <h2>开一场{labelsByKind[kind]}</h2>
        {kind==='rehearsal' && <>
          {rehearsalStyle()!==undefined&&<small>本机周六公文预选风格，仅在创建后分享选定风格。</small>}
          <input aria-label="公开昵称" placeholder="给自己取个艺名" value={nick} maxLength={12} onChange={e=>name(e.target.value)} className="w-full"/>
          <div className="opt">{styles.map(([x],i)=><button key={x} aria-pressed={style===i} onClick={()=>mode(i)}>{x}</button>)}</div>
          <b>虚拟纸币</b><div className="opt">{[0,100,888,10000].map(n=><button key={n} aria-pressed={n===budget} onClick={()=>cost(n)}>{n}</button>)}</div>
          <b>素材禁区</b><div className="opt">{bans.map(b=><button key={b} aria-pressed={exclude.includes(b)} onClick={()=>ban(exclude.includes(b)?exclude.filter(a=>a!==b):[...exclude,b])}>{b}</button>)}</div>
        </>}
        {kind==='family' && <p>仅凭单次邀请加入。先看预览并检查麦克风，确认开播才传输，不录制。也可只开图文场。</p>}
        {isProgram(kind) && <label><input type="checkbox" checked={club} onChange={e=>match(e.target.checked)}/>允许已授权的同好拼场</label>}
        <label>排期</label><input type="datetime-local" aria-label="排期" value={date} onChange={e=>plan(e.target.value)} className="w-full"/>
        <small>留空即可随时开场，提前最多一天。</small>
        <button className="solid" disabled={kind==='rehearsal'&&!nick.trim()} onClick={()=>void run({op:'create',kind,family,circle,start:date?new Date(date).getTime():undefined,club,setup:{nickname:nick,style,budget,bans:exclude}})}>创建场次</button>
      </section>:<div className="sheet"><b>申请{grants[role]}权限</b>
        {info.applications.some(a=>a.user===info.user && a.role===role)?<p role="status">正在等场务审核，请核对上方设备编号。</p>:
        <><p>只参加已有场次，请直接打开邀请。需要主持或同好拼场时再申请。</p>
          <form className="chat" onSubmit={e=>{e.preventDefault();void run({op:'apply',role,name:alias})}}>
            <input placeholder="审核用昵称" maxLength={12} required value={alias} onChange={e=>aliasAs(e.target.value)}/><button>发申请</button>
          </form></>}
      </div>}
      {!quiet && info.roles.includes('club') && <><h2>同好拼场</h2><div className="rows">
        {info.discover.length?info.discover.map(r=>show(r,true)):<p>还没有开放拼场的专场。</p>}
      </div></>}
      {info.local && <details className="sheet"><summary>用其他设备申请开场</summary><small>手机与服务电脑连同一局域网，选匹配网段扫码。先核对服务目录 .lan/fingerprint.txt 中的证书指纹。此码仅打开申请页。</small>
        {info.urls.map(url=><div key={url}>{url}<QRCodeSVG className="code" size={172} value={link(kind,'','',url,family)}/></div>)}</details>}
      <a href="/?page=checkup" className="entry">设备与网络自检</a>
      <Console info={info} run={run} quiet={quiet}/>
    </fieldset>}
  </>
}
