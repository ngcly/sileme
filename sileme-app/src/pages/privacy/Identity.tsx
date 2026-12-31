import { useState } from 'react'
import { Header } from '@/components/World'
import { Illustration, Entry } from '@/components/Print'
import {useNavigation} from '@/contexts'
import {readLocal,saveLocal} from '@/services/local'

export default function Identity(){
  const {goBack}=useNavigation()
  const [nickname,set]=useState(()=>readLocal('nickname',''))
  const [failed,fail]=useState(false)
  return <main className="world care"><Header title="个人资料"/>
    <div className="folio"><Illustration name="folder"/><small>只在本机显示。守护、家庭与多人场次分别使用原有称呼。</small></div>
    <label>昵称<input maxLength={24} value={nickname} placeholder="我的本机称呼" onChange={e=>set(e.target.value)}/></label>
    <button className="solid" onClick={()=>saveLocal('nickname',nickname.trim())?goBack():fail(true)}>保存昵称</button>
    {failed&&<p role="alert">本机保存失败</p>}
    <Entry art="directory" title="紧急联系人" page="contacts"/>
    <Entry art="plain0" title="生前规划" page="planning"/>
  </main>
}
