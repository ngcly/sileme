import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { useNavigation, useProfile } from '@/contexts'
import { Header, CopyText } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { pilot, hostPreview, sectionUrl } from '@/services/care'
import { goods, places, price, windowMinutes, startingCoins, type Goods, type FlowerOrder, type Progress } from '@/lib/deals'
import { dealUrl, useDeals, type Market } from '@/services/deals'
import { asset } from '@/pages/farewell/assets'
import '@/pages/shop/deals.css'

const stamp=(t:number)=>new Date(t).toLocaleString('zh-CN',{hour12:false})
function Product({sku}:{sku:Goods}){
  const dress=sku==='livery'
  return <>
    {dress?<Mark kind="fiction" note="仅外观 · 无真实服务"/>:<Mark kind="demo" note="实物样例 · 不付款"/>}
    <div className="duo-product">
      <img alt="" src={asset(dress?'sedan':'basket')}/>
      <div><h2>{goods[sku].name}</h2><strong>两人 · 每人 {price(sku,true)}</strong>
      <small>单人 {price(sku,false)}</small></div>
    </div>
    <p>{goods[sku].description}</p>
  </>
}

function Invite({c,g}:{c:Market;g:Progress}){
  const [host,set]=useState('')
  const code=c.codes[g.id]
  const origin=host||c.urls[0]
  if(!code)return <button className="light" onClick={()=>void c.run({kind:'renew',id:g.id,token:c.uuid()})}>重新发码，旧码失效</button>
  if(!origin)return <small>暂无可用局域网地址</small>
  const url=dealUrl(origin,code)
  return <details open>
    <summary>同网扫码 · 仅一位朋友可加入</summary>
    {c.urls.length>1&&<select className="w-full" aria-label="拼团网段" value={origin} onChange={e=>set(e.target.value)}>
      {c.urls.map(x=><option key={x}>{x}</option>)}
    </select>}
    <QRCodeSVG className="code" size={198} value={url} marginSize={3}/>
    <small>请与服务电脑核对测试证书。此码只用于本团，刷新可重发。</small>
    <CopyText text={url}/>
    <button className="light" onClick={()=>void c.run({kind:'renew',id:g.id,token:c.uuid()})}>换一张码，收回旧邀请</button>
  </details>
}

function Current({c,g}:{c:Market;g:Progress}){
  const dress=g.sku==='livery'
  const left=Math.ceil((g.until-c.view!.now)/1000)
  return <section className="sheet">
    <Product sku={g.sku}/>
    <div className="duo-ticket">
      <strong>已确认 {Number(g.mine)+Number(g.other)} / 2</strong>
      <b>{g.host?'我发起':'我参加'} · {left>0?'剩 '+Math.floor(left/60)+' 分 '+left%60+' 秒':'已截止'}</b>
      <small>我{g.mine?'已确认':'待确认'} · {g.paired?g.other?'朋友已确认':'朋友待确认':'等朋友加入'}</small>
      <small>截至 {stamp(g.until)}</small>
    </div>
    <p>{dress?'两人都确认后，各扣 50 枚模拟纸币并穿上外观。':'两人都确认后，各得一份 ¥69 模拟订单，是否继续由各自决定。'}未成团可退出，不扣不发。</p>
    {!g.mine&&<button className="solid" disabled={c.view?.hold||left<=0} onClick={()=>void c.run({kind:'confirm',id:g.id})}>我确认 · {price(g.sku,true)}</button>}
    {g.host&&!g.paired&&<Invite c={c} g={g}/>}
    <button className="entry w-full" onClick={()=>{if(confirm('退出会结束本团，双方都不会获得商品。确认退出？'))void c.run({kind:'exit',id:g.id})}}>退出并解散本团</button>
  </section>
}

function Order({o,c}:{o:FlowerOrder;c:Market}){
  const [pick,set]=useState(0)
  return <article className="sheet">
    <Mark kind="demo" note="不付款 · 不配送"/>
    <h2>清明花束 · <span className="font-sans">¥{o.cost}</span></h2>
    <small>仅本人可见 · 单号 {o.id.slice(0,8)} · {stamp(o.at)}</small>
    {o.state==='offered'?<>
      <label>模拟配送点<select className="w-full" value={pick} onChange={e=>set(+e.target.value)}>
        {places.map((x,i)=><option key={x} value={i}>{x}</option>)}
      </select></label>
      <button disabled={c.view?.hold} className="solid" onClick={()=>void c.run({kind:'order',id:o.id,place:pick})}>继续模拟下单 · ¥{o.cost}</button>
    </>:<p>{o.state==='cancelled'?'已退订 · 未发生扣款':'模拟订单已确认 · '+places[o.place!]}</p>}
    {o.state!=='cancelled'&&<button className="light" onClick={()=>{if(confirm('只退订自己的模拟订单？同团朋友的订单不受影响。'))void c.run({kind:'cancel',id:o.id})}}>退订我的花束</button>}
  </article>
}

