import { useEffect, useState } from 'react'
import { ChevronRight, Pencil, Play, Share2 } from 'lucide-react'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { useNavigation } from '@/contexts'
import { useWardrobe } from '@/services/deals'
import { readFile, storeFile, keepsake, retain, type File } from '@/services/farewell'
import { type Draft, arrange, start, sum, verdict } from '@/lib/farewell'
import { moods, normalStart, slots } from '@/mock/farewell'
import Extensions from '@/pages/coordination/Extensions'
import Editor, { Balance, Compare } from '@/pages/farewell/Editor'
import { Scene, Stage } from '@/pages/farewell/Stage'
import Share from '@/pages/farewell/Share'
import { asset } from '@/pages/farewell/assets'
import { title } from '@/pages/farewell/print'

export default function FarewellPage(){
  const {currentPage}=useNavigation()
  return <Workshop key={currentPage} normal={currentPage==='farewell-plan'}/>
}
function Workshop({normal}:{normal:boolean}){
  const {leaf,showLeaf,goBack,closeLeaves}=useNavigation()
  const [file,keep]=useState(()=>readFile(normal))
  const [failed,fail]=useState(false)
  const [part,pick]=useState(0)
  const {draft,saved,prior}=file
  const [copy,updateCopy]=useState(()=>normal?undefined:keepsake())
  const [archiveMessage,say]=useState('')
  useEffect(()=>{
    if(normal)return
    const sync=()=>updateCopy(keepsake())
    window.addEventListener('storage',sync)
    return ()=>window.removeEventListener('storage',sync)
  },[normal])
  const wear=useWardrobe(!normal&&!!saved&&(saved.ids.includes('bike')||saved.ids.includes('cab')))
  const trial=wear&&saved?.ids.includes('bike')?{...saved,ids:saved.ids.map(id=>id==='bike'?'cab':id)}:undefined
  const archived=!!copy&&JSON.stringify(copy)===JSON.stringify(saved)
  function pin(next?:Draft){
    if(!confirm(next?'在本浏览器留一份娱乐彩排，包含节目、台词、顺序、预算、人数和禁区。会替换旧留底，可随时删除。':'删除这份浏览器留底？本标签页资料保留。'))return
    if(!retain(next))return say('未能更新留底，请检查浏览器存储。')
    updateCopy(next);say('')
  }
  const acts=saved?arrange(saved,normal):[]
  const editing=(leaf==='edit'||leaf==='revise')&&!!draft
  const bill=leaf==='bill'&&!!acts.length
  const label=normal?'告别流程与预算':'给我彩排'
  const cost=(d:Draft)=>sum(arrange(d,normal))+(normal?' 元':' 枚纸币')
  function put(f:File){
    say('')
    keep(f);fail(!storeFile(normal,f))
  }
  function begin(data:typeof normalStart){
    if(draft&&JSON.stringify(draft)!==JSON.stringify(saved)&&!confirm('替换未完成的草稿？已生成的方案会保留。'))return
    const d=start(data)
    put({...file,draft:d,prior:saved??d})
    pick(arrange(d,normal)[0]?.part??0)
    showLeaf('edit')
  }
  function change(i:number){
    if(!saved)return
    if(draft&&JSON.stringify(draft)!==JSON.stringify(saved)&&!confirm('用这份方案替换未完成的草稿？'))return
    pick(i)
    put({...file,draft:saved})
    showLeaf('revise')
  }
  return <main className="world fare">
    <Header title={leaf==='share'?'匿名分享':leaf==='stage'?'预演':label}/>
    <div className="fare-warning">
      <Mark kind={normal?'demo':'fiction'} note={normal?'非机构报价':'无真实服务'}/>
      <small>{normal?'独立资料':'本人纸替身'}</small>
    </div>
    {failed&&<p role="alert">浏览器存储不可用。内容仅在当前页面有效。</p>}
    {archiveMessage&&<p role="alert">{archiveMessage}</p>}
    {leaf==='try-ride'&&trial&&saved?<>
      <h2>换轿试演 · 还没改方案</h2>
      <small>八抬大轿是专车外观。车费按专车算，试演不扣余额。</small>
      <Compare d={trial} normal={false} other={saved}/>
      <div className="fare-frame">
        <Scene act={{...arrange(trial,false).find(a=>a.id==='cab')!,dressed:true}} animate/>
        <p>我问师傅：“轿子能抬到哪儿？”他说：“包送到家。”我刚松了口气，他掏出罗盘：“祖籍哪儿的？”</p>
      </div>
      <button className="solid" onClick={()=>{
        if(draft&&JSON.stringify(draft)!==JSON.stringify(saved)&&!confirm('替换当前未完成的草稿？'))return
        put({draft:trial,saved:trial,prior:saved})
        goBack()
      }}>换成这辆专车 · {cost(trial)}</button>
      <button className="light" onClick={goBack}>保留单车</button>
    </>:leaf==='try-ride'?<><p>未确认穿戴这套外观，请核对同网站点和浏览器身份。</p><button className="light" onClick={goBack}>返回方案</button></>:editing?<Editor d={draft} normal={normal} other={saved??prior} part={part} pick={pick}
      update={d=>put({...file,draft:d})} save={()=>{
        put({draft,saved:draft,prior:saved??prior})
        if(leaf==='revise')goBack()
        else showLeaf('bill')
      }}/>:
    leaf==='stage'&&acts.length?<Stage acts={acts} normal={normal} back={goBack}/>:
    leaf==='share'&&!normal&&acts.length?<Share acts={acts}/>:
    bill&&saved?<><article className="fare-paper">
      <div className="between"><small>{normal?'模拟估算 · 不会下单':'虚构娱乐 · 私人留底'}</small><span className="seal">{failed?'临时预览':normal?'已记录':'生前审阅'}</span></div>
      <h2>{normal?'告别流程与预算':title}</h2>
      <div className="fare-parade">{acts.map(a=><img key={a.id} alt={a.name} src={asset(wear&&a.id==='cab'?'sedan':a.art)}/>)}</div>
      <small>{saved.guests} 人 · 预算 {saved.budget}{normal?' 元':' 枚纸币'}{saved.bans.length?' · '+saved.bans.join('、'):''}</small>
      <div className="fare-items">{acts.map((a,i)=><button key={a.id} aria-label={'修改'+a.name} onClick={()=>change(a.part)}>
        <small>0{i+1}</small><span>{a.name}{a.detail&&<small>{a.detail}</small>}</span>
        <b>{a.total}</b><Pencil size={13}/>
      </button>)}</div>
      <Balance d={saved} acts={acts} normal={normal}/>
      <p>{verdict(acts,normal)}</p>
      {!normal&&<small>虚构娱乐 · 无真实服务</small>}
    </article>
    <Compare d={saved} normal={normal} other={prior}/>
    {trial&&<button className="light" onClick={()=>showLeaf('try-ride')}>换上我的八抬大轿试演</button>}
    {wear&&saved.ids.includes('cab')&&<small>无常专车已穿戴「八抬大轿」外观，预演和同网演出可见。</small>}
    {prior&&prior.ids.length>0&&JSON.stringify(prior)!==JSON.stringify(saved)&&<button className="entry w-full text-brand" onClick={()=>{
      if(confirm('恢复到改前的 '+cost(prior)+' 方案？会一起替换本页草稿。'))put({draft:prior,saved:prior,prior:saved})
    }}>恢复改前方案 · {cost(prior)}</button>}
    <div className="pair">
      <button className="light" onClick={()=>change(0)}>修改或加项</button>
      <button className="solid" onClick={()=>showLeaf('stage')}><Play size={15}/>预演一遍</button>
    </div>
    {!normal&&<button className="light" onClick={()=>pin(archived?undefined:saved)}>
      {archived?'已留底 · 删除浏览器留底':copy?'用这一版更新留底':'留到下次 · 存在本浏览器'}
    </button>}
    <small>{!failed&&!archived&&'本版仅在本标签页保存。'}{normal?'独立于丧葬偏好正文，不会同步或提交。':'不进入本人意愿、订单或家庭资料。'}</small>
    {!normal&&<button className="light" onClick={()=>showLeaf('share')}><Share2 size={16}/>选择公开节目</button>}
    <details><summary>静态预览 · 全部 {acts.length} 个环节</summary>
      {acts.map(a=><div className="fare-public" key={a.id}><img alt="" src={asset(wear&&a.id==='cab'?'sedan':a.art)}/><span><b>{slots[a.part]} · {a.name}</b><p>{a.line}</p></span></div>)}
    </details>
    <button className="entry w-full" onClick={closeLeaves}>{normal?'返回我的偏好':'换个基调'}</button>
    </>:<>
      {!normal&&<img className="fare-cover" src="/prints/ride-1.webp" alt="黑白无常抬着本人纸替身"/>}
      {normal?<h2>想和大家怎样道别？</h2>:<h2>这辈子，打算怎么谢幕？</h2>}
      <small>{normal?'选好环节后可调整顺序、估算费用和预览。只在本标签页另存。':'挑一套再改，拿到《'+title+'》。'}</small>
      {draft&&JSON.stringify(draft)!==JSON.stringify(saved)&&<button className="light" onClick={()=>showLeaf('edit')}>继续上次编辑 · {cost(draft)}</button>}
      {saved&&<button className="solid" onClick={()=>showLeaf('bill')}>查看我的方案 · {cost(saved)}</button>}
      {copy&&<section className="sheet">
        <div className="between"><b>浏览器留底 · {cost(copy)}</b><small>本人可改</small></div>
        <p>{arrange(copy,false).map(a=>a.name).join('、')}</p>
        {(!archived||!saved)&&<button className="solid" onClick={()=>{
          if((saved||draft)&&!confirm('打开留底会替换本标签页的娱乐方案和草稿。继续吗？'))return
          put({draft:copy,saved:copy,prior:saved})
          showLeaf('bill')
        }}>打开留底重演或修改</button>}
        <button className="entry w-full" onClick={()=>pin()}>删除浏览器留底</button>
      </section>}
      <div className="fare-moods">{(normal?[normalStart,{...normalStart,ids:[],label:'自己选',intro:'从空白开始，逐项选择。'}]:moods).map(m=>{
        const d=start(m)
        const a=arrange(d,normal)
        return <button key={m.label} onClick={()=>begin(m)}>
          <img alt="" src={asset(m.label==='损友随意'?'pot':m.label==='排场'?'sedan':a[0]?.art??(normal?'album':'book'))}/>
          <span><b>{m.label}</b><small>{m.intro}</small></span><strong>{a.length?cost(d):'自定'}</strong><ChevronRight size={16}/>
        </button>
      })}</div>
      {(draft||saved)&&<button className="entry w-full" onClick={()=>{if(confirm('删除此页的草稿和已保存方案？'))put({})}}>删除本页资料</button>}
      {!normal&&<Extensions/>}
    </>}
  </main>
}
