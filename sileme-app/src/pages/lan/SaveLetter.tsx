import { useState } from 'react'
import { useCare, sectionUrl } from '@/services/care'
import { useSoul } from '@/contexts'

export interface Excerpt {id:string;circle?:string;memorial:string;text:string;author:string}
export default function SaveLetter({item}:{item:Excerpt}){
  const {memorials}=useSoul()
  const c=useCare('family')
  const [saved,set]=useState('')
  const [target,pick]=useState('')
  const [shared,choose]=useState(false)
  const label=memorials.find(m=>m.id===item.memorial)?.name
  const options=c.v?.families.filter(f=>f.memorial===item.memorial&&(!item.circle||f.id===item.circle))??[]
  const member=options.find(x=>x.id===target)?.members.find(m=>m.id===c.v?.me)
  if(c.v?.me!==item.author)return null
  if(saved)return <a className="block py-3 text-brand" href={sectionUrl('memorial')+'&circle='+saved}>已收录，回家庭纪念馆</a>
  return <section className="sheet">
    <h2>要把自己的话留给{label}吗？</h2>
    <p>{item.text}</p>
    <small>摘录只留在本页。确认收录后会另存为一封信。</small>
    {options.length?<><label>核对纪念馆<select value={target} onChange={e=>{pick(e.target.value);choose(false)}}>
      <option value="">请选择</option>{options.map(f=><option key={f.id} value={f.id}>{label} · {f.members[0].name}家 · {f.id.slice(0,5)}</option>)}
    </select></label>
    {member && member.level!=='reader' && <label><input type="checkbox" checked={shared} onChange={e=>choose(e.target.checked)}/> 同意本馆所有成员阅读</label>}
    <button className="light" disabled={c.busy||!member} onClick={async()=>{
      if(await c.run({type:'event',id:target,action:{kind:'letter',message:item.text,visibility:shared?'family':'private'}}))set(target)
    }}>{shared?'确认收录为家庭信':'确认收录为私信'}</button></>:<p>没有可收录的已授权纪念馆。</p>}
    {c.error && <p role="alert">{c.error}</p>}
  </section>
}
