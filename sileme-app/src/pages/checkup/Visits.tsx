import { useState } from 'react'
import { answerVisit, beginVisits, checkpoints, reasons, stopVisits, visits } from '@/services/returnVisit'
import { useProfile } from '@/contexts'

export default function Visits(){
  const {today}=useProfile()
  const [error,fail]=useState(false)
  const [,update]=useState(0)
  const data=visits(today)
  function record(ok:boolean){fail(!ok);update(n=>n+1)}
  return <details className="sheet">
    <summary>自愿回访 · 第 1、7、29 天</summary>
    <p>只记录你在这三天主动选的到访原因。错过不补记，无提醒、不上传。仅在本浏览器保存，开启后第 35 天起再打开此项即清除。</p>
    {!data?<button className="light" onClick={()=>record(beginVisits())}>同意开始回访记录</button>:<>
      <b>今天是第 {data.day} 天</b>
      {checkpoints.includes(data.day)&&<>
        <p>这次为什么打开？只选一个主要原因。</p>
        <div className="probe-picks">{reasons.map(x=><button key={x} aria-pressed={data.answers[data.day]===x} onClick={()=>record(answerVisit(x))}>{x}</button>)}</div>
      </>}
      <div aria-live="polite">{checkpoints.map(i=><p key={i}>第 {i} 天 · {data.answers[i]??(i<data.day?'没有记录':i===data.day?'可选填':'还没到')}</p>)}</div>
      <button className="light" onClick={()=>record(stopVisits())}>停止并删除回访</button>
    </>}
    {error&&<p role="alert">未能更新，请检查本机存储或日期。</p>}
  </details>
}
