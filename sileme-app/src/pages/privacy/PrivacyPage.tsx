import {useState} from 'react'
import Identity from '@/pages/privacy/Identity'
import {Entry} from '@/components/Print'
import {clearRadio,muted} from '@/services/radio'
import {forgetRadio} from '@/services/stubs'
import {retain,storeFile} from '@/services/farewell'
import {resetExamples} from '@/services/session'
import { CareLink } from '@/components/CareLink'
import { useNavigation, useProfile } from '@/contexts'
import { readLocal } from '@/services/local'
import { PageHeader } from '@/components/layout/PageHeader'

export function Modes() {
  const p = useProfile()
  return <div className="rows">
    {p.temporary && <button onClick={p.endPreview}>本次使用安静视图 · 恢复我的偏好</button>}
    {([[p.preference,p.setSeriousMode,'正常版','保留日常确认、办事与家庭纪念'],
      [p.griefMode,p.setGriefMode,'哀伤保护','优先隐藏娱乐内容，直到手动关闭'],
      [p.showRadio,p.setShowRadio,'首页广播','每日通知和政策速递，可单独关闭'],
      ...(!p.seriousMode ? [[p.showNews,p.setShowNews,'娱乐消息','关闭后仅保留实用通知与政策'] as const] : [])
    ] as const).map(([on,toggle,label,desc]) => <button key={label} role="switch" aria-checked={on} onClick={()=>toggle(!on)}>
      <span><strong>{label}</strong><small>{desc}</small></span><b className="switch">{on?'开':'关'}</b>
    </button>)}
    {p.settingError && <p role="alert">浏览器未能保存，下次打开会恢复。</p>}
  </div>
}
function Entertainment(){
  const {seriousMode}=useProfile()
  const [message,say]=useState('')
  const clear=(question:string,action:()=>boolean)=>{
    if(!confirm(question))return
    say(action()?'已清除所选记录。':'有记录未清除，请检查浏览器存储。')
  }
  if(seriousMode)return null
  return <details className="sheet">
    <summary>本机娱乐记录与清除</summary>
    <p>广播回音只记到次日结束。屏蔽、最多 40 张存根和主动留底的一份彩排保存在本浏览器，直到手动清除或替换。</p>
    <button className="light" onClick={()=>clear('清除本机广播回音、本页进度并恢复屏蔽？收藏保留。',clearRadio)}>清除广播记录 · 恢复 {muted().length} 条屏蔽</button>
    <button className="light" onClick={()=>clear('删除全部广播收藏？其他存根保留。',forgetRadio)}>清空广播收藏</button>
    <button className="light" onClick={()=>clear('删除本浏览器的娱乐方案留底和本标签页的娱乐彩排？普通告别偏好保留。',()=>retain()&&storeFile(false,{}))}>清除娱乐彩排</button>
    <small>公文收藏在地府公文中取消。同网装扮和订单由局域网电脑保留至三天身份到期，清除站点数据将失去访问资格。</small>
    <p role="status">{message}</p>
  </details>
}
export default function PrivacyPage(){
  const {goBack,item,openItem,leaf,showLeaf} = useNavigation()
  const [failed,fail]=useState(false)
  function clearDemo(){
    if(!resetExamples())return fail(true)
    // Reload the parent entry. Replacing the same URL would restore the confirmation step.
    window.addEventListener('popstate',()=>location.reload(),{once:true})
    goBack()
  }
  if(item==='identity')return <Identity/>
  if(leaf==='reset')return <main className="world"><PageHeader title="重置本页演示" onBack={goBack}/>
    <p>清空此标签页的演示资料、草稿、预约、协办和购物记录，页面将刷新。签到、收藏、祭拜记录与局域网数据保留。</p>
    <button className="solid" onClick={clearDemo}>确认清空本页演示</button>
    {failed&&<p role="alert">存储不可用，请检查浏览器设置。</p>}</main>
  const old = readLocal('checkin',{streak:0})
  return <main className="world"><PageHeader title="模式与隐私" onBack={goBack}/><Entry art="directory" title="个人资料" desc="编辑本机昵称" onOpen={()=>openItem('privacy','identity')}/><Entry art="directory" title="紧急联系人" page="contacts"/><Modes/><Entertainment/>
    <CareLink page="planning" title="人生说明书 · 授权、导出与删除"/><CareLink page="memorial" title="家庭成员与访问权限"/><CareLink/>
    <h2>本机数据</h2><button className="light" onClick={()=>showLeaf('reset')}>重置本页演示</button><p>确认记录、界面偏好和娱乐回执保存在本浏览器。单机医疗和丧葬演示仅在本标签页暂存。联调档案、家庭任务、报价、订单与模拟流水明文保存在局域网电脑。每个浏览器身份有效三天，主办人可在清单中删除已结束的独立清单。请使用虚构资料。</p>
    <p>亲友守护仅有局域网站内提醒。没有接入设备监测、自动抹除或账号托管。共享设备上请在退出后清理站点数据。</p>
    {Number.isInteger(old.streak) && old.streak > 0 && <p>旧版记录 {old.streak} 天 · 无法核实日期，未计入连续确认。</p>}
  </main>
}
