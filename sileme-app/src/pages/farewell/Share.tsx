import { useState } from 'react'
import { CopyText } from '@/components/World'
import { publicActs, selectPublic, type Act, type PublicBill } from '@/lib/farewell'
import { bindSource, staticOnly } from '@/services/farewell'
import { useWardrobe } from '@/services/deals'
import { command, desk, link } from '@/services/pilot'
import { pilot, hostPreview, sectionUrl } from '@/services/care'
import { asset } from '@/pages/farewell/assets'
import { title, warning, poster } from '@/pages/farewell/print'

export default function Share({acts}:{acts:Act[]}){
  const [selected,set]=useState<string[]>([])
  const [template,style]=useState<PublicBill['template']>('poster')
  const bill=selectPublic(acts,selected,template)
  const visible=publicActs(bill)
  return <>
    <h2>只给朋友看哪几幕？</h2>
    <small>只公开勾选的节目。预算、费用、人数和禁区都留在本机。</small>
    <div className="fare-select">{acts.map(a=><label key={a.id}>
      <input type="checkbox" checked={selected.includes(a.id)} onChange={e=>set(e.target.checked?[...selected,a.id]:selected.filter(id=>id!==a.id))}/>{a.name}
    </label>)}</div>
    <div className="pair">
      <button className="light" aria-pressed={template==='poster'} onClick={()=>style('poster')}>插图和台词</button>
      <button className="light" aria-pressed={template==='list'} onClick={()=>style('list')}>只列节目名</button>
    </div>
    {visible.length?<Export key={JSON.stringify(bill)} bill={bill}/>:<small>选一幕就能预览。这里不会自动发给任何人。</small>}
  </>
}

function Export({bill}:{bill:PublicBill}){
  const [busy,lock]=useState(false)
  const [error,fail]=useState('')
  const [image,save]=useState('')
  const acts=publicActs(bill)
  const wear=useWardrobe(acts.some(a=>a.id==='cab'))
  const text=[title,warning,...acts.map((a,i)=>(i+1)+'　'+a.name+(a.line?' · '+a.line:''))].join('\n')
  async function open(){
    lock(true);fail('')
    try{
      const info=await desk(false)
      if(!info.roles.includes('club'))throw Error('先去联调站申请好友局权限，通过后返回这里开场。')
      const result=await command({op:'create',kind:'rehearsal',bill,dress:wear||undefined})
      bindSource(result.id)
      location.assign(link('rehearsal',result.id))
    }catch(e){fail(e instanceof Error?e.message:'暂时无法开场');lock(false)}
  }
  return <>
    <article className="fare-paper">
      <small>公开预览 · {warning}</small>
      <h2>{title}</h2>
      {acts.map(a=><div className="fare-public" key={a.id}><img alt="" src={asset(a.art)}/><span><b>{a.name}</b>{a.line&&<p>{a.line}</p>}</span></div>)}
    </article>
    {wear&&<small>专场的无常专车会穿上「八抬大轿」外观，朋友也看得到。图文保留原车。</small>}
    {staticOnly?<small>静态模式下可保存图片或复制文字。</small>:pilot?<><button className="solid" disabled={busy} onClick={()=>void open()}>开同网专场 · 请朋友看</button>
      <small>仅将这份公开预览交给局域网联调站，开场后扫码加入。你翻页，朋友可围观、接角色、提议改戏，由你拍板。最晚 24 小时后失效。</small></>:
      hostPreview?<a className="entry" href={sectionUrl('farewell')}>同网开场请在联调站另选方案</a>:<small>同网开场仅在局域网联调站开放。</small>}
    {error&&<div role="alert">{error}<a className="entry" href={link('rehearsal')}>查看权限和进行中的场次</a></div>}
    {!image?<button className="light" disabled={busy} onClick={async()=>{
      try{save(await poster(acts))}
      catch{fail('暂时无法生成图片，请复制文字。')}
    }}>生成匿名长图</button>:<>
      <img className="w-full" alt="匿名节目单，可长按保存" src={image}/>
      <a className="entry" download="纸替身专场.png" href={image}>保存图片，也可长按</a>
    </>}
    <details><summary>复制匿名文字</summary><CopyText text={text}/></details>
  </>
}
