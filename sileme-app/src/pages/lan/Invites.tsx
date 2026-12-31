import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { cast, uuid } from '@/lib/rehearsal'
import { CopyText } from '@/components/World'
import type { View } from '@/lib/pilot'
import { link, type Send } from '@/services/pilot'

export default function Invites({v,send,urls}:{v:View;send:Send;urls:string[]}){
  const [address,select]=useState(urls[0])
  const [codes,save]=useState<Record<number,string>>({})
  const [slot,pick]=useState(-1)
  const [busy,lock]=useState(false)
  const next=v.show?cast.map((_,i)=>i).filter(i=>!v.people.some(m=>m.slot===i)&&!v.tokens.some(t=>t.slot===i)):[Math.max(0,...v.tokens.map(t=>t.slot),...v.people.map(m=>m.slot))+1]
  const current=v.tokens.find(t=>t.slot===slot)
  const url=address && current && codes[slot]?link(v.kind,v.id,codes[slot],address):''
  async function issue(index:number){
    lock(true)
    const token=uuid()
    if(await send({op:'ticket',slot:index,token})){save({...codes,[index]:token});pick(index)}
    lock(false)
  }
  return <details className="sheet" open={v.state==='waiting'||!!v.bill}>
    <summary>邀请其他设备 · {v.tokens.length} 张待使用</summary>
    {v.encore&&<p>开场前叫上一个朋友，轮流选词合写一句，宣判后可存成匿名海报。</p>}
    <small>一张邀请绑定一个浏览器，最晚于开场后 24 小时失效。请在同一局域网打开。切换页面后需要重新发码。</small>
    {!urls.length?<p>未检测到可用的局域网地址。</p>:<>
      {urls.length>1 && <label>网段<select aria-label="邀请网段" value={address} onChange={e=>select(e.target.value)}>{urls.map(u=><option key={u}>{u}</option>)}</select></label>}
      {(!v.show||v.show.phase==='plan') && <div className="opt">{next.map(i=><button disabled={busy} key={i} onClick={()=>void issue(i)}>{v.show?'邀请好友 · '+cast[i]:'生成单次邀请'}</button>)}</div>}
      {url && <div><QRCodeSVG className="code" size={208} value={url}/>
        <CopyText text={url}/><small>自签名证书仅供测试，请先和服务电脑核对指纹。不要分享管理码。</small></div>}
      {v.tokens.map((t,i)=><div key={t.id} className="between">
        <small>{v.show?cast[t.slot]:'邀请 '+(i+1)} · {t.id.slice(0,6)}</small>
        {codes[t.slot] && <button onClick={()=>pick(t.slot)}>看码</button>}
        <button onClick={()=>void send({op:'withdraw',target:t.id})}>撤销邀请</button>
      </div>)}
    </>}
  </details>
}
