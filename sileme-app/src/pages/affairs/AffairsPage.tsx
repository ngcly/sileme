import { Illustration } from '@/components/Print'
import DeviceCheck from '@/pages/affairs/DeviceCheck'
import { pilot } from '@/services/care'
import { useState } from 'react'
import { chooseRegion, otherRegion } from '@/services/guide'
import { BookOpen, MapPinned, Store, ScrollText, ListChecks, CalendarDays, Mail, Calculator, ChevronRight, PhoneCall } from 'lucide-react'
import { Header,LinkRow } from '@/components/World'
import { useNavigation,useProfile } from '@/contexts'
import { Mark } from '@/components/ContentMark'
import '@/pages/affairs/desk.css'

export default function AffairsPage(){
  const [other,region]=useState(otherRegion)
  const {setCurrentPage,focus}=useNavigation()
  const {seriousMode,endPreview,temporary}=useProfile()
  const primary=[
    ['要带什么',other?'当地材料核对方法':'北京办事指南与清单','policy','folder'],
    ['去哪办',other?'周边服务 · 怎么找当地窗口':'周边服务 · 查办理窗口','nearby','plain4'],
    ['费用怎么问','整理询价时要问的问题','expert','plain5'],
  ] as const
  return <main className="world affairs-desk"><Header title="家属办事"/>
    <div className="between"><Mark kind="practical" note="办事前先核对"/>
      <label>办理地 <select value={other?'其他地区':'北京市'} onChange={e=>{
        const value=e.target.value==='其他地区'
        region(value);chooseRegion(value)
      }}><option>北京市</option><option>其他地区</option></select></label>
    </div>
    {other&&<p>暂未收录当地资料。可先整理要问的问题，再向办理地的民政部门核实。</p>}
    <div className="desk-index">{primary.map(([title,desc,page,art])=>
      <button key={page} onClick={()=>setCurrentPage(page)}>
        <Illustration name={art}/><span><strong>{title}</strong><small>{desc}</small></span><ChevronRight size={18}/>
      </button>)}</div>
    <h2>费用与通知</h2>
    <div className="rows">
      <LinkRow page="compare" title="自己核对两份报价" desc="把电话里问到的费用放在一起看" icon={Calculator}/>
      {!other&&<LinkRow page="orders" title="询价与订单" desc={pilot?'本人询价 · 服务方受邀报价':'查看订单示例与同网询价入口'} icon={ScrollText} kind="demo"/>}
      <LinkRow page="tribute" title="写追思通知或讣告" desc="复制文字或保存图片" icon={Mail} kind="demo"/>
    </div>
    {temporary&&focus&&<button className="light" onClick={endPreview}>离开家属办事，恢复我的偏好</button>}
    <h2>其他服务</h2>
    <div className="rows">
      <LinkRow page="coordination" title="一条龙协办" desc="咨询与回电示例" icon={PhoneCall} kind="demo"/>
      <LinkRow page="market" title="白事商城" desc="询价工具 · 商品样例" icon={Store}/>
      <LinkRow page="encyclopedia" title="丧葬百科" desc={seriousMode?'实用指南':'实用指南与民俗趣谈'} icon={BookOpen}/>
      <LinkRow page="funeral-service" title="殡仪服务预约" icon={CalendarDays} kind="demo"/>
      <LinkRow page="service-custom" title={pilot?"自选服务组合":"服务组合试算"} icon={ListChecks} kind="demo"/>
    </div>
    <div className="rows"><LinkRow page="planning" title="全部规划" desc={pilot?'查阅本人记录与获授权的意愿':'查看个人意愿示例'} icon={ListChecks}/></div>
    <DeviceCheck/></main>
}
