import { useState } from 'react'
import { sections, stamp, titles, type Section } from '@/lib/care'
import type { Connected } from '@/services/care'

interface Candidate {section:Section;answers:string[];at:number;base:string}
function parse(data:unknown,c:Connected){
  if(!data||typeof data!=='object'||!('demo' in data)||data.demo!==true||!('records' in data)||!Array.isArray(data.records))throw Error()
  const out:Candidate[]=[]
  for(const record of data.records){
    const section=sections.find(k=>k===record.section)
    if(!section||!Array.isArray(record.versions))throw Error()
    const base=c.v.files.find(x=>x.section===section)?.versions[0].id??''
    for(const {answers,at} of record.versions){
      if(!Number.isSafeInteger(at)||!Array.isArray(answers)||answers.length!==(section==='medical'?7:1)
        ||answers.some(s=>typeof s!=='string'||s.length>1500))throw Error()
      out.push({section,answers,at,base})
    }
  }
  if(!out.length)throw Error()
  return out
}
export default function Recovery({c}:{c:Connected}){
  const [choices,show]=useState<Candidate[]>([])
  const [index,pick]=useState(0)
  const [message,say]=useState('')
  const current=choices[index]
  return <details className="sheet"><summary>从导出的测试文件恢复</summary>
    <small>先在本机核对。每次只恢复一个版本为新草稿，旧版授权、签收和确认不会导入。</small>
    <label>选择自己的模拟档案<input type="file" accept=".json" onChange={async e=>{
      const file=e.target.files?.[0]
      e.target.value=''
      show([]);say('');pick(0)
      if(!file)return
      try{
        if(file.size>2000000)throw Error()
        show(parse(JSON.parse(await file.text()),c))
      }catch{say('请选择本站导出的模拟档案，最大 2 MB。')}
    }}/></label>
    {current && <>
      <select aria-label="选择要恢复的版本" value={index} onChange={e=>pick(+e.target.value)}>
        {choices.map((x,i)=><option key={i} value={i}>{titles[x.section]} · {stamp(x.at)}</option>)}
      </select>
      {current.answers.map((s,i)=><p key={i}>{s||'未回答'}</p>)}
      <button className="solid" disabled={c.busy} onClick={async()=>{
        if(!window.confirm('已核对模拟资料？保存将收回这份档案的原有授权。'))return
        if(await c.run({type:'save',section:current.section,base:current.base,answers:current.answers})){
          show([]);say('已恢复为私密草稿，请重新复核。')
        }
      }}>确认恢复这一版</button>
    </>}
    <p role="status">{message}</p>
  </details>
}