const reasons={timeout:'已到期',exit:'有人退出，本团解散',unavailable:'资格变化，未成团',won:'两人已成团',open:'进行中'}
function Shelf({quiet,records}:{quiet:boolean;records:boolean}){
  const c=useDeals(quiet)
  const {view:v}=c
  const {setCurrentPage:go}=useNavigation()
  const items:Goods[]=quiet?['flowers']:['livery','flowers']
  const open=v?.rounds.filter(g=>g.status==='open')??[]
  const past=v?.rounds.filter(g=>g.status!=='open')??[]
  const available=items.filter(id=>!open.some(g=>g.sku===id)&&!(id==='livery'&&v?.skin))
  const [single,choose]=useState<Goods>()
  if(!pilot)return <>
    <p>双人拼团和单买在局域网联调站进行。同一团需要两个独立身份，各自确认。</p>
    {hostPreview&&<a className="entry" href={sectionUrl('deals')+(quiet?'&mode=serious':'')}>打开本机联调站</a>}
    {items.map(s=><section key={s} className="sheet"><Product sku={s}/></section>)}
  </>
  return <>
    {(!c.online||c.error)&&<div role="status" className="duo-error">
      {c.error||(!v?c.unavailable?'暂时无法连接联调站，交易未确认。':'正在连接局域网…':'连接中断 · 操作未确认，以下为上次记录')}
      <button onClick={()=>void c.refresh(true)}>重新核对</button>
    </div>}
    {v?.hold&&<p role="status">场务暂停新增交易，可以退出拼团、退订和使用已有装扮。</p>}
    {v&&<fieldset disabled={!c.online||c.busy}>
      {c.token?<article className="sheet">
        {v.offer?<><Product sku={v.offer.sku}/><small>截至 {stamp(v.offer.until)}</small>
          <p>加入后需双方各自确认。未成团不扣不发，订单各自可见。</p>
          <button disabled={v.hold} className="solid" onClick={()=>void c.run({kind:'enter',token:c.token})}>接受拼团邀请</button></>:<p>邀请不可用、已有人加入或此模式不可查看。</p>}
        <button className="light" onClick={c.dismiss}>查看我的拼团</button>
      </article>:<>
        <small>同一局域网 · 只邀一位朋友 · {windowMinutes} 分钟内各自确认</small>
        {!quiet&&<div className="between duo-wallet"><b>模拟余额 {startingCoins-(v.skin?.cost??0)} 枚纸币</b><small>仅用于虚拟外观</small></div>}
        {open.map(g=><Current key={g.id} c={c} g={g}/>)}
        {past[0]&&<div className="duo-ticket" role="status">
          <b>{goods[past[0].sku].name} · {reasons[past[0].status]}</b>
          <small>{past[0].status==='won'?past[0].sku==='livery'?'已发到我的装扮':'已生成各自的团价订单':'未扣款、未发放。可另开一团或单买。'}</small>
        </div>}
        {!quiet&&v.skin&&<section className="sheet">
          <Mark kind="fiction" note="仅外观 · 无真实服务"/>
          <div className="duo-product"><img src={asset('sedan')} alt=""/><div><h2>我的装扮</h2>
            <b>八抬大轿 · {v.skin.wear?'已穿戴':'未穿戴'}</b><small>已扣 {v.skin.cost} 枚纸币</small></div></div>
          <p>选「无常专车」预演就能看到。外观不改变虚拟车费。</p>
          <div className="pair"><button className="light" onClick={()=>void c.run({kind:'wear',on:!v.skin!.wear})}>{v.skin.wear?'换回原车':'穿上大轿'}</button>
          <button className="solid" onClick={()=>go('farewell')}>去彩排</button></div>
        </section>}
        {v.orders.map(o=><Order c={c} key={o.id} o={o}/>)}
        {!records&&available.map(s=><article key={s} className="sheet">
          <Product sku={s}/>
          <small>{s==='flowers'?'成团各得一份模拟订单，可单独退订。':'成团各扣 50 枚模拟纸币，各得一件可重复穿戴的外观。'}</small>
          <div className="pair"><button className="light" disabled={v.hold} onClick={()=>choose(s)}>单买 · {price(s,false)}</button>
          <button className="solid" disabled={v.hold} onClick={()=>{choose(undefined);void c.run({kind:'start',sku:s,token:c.uuid()})}}>发起双人团</button></div>
          {single===s&&<div className="duo-ticket">
            <p>{s==='livery'?'单买扣 80 枚模拟纸币，立即穿戴。':'单买获得 ¥99 个人模拟订单，稍后可退订。'}</p>
            <div className="pair"><button onClick={()=>choose(undefined)}>算了</button>
              <button className="solid" disabled={v.hold} onClick={()=>{choose(undefined);void c.run({kind:'single',sku:s})}}>确认单买</button>
            </div></div>}
        </article>)}
        {records&&!open.length&&!past.length&&!v.orders.length&&!v.skin&&<p>这个浏览器还没有拼团或单买记录。</p>}
        {records&&<button className="light" onClick={()=>go('market')}>去白事商城</button>}
        {past.length>1&&<details><summary>更多拼团记录</summary>{past.slice(1).map(g=><p key={g.id}>{goods[g.sku].name} · {reasons[g.status]} · {stamp(g.until)}</p>)}</details>}
        <small>局域网模拟身份到 {stamp(v.expires)}。装扮和个人订单跟随本浏览器身份，换设备不能接管。</small>
      </>}
    </fieldset>}
  </>
}
export default function DealsPage(){
  const {seriousMode}=useProfile()
  const {item}=useNavigation()
  const records=item==='mine'
  return <main className="world duo">
    <Header title={records?'我的拼团':'两人拼团'}/>
    <Shelf key={String(seriousMode)} quiet={seriousMode} records={records}/>
  </main>
}
