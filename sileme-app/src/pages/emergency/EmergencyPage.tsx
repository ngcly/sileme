import { pilot } from '@/services/care'
import ContactCall from '@/pages/emergency/ContactCall'
import { useState } from 'react'
import { useNavigation,usePlanning } from '@/contexts'
import { Header,CopyText } from '@/components/World'
import { Mark } from '@/components/ContentMark'
export default function EmergencyPage(){
  const {emergencyContacts}=usePlanning()
  const {setCurrentPage,leaf,showLeaf}=useNavigation()
  const [selected,select]=useState('')
  const [done,finish]=useState(false)
  const person=emergencyContacts.find(c=>c.id===selected)
  if(leaf)return <main className="world"><Header title={leaf==='demo'?'演练联络':leaf==='verify'?'核对亲友号码':'拨号前确认'}/>
    {leaf==='demo'?person?<section className="paper"><strong>{person.name} · {person.phone}</strong>
      <button className="light" onClick={()=>finish(true)}>演练联络步骤</button>
      {done && <p role="status">演练结束。未拨出电话，对方没有收到消息。</p>}
    </section>:<p>请返回重新选择联系人。</p>:<ContactCall/>}
  </main>
  return <main className="world"><Header title="紧急联络"/>
    <ContactCall/><p>如需立即联络，请使用手机电话，手动拨打你确认过的号码。</p>
    <h2>可以这样发消息</h2><Mark kind="practical" note="复制后由你发送"/>
    <CopyText text="我需要你帮忙。请看到后尽快给我打电话，我会告诉你我在哪里。"/>
    <details open={!pilot} className="sheet"><summary>本机演示联系人 · 与守护名单分开</summary><Mark kind="demo" note="下方为演示，不会拨号"/>
    <h2>{emergencyContacts.length?'选择联络对象':pilot?'尚未添加演示联系人':'尚未设置联系人'}</h2>
    {emergencyContacts.map(c=><button key={c.id} className="sheet story" onClick={()=>{select(c.id);finish(false);showLeaf('demo')}}>
      <strong>{c.name} · {c.relationship}{c.isPrimary?' · 首选':''}</strong><small>{c.phone} · 仅演示</small>
    </button>)}

    <button className="light" onClick={()=>setCurrentPage('contacts')}>{emergencyContacts.length?'管理联系人':'设置紧急联系人'}</button>
    </details>
  </main>
}
