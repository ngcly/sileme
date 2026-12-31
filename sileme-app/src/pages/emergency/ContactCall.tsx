import { useState } from 'react'
import { useNavigation } from '@/contexts'
import { Mark } from '@/components/ContentMark'
import { useCare } from '@/services/care'

export default function ContactCall(){
  const c=useCare()
  const {leaf,showLeaf,goBack}=useNavigation()
  const [selected,select]=useState('')
  const [number,edit]=useState('')
  const [opened,set]=useState(false)
  const people=[...(c.v?.plan?.contacts??[]),...(c.v?.guarding??[])]
  const person=people.find(p=>p.id===selected)
  if(c.lost)return <p role="alert">局域网断开，无法核对守护亲友名单。</p>
  if(!people.length&&!leaf)return null
  const clean=number.replace(/[ -]/g,'')
  return <section className="sheet">
    <Mark kind="practical" note="手动联络"/>
    {!leaf&&<><h2>选择守护亲友</h2><small>姓名是联调称呼。请自己核对号码，号码仅留在当前表单。</small>
    {people.map((p,i)=><button className="light" key={i} aria-pressed={selected===p.id} onClick={()=>{select(p.id);showLeaf('verify');edit('');set(false)}}>{p.name}</button>)}</>}
    {leaf&&!person&&<p>该亲友已不在守护名单中，请返回重新选择。</p>}
    {leaf && person && <><h2>{person.name}</h2>
      {leaf==='verify'?<><label>要联系的号码<input className="w-full block border rounded-xl p-3 my-2" type="tel" autoComplete="off" maxLength={20} value={number} onChange={e=>{edit(e.target.value);set(false)}}/></label>
      <button className="solid" disabled={!/^\+?\d{6,15}$/.test(clean)} onClick={()=>showLeaf('call')}>核对号码</button></>:<>
      <p>请确认号码属于这位亲友。{clean||'请返回重新输入。'}</p>
      <button className="light" onClick={goBack}>返回修改</button>
      <button className="solid" disabled={!/^\+?\d{6,15}$/.test(clean)} onClick={()=>{
        if(!window.confirm('请确认 '+person.name+' 的号码 '+clean+'。打开系统电话？'))return
        set(true);location.href='tel:'+clean
      }}>打开系统电话</button>
      <small>{opened?'已请求打开电话，无法确认拨出或接通。':'尚未拨号。'}</small>
    </>}</>}
  </section>
}
