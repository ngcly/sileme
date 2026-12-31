import { useState } from 'react'
import { useNavigation, useService } from '@/contexts'
import { initialConsultation } from '@/contexts/service'
import { Header, CopyText } from '@/components/World'
import { Entry } from '@/components/Print'
import { MapPin, MessageSquare, Users } from 'lucide-react'
import { detail, options, partner, places, scenario, status } from '@/pages/coordination/data'

export default function ConsultPage(){
  const {item,setCurrentPage:go,goBack,visitTasks,leaf,showLeaf}=useNavigation()
  const {consultation:{area,phase,step,chosen,logs,subject,quote,schedule,situation},updateConsultation:update,record}=useService()
  const [callback,request]=useState(item==='callback')
  const [date,chooseDate]=useState(schedule)
  const [reason,setReason]=useState('核对费用')
  const [cancel,confirm]=useState(false)
  const start=phase==='ready'||phase==='missed'
  const steps=detail.filter((_,i)=>!i||i===4||chosen.includes(i-1))
  const total=options.reduce((sum,[,,price],i)=>sum+(chosen.includes(i)?price:0),0)
  const editable=phase==='proposal'
  const pending=phase==='pending'
  const recommended=situation===3?[2]:subject===2?[0,1,2]:[0,2]
  const propose=()=>update({phase:'proposal',chosen:recommended})
  const name=partner[area]
  const archive=(label:string)=>record({kind:'协办',name:label+' · '+name,amount:total,
    lines:[...options.flatMap(([label,,price],i)=>chosen.includes(i)?[label+' ¥'+price]:[]),quote,schedule,...logs].filter(Boolean)})
  if(leaf==='support'&&(phase==='working'||phase==='done'))return <main className="world care">
    <Header title="变更与售后"/><small>{name} · 本机演示</small>
    <div className="filters">{(phase==='working'?['核对费用','变更日期','申请返工','撤销委托']:['核对费用','申请返工']).map(x=>
      <button key={x} aria-pressed={x===reason} onClick={()=>setReason(x)}>{x}</button>)}</div>
    {reason==='变更日期'&&<label>新日期<input type="date" value={date} onChange={e=>chooseDate(e.target.value)}/></label>}
    {reason==='核对费用'&&<article className="paper">{options.map(([label,,price],i)=>chosen.includes(i)&&<p key={i}>{label} · ¥{price}</p>)}<strong>示例小计 ¥{total}</strong></article>}
    {reason==='申请返工'&&<p>请专员重新确认「{steps[step][0]}」，保留当前方案。</p>}
    {reason==='撤销委托'&&<p>结束本次模拟委托，保留撤销记录。</p>}
    <button className="solid" disabled={reason==='变更日期'&&!date} onClick={()=>{
      if(reason==='撤销委托'){archive('已撤销');update(initialConsultation)}
      else update({logs:[...logs,reason+(reason==='变更日期'?' · '+date:reason==='核对费用'?' · ¥'+total:' · '+steps[step][0])],
        ...(reason==='变更日期'?{schedule:date}:reason==='申请返工'?{phase:'working' as const}:{})})
      goBack()
    }}>模拟确认{reason}</button>
  </main>
  return <main className="world"><Header title={start?(callback?'请专员回电':'联系合作专员'):status[phase]}/>
    <small>流程演示 · 仅当前标签页有效，不会拨号、转交资料或安排线下服务。</small>
    {!name?<button className="light" onClick={goBack}>暂无合作机构，返回选择地区</button>:<>
      <section className="sheet"><strong>{places[area]} {name}</strong>
        {subject>0&&<p>咨询环节 · {detail[subject]?.[0]}</p>}
        {quote&&<p>自选询价单 · {quote}</p>}
        {schedule&&<p>约定日期 · {schedule}</p>}
        {logs.map((x,i)=><small key={i}>办理记录 · {x}</small>)}
        {start?<><label className="between mt-3">目前情况<select value={situation} onChange={e=>update({situation:+e.target.value})}>
          {scenario.map((x,i)=><option key={x} value={i}>{x}</option>)}</select></label>
          {phase==='missed'&&<p role="status">未能接通专员。没有产生委托，可重新联系或查周边服务。</p>}
          {callback?<><p>回电号码 · 虚构示例，尾号 0628</p><small>演示向这一家机构提供办理地区、所选情况和回电号码。接洽后再决定是否委托。</small>
            <button className="solid" onClick={()=>update({phase:'pending',chosen:recommended})}>同意并模拟请求回电</button></>:<>
            <CopyText text={['我想先了解全程服务。','家人在家中过世，想找人全程协助。','家人在医院过世，想请你们协调后续安排。','已安排好接运，想请你们协调其他事情。'][situation]+'哪些事可以交给你们？能先提供分项报价吗？'}/>
            <button className="solid" onClick={propose}>演示接通 · 专员拟好方案</button>
            <button className="light" onClick={()=>update({phase:'missed'})}>演示未接通</button></>}
          <button className="w-full text-brand" onClick={()=>request(!callback)}>{callback?'改为主动联系':'改请专员回电'}</button>
        </>:pending?<><p>已模拟请求回电，尚未委托。</p>
          <button className="solid" onClick={()=>update({phase:'proposal'})}>模拟专员已回电</button>
          <button className="light" onClick={()=>update({phase:'missed'})}>未能联系</button>
        </>:<>
          {phase==='working'&&<div aria-live="polite"><h2>{step+1} / {steps.length} {steps[step][0]}</h2>
            <p>{steps[step][1]}</p><CopyText text={steps[step][2]}/>
            <button className="solid" onClick={()=>{if(step+1===steps.length)archive('已完成');update(step+1===steps.length?{phase:'done'}:{step:step+1})}}>
              {step+1===steps.length?'模拟专员反馈 · 结束协办':'模拟专员反馈 · 进入下一步'}</button></div>}
          {phase==='done'&&<p>演示已结束，没有产生实际订单。</p>}
          <h2>{editable?'需要哪些协助？':'本次服务方案'}</h2>
          <div className="rows">{options.map(([title,desc,price],i)=>(editable||chosen.includes(i))&&
            <label key={title}>{editable&&<input type="checkbox" checked={chosen.includes(i)} onChange={e=>
              update({chosen:e.target.checked?[...chosen,i]:chosen.filter(x=>x!==i)})}/>}
              <span className="flex-1">{title}<small>{desc}</small></span><b>{price?'¥'+price:'含在协办中'}</b>
            </label>)}</div>
          <p>示例小计 ¥{total}</p><small>仅为虚构报价，未计入火化、寄存和安葬等机构另收项目。</small>
          {editable&&<button className="solid" disabled={!chosen.length} onClick={()=>update({phase:'review'})}>核对委托内容</button>}
          {phase==='review'&&<><button className="solid" onClick={()=>update({phase:'working',step:0})}>模拟确认委托</button>
            <button className="light" onClick={()=>update({phase:'proposal'})}>调整方案</button></>}
        </>}
        {(phase==='working'||phase==='done')&&<button className="light" onClick={()=>showLeaf('support')}>变更与售后</button>}
        {phase!=='working'&&phase!=='ready'&&(cancel?<div className="pair">
          <button className="solid" onClick={()=>{update(initialConsultation);goBack()}}>确认{pending?'撤回':'结束'}</button>
          <button className="light" onClick={()=>confirm(false)}>保留</button></div>:
          <button className="w-full text-brand" onClick={()=>confirm(true)}>{pending?'撤回回电请求':phase==='done'?'重新体验':'结束本次咨询'}</button>)}
      </section>
    </>}
    <Entry art={MessageSquare} title="在线咨询" desc="模拟顾问 · 预设回答" page="advisor"/>
    <Entry art={Users} title="家属办事" desc="办事指南与机构名录" onOpen={visitTasks}/>
    <Entry art={MapPin} title="周边服务" desc="自行查看公开名录" page="nearby-map"/>
  </main>
}
